cmake_minimum_required(VERSION 3.10)
project(SortingAnalyzer)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED True)

include_directories(include)

add_executable(SortingAnalyzer
    src/main.cpp
    src/metrics.cpp
    src/bubble_sort.cpp
    src/selection_sort.cpp
    src/insertion_sort.cpp
    src/quick_sort.cpp
    src/merge_sort.cpp
    src/analyzer.cpp
)