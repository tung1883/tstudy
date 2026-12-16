void reverse(int* nums, int left, int right) {
    while (left < right) {
        int temp = nums[left];
        nums[left] = nums[right];
        nums[right] = temp;
        ++left; 
        --right;
    }
}

void nextPermutation(int* nums, int numsSize) {
    // the main idea:
    // find the right-most index i where nums[i]  < nums[i+1]
    // then, find the right-most index j > i where nums[j] > nums[i]
    // swap i and j, then reverse everything after i
    
    if (numsSize == 0) return;
    int i = numsSize - 2;
    
    while (i >= 0 && nums[i] >= nums[i + 1]) {
        --i;
    }

    // no i found, reverse everything
    if (i < 0) {
        reverse(nums, 0, numsSize - 1);
        return;
    }

    // find j and swap
    int j = numsSize - 1;
    while (nums[j] <= nums[i]) { --j; }
    int temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;

    // reverse everything after i
    reverse(nums, i + 1, numsSize - 1);
}
