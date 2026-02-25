"use client";

import { useGameStore } from "../store";
import { useEffect } from "react";

const styles = {
    container: {
        position: "absolute" as const,
        inset: 0,
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(ellipse at center, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%)",
        fontFamily: "'Roboto', sans-serif",
        zIndex: 20,
    },
    title: {
        fontSize: "48px",
        fontWeight: 700 as const,
        color: "#ffffff",
        textShadow: "0 4px 12px rgba(0,0,0,0.5)",
        marginBottom: "8px",
        textAlign: "center" as const,
    },
    subtitle: {
        fontSize: "16px",
        color: "#aaa",
        marginBottom: "48px",
    },
    playButton: {
        background: "linear-gradient(135deg, #4caf50, #2e7d32)",
        border: "none",
        borderRadius: "16px",
        padding: "18px 64px",
        fontSize: "24px",
        fontWeight: 700 as const,
        color: "#fff",
        cursor: "pointer",
        boxShadow: "0 6px 24px rgba(76,175,80,0.4)",
        transition: "transform 0.15s",
        marginBottom: "24px",
    },
    coins: {
        fontSize: "18px",
        color: "#ffd700",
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
    shopLink: {
        marginTop: "16px",
        fontSize: "16px",
        color: "#81c784",
        background: "none",
        border: "1px solid #81c784",
        borderRadius: "8px",
        padding: "10px 32px",
        cursor: "pointer",
    },
};

export function MainMenu() {
    const phase = useGameStore((s) => s.phase);
    const coins = useGameStore((s) => s.coins);
    const currentLevel = useGameStore((s) => s.currentLevel);
    const startLevel = useGameStore((s) => s.startLevel);
    const goToShop = useGameStore((s) => s.goToShop);
    const loadSave = useGameStore((s) => s.loadSave);

    useEffect(() => {
        loadSave();
    }, [loadSave]);

    if (phase !== "menu") return null;

    return (
        <div style={styles.container}>
            <div style={styles.title}>CROWD RUNNER</div>
            <div style={styles.subtitle}>Level {currentLevel + 1}</div>

            <button
                style={styles.playButton}
                onClick={startLevel}
                onMouseOver={(e) => {
                    (e.target as HTMLElement).style.transform = "scale(1.05)";
                }}
                onMouseOut={(e) => {
                    (e.target as HTMLElement).style.transform = "scale(1)";
                }}
            >
                TAP TO START
            </button>

            <div style={styles.coins}>
                <span style={styles.coinDot} />
                <span>{coins} coins</span>
            </div>

            <button
                style={styles.shopLink}
                onClick={goToShop}
            >
                Upgrade Shop
            </button>
        </div>
    );
}
