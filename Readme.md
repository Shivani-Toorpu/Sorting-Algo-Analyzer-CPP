# Sorting Algorithm Analyzer

An interactive sorting algorithm visualizer with a C++ benchmarking engine and a React-based animated UI. Implements 5 classic sorting algorithms with real-time step-by-step animation, performance metrics, and Big-O complexity display.

![Sorting Algorithm Analyzer Preview](/ui/user_interface.png)

---

## Features

- **Animated Bar Chart** — step-by-step visualization with color-coded bars (comparing, swapping, sorted)
- **Play / Pause / Step** controls with adjustable speed (1x – 5x)
- **Algorithm Selector** — switch between all 5 algorithms instantly
- **Manual & Random Input** — enter your own array or generate one by size and range
- **Comparison Table** — benchmarks all 5 algorithms on the same input with trophy highlights for winners
- **Complexity Panel** — displays best, average, worst case and space complexity per algorithm

---

## Project Structure

```
sorting-analyzer/
├── cpp/                        # C++ benchmarking engine
│   ├── include/
│   │   ├── metrics.h           # Shared Metrics struct
│   │   ├── analyzer.h          # Analyzer declarations
│   │   ├── bubble_sort.h
│   │   ├── selection_sort.h
│   │   ├── insertion_sort.h
│   │   ├── quick_sort.h
│   │   └── merge_sort.h
│   ├── src/
│   │   ├── main.cpp            # CLI entry point
│   │   ├── metrics.cpp         # Metrics print functions
│   │   ├── analyzer.cpp        # Runs all 5 algorithms
│   │   ├── bubble_sort.cpp
│   │   ├── selection_sort.cpp
│   │   ├── insertion_sort.cpp
│   │   ├── quick_sort.cpp
│   │   └── merge_sort.cpp
│   └── build.bat               # Windows build script
│
└── ui/                         # React frontend
    └── src/
        ├── algorithms/         # JS mirrors of C++ sort logic
        │   ├── bubble_sort.js
        │   ├── selection_sort.js
        │   ├── insertion_sort.js
        │   ├── quick_sort.js
        │   └── merge_sort.js
        ├── components/
        │   ├── ArrayInput.jsx
        │   ├── BarChart.jsx
        │   ├── ControlPanel.jsx
        │   ├── ComplexityPanel.jsx
        │   └── MetricsTable.jsx
        └── App.jsx
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Algorithm Engine | C++17, STL (`<chrono>`) |
| Frontend | React 18, Vite |
| Build | g++ (C++), npm (React) |

---

## Getting Started

### C++ (CLI)

**Requirements:** g++ with C++17 support

```bash
cd cpp
./build.bat          # compiles all files
./SortingAnalyzer.exe
```

Sample output:
```
========================================
       Sorting Algorithm Analyzer
========================================

How would you like to provide the array?
  1. Manual Input
  2. Random Generation
Enter choice (1 or 2): 1

Array: [12, 6, 3, 9, 1]

Algorithm           Comparisons    Swaps    Time (ms)
----------------------------------------------------
Bubble Sort         10             8        0.0021
Selection Sort      10             2        0.0018
Insertion Sort      9              8        0.0014
Quick Sort          10             9        0.0011
Merge Sort          7              12       0.0013

*** Winners ***
  Fewest Comparisons : Merge Sort (7)
  Fewest Swaps       : Selection Sort (2)
  Fastest Time       : Quick Sort (0.0011 ms)
```

### React UI

**Requirements:** Node.js, npm

```bash
cd ui
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## How It Works

### C++ — Metrics System

Every sorting function receives a shared `Metrics` struct by reference and updates it during execution:

```cpp
// metrics.h
struct Metrics {
    std::string algorithmName;
    long long comparisons = 0;
    long long swaps = 0;
    double durationMs = 0.0;

    void reset() {
        comparisons = 0;
        swaps = 0;
        durationMs = 0.0;
    }
};
```

Each sort function increments counters inline — the only addition to standard sorting logic:

```cpp
// Example: bubble_sort.cpp
void bubbleSort(vector<int>& arr, Metrics& m) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            m.comparisons++;                    // track every comparison
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                m.swaps++;                      // track every swap
            }
        }
    }
}
```

### C++ — Analyzer

The analyzer makes 5 independent copies of the input array and times each sort using `<chrono>`:

```cpp
// analyzer.cpp (pattern repeated for all 5 algorithms)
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
```

### React — Step Recording

Each JavaScript algorithm records every state change as a step instead of sorting instantly. The UI plays these steps back as animation:

```js
// bubble_sort.js
export function bubbleSort(arr) {
    const array = [...arr];
    const steps = [];

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            // record comparison state
            steps.push({
                array: [...array],
                comparing: [j, j + 1],
                swapping: null,
                sorted: Array.from({length: n}, (_, k) => k >= n - i - 1)
            });

            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                // record swap state
                steps.push({
                    array: [...array],
                    comparing: null,
                    swapping: [j, j + 1],
                    sorted: Array.from({length: n}, (_, k) => k >= n - i - 1)
                });
            }
        }
    }
    return { steps, comparisons, swaps };
}
```

### React — Animation Engine

`App.jsx` drives the animation using a `setInterval` inside a `useEffect`:

```jsx
const SPEED_MAP = { 1: 600, 2: 300, 3: 150, 4: 60, 5: 16 };

useEffect(() => {
    if (isPlaying) {
        intervalRef.current = setInterval(() => {
            setCurrentStep(prev => {
                if (prev >= steps.length - 1) {
                    setIsPlaying(false);
                    return prev;
                }
                return prev + 1;
            });
        }, SPEED_MAP[speed]);
    } else {
        clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
}, [isPlaying, speed, steps]);
```

### React — Bar Color Logic

Each bar's color reflects its current state in the algorithm:

```jsx
// BarChart.jsx
const getBarColor = (index) => {
    if (sorted && sorted[index])          return "#4ade80"; // green  — sorted
    if (swapping && swapping.includes(index)) return "#f87171"; // red    — swapping
    if (comparing && comparing.includes(index)) return "#facc15"; // yellow — comparing
    return "#00b4d8";                                          // blue   — default
};
```

---

## Algorithm Complexity Reference

| Algorithm | Best | Average | Worst | Space |
|---|---|---|---|---|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |