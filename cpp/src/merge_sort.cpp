#include "merge_sort.h"

void merge(vector<int>& arr, int left, int mid, int right, Metrics& m) {
    int n1 = mid - left + 1;
    int n2 = right - mid;

    vector<int> L(n1), R(n2);

    for (int i = 0; i < n1; i++)
        L[i] = arr[left + i];
    for (int j = 0; j < n2; j++)
        R[j] = arr[mid + 1 + j];

    int i = 0, j = 0, k = left;

    while (i < n1 && j < n2) {
        m.comparisons++;

        if (L[i] <= R[j]) {
            arr[k] = L[i];
            i++;
        } else {
            arr[k] = R[j];
            j++;
        }
        m.swaps++;
        k++;
    }

    while (i < n1) {
        arr[k] = L[i];
        i++; k++;
        m.swaps++;
    }

    while (j < n2) {
        arr[k] = R[j];
        j++; k++;
        m.swaps++;
    }
}

void mergeSort(vector<int>& arr, int left, int right, Metrics& m) {
    if (left < right) {
        int mid = left + (right - left) / 2;

        mergeSort(arr, left, mid, m);
        mergeSort(arr, mid + 1, right, m);
        merge(arr, left, mid, right, m);
    }
}