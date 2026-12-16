#include <stdlib.h>
#include <stdio.h>
#include <stdbool.h>

bool canJump(int *nums, int numsSize) {
    int far = 0;

    for (int i = 0; i < numsSize; ++i) {
        if (far < i) return 0;
        if (far < nums[i] + i) far = nums[i] + i;
    }

    return 1;
}

int main() {
    int numsSize = 5;
    int *nums = (int*) malloc(sizeof(int) * numsSize);
    nums[0] = 2;
    nums[1] = 3;
    nums[2] = 1;
    nums[3] = 1;
    nums[4] = 4;
    bool res = canJump (nums, numsSize);
    printf("Result: %d, expected output: 1\n", res);
}
