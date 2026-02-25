"use client";

import { useGameStore } from "../store";

const styles = {
    container: {
        position: "absolute" as const,
        top: 0,
        left: 0,
        right: 0,
        padding: "16px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        pointerEvents: "none" as const,
        fontFamily: "'Roboto', sans-serif",
        zIndex: 10,
    },
    crowdCount: {
        background: "rgba(0,0,0,0.6)",
        borderRadius: "12px",
        padding: "8px 16px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
    },
    countNumber: {
        fontSize: "28px",
        fontWeight: 700 as const,
        color: "#4fc3f7",
    },
    countLabel: {
        fontSize: "12px",
        color: "#aaa",
        textTransform: "uppercase" as const,
    },
    rightPanel: {
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "flex-end",
        gap: "8px",
    },
    coins: {
        background: "rgba(0,0,0,0.6)",
        borderRadius: "12px",
        padding: "8px 16px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
    },
    coinIcon: {
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        background: "#ffd700",
        display: "inline-block",
    },
    coinNumber: {
        fontSize: "18px",
        fontWeight: 700 as const,
        color: "#ffd700",
    },
    level: {
        background: "rgba(0,0,0,0.6)",
        borderRadius: "12px",
        padding: "6px 14px",
        fontSize: "14px",
        color: "#fff",
    },
};

export function HUD() {
    const crowdCount = useGameStore((s) => s.crowdCount);
    const coins = useGameStore((s) => s.coins);
    const runCoins = useGameStore((s) => s.runCoins);
    const currentLevel = useGameStore((s) => s.currentLevel);
    const phase = useGameStore((s) => s.phase);

    if (phase !== "playing" && phase !== "boss") return null;

    return (
        <div style={styles.container}>
            <div style={styles.crowdCount}>
                <div>
                    <div style={styles.countNumber}>{crowdCount}</div>
                    <div style={styles.countLabel}>Crowd</div>
                </div>
            </div>

            <div style={styles.rightPanel}>
                <div style={styles.coins}>
                    <div style={styles.coinIcon} />
                    <span style={styles.coinNumber}>
                        {coins + runCoins}
                    </span>
                </div>
                <div style={styles.level}>
                    Level {currentLevel + 1}
                </div>
            </div>
        </div>
    );
}
