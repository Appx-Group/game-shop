"use client";

import { useGameStore } from "../store";

const styles = {
    container: {
        position: "absolute" as const,
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "center",
        gap: "8px",
        pointerEvents: "none" as const,
        fontFamily: "'Roboto', sans-serif",
        zIndex: 10,
    },
    label: {
        fontSize: "24px",
        fontWeight: 700 as const,
        color: "#ff1744",
        textShadow: "0 2px 8px rgba(0,0,0,0.6)",
    },
    barBg: {
        width: "300px",
        height: "20px",
        borderRadius: "10px",
        background: "rgba(0,0,0,0.6)",
        overflow: "hidden" as const,
    },
    barFill: {
        height: "100%",
        borderRadius: "10px",
        background: "linear-gradient(90deg, #ff1744, #ff5252)",
        transition: "width 0.1s ease-out",
    },
};

export function BossHP() {
    const phase = useGameStore((s) => s.phase);
    const bossHP = useGameStore((s) => s.bossHP);
    const bossMaxHP = useGameStore((s) => s.bossMaxHP);

    if (phase !== "boss") return null;

    const percent = Math.max(0, (bossHP / bossMaxHP) * 100);

    return (
        <div style={styles.container}>
            <div style={styles.label}>BOSS FIGHT!</div>
            <div style={styles.barBg}>
                <div
                    style={{
                        ...styles.barFill,
                        width: `${percent}%`,
                    }}
                />
            </div>
            <div
                style={{
                    fontSize: "16px",
                    color: "#fff",
                    textShadow: "0 1px 4px rgba(0,0,0,0.6)",
                }}
            >
                {bossHP} / {bossMaxHP}
            </div>
        </div>
    );
}
