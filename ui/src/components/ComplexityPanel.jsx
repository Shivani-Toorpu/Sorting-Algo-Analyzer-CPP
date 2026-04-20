const complexityData = {
    "Bubble Sort":    { best: "O(n)",       avg: "O(n²)",       worst: "O(n²)",       space: "O(1)" },
    "Selection Sort": { best: "O(n²)",      avg: "O(n²)",       worst: "O(n²)",       space: "O(1)" },
    "Insertion Sort": { best: "O(n)",       avg: "O(n²)",       worst: "O(n²)",       space: "O(1)" },
    "Quick Sort":     { best: "O(n log n)", avg: "O(n log n)",  worst: "O(n²)",       space: "O(log n)" },
    "Merge Sort":     { best: "O(n log n)", avg: "O(n log n)",  worst: "O(n log n)",  space: "O(n)" },
};

function ComplexityPanel({ selectedAlgorithm }) {
    const data = complexityData[selectedAlgorithm];

    return (
        <div style={{
            backgroundColor: "#16213e",
            border: "1px solid #0f3460",
            borderRadius: "10px",
            padding: "16px",
            marginTop: "16px"
        }}>
            <h3 style={{ color: "#00b4d8", marginBottom: "12px" }}>
                Complexity — {selectedAlgorithm}
            </h3>
            <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr 1fr",
                gap: "10px",
                textAlign: "center"
            }}>
                {[
                    { label: "Best Case", value: data.best, color: "#4ade80" },
                    { label: "Average Case", value: data.avg, color: "#facc15" },
                    { label: "Worst Case", value: data.worst, color: "#f87171" },
                    { label: "Space", value: data.space, color: "#c084fc" },
                ].map(({ label, value, color }) => (
                    <div key={label} style={{
                        backgroundColor: "#0f3460",
                        borderRadius: "8px",
                        padding: "10px"
                    }}>
                        <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "6px" }}>
                            {label}
                        </div>
                        <div style={{ fontSize: "16px", fontWeight: "bold", color }}>
                            {value}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ComplexityPanel;