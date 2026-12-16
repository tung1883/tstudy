#include <stdlib.h>
#include <stdio.h>

int jump(int* nums, int numsSize) {
    int curEnd = 0;
    int farthest = 0;
    int jump = 0;

    for (int i = 0; i < numsSize - 1; ++i) {
        if (farthest - i < nums[i]) {
            farthest = nums[i] + i;
        }

        if (i == curEnd) {
            ++jump;
            curEnd = farthest;
        }
    }
    return jump;
}

int main() {
    int *nums;
    int numsSize;
    int res;
    // test case 1: [2 3 1 1 4] output = 2
    numsSize = 5;
    nums = (int*) malloc(sizeof(int) * numsSize);
    nums[0] = 2;
    nums[1] = 3;
    nums[2] = 1;
    nums[3] = 1;
    nums[4] = 4;
    res = jump(nums, numsSize);
    printf("Jump: %d, output = 2\n", res);
    free(nums);

    // test case 2: [2 3 0 1 4] output = 2
    numsSize = 5;
    nums = (int*) malloc(sizeof(int) * numsSize);
    nums[0] = 2;
    nums[1] = 3;
    nums[2] = 1;
    nums[3] = 1;
    nums[4] = 4;
    res = jump(nums, numsSize);
    printf("Jump: %d, output = 2\n", res);
    free(nums);
}
