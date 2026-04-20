#include "analyzer.h"
#include "bubble_sort.h"
#include "selection_sort.h"
#include "insertion_sort.h"
#include "quick_sort.h"
#include "merge_sort.h"

AnalysisResult analyzeAll(vector<int>& arr) {
    AnalysisResult result;
    result.originalArray = arr;

    // ---- Bubble Sort ----
    {
        vector<int> copy = arr;
        Metrics m;
        m.algorithmName = "Bubble Sort";

        auto start = chrono::high_resolution_clock::now();
        bubbleSort(copy, m);
        auto end = chrono::high_resolution_clock::now();

        m.durationMs = chrono::duration<double, milli>(end - start).count();
        result.results.push_back(m);
    }

    // ---- Selection Sort ----
    {
        vector<int> copy = arr;
        Metrics m;
        m.algorithmName = "Selection Sort";

        auto start = chrono::high_resolution_clock::now();
        selectionSort(copy, m);
        auto end = chrono::high_resolution_clock::now();

        m.durationMs = chrono::duration<double, milli>(end - start).count();
        result.results.push_back(m);
    }

    // ---- Insertion Sort ----
    {
        vector<int> copy = arr;
        Metrics m;
        m.algorithmName = "Insertion Sort";

        auto start = chrono::high_resolution_clock::now();
        insertionSort(copy, m);
        auto end = chrono::high_resolution_clock::now();

        m.durationMs = chrono::duration<double, milli>(end - start).count();
        result.results.push_back(m);
    }

    // ---- Quick Sort ----
    {
        vector<int> copy = arr;
        Metrics m;
        m.algorithmName = "Quick Sort";

        auto start = chrono::high_resolution_clock::now();
        quickSort(copy, 0, copy.size() - 1, m);
        auto end = chrono::high_resolution_clock::now();

        m.durationMs = chrono::duration<double, milli>(end - start).count();
        result.results.push_back(m);
    }

    // ---- Merge Sort ----
    {
        vector<int> copy = arr;
        Metrics m;
        m.algorithmName = "Merge Sort";

        auto start = chrono::high_resolution_clock::now();
        mergeSort(copy, 0, copy.size() - 1, m);
        auto end = chrono::high_resolution_clock::now();

        m.durationMs = chrono::duration<double, milli>(end - start).count();
        result.results.push_back(m);
    }

    return result;
}