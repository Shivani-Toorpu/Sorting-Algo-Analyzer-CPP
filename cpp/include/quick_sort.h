#ifndef QUICK_SORT_H
#define QUICK_SORT_H

#include <bits/stdc++.h>
#include "metrics.h"

using namespace std;

int partition(vector<int>& arr, int low, int high, Metrics& m);
void quickSort(vector<int>& arr, int low, int high, Metrics& m);

#endif