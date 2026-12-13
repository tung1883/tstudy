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
