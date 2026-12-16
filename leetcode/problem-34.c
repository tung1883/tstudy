int* searchRange(int* nums, int numsSize, int target, int* returnSize) {
    *returnSize = 2;
    int left = 0;
    int right = numsSize - 1;
    int *res = (int*) malloc(sizeof(int) * 2);
    res[0] = -1;
    res[1] = -1;

    // find the left boundary
    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] >= target) {
            if (nums[mid] == target) res[0] = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    if (res[0]== -1) return res;

    left = 0;
    right = numsSize - 1;

    // find the right boundary
    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] <= target) {
            if (nums[mid] == target) res[1] = mid;
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return res;
}
