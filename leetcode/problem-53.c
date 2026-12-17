#include <stdlib.h>
#include <stdio.h>

int maxSubArray(int* nums, int numsSize) {
    int max = nums[0];
    int prev = nums[0];

    for (int i = 1;  i < numsSize; ++i) {
        prev = (prev < 0) ? nums[i] : prev + nums[i];
        if (prev > max) max = prev;
    }

    return max;
}

int main() {
    int numsSize = 9;
    int nums[9] = { -2,1,-3,4,-1,2,1,-5,4 };
    printf("Result: %d, expected: 6", maxSubArray(&nums, 9));
}
