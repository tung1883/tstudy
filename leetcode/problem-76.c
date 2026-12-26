#include <stdlib.h>
#include <stdio.h>
#include <limits.h>

char* minWindow(char* s, char* t) {
    int need[128] = {0};
    int window[128] = {0};

    int required = 0;
    int formed = 0;

    int n = 0;
    int m = 0;

    while (s[n] != '\0') ++n;
    while (t[m] != '\0') ++m;

    if (n < m) return "";

    for (int i = 0; i < m; ++i) {
        if (need[(unsigned char) t[i]] == 0) ++required;
        need[(unsigned char) t[i]]++;
    }

    int left = 0;
    int minStart = 0;
    int minLen = INT_MAX;

    for (int right = 0; right < n; ++right) {
        unsigned char c = (unsigned char) s[right];
        window[c]++;

        if (need[c] && need[c] == window[c]) ++formed;

        while (formed == required) {
            // record min
            int len = right - left + 1;
            if (len < minLen) {
                minLen = len;
                minStart = left;
            }
        
            unsigned char leftMost = (unsigned char) s[left];
            window[leftMost]--;

            if (need[leftMost] && need[leftMost] > window[leftMost]) --formed;
            ++left;
        }
    }

    if (minLen == INT_MAX) return "";
    s[minStart + minLen] = '\0';
    return s + minStart;
}
