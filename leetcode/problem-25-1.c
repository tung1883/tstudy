#include <stdlib.h>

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
