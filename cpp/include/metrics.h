#ifndef METRICS_H
#define METRICS_H

#include <string>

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

void printMetrics(const Metrics& m);
void printHeader();

#endif