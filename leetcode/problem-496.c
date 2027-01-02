#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

/*
 * Key notes:
 * - TODO
 */

/*
 * Problem 496: Next Greater Element I
 * https://leetcode.com/problems/next-greater-element-i/
 *
 * Input:
 *   nums1 - 1 <= nums1Size <= nums2Size, every value also appears in nums2
 *   nums2 - 1 <= nums2Size <= 1000, 0 <= nums2[i] <= 10^4
 *   All values in nums1 are different, and so are all values in nums2.
 *
 * Output:
 *   For each value in nums1, find it in nums2 and return the first greater
 *   value to its right there, or -1 if there is none.
 *   The returned array must be malloced (the caller frees it), and
 *   *returnSize must be set to nums1Size.
 *
 * Follow-up: can you do it in O(nums1Size + nums2Size)?
 *
 * Examples:
 *   nums1 = [4,1,2], nums2 = [1,3,4,2] -> [-1,3,-1]
 *   nums1 = [2,4],   nums2 = [1,2,3,4] -> [3,-1]
 */

int* nextGreaterElement(int* nums1, int nums1Size, int* nums2, int nums2Size, int* returnSize) {
    int* res = (int*) malloc(sizeof(int) * nums1Size);
    *returnSize = nums1Size;

    // hash table to check if value is in nums1
    int pos[10001];
    for (int i = 0; i < 10001; ++i) pos[i] = -1;
    for (int i = 0; i < nums1Size; ++i) pos[nums1[i]] = i;

    int stack[1000];
    int top = 0;
    
    for (int i = 0; i < nums2Size; ++i) {
        // pop everything that is smaller than nums2[i]
        while (top > 0 && nums2[i] > nums1[stack[top - 1]]) {
            int idx = stack[--top];
            res[idx] = nums2[i];
        } 

        int p = pos[nums2[i]];
        if (p != - 1) stack[top++] = p;
    }

    while (top > 0) {
        int idx = stack[--top];
        res[idx] = -1;
    }
        
    return res;
}

/* ---------- test harness ---------- */

typedef struct {
    const char* name;
    int size1;
    int nums1[16];
    int size2;
    int nums2[16];
    int expected[16];
} TestCase;

static void print_ints(const int* a, int n) {
    printf("[");
    for (int i = 0; i < n; ++i) printf(i ? ",%d" : "%d", a[i]);
    printf("]");
}

static int total = 0, passed = 0;

static void print_line(const char* label, const int* a, int n) {
    printf("        %-9s", label);
    print_ints(a, n);
    printf("\n");
}

static void run_test(TestCase tc) {
    int returnSize = -1;
    int* got = nextGreaterElement(tc.nums1, tc.size1, tc.nums2, tc.size2, &returnSize);
    int pass = got != NULL && returnSize == tc.size1 && memcmp(got, tc.expected, tc.size1 * sizeof(int)) == 0;

    ++total;
    passed += pass;
    printf("%s  %s\n", pass ? "PASS" : "FAIL", tc.name);

    if (!pass) {
        print_line("nums1", tc.nums1, tc.size1);
        print_line("nums2", tc.nums2, tc.size2);
        print_line("expected", tc.expected, tc.size1);
        if (got) print_line("got", got, tc.size1); else printf("        got      NULL\n");
        if (returnSize != tc.size1) printf("        returnSize is %d, should be %d\n", returnSize, tc.size1);
        for (int i = 0; got && i < tc.size1; ++i) {
            if (got[i] != tc.expected[i]) {
                printf("        -> next greater of %d: got %d, expected %d\n", tc.nums1[i], got[i], tc.expected[i]);
            }
        }
        printf("\n");
    }
    free(got);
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
    int iterations = 2000;
    /* largest input: 999, 998, ..., 1, 1000, so every value waits until the very end;
     * nums1 is nums2 backwards, so each value also has to be found again */
    int n = 1000;
    int nums1[1000];
    int nums2[1000];
    for (int i = 0; i < n - 1; ++i) nums2[i] = n - 1 - i;
    nums2[n - 1] = n;
    for (int i = 0; i < n; ++i) nums1[i] = nums2[n - 1 - i];

    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        int returnSize;
        int* res = nextGreaterElement(nums1, n, nums2, n, &returnSize);
        result = res ? res[n - 1] : 0;
        free(res);
    }
    double end = high_res_ms();
    size_t after = current_working_set_bytes();

    double elapsed_ms = (end - start) / iterations;
    printf("\n[benchmark] n=%d, last answer=%d (should be 1000), avg over %d calls, elapsed=%.5f ms\n",
           n, result, iterations, elapsed_ms);
#ifdef _WIN32
    double delta_kb = (after >= before) ? (after - before) / 1024.0 : 0.0;
    printf("Working set delta (nextGreaterElement calls only): %.2f KB\n", delta_kb);
    printf("Process working set (whole program, for reference): %.2f MB\n", after / (1024.0 * 1024.0));
#else
    printf("Memory benchmark only implemented for Windows in this file.\n");
#endif
}

int main(void) {
    run_test((TestCase){"example 1", 3, {4, 1, 2}, 4, {1, 3, 4, 2}, {-1, 3, -1}});
    run_test((TestCase){"example 2", 2, {2, 4}, 4, {1, 2, 3, 4}, {3, -1}});
    run_test((TestCase){"single value", 1, {5}, 1, {5}, {-1}});
    run_test((TestCase){"rising", 4, {1, 2, 3, 4}, 4, {1, 2, 3, 4}, {2, 3, 4, -1}});
    run_test((TestCase){"falling", 4, {4, 3, 2, 1}, 4, {4, 3, 2, 1}, {-1, -1, -1, -1}});
    run_test((TestCase){"first greater, not greatest", 1, {2}, 4, {2, 3, 9, 5}, {3}});
    run_test((TestCase){"greater value is on the left only", 1, {3}, 3, {9, 3, 1}, {-1}});
    run_test((TestCase){"one value answers several", 3, {5, 3, 1}, 4, {5, 3, 1, 6}, {6, 6, 6}});
    run_test((TestCase){"order of nums1 differs", 3, {7, 2, 6}, 5, {6, 2, 7, 1, 8}, {8, 7, 7}});
    run_test((TestCase){"smallest and largest values", 2, {0, 10000}, 3, {0, 10000, 5}, {10000, -1}});

    printf("\n%d of %d tests passed\n", passed, total);

    benchmark();

    return 0;
}
