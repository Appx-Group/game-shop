"use client";

import { useGameStore } from "../store";

const styles = {
    container: {
        position: "absolute" as const,
        inset: 0,
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.75)",
        fontFamily: "'Roboto', sans-serif",
        zIndex: 20,
    },
    title: {
        fontSize: "40px",
        fontWeight: 700 as const,
        marginBottom: "16px",
        textAlign: "center" as const,
    },
    won: {
        color: "#4caf50",
    },
    lost: {
        color: "#f44336",
    },
    stats: {
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "center",
        gap: "12px",
        marginBottom: "32px",
    },
    statRow: {
        fontSize: "20px",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        gap: "8px",
    },
    coinDot: {
        width: "16px",
        height: "16px",
        borderRadius: "50%",
        background: "#ffd700",
        display: "inline-block",
    },
    coinsEarned: {
        color: "#ffd700",
        fontWeight: 700 as const,
        fontSize: "28px",
    },
    buttonRow: {
        display: "flex",
        gap: "16px",
        flexWrap: "wrap" as const,
        justifyContent: "center",
    },
    continueButton: {
        background: "linear-gradient(135deg, #4caf50, #2e7d32)",
        border: "none",
        borderRadius: "12px",
        padding: "14px 40px",
        fontSize: "18px",
        fontWeight: 700 as const,
        color: "#fff",
        cursor: "pointer",
        boxShadow: "0 4px 16px rgba(76,175,80,0.4)",
    },
    shopButton: {
        background: "transparent",
        border: "2px solid #ffd700",
        borderRadius: "12px",
        padding: "14px 40px",
        fontSize: "18px",
        fontWeight: 700 as const,
        color: "#ffd700",
        cursor: "pointer",
    },
    menuButton: {
        background: "transparent",
        border: "2px solid #aaa",
        borderRadius: "12px",
        padding: "14px 40px",
        fontSize: "18px",
        fontWeight: 700 as const,
        color: "#aaa",
        cursor: "pointer",
    },
};

export function Results() {
    const phase = useGameStore((s) => s.phase);
    const levelWon = useGameStore((s) => s.levelWon);
    const runCoins = useGameStore((s) => s.runCoins);
    const endRampMultiplier = useGameStore((s) => s.endRampMultiplier);
    const startLevel = useGameStore((s) => s.startLevel);
    const goToShop = useGameStore((s) => s.goToShop);
    const goToMenu = useGameStore((s) => s.goToMenu);

    if (phase !== "results") return null;

    const totalEarned = Math.round(runCoins * endRampMultiplier);

    return (
        <div style={styles.container}>
            <div
                style={{
                    ...styles.title,
                    ...(levelWon ? styles.won : styles.lost),
                }}
            >
                {levelWon ? "LEVEL COMPLETE!" : "GAME OVER"}
            </div>

            <div style={styles.stats}>
                <div style={styles.statRow}>
                    <span style={styles.coinDot} />
                    <span style={styles.coinsEarned}>
                        +{totalEarned} coins
                    </span>
                </div>
                {endRampMultiplier > 1 && (
                    <div style={{ ...styles.statRow, color: "#aaa", fontSize: "14px" }}>
                        (x{endRampMultiplier} end ramp bonus!)
                    </div>
                )}
            </div>

            <div style={styles.buttonRow}>
                <button
                    style={styles.continueButton}
                    onClick={levelWon ? startLevel : startLevel}
                >
                    {levelWon ? "NEXT LEVEL" : "RETRY"}
                </button>
                <button
                    style={styles.shopButton}
                    onClick={goToShop}
                >
                    UPGRADE
                </button>
                <button
                    style={styles.menuButton}
                    onClick={goToMenu}
                >
                    MENU
                </button>
            </div>
        </div>
    );
}
