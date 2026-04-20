#include "metrics.h"
#include <iostream>
#include <iomanip>

void printMetrics(const Metrics& m) {
    std::cout << std::left
              << std::setw(20) << m.algorithmName
              << std::setw(20) << m.comparisons
              << std::setw(20) << m.swaps
              << std::setw(20) << std::fixed << std::setprecision(4) << m.durationMs
              << "\n";
}

void printHeader() {
    std::cout << std::left
              << std::setw(20) << "Algorithm"
              << std::setw(20) << "Comparisons"
              << std::setw(20) << "Swaps"
              << std::setw(20) << "Time (ms)"
              << "\n";
    std::cout << std::string(80, '-') << "\n";
}