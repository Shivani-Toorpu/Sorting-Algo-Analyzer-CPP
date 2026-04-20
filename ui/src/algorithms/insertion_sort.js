export function insertionSort(arr) {
    const array = [...arr];
    const steps = [];
    const n = array.length;
    let comparisons = 0;
    let swaps = 0;

    for (let i = 1; i < n; i++) {
        let key = array[i];
        let j = i - 1;

        steps.push({
            array: [...array],
            comparing: [i, j],
            swapping: null,
            sorted: Array.from({length: n}, (_, k) => k < i)
        });

        while (j >= 0) {
            comparisons++;
            steps.push({
                array: [...array],
                comparing: [j, j + 1],
                swapping: null,
                sorted: Array.from({length: n}, (_, k) => k < i)
            });

            if (array[j] > key) {
                array[j + 1] = array[j];
                swaps++;
                steps.push({
                    array: [...array],
                    comparing: null,
                    swapping: [j, j + 1],
                    sorted: Array.from({length: n}, (_, k) => k < i)
                });
                j--;
            } else {
                break;
            }
        }

        array[j + 1] = key;
    }

    steps.push({
        array: [...array],
        comparing: null,
        swapping: null,
        sorted: Array.from({length: n}, () => true)
    });

    return { steps, comparisons, swaps };
}