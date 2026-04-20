#include "insertion_sort.h"

void insertionSort(vector<int>& arr, Metrics& m) {
    int n = arr.size();

    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;

        while (j >= 0) {
            m.comparisons++;

            if (arr[j] > key) {
                arr[j + 1] = arr[j];
                m.swaps++;
                j--;
            } else {
                break;
            }
        }

        arr[j + 1] = key;
    }
}