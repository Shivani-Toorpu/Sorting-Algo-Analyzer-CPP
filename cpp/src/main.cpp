#include <bits/stdc++.h>
#include "metrics.h"
#include "analyzer.h"

using namespace std;

vector<int> getManualInput() {
    int n;
    cout << "Enter number of elements: ";
    cin >> n;

    vector<int> arr(n);
    cout << "Enter " << n << " integers separated by spaces:\n";
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }
    return arr;
}

vector<int> getRandomInput() {
    int n, minVal, maxVal;

    cout << "Enter number of elements: ";
    cin >> n;
    cout << "Enter minimum value: ";
    cin >> minVal;
    cout << "Enter maximum value: ";
    cin >> maxVal;

    vector<int> arr(n);
    mt19937 rng(chrono::steady_clock::now().time_since_epoch().count());
    uniform_int_distribution<int> dist(minVal, maxVal);

    for (int i = 0; i < n; i++) {
        arr[i] = dist(rng);
    }

    return arr;
}

void printArray(const vector<int>& arr) {
    cout << "Array: [";
    for (int i = 0; i < arr.size(); i++) {
        cout << arr[i];
        if (i < arr.size() - 1) cout << ", ";
    }
    cout << "]\n";
}

void highlightWinners(const vector<Metrics>& results) {
    long long minComp = LLONG_MAX, minSwaps = LLONG_MAX;
    double minTime = DBL_MAX;

    for (const auto& m : results) {
        minComp  = min(minComp,  m.comparisons);
        minSwaps = min(minSwaps, m.swaps);
        minTime  = min(minTime,  m.durationMs);
    }

    cout << "\n*** Winners ***\n";
    for (const auto& m : results) {
        if (m.comparisons == minComp)
            cout << "  Fewest Comparisons : " << m.algorithmName << " (" << m.comparisons << ")\n";
        if (m.swaps == minSwaps)
            cout << "  Fewest Swaps       : " << m.algorithmName << " (" << m.swaps << ")\n";
        if (m.durationMs == minTime)
            cout << "  Fastest Time       : " << m.algorithmName << " (" << fixed << setprecision(4) << m.durationMs << " ms)\n";
    }
}

int main() {
    cout << "========================================\n";
    cout << "       Sorting Algorithm Analyzer       \n";
    cout << "========================================\n\n";

    int choice;
    cout << "How would you like to provide the array?\n";
    cout << "  1. Manual Input\n";
    cout << "  2. Random Generation\n";
    cout << "Enter choice (1 or 2): ";
    cin >> choice;
    cout << "\n";

    vector<int> arr;

    if (choice == 1) {
        arr = getManualInput();
    } else if (choice == 2) {
        arr = getRandomInput();
    } else {
        cout << "Invalid choice. Exiting.\n";
        return 1;
    }

    cout << "\n";
    printArray(arr);
    cout << "\nRunning all 5 sorting algorithms...\n\n";

    AnalysisResult analysis = analyzeAll(arr);

    printHeader();
    for (const auto& m : analysis.results) {
        printMetrics(m);
    }

    highlightWinners(analysis.results);

    cout << "\n========================================\n";
    cout << "         Complexity Reference           \n";
    cout << "========================================\n";
    cout << left
         << setw(20) << "Algorithm"
         << setw(15) << "Best"
         << setw(15) << "Average"
         << setw(15) << "Worst"
         << setw(10) << "Space" << "\n";
    cout << string(75, '-') << "\n";
    cout << setw(20) << "Bubble Sort"    << setw(15) << "O(n)"       << setw(15) << "O(n^2)"     << setw(15) << "O(n^2)"  << setw(10) << "O(1)"    << "\n";
    cout << setw(20) << "Selection Sort" << setw(15) << "O(n^2)"     << setw(15) << "O(n^2)"     << setw(15) << "O(n^2)"  << setw(10) << "O(1)"    << "\n";
    cout << setw(20) << "Insertion Sort" << setw(15) << "O(n)"       << setw(15) << "O(n^2)"     << setw(15) << "O(n^2)"  << setw(10) << "O(1)"    << "\n";
    cout << setw(20) << "Quick Sort"     << setw(15) << "O(n log n)" << setw(15) << "O(n log n)" << setw(15) << "O(n^2)"  << setw(10) << "O(log n)" << "\n";
    cout << setw(20) << "Merge Sort"     << setw(15) << "O(n log n)" << setw(15) << "O(n log n)" << setw(15) << "O(n log n)" << setw(10) << "O(n)" << "\n";

    cout << "\n";
    return 0;
}