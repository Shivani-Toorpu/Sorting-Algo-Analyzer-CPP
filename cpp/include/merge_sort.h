#ifndef MERGE_SORT_H
#define MERGE_SORT_H

#include <bits/stdc++.h>
#include "metrics.h"

using namespace std;

void merge(vector<int>& arr, int left, int mid, int right, Metrics& m);
void mergeSort(vector<int>& arr, int left, int right, Metrics& m);

#endif