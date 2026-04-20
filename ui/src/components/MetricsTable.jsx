function MetricsTable({ results }) {
    if (!results || results.length === 0) return null;

    const minComparisons = Math.min(...results.map(r => r.comparisons));
    const minSwaps = Math.min(...results.map(r => r.swaps));
    const minTime = Math.min(...results.map(r => r.durationMs));

    return (
        <div style={{
            backgroundColor: "#16213e",
            border: "1px solid #0f3460",
            borderRadius: "10px",
            padding: "16px",
            marginTop: "16px",
            overflowX: "auto"
        }}>
            <h3 style={{ color: "#00b4d8", marginBottom: "12px" }}>
                Algorithm Comparison
            </h3>
            <table style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "14px"
            }}>
                <thead>
                    <tr style={{ borderBottom: "1px solid #0f3460" }}>
                        {["Algorithm", "Comparisons", "Swaps", "Time (ms)"].map(h => (
                            <th key={h} style={{
                                padding: "10px 14px",
                                textAlign: "left",
                                color: "#94a3b8",
                                fontWeight: "600"
                            }}>
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {results.map((r, i) => (
                        <tr key={i} style={{
                            borderBottom: "1px solid #0f3460",
                            transition: "background 0.2s"
                        }}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = "#0f3460"}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
                        >
                            <td style={{ padding: "10px 14px", color: "#e2e8f0", fontWeight: "500" }}>
                                {r.algorithmName}
                            </td>
                            <td style={{
                                padding: "10px 14px",
                                color: r.comparisons === minComparisons ? "#4ade80" : "#e2e8f0",
                                fontWeight: r.comparisons === minComparisons ? "bold" : "normal"
                            }}>
                                {r.comparisons === minComparisons ? "🏆 " : ""}{r.comparisons}
                            </td>
                            <td style={{
                                padding: "10px 14px",
                                color: r.swaps === minSwaps ? "#4ade80" : "#e2e8f0",
                                fontWeight: r.swaps === minSwaps ? "bold" : "normal"
                            }}>
                                {r.swaps === minSwaps ? "🏆 " : ""}{r.swaps}
                            </td>
                            <td style={{
                                padding: "10px 14px",
                                color: r.durationMs === minTime ? "#4ade80" : "#e2e8f0",
                                fontWeight: r.durationMs === minTime ? "bold" : "normal"
                            }}>
                                {r.durationMs === minTime ? "🏆 " : ""}{r.durationMs.toFixed(4)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default MetricsTable;