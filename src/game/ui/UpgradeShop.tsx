"use client";

import { useGameStore } from "../store";
import { UPGRADE_COSTS, UPGRADE_VALUES } from "../constants";
import type { Upgrades } from "../types";

const UPGRADE_INFO: Record<
    keyof Upgrades,
    { label: string; description: string; icon: string }
> = {
    startCount: {
        label: "Starting Crowd",
        description: "More units at start",
        icon: "👥",
    },
    speed: {
        label: "Speed",
        description: "Run faster",
        icon: "⚡",
    },
    damage: {
        label: "Damage",
        description: "Deal more boss damage",
        icon: "💥",
    },
    income: {
        label: "Income",
        description: "Earn more coins",
        icon: "💰",
    },
};

const styles = {
    container: {
        position: "absolute" as const,
        inset: 0,
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.85)",
        fontFamily: "'Roboto', sans-serif",
        zIndex: 20,
        padding: "20px",
    },
    title: {
        fontSize: "36px",
        fontWeight: 700 as const,
        color: "#ffd700",
        marginBottom: "8px",
    },
    coins: {
        fontSize: "20px",
        color: "#ffd700",
        marginBottom: "32px",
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
    grid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "16px",
        maxWidth: "440px",
        width: "100%",
        marginBottom: "32px",
    },
    card: {
        background: "rgba(255,255,255,0.08)",
        borderRadius: "12px",
        padding: "16px",
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "center",
        gap: "8px",
    },
    cardIcon: {
        fontSize: "28px",
    },
    cardLabel: {
        fontSize: "14px",
        fontWeight: 700 as const,
        color: "#fff",
    },
    cardDesc: {
        fontSize: "11px",
        color: "#aaa",
    },
    cardLevel: {
        fontSize: "12px",
        color: "#81c784",
    },
    buyButton: {
        background: "linear-gradient(135deg, #ffd700, #ff8f00)",
        border: "none",
        borderRadius: "8px",
        padding: "8px 20px",
        fontSize: "14px",
        fontWeight: 700 as const,
        color: "#000",
        cursor: "pointer",
        width: "100%",
    },
    maxedButton: {
        background: "#444",
        border: "none",
        borderRadius: "8px",
        padding: "8px 20px",
        fontSize: "14px",
        fontWeight: 700 as const,
        color: "#888",
        cursor: "default",
        width: "100%",
    },
    disabledButton: {
        background: "#555",
        border: "none",
        borderRadius: "8px",
        padding: "8px 20px",
        fontSize: "14px",
        fontWeight: 700 as const,
        color: "#999",
        cursor: "not-allowed",
        width: "100%",
    },
    backButton: {
        background: "transparent",
        border: "2px solid #aaa",
        borderRadius: "12px",
        padding: "12px 40px",
        fontSize: "18px",
        fontWeight: 700 as const,
        color: "#fff",
        cursor: "pointer",
    },
};

export function UpgradeShop() {
    const phase = useGameStore((s) => s.phase);
    const coins = useGameStore((s) => s.coins);
    const upgrades = useGameStore((s) => s.upgrades);
    const buyUpgrade = useGameStore((s) => s.buyUpgrade);
    const goToMenu = useGameStore((s) => s.goToMenu);

    if (phase !== "shop") return null;

    const upgradeKeys = Object.keys(UPGRADE_INFO) as Array<keyof Upgrades>;

    return (
        <div style={styles.container}>
            <div style={styles.title}>UPGRADES</div>
            <div style={styles.coins}>
                <span style={styles.coinDot} />
                <span>{coins} coins</span>
            </div>

            <div style={styles.grid}>
                {upgradeKeys.map((key) => {
                    const info = UPGRADE_INFO[key];
                    const level = upgrades[key];
                    const costs = UPGRADE_COSTS[key];
                    const values = UPGRADE_VALUES[key];
                    const isMaxed = level >= costs.length;
                    const cost = isMaxed ? 0 : costs[level];
                    const canAfford = coins >= cost;
                    const currentValue = values[level];
                    const nextValue = isMaxed ? currentValue : values[level + 1];

                    return (
                        <div key={key} style={styles.card}>
                            <span style={styles.cardIcon}>{info.icon}</span>
                            <span style={styles.cardLabel}>{info.label}</span>
                            <span style={styles.cardDesc}>
                                {info.description}
                            </span>
                            <span style={styles.cardLevel}>
                                Lv.{level} → {isMaxed ? "MAX" : `Lv.${level + 1}`}
                            </span>
                            <span style={{ fontSize: "11px", color: "#ccc" }}>
                                {currentValue} → {isMaxed ? "MAX" : nextValue}
                            </span>
                            {isMaxed ? (
                                <button style={styles.maxedButton}>
                                    MAXED
                                </button>
                            ) : (
                                <button
                                    style={
                                        canAfford
                                            ? styles.buyButton
                                            : styles.disabledButton
                                    }
                                    onClick={() =>
                                        canAfford && buyUpgrade(key)
                                    }
                                >
                                    {cost} coins
                                </button>
                            )}
                        </div>
                    );
                })}
            </div>

            <button style={styles.backButton} onClick={goToMenu}>
                BACK TO MENU
            </button>
        </div>
    );
}
