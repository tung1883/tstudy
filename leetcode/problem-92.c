struct ListNode {
    int val;
    struct ListNode* next;
};

struct ListNode* reverseBetween(struct ListNode* head, int left, int right) {
    struct ListNode dummy;
    dummy.next = head;
    struct ListNode* before = &dummy;
    struct ListNode* after = &dummy;
    struct ListNode *prev, *cur, *next;

    for (int i = 0; i < left - 1; ++i) {
        before = before->next;
    }

    for (int i = 0; i < right + 1; ++i) {
        after = after->next;
    }

    prev = after;
    cur = before->next;

    for (int i = 0; i <= right - left; ++i) {
        next = cur->next; 
        cur->next = prev;
        prev = cur;
        cur = next;
    }

    before->next = prev;
    return dummy.next;
}   


// so we have something like: dummy --> [before] --> [left --> ... --> right] --> [after]
// after reversing, it will be something like: [before] <-- [left <-- ... <-- right] ... [after]
// we need to make it into: [before] --> [right --> ... --> left] --> [after]
