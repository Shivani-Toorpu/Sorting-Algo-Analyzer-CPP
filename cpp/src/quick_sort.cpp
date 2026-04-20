#include "quick_sort.h"

int partition(vector<int>& arr, int low, int high, Metrics& m) {
    int pivot = arr[high];
    int i = low - 1;

    for (int j = low; j < high; j++) {
        m.comparisons++;

        if (arr[j] <= pivot) {
            i++;
            swap(arr[i], arr[j]);
            m.swaps++;
        }
    }

    swap(arr[i + 1], arr[high]);
    m.swaps++;

    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high, Metrics& m) {
    if (low < high) {
        int pivotIdx = partition(arr, low, high, m);

        quickSort(arr, low, pivotIdx - 1, m);
        quickSort(arr, pivotIdx + 1, high, m);
    }
}