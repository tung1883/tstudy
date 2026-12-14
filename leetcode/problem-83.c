#include <stdlib.h>

struct ListNode {
    int val;
    struct ListNode *next;
};

struct ListNode* deleteDuplicates(struct ListNode* head) {
    struct ListNode dummy;
    dummy.next = head;
    struct ListNode* curNode = dummy.next;

    while (curNode!= NULL && curNode->next != NULL) {
        if (curNode->val == curNode->next->val) {
            curNode->next = curNode->next->next;
        } else {
            curNode = curNode->next;
        }
    }

    return dummy.next;
}
