function merge(array, left, mid, right, steps, metrics) {
    const n1 = mid - left + 1;
    const n2 = right - mid;

    const L = array.slice(left, mid + 1);
    const R = array.slice(mid + 1, right + 1);

    let i = 0, j = 0, k = left;

    while (i < n1 && j < n2) {
        metrics.comparisons++;
        steps.push({
            array: [...array],
            comparing: [left + i, mid + 1 + j],
            swapping: null,
            sorted: []
        });

        if (L[i] <= R[j]) {
            array[k] = L[i];
            i++;
        } else {
            array[k] = R[j];
            j++;
        }
        metrics.swaps++;
        steps.push({
            array: [...array],
            comparing: null,
            swapping: [k, k],
            sorted: []
        });
        k++;
    }

    while (i < n1) {
        array[k] = L[i];
        metrics.swaps++;
        steps.push({
            array: [...array],
            comparing: null,
            swapping: [k, k],
            sorted: []
        });
        i++; k++;
    }

    while (j < n2) {
        array[k] = R[j];
        metrics.swaps++;
        steps.push({
            array: [...array],
            comparing: null,
            swapping: [k, k],
            sorted: []
        });
        j++; k++;
    }
}

function mergeSortHelper(array, left, right, steps, metrics) {
    if (left < right) {
        const mid = Math.floor(left + (right - left) / 2);
        mergeSortHelper(array, left, mid, steps, metrics);
        mergeSortHelper(array, mid + 1, right, steps, metrics);
        merge(array, left, mid, right, steps, metrics);
    }
}

export function mergeSort(arr) {
    const array = [...arr];
    const steps = [];
    const metrics = { comparisons: 0, swaps: 0 };

    mergeSortHelper(array, 0, array.length - 1, steps, metrics);

    steps.push({
        array: [...array],
        comparing: null,
        swapping: null,
        sorted: Array.from({length: array.length}, () => true)
    });

    return { steps, comparisons: metrics.comparisons, swaps: metrics.swaps };
}