#include <stdlib.h>
#include <stdio.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

struct ListNode {
    int val;
    struct ListNode* next;
};

struct ListNode *getIntersectionNode(struct ListNode *headA, struct ListNode *headB) {
    struct ListNode *ptrA = headA;
    struct ListNode *ptrB = headB;

    while (ptrA != ptrB) {
        ptrA = (ptrA == NULL) ? headB : ptrA->next;
        ptrB = (ptrB == NULL) ? headA : ptrB->next;
    }

    return ptrA;
}

/* ---------- test harness ---------- */

/* INTS(1, 2, 3) passes an array and its length as two arguments */
#define INTS(...) (int[]){__VA_ARGS__}, (int)(sizeof((int[]){__VA_ARGS__}) / sizeof(int))
#define NO_INTS (int[]){0}, 0

static void expect_int(const char* name, int got, int expected) {
    printf("[%s] -> got=%d, expected=%d -> %s\n", name, got, expected, got == expected ? "PASS" : "FAIL");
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

static struct ListNode* node_at(struct ListNode* head, int index) {
    while (index-- > 0) head = head->next;
    return head;
}

/* builds a + shared and b + shared; the answer must be the first shared node itself, not an equal value */
static void run_test(const char* name, int* a, int an, int* b, int bn, int* shared, int sn) {
    struct ListNode* tail = make_list(shared, sn);
    struct ListNode* headA = make_list(a, an);
    struct ListNode* headB = make_list(b, bn);
    if (an) node_at(headA, an - 1)->next = tail; else headA = tail;
    if (bn) node_at(headB, bn - 1)->next = tail; else headB = tail;

    struct ListNode* got = getIntersectionNode(headA, headB);
    if (got) printf("(node %d) ", got->val); else printf("(no node) ");
    expect_int(name, got == tail, 1);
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
    /* no intersection and different lengths: both pointers walk both lists to the end */
    static int vals[30000];
    struct ListNode* headA = make_list(vals, 30000);
    struct ListNode* headB = make_list(vals, 29999);

    int iterations = 500;
    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        result = getIntersectionNode(headA, headB) != NULL;
    }
    double elapsed_ms = (high_res_ms() - start) / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] lengths 30000 and 29999, no intersection, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    run_test("example 1", INTS(4, 1), INTS(5, 6, 1), INTS(8, 4, 5));
    run_test("example 2", INTS(1, 9, 1), INTS(3), INTS(2, 4));
    run_test("example 3 - no intersection", INTS(2, 6, 4), INTS(1, 5), NO_INTS);
    run_test("same list", NO_INTS, NO_INTS, INTS(1, 2));
    run_test("one is a suffix of the other", INTS(1, 2, 3), NO_INTS, INTS(4));
    run_test("equal lengths, no intersection", INTS(1, 2), INTS(1, 2), NO_INTS);

    benchmark();

    return 0;
}
