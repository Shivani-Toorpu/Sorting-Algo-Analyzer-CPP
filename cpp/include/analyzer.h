#ifndef ANALYZER_H
#define ANALYZER_H

#include <bits/stdc++.h>
#include "metrics.h"

using namespace std;

struct AnalysisResult {
    vector<Metrics> results;   // one Metrics object per algorithm
    vector<int> originalArray; // the original unsorted array for reference
};

AnalysisResult analyzeAll(vector<int>& arr);

#endif