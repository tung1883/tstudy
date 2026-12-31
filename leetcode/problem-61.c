#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

struct ListNode {
    int val;
    struct ListNode *next;
};

struct ListNode* rotateRight(struct ListNode* head, int k) {
    if (head == NULL || head->next == NULL || k == 0) return head;

    int len = 0;
    struct ListNode dummy;
    dummy.next = head;
    struct ListNode* lastNode = &dummy;
    struct ListNode* prevKGroup = &dummy; // the node before the k-group

    while (lastNode->next != NULL) {
        ++len;
        lastNode = lastNode->next;
    }

    k %= len;   

    for (int i = 0; i < len - k; ++i) {
        prevKGroup = prevKGroup->next;
    }

    lastNode->next = dummy.next;
    dummy.next = prevKGroup->next;
    prevKGroup->next = NULL;

    return dummy.next;
}

// the main idea is to take the last k nodes and move it to the front 
// (if k >= length of the list, just update k = k - list until k < length)
// From [prev] --> [k-group], turn it into [k-group] --> [prev]
// What we really need is prev[-1] (prev[-1].next = k-group),
// as then, we can set: 
// dummy.next = prev[-1].next = k-group && k-group[-1].next = prev && prev[-1].next = NULL
// with 2 traversal, we can get these

/* ---------- test harness ---------- */

/* INTS(1, 2, 3) passes an array and its length as two arguments */
#define INTS(...) (int[]){__VA_ARGS__}, (int)(sizeof((int[]){__VA_ARGS__}) / sizeof(int))
#define NO_INTS (int[]){0}, 0

static void print_ints(const int* a, int n) {
    printf("[");
    for (int i = 0; i < n; ++i) printf(i ? ",%d" : "%d", a[i]);
    printf("]");
}

static void expect_ints(const char* name, const int* got, int got_n, const int* expected, int expected_n) {
    int pass = got_n == expected_n;
    for (int i = 0; pass && i < got_n; ++i) pass = got[i] == expected[i];
    printf("[%s] -> got=", name);
    print_ints(got, got_n);
    printf(", expected=");
    print_ints(expected, expected_n);
    printf(" -> %s\n", pass ? "PASS" : "FAIL");
}

static struct ListNode* make_list(const int* vals, int n) {
    struct ListNode *head = NULL, **tail = &head;
    for (int i = 0; i < n; ++i) {
        *tail = malloc(sizeof(struct ListNode));
        (*tail)->val = vals[i];
        (*tail)->next = NULL;
        tail = &(*tail)->next;
    }
    return head;
}

#define LIST_CAP 1000 /* stop here, so a list with an accidental cycle fails instead of hanging */

static void expect_list(const char* name, struct ListNode* got, const int* expected, int expected_n) {
    int vals[LIST_CAP], n = 0;
    for (; got && n < LIST_CAP; got = got->next) vals[n++] = got->val;
    if (got) printf("(cycle, or longer than %d nodes) ", LIST_CAP);
    expect_ints(name, vals, n, expected, expected_n);
}

static void run_test(const char* name, int* vals, int n, int k, int* expected, int expected_n) {
    expect_list(name, rotateRight(make_list(vals, n), k), expected, expected_n);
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

/* refills an existing array of nodes, so benchmarks can restore a list without malloc */
static struct ListNode* relink(struct ListNode* nodes, const int* vals, int n) {
    for (int i = 0; i < n; ++i) {
        nodes[i].val = vals[i];
        nodes[i].next = (i + 1 < n) ? &nodes[i + 1] : NULL;
    }
    return nodes;
}

static void benchmark(void) {
    /* largest list and k allowed */
    static int vals[500];
    static struct ListNode nodes[500];
    for (int i = 0; i < 500; ++i) vals[i] = i % 100;

    int iterations = 30000;
    size_t before = current_working_set_bytes();
    double total_ms = 0;
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        relink(nodes, vals, 500); /* restore the input, not timed */
        double start = high_res_ms();
        result = rotateRight(nodes, 1999999999)->val;
        total_ms += high_res_ms() - start;
    }
    double elapsed_ms = total_ms / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] n=500, k=1999999999, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    run_test("example 1", INTS(1, 2, 3, 4, 5), 2, INTS(4, 5, 1, 2, 3));
    run_test("example 2 - k > length", INTS(0, 1, 2), 4, INTS(2, 0, 1));
    run_test("empty list", NO_INTS, 3, NO_INTS);
    run_test("single node", INTS(1), 99, INTS(1));
    run_test("k = 0", INTS(1, 2), 0, INTS(1, 2));
    run_test("k = length, unchanged", INTS(1, 2, 3), 3, INTS(1, 2, 3));
    run_test("huge k", INTS(1, 2, 3), 2000000000, INTS(2, 3, 1));

    benchmark();

    return 0;
}
