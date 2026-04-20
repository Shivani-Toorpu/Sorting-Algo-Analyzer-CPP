const ALGORITHMS = [
    "Bubble Sort",
    "Selection Sort",
    "Insertion Sort",
    "Quick Sort",
    "Merge Sort"
];

function ControlPanel({
    selectedAlgorithm,
    onAlgorithmChange,
    onSort,
    onReset,
    onStepForward,
    onPlayPause,
    isPlaying,
    isSorted,
    speed,
    onSpeedChange,
    hasArray
}) {
    return (
        <div style={{
            backgroundColor: "#16213e",
            border: "1px solid #0f3460",
            borderRadius: "10px",
            padding: "16px",
            marginTop: "16px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "12px"
        }}>
            {/* Algorithm Dropdown */}
            <select
                value={selectedAlgorithm}
                onChange={e => onAlgorithmChange(e.target.value)}
                style={{
                    backgroundColor: "#0f3460",
                    color: "#ffffff",
                    border: "1px solid #00b4d8",
                    borderRadius: "6px",
                    padding: "8px 12px",
                    fontSize: "14px",
                    cursor: "pointer",
                    outline: "none"
                }}
            >
                {ALGORITHMS.map(algo => (
                    <option key={algo} value={algo}>{algo}</option>
                ))}
            </select>

            {/* Sort Button */}
            <button
                onClick={onSort}
                disabled={!hasArray || isPlaying}
                style={{
                    backgroundColor: !hasArray || isPlaying ? "#1e3a5f" : "#00b4d8",
                    color: !hasArray || isPlaying ? "#64748b" : "#ffffff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "8px 18px",
                    fontSize: "14px",
                    cursor: !hasArray || isPlaying ? "not-allowed" : "pointer",
                    fontWeight: "600",
                    transition: "background 0.2s"
                }}
            >
                Sort
            </button>

            {/* Play / Pause Button */}
            <button
                onClick={onPlayPause}
                disabled={!hasArray || isSorted}
                style={{
                    backgroundColor: !hasArray || isSorted ? "#1e3a5f" : isPlaying ? "#f87171" : "#4ade80",
                    color: !hasArray || isSorted ? "#64748b" : "#000000",
                    border: "none",
                    borderRadius: "6px",
                    padding: "8px 18px",
                    fontSize: "14px",
                    cursor: !hasArray || isSorted ? "not-allowed" : "pointer",
                    fontWeight: "600",
                    transition: "background 0.2s"
                }}
            >
                {isPlaying ? "Pause" : "Play"}
            </button>

            {/* Step Forward Button */}
            <button
                onClick={onStepForward}
                disabled={!hasArray || isPlaying || isSorted}
                style={{
                    backgroundColor: !hasArray || isPlaying || isSorted ? "#1e3a5f" : "#0f3460",
                    color: !hasArray || isPlaying || isSorted ? "#64748b" : "#ffffff",
                    border: "1px solid #00b4d8",
                    borderRadius: "6px",
                    padding: "8px 18px",
                    fontSize: "14px",
                    cursor: !hasArray || isPlaying || isSorted ? "not-allowed" : "pointer",
                    transition: "background 0.2s"
                }}
            >
                Step
            </button>

            {/* Reset Button */}
            <button
                onClick={onReset}
                disabled={isPlaying}
                style={{
                    backgroundColor: isPlaying ? "#1e3a5f" : "#0f3460",
                    color: isPlaying ? "#64748b" : "#ffffff",
                    border: "1px solid #0f3460",
                    borderRadius: "6px",
                    padding: "8px 18px",
                    fontSize: "14px",
                    cursor: isPlaying ? "not-allowed" : "pointer",
                    transition: "background 0.2s"
                }}
            >
                Reset
            </button>

            {/* Speed Slider */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginLeft: "auto" }}>
                <span style={{ color: "#94a3b8", fontSize: "13px" }}>Speed:</span>
                <input
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    value={speed}
                    onChange={e => onSpeedChange(Number(e.target.value))}
                    style={{ cursor: "pointer", accentColor: "#00b4d8", width: "100px" }}
                />
                <span style={{ color: "#ffffff", fontSize: "13px", minWidth: "24px" }}>{speed}x</span>
            </div>
        </div>
    );
}

export default ControlPanel;