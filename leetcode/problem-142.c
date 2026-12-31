#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

struct ListNode {
    int val;
    struct ListNode* next;
};

/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     struct ListNode *next;
 * };
 */
struct ListNode *detectCycle(struct ListNode *head) {
    struct ListNode* slow = head;
    struct ListNode* fast = head;

    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;

        if (slow == fast) {
            slow = head;

            while (fast != slow) {
                fast = fast->next;
                slow =  slow->next;
            }
            
            return slow;
        }
    }

    return false;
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

/* list of n nodes whose last node points back to node `pos` (-1 = no cycle) */
static struct ListNode* make_cycle(const int* vals, int n, int pos) {
    struct ListNode* head = make_list(vals, n);
    if (pos >= 0) node_at(head, n - 1)->next = node_at(head, pos);
    return head;
}

/* pos = index the last node points back to, -1 for no cycle. Checks the node itself, not its value. */
static void run_test(const char* name, int* vals, int n, int pos) {
    struct ListNode* head = make_cycle(vals, n, pos);
    struct ListNode* got = detectCycle(head);
    int index = -1;
    for (int i = 0; got && i < n; ++i) {
        if (node_at(head, i) == got) { index = i; break; }
    }
    expect_int(name, index, pos);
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
    /* largest list, cycle starting half way; result is the value of the node where it starts */
    static int vals[10000];
    for (int i = 0; i < 10000; ++i) vals[i] = i;
    struct ListNode* head = make_cycle(vals, 10000, 5000);

    int iterations = 3000;
    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        result = detectCycle(head)->val;
    }
    double elapsed_ms = (high_res_ms() - start) / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] n=10000, cycle starts at 5000, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    run_test("example 1", INTS(3, 2, 0, -4), 1);
    run_test("example 2 - back to head", INTS(1, 2), 0);
    run_test("example 3 - no cycle", INTS(1), -1);
    run_test("empty list", NO_INTS, -1);
    run_test("node points to itself", INTS(1), 0);
    run_test("equal values", INTS(5, 5, 5, 5, 5), 3);
    run_test("long tail, short cycle", INTS(1, 2, 3, 4, 5, 6, 7), 5);

    benchmark();

    return 0;
}
