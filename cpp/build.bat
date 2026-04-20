@echo off
echo Compiling Sorting Analyzer...

g++ -std=c++17 -Iinclude src/main.cpp src/metrics.cpp src/bubble_sort.cpp src/selection_sort.cpp src/insertion_sort.cpp src/quick_sort.cpp src/merge_sort.cpp src/analyzer.cpp -o SortingAnalyzer

echo Done! Run SortingAnalyzer.exe to start.