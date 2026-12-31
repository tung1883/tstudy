#include <stdlib.h>
#include <stdio.h>
#include <limits.h>
#include <string.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

char* minWindow(char* s, char* t) {
    int need[128] = {0};
    int window[128] = {0};

    int required = 0;
    int formed = 0;

    int n = 0;
    int m = 0;

    while (s[n] != '\0') ++n;
    while (t[m] != '\0') ++m;

    if (n < m) return "";

    for (int i = 0; i < m; ++i) {
        if (need[(unsigned char) t[i]] == 0) ++required;
        need[(unsigned char) t[i]]++;
    }

    int left = 0;
    int minStart = 0;
    int minLen = INT_MAX;

    for (int right = 0; right < n; ++right) {
        unsigned char c = (unsigned char) s[right];
        window[c]++;

        if (need[c] && need[c] == window[c]) ++formed;

        while (formed == required) {
            // record min
            int len = right - left + 1;
            if (len < minLen) {
                minLen = len;
                minStart = left;
            }
        
            unsigned char leftMost = (unsigned char) s[left];
            window[leftMost]--;

            if (need[leftMost] && need[leftMost] > window[leftMost]) --formed;
            ++left;
        }
    }

    if (minLen == INT_MAX) return "";
    s[minStart + minLen] = '\0';
    return s + minStart;
}

/* ---------- test harness ---------- */

static void expect_str(const char* name, const char* got, const char* expected) {
    printf("[%s] -> got=\"%s\", expected=\"%s\" -> %s\n", name, got, expected, strcmp(got, expected) == 0 ? "PASS" : "FAIL");
}

static void run_test(const char* name, const char* s, const char* t, const char* expected) {
    /* minWindow takes non-const pointers and may write into s */
    char sbuf[256], tbuf[256];
    strcpy(sbuf, s);
    strcpy(tbuf, t);
    expect_str(name, minWindow(sbuf, tbuf), expected);
}

/* ---------- benchmark ---------- */

static size_t current_working_set_bytes(void) {
#ifdef _WIN32
    PROCESS_MEMORY_COUNTERS pmc;
    if (GetProcessMemoryInfo(GetCurrentProcess(), &pmc, sizeof(pmc))) {
        return pmc.WorkingSetSize;
    }
    return 0;
#else
    return 0;
#endif
}

/*
 * clock() only has ~1ms resolution on Windows, which is too coarse for a
 * call that itself takes a fraction of a millisecond. QueryPerformanceCounter
 * gives sub-microsecond resolution, so it actually resolves real differences.
 */
static double high_res_ms(void) {
#ifdef _WIN32
    static LARGE_INTEGER frequency = {0};
    if (frequency.QuadPart == 0) {
        QueryPerformanceFrequency(&frequency);
    }
    LARGE_INTEGER now;
    QueryPerformanceCounter(&now);
    return (double)now.QuadPart * 1000.0 / (double)frequency.QuadPart;
#else
    return 1000.0 * clock() / CLOCKS_PER_SEC;
#endif
}

static void benchmark(void) {
    /* longest s; t needs every letter twice. s is copied back each time because minWindow writes into it */
    static char original[100001], s[100001], t[53];
    unsigned x = 1;
    for (int i = 0; i < 100000; ++i) {
        x = x * 1103515245u + 12345u;
        original[i] = (char)('a' + (x >> 16) % 26);
    }
    for (int i = 0; i < 52; ++i) t[i] = (char)('a' + i % 26);

    int iterations = 200;
    size_t before = current_working_set_bytes();
    double total_ms = 0;
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        memcpy(s, original, sizeof(s)); /* restore the input, not timed */
        double start = high_res_ms();
        result = (int)strlen(minWindow(s, t));
        total_ms += high_res_ms() - start;
    }
    double elapsed_ms = total_ms / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] len(s)=100000, len(t)=52, result=%d, avg over %d calls, elapsed=%.5f ms\n",
           result, iterations, elapsed_ms);
#ifdef _WIN32
    double delta_kb = (after >= before) ? (after - before) / 1024.0 : 0.0;
    printf("Working set delta (solution calls only): %.2f KB\n", delta_kb);
    printf("Process working set (whole program, for reference): %.2f MB\n", after / (1024.0 * 1024.0));
#else
    printf("Memory benchmark only implemented for Windows in this file.\n");
#endif
}

int main(void) {
    run_test("example 1", "ADOBECODEBANC", "ABC", "BANC");
    run_test("example 2", "a", "a", "a");
    run_test("example 3 - t needs two", "a", "aa", "");
    run_test("repeated letters in t", "aabbaacb", "aab", "aab");
    run_test("whole string", "abc", "cba", "abc");
    run_test("letter missing", "abcdef", "xyz", "");
    run_test("window at the start", "abczzzz", "abc", "abc");
    run_test("upper and lower case differ", "aAbB", "AB", "AbB");

    benchmark();

    return 0;
}
