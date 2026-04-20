import { useState, useEffect, useRef } from "react";
import ArrayInput from "./components/ArrayInput";
import BarChart from "./components/BarChart";
import ControlPanel from "./components/ControlPanel";
import ComplexityPanel from "./components/ComplexityPanel";
import MetricsTable from "./components/MetricsTable";
import { bubbleSort } from "./algorithms/bubble_sort";
import { selectionSort } from "./algorithms/selection_sort";
import { insertionSort } from "./algorithms/insertion_sort";
import { quickSort } from "./algorithms/quick_sort";
import { mergeSort } from "./algorithms/merge_sort";

const ALGORITHM_MAP = {
    "Bubble Sort":    bubbleSort,
    "Selection Sort": selectionSort,
    "Insertion Sort": insertionSort,
    "Quick Sort":     quickSort,
    "Merge Sort":     mergeSort,
};

const SPEED_MAP = { 1: 600, 2: 300, 3: 150, 4: 60, 5: 16 };

function App() {
    const [originalArray, setOriginalArray] = useState([]);
    const [selectedAlgorithm, setSelectedAlgorithm] = useState("Bubble Sort");
    const [steps, setSteps] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(2);
    const [metrics, setMetrics] = useState(null);
    const [allResults, setAllResults] = useState([]);
    const intervalRef = useRef(null);

    const currentState = steps[currentStep] || null;
    const isSorted = steps.length > 0 && currentStep === steps.length - 1;

    // ---- Auto play ----
    useEffect(() => {
        if (isPlaying) {
            intervalRef.current = setInterval(() => {
                setCurrentStep(prev => {
                    if (prev >= steps.length - 1) {
                        setIsPlaying(false);
                        return prev;
                    }
                    return prev + 1;
                });
            }, SPEED_MAP[speed]);
        } else {
            clearInterval(intervalRef.current);
        }
        return () => clearInterval(intervalRef.current);
    }, [isPlaying, speed, steps]);

    // ---- Handlers ----
    const handleArraySubmit = (arr) => {
        setOriginalArray(arr);
        setSteps([{ array: arr, comparing: null, swapping: null, sorted: Array(arr.length).fill(false) }]);
        setCurrentStep(0);
        setIsPlaying(false);
        setMetrics(null);
        setAllResults([]);
    };

    const handleSort = () => {
        if (originalArray.length === 0) return;

        const sortFn = ALGORITHM_MAP[selectedAlgorithm];
        const { steps: newSteps, comparisons, swaps } = sortFn(originalArray);

        const startTime = performance.now();
        sortFn(originalArray);
        const durationMs = performance.now() - startTime;

        setSteps([
            { array: originalArray, comparing: null, swapping: null, sorted: Array(originalArray.length).fill(false) },
            ...newSteps
        ]);
        setCurrentStep(0);
        setIsPlaying(false);

        const currentMetrics = { algorithmName: selectedAlgorithm, comparisons, swaps, durationMs };
        setMetrics(currentMetrics);

        // run all 5 for comparison table
        const results = Object.entries(ALGORITHM_MAP).map(([name, fn]) => {
            const t0 = performance.now();
            const { comparisons: c, swaps: s } = fn(originalArray);
            const t1 = performance.now();
            return { algorithmName: name, comparisons: c, swaps: s, durationMs: t1 - t0 };
        });
        setAllResults(results);
    };

    const handlePlayPause = () => {
        if (isSorted) return;
        setIsPlaying(prev => !prev);
    };

    const handleStepForward = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handleReset = () => {
        setCurrentStep(0);
        setIsPlaying(false);
    };

    const handleAlgorithmChange = (algo) => {
        setSelectedAlgorithm(algo);
        setCurrentStep(0);
        setIsPlaying(false);
        setSteps(originalArray.length > 0
            ? [{ array: originalArray, comparing: null, swapping: null, sorted: Array(originalArray.length).fill(false) }]
            : []
        );
        setMetrics(null);
    };

    return (
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px" }}>

            {/* Header */}
            <h1 style={{
                textAlign: "center",
                color: "#00b4d8",
                fontSize: "28px",
                fontWeight: "700",
                marginBottom: "24px",
                letterSpacing: "1px"
            }}>
                Sorting Algorithm Analyzer
            </h1>

            {/* Array Input */}
            <ArrayInput onArraySubmit={handleArraySubmit} />

            {/* Control Panel */}
            <ControlPanel
                selectedAlgorithm={selectedAlgorithm}
                onAlgorithmChange={handleAlgorithmChange}
                onSort={handleSort}
                onReset={handleReset}
                onStepForward={handleStepForward}
                onPlayPause={handlePlayPause}
                isPlaying={isPlaying}
                isSorted={isSorted}
                speed={speed}
                onSpeedChange={setSpeed}
                hasArray={originalArray.length > 0}
            />

            {/* Bar Chart */}
            {currentState && (
                <BarChart
                    array={currentState.array}
                    comparing={currentState.comparing}
                    swapping={currentState.swapping}
                    sorted={currentState.sorted}
                />
            )}

            {/* Step Counter */}
            {steps.length > 1 && (
                <p style={{
                    textAlign: "center",
                    color: "#94a3b8",
                    fontSize: "13px",
                    marginTop: "8px"
                }}>
                    Step {currentStep} / {steps.length - 1}
                    {isSorted && <span style={{ color: "#4ade80", marginLeft: "10px" }}>✔ Sorted!</span>}
                </p>
            )}

            {/* Complexity Panel */}
            <ComplexityPanel selectedAlgorithm={selectedAlgorithm} />

            {/* Metrics Table */}
            {allResults.length > 0 && <MetricsTable results={allResults} />}

        </div>
    );
}

export default App;