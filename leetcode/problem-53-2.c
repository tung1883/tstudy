#include <stdlib.h>
#include <stdio.h>

int divide(int *nums, int numsSize, int left, int right) {
    if (left == right) return nums[left];

    int mid = left + (right - left) / 2;
    
    // get left max
    int leftMax = divide(nums, numsSize, left, mid);

    // get right max
    int rightMax = divide(nums, numsSize, mid + 1, right);

    // if get crossmax
    int crossMax = nums[mid];
    int curMax = 0;
    int sum = 0;

    for (int i = mid - 1; i >= left; --i) {
        sum += nums[i];

        if (sum > curMax) curMax = sum;
    }

    if (curMax > 0) crossMax += curMax;

    curMax = 0;
    sum = 0;

    for (int i = mid + 1; i <= right; ++i) {
        sum += nums[i];

        if (sum > curMax) curMax = sum;
    }

    if (curMax > 0) crossMax += curMax;

    int res = (leftMax > rightMax) ? leftMax : rightMax;
    if (res < crossMax) return crossMax;
    return res;
}

// divide and conquer approach for problem 53
int maxSubArray(int* nums, int numsSize) {
    return divide(nums, numsSize, 0, numsSize - 1);   
}

int main() {
    int numsSize = 9;
    int nums[9] = { -2,1,-3,4,-1,2,1,-5,4 };
    printf("Result: %d, expected: 6", maxSubArray(&nums, 9));
}
