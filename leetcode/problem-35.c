int searchInsert(int* nums, int numsSize, int target) {
    int mid = numsSize / 2;
    
    while (true) {
        if (nums[mid] == target) return mid;
        else if (nums[mid] > target) {
            // if not found
            if (mid == 0 || nums[mid - 1] < target) {
                return mid;
            }

            --mid;
        } else {
            // if not found
            if (mid == numsSize - 1 || nums[mid + 1] > target) {
                return mid + 1;
            }

            ++mid;
        }
    }
}
