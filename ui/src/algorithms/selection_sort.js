export function selectionSort(arr) {
    const array = [...arr];
    const steps = [];
    const n = array.length;
    let comparisons = 0;
    let swaps = 0;

    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;

        for (let j = i + 1; j < n; j++) {
            comparisons++;
            steps.push({
                array: [...array],
                comparing: [minIdx, j],
                swapping: null,
                sorted: Array.from({length: n}, (_, k) => k < i)
            });

            if (array[j] < array[minIdx]) {
                minIdx = j;
            }
        }

        if (minIdx !== i) {
            [array[minIdx], array[i]] = [array[i], array[minIdx]];
            swaps++;

            steps.push({
                array: [...array],
                comparing: null,
                swapping: [minIdx, i],
                sorted: Array.from({length: n}, (_, k) => k < i)
            });
        }
    }

    steps.push({
        array: [...array],
        comparing: null,
        swapping: null,
        sorted: Array.from({length: n}, () => true)
    });

    return { steps, comparisons, swaps };
}