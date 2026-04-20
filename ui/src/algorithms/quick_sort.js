function partition(array, low, high, steps, metrics) {
    const pivot = array[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        metrics.comparisons++;
        steps.push({
            array: [...array],
            comparing: [j, high],
            swapping: null,
            sorted: []
        });

        if (array[j] <= pivot) {
            i++;
            [array[i], array[j]] = [array[j], array[i]];
            metrics.swaps++;
            steps.push({
                array: [...array],
                comparing: null,
                swapping: [i, j],
                sorted: []
            });
        }
    }

    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    metrics.swaps++;
    steps.push({
        array: [...array],
        comparing: null,
        swapping: [i + 1, high],
        sorted: []
    });

    return i + 1;
}

function quickSortHelper(array, low, high, steps, metrics) {
    if (low < high) {
        const pivotIdx = partition(array, low, high, steps, metrics);
        quickSortHelper(array, low, pivotIdx - 1, steps, metrics);
        quickSortHelper(array, pivotIdx + 1, high, steps, metrics);
    }
}

export function quickSort(arr) {
    const array = [...arr];
    const steps = [];
    const metrics = { comparisons: 0, swaps: 0 };

    quickSortHelper(array, 0, array.length - 1, steps, metrics);

    steps.push({
        array: [...array],
        comparing: null,
        swapping: null,
        sorted: Array.from({length: array.length}, () => true)
    });

    return { steps, comparisons: metrics.comparisons, swaps: metrics.swaps };
}