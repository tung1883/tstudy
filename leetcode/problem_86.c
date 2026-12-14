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
