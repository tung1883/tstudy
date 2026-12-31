#include <stdlib.h>
#include <stdio.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

struct ListNode {
    int val;
    struct ListNode *next; 
};

struct ListNode* reverseKGroup(struct ListNode* head, int k) {
    if (!head || k == 1) return head;

    struct ListNode dummy;
    dummy.next = head;

    struct ListNode *prevGroup = &dummy; struct ListNode *prev, *cur, *next;
    int i = 0;

    while (1) {
        prev = prevGroup;
        
        for (i = 0; i < k; ++i) {
            prev = prev->next;
            if (prev == NULL) return dummy.next;
        }
    

        // initialize
        prev = prev->next; // this is the afterGroup
        cur = prevGroup->next;
        

        // reversing the k-group nodes
        for (i = 0; i < k; ++i) {
            next = cur->next;
            cur->next = prev;
            prev = cur;
            cur = next;
        }

        // reconnect
        struct ListNode *groupStart = prevGroup->next;
        prevGroup->next = prev;
        prevGroup = groupStart;
    }

    return dummy.next;
}

/* previously i have this wrong model: to reverse, switchc node[i] and node[k-i]
 * the right one should be: move the next pointer --> previous node
 * then obviously, we need to store the data of the current next pointer (so we do not lose track of the next node)
 * so we need prev, cur, next 
 * prev = the previous pointer, pointing to cur
 * cur = current node
 * next = cur.next
 * 2 problems though: 
 * (1) how to reverse k nodes using only these 3 pointer
 * (2) how to detect if only <k nodes left --> not reverse them?
 * for (1):
 * at first, prev=NULL, cur=node[0], next=cur.next
 * cur.next = prev, then to the next one: prev=cur, cur=next, next=cur.next
 * let's say k = 3: [prevGroup] --> 0 --> 1 --> 2 --> [aftergGroup]
 * we want: [prevGroup] --> 2 --> 1 --> 0 --> [afterGroup]
 * but if we do like (1)
 * let's say we initilzie prev=prev, cur=0, next=cur.next=1
 * we will be something like 0 <-- [prevGroup] <-- 0 <-- 1 <-- 2 -- (no linking) -- [afterGroup]
 * but at the end, next = 2.next = afterGroup, so we can set:
 * get 0 pointing to afterGroup: prevGroup.next.next = next 
 * prevGroup.next = cur
 * to prepare for the next k-group:
 * prevGroup = next
 * cur = next
 * for (2): how??
 * so apparently, after chatting with gpt, the solution is just to traverse k nodes
 * if can't traverse (i.e. < k nodes remaining), return without any reversing
 * with this, we can also get afterGroup for free (we can set prev=afterGroup)
 */

/* ---------- test harness ---------- */

/* INTS(1, 2, 3) passes an array and its length as two arguments */
#define INTS(...) (int[]){__VA_ARGS__}, (int)(sizeof((int[]){__VA_ARGS__}) / sizeof(int))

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
    expect_list(name, reverseKGroup(make_list(vals, n), k), expected, expected_n);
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
    /* largest list allowed */
    static int vals[5000];
    static struct ListNode nodes[5000];
    for (int i = 0; i < 5000; ++i) vals[i] = i % 1000;

    int iterations = 3000;
    size_t before = current_working_set_bytes();
    double total_ms = 0;
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        relink(nodes, vals, 5000); /* restore the input, not timed */
        double start = high_res_ms();
        result = reverseKGroup(nodes, 50)->val;
        total_ms += high_res_ms() - start;
    }
    double elapsed_ms = total_ms / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] n=5000, k=50, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    run_test("example 1", INTS(1, 2, 3, 4, 5), 2, INTS(2, 1, 4, 3, 5));
    run_test("example 2", INTS(1, 2, 3, 4, 5), 3, INTS(3, 2, 1, 4, 5));
    run_test("k = 1, unchanged", INTS(1, 2, 3), 1, INTS(1, 2, 3));
    run_test("k = whole list", INTS(1, 2, 3, 4), 4, INTS(4, 3, 2, 1));
    run_test("exact groups, no leftover", INTS(1, 2, 3, 4, 5, 6), 3, INTS(3, 2, 1, 6, 5, 4));
    run_test("single node", INTS(1), 1, INTS(1));

    benchmark();

    return 0;
}
