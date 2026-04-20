import { useState } from "react";

function ArrayInput({ onArraySubmit }) {
    const [manualInput, setManualInput] = useState("");
    const [randomSize, setRandomSize] = useState(10);
    const [randomMin, setRandomMin] = useState(1);
    const [randomMax, setRandomMax] = useState(100);
    const [error, setError] = useState("");
    const [mode, setMode] = useState("manual");

    const handleManualSubmit = () => {
        const parsed = manualInput
            .trim()
            .split(/[\s,]+/)
            .map(Number);

        if (parsed.some(isNaN)) {
            setError("Please enter valid integers only.");
            return;
        }
        if (parsed.length < 2) {
            setError("Please enter at least 2 elements.");
            return;
        }
        if (parsed.length > 50) {
            setError("Maximum 50 elements allowed.");
            return;
        }

        setError("");
        onArraySubmit(parsed);
    };

    const handleRandomSubmit = () => {
        if (randomMin >= randomMax) {
            setError("Minimum value must be less than maximum.");
            return;
        }
        if (randomSize < 2 || randomSize > 50) {
            setError("Size must be between 2 and 50.");
            return;
        }

        const arr = Array.from({ length: randomSize }, () =>
            Math.floor(Math.random() * (randomMax - randomMin + 1)) + randomMin
        );

        setError("");
        onArraySubmit(arr);
    };

    const inputStyle = {
        backgroundColor: "#0f3460",
        color: "#ffffff",
        border: "1px solid #00b4d8",
        borderRadius: "6px",
        padding: "8px 12px",
        fontSize: "14px",
        outline: "none",
        width: "100%"
    };

    const tabStyle = (active) => ({
        backgroundColor: active ? "#00b4d8" : "#0f3460",
        color: active ? "#000000" : "#94a3b8",
        border: "none",
        borderRadius: "6px",
        padding: "8px 20px",
        fontSize: "14px",
        cursor: "pointer",
        fontWeight: active ? "600" : "normal",
        transition: "background 0.2s"
    });

    return (
        <div style={{
            backgroundColor: "#16213e",
            border: "1px solid #0f3460",
            borderRadius: "10px",
            padding: "16px"
        }}>
            {/* Tabs */}
            <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
                <button style={tabStyle(mode === "manual")} onClick={() => setMode("manual")}>
                    Manual Input
                </button>
                <button style={tabStyle(mode === "random")} onClick={() => setMode("random")}>
                    Random Generate
                </button>
            </div>

            {/* Manual Input */}
            {mode === "manual" && (
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <input
                        type="text"
                        placeholder="e.g. 12 6 44 9 82 39 56 1 90 77"
                        value={manualInput}
                        onChange={e => setManualInput(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && handleManualSubmit()}
                        style={{ ...inputStyle, flex: 1 }}
                    />
                    <button
                        onClick={handleManualSubmit}
                        style={{
                            backgroundColor: "#00b4d8",
                            color: "#000000",
                            border: "none",
                            borderRadius: "6px",
                            padding: "8px 20px",
                            fontSize: "14px",
                            cursor: "pointer",
                            fontWeight: "600",
                            whiteSpace: "nowrap"
                        }}
                    >
                        Create Array
                    </button>
                </div>
            )}

            {/* Random Input */}
            {mode === "random" && (
                <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <label style={{ color: "#94a3b8", fontSize: "12px" }}>Size</label>
                        <input
                            type="number"
                            value={randomSize}
                            onChange={e => setRandomSize(Number(e.target.value))}
                            style={{ ...inputStyle, width: "80px" }}
                        />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <label style={{ color: "#94a3b8", fontSize: "12px" }}>Min</label>
                        <input
                            type="number"
                            value={randomMin}
                            onChange={e => setRandomMin(Number(e.target.value))}
                            style={{ ...inputStyle, width: "80px" }}
                        />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <label style={{ color: "#94a3b8", fontSize: "12px" }}>Max</label>
                        <input
                            type="number"
                            value={randomMax}
                            onChange={e => setRandomMax(Number(e.target.value))}
                            style={{ ...inputStyle, width: "80px" }}
                        />
                    </div>
                    <button
                        onClick={handleRandomSubmit}
                        style={{
                            backgroundColor: "#00b4d8",
                            color: "#000000",
                            border: "none",
                            borderRadius: "6px",
                            padding: "8px 20px",
                            fontSize: "14px",
                            cursor: "pointer",
                            fontWeight: "600",
                            alignSelf: "flex-end",
                            marginBottom: "0px"
                        }}
                    >
                        Generate
                    </button>
                </div>
            )}

            {/* Error */}
            {error && (
                <p style={{ color: "#f87171", fontSize: "13px", marginTop: "10px" }}>
                    {error}
                </p>
            )}
        </div>
    );
}

export default ArrayInput;