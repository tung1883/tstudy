#include <stdio.h>
#include <stdlib.h>

int* dailyTemperatures(int* temperatures, int temperaturesSize, int* returnSize) {
    int* res = (int*) malloc(sizeof(int) * temperaturesSize);
    *returnSize = temperaturesSize;
    res[temperaturesSize - 1] = 0;

    for (int i = temperaturesSize - 2; i >= 0; --i) {
        int j = i + 1;

        while (temperatures[i] >= temperatures[j]) {
            if (res[j] == 0) {
                res[i] = 0;
                break;
            }

            j = j + res[j];
        }


        res[i] = (temperatures[i] >= temperatures[j]) ? 0 : j - i;
    }

    return res;
}

int main() {

}

/*Example 1:

Input: temperatures = [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]

start from i = len - 1 = 7 --> res[7] = 0, maxTemp = 73
i = 6, temp[i] > temp[i + 1] && temp[i + 1] = 0 --> res[i] = 0
i = 5, temp[i] < temp[i + 1] --> res[i] = 1
i = 4  --> temp[i] = 1
i = 3   --> j = i + 1 --> temp[i] > temp[j] --> j = j + res[j] = 5 
        --> temp[i] < temp[j] --> res[i] = j - i
i = 2   --> j = i + 1 --> temp[i] > temp[j] --> j = j + res[j] = 5
        --> temp[i] > temp[j]   --> j = j + res[j] = 5 + 1 = 6
        --> temp[i] < temp[j]   --> res[i] = j - i = 6 - 2 = 4



Example 2:

Input: temperatures = [30,40,50,60]
Output: [1,1,1,0]

Example 3:

Input: temperatures = [30,60,90]
Output: [1,1,0]


*/
