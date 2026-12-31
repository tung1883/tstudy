#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

struct ListNode {
    int val;
    struct ListNode* next;
};

struct ListNode* partition(struct ListNode* head, int x) {
    struct ListNode left; // left parition contains values < x
    struct ListNode right; // right partition contains value >= x
    struct ListNode *leftPtr = &left;
    struct ListNode *rightPtr = &right;
    struct ListNode* cur = head;

    while (cur != NULL) {
        if (cur->val < x) {
            leftPtr->next = cur;
            leftPtr = leftPtr->next;
        } else {
            rightPtr->next = cur;
            rightPtr = rightPtr->next;
        }

        cur = cur->next;
    }

    rightPtr->next = NULL;
    leftPtr->next = right.next;
    return left.next;
}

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

static void run_test(const char* name, int* vals, int n, int x, int* expected, int expected_n) {
    expect_list(name, partition(make_list(vals, n), x), expected, expected_n);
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
    /* largest list; neighbours always go to different sides */
    static int vals[200];
    static struct ListNode nodes[200];
    for (int i = 0; i < 200; ++i) vals[i] = i % 2 ? -100 : 100;

    int iterations = 30000;
    size_t before = current_working_set_bytes();
    double total_ms = 0;
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        relink(nodes, vals, 200); /* restore the input, not timed */
        double start = high_res_ms();
        result = partition(nodes, 0)->val;
        total_ms += high_res_ms() - start;
    }
    double elapsed_ms = total_ms / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] n=200, alternating, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    run_test("example 1", INTS(1, 4, 3, 2, 5, 2), 3, INTS(1, 2, 2, 4, 3, 5));
    run_test("example 2", INTS(2, 1), 2, INTS(1, 2));
    run_test("empty list", NO_INTS, 0, NO_INTS);
    run_test("all smaller than x", INTS(1, 2, 1), 5, INTS(1, 2, 1));
    run_test("none smaller than x", INTS(6, 5, 7), 5, INTS(6, 5, 7));
    run_test("last node moves left", INTS(5, 6, 1), 3, INTS(1, 5, 6));

    benchmark();

    return 0;
}
