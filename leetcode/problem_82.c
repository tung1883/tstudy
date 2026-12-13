#include <stdlib.h>

struct ListNode {
    int val;
    ListNode* next;
};

struct ListNode* deleteDuplicates(struct ListNode* head) {
    struct ListNode dummy;
    dummy.next = head;
    struct *ListNode cur = &dummy;
    int duplicate;

    while (cur->next != NULL && cur->next->next != NULL) {
        if (cur->next->val == cur->next->next->val) {
            dup = cur->next->val;

            while (cur->next && cur->next->val = duplicate) {
                cur->next = cur->next->next;
            }
        } else {
            cur = cur->next;
        }
    }

    return dummy->next;
}

