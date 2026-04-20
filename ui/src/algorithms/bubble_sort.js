export function bubbleSort(arr) {
    const array = [...arr];
    const steps = [];
    const n = array.length;
    let comparisons = 0;
    let swaps = 0;

    for (let i = 0; i < n - 1; i++) {
        let swapped = false;

        for (let j = 0; j < n - i - 1; j++) {
            comparisons++;
            steps.push({
                array: [...array],
                comparing: [j, j + 1],
                swapping: null,
                sorted: Array.from({length: n}, (_, k) => k >= n - i - 1)
            });

            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                swaps++;
                swapped = true;

                steps.push({
                    array: [...array],
                    comparing: null,
                    swapping: [j, j + 1],
                    sorted: Array.from({length: n}, (_, k) => k >= n - i - 1)
                });
            }
        }
        if (!swapped) break;
    }

    steps.push({
        array: [...array],
        comparing: null,
        swapping: null,
        sorted: Array.from({length: n}, () => true)
    });

    return { steps, comparisons, swaps };
}