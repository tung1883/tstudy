#include <stdlib.h>

struct ListNode {
    int val;
    struct ListNode *next; 
};

struct ListNode* reverseKGroup(struct ListNode* head, int k) {
    struct ListNode dummy;
    dummy.next = head;
    struct ListNode *nodes[k];
    struct ListNode *prev = &dummy;
    struct ListNode *cur = head;
    struct ListNode *temp;

    while (1) {
        temp = cur;
        
        // collecting k nodes into the array
        for (int i = 0; i < k; i++) {
            // if temp is NULL --> not enough k nodes in the list --> return
            if (temp == NULL) return dummy.next;

            nodes[i] = temp;
            temp = temp->next;
        }
    
        // reverse the k nodes
        for (int i = k - 1; i > 0; --i) {
            nodes[i]->next = nodes[i - 1];
        }

        prev->next = nodes[k - 1];
        nodes[0]->next = temp;
        prev = nodes[0];
        cur = temp;
    }
}
