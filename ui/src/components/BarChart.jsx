function BarChart({ array, comparing, swapping, sorted }) {
    if (!array || array.length === 0) return null;

    const maxVal = Math.max(...array);

    const getBarColor = (index) => {
        if (sorted && sorted[index]) return "#4ade80";
        if (swapping && swapping.includes(index)) return "#f87171";
        if (comparing && comparing.includes(index)) return "#facc15";
        return "#00b4d8";
    };

    return (
        <div style={{
            backgroundColor: "#16213e",
            border: "1px solid #0f3460",
            borderRadius: "10px",
            padding: "20px",
            marginTop: "16px"
        }}>
            <div style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                gap: "4px",
                height: "300px",
                padding: "10px 10px 0 10px"
            }}>
                {array.map((val, idx) => (
                    <div key={idx} style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        flex: 1,
                        maxWidth: "60px",
                        height: "100%"
                    }}>
                        <div style={{
                            fontSize: "11px",
                            color: "#94a3b8",
                            marginBottom: "4px"
                        }}>
                            {val}
                        </div>
                        <div style={{
                            width: "100%",
                            height: `${(val / maxVal) * 100}%`,
                            backgroundColor: getBarColor(idx),
                            borderRadius: "4px 4px 0 0",
                            transition: "height 0.1s ease, background-color 0.1s ease",
                            minHeight: "4px"
                        }} />
                    </div>
                ))}
            </div>

            <div style={{
                display: "flex",
                justifyContent: "center",
                gap: "20px",
                marginTop: "16px",
                fontSize: "12px"
            }}>
                {[
                    { color: "#00b4d8", label: "Unsorted" },
                    { color: "#facc15", label: "Comparing" },
                    { color: "#f87171", label: "Swapping" },
                    { color: "#4ade80", label: "Sorted" },
                ].map(({ color, label }) => (
                    <div key={label} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <div style={{
                            width: "12px",
                            height: "12px",
                            borderRadius: "2px",
                            backgroundColor: color
                        }} />
                        <span style={{ color: "#94a3b8" }}>{label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default BarChart;