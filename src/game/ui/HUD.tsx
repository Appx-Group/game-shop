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
    const crowdZ = useGameStore((s) => s.crowdZ);
    const levelLength = useGameStore((s) => s.levelLength);

    if (phase !== "playing" && phase !== "boss" && phase !== "countdown" && phase !== "endRamp") return null;

    const progress = Math.min(1, Math.max(0, crowdZ / levelLength));

    return (
        <>
            {/* Progress bar at top */}
            <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "6px",
                background: "rgba(0,0,0,0.4)",
                zIndex: 10,
                pointerEvents: "none",
            }}>
                <div style={{
                    height: "100%",
                    width: `${progress * 100}%`,
                    background: "linear-gradient(90deg, #4caf50, #81c784)",
                    transition: "width 0.1s linear",
                    borderRadius: "0 3px 3px 0",
                    boxShadow: "0 0 8px rgba(76,175,80,0.6)",
                }} />
                {/* Boss marker */}
                <div style={{
                    position: "absolute",
                    top: "-3px",
                    left: "85%",
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: "#f44336",
                    border: "2px solid #fff",
                    transform: "translateX(-50%)",
                }} />
            </div>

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
        </>
    );
}
