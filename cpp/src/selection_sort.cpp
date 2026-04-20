#include "selection_sort.h"

void selectionSort(vector<int>& arr, Metrics& m) {
    int n = arr.size();

    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;

        for (int j = i + 1; j < n; j++) {
            m.comparisons++;

            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }

        if (minIdx != i) {
            swap(arr[minIdx], arr[i]);
            m.swaps++;
        }
    }
}