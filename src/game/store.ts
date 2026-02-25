import { create } from "zustand";
import { MAX_UNITS, UPGRADE_COSTS, UPGRADE_VALUES } from "./constants";
import { levels } from "./levels/levels";
import type { GamePhase, Segment, Upgrades } from "./types";

interface GameState {
    phase: GamePhase;
    crowdCount: number;
    currentLevel: number;
    crowdZ: number;
    crowdX: number;
    lateralInput: number;
    coins: number;
    runCoins: number;
    bossHP: number;
    bossMaxHP: number;
    bossDefeated: boolean;
    levelSegments: Segment[];
    upgrades: Upgrades;
    gameOver: boolean;
    levelWon: boolean;
    endRampMultiplier: number;
    endRampStep: number;
    levelLength: number;
    time: number;

    setPhase: (phase: GamePhase) => void;
    setCrowdCount: (count: number) => void;
    setCrowdZ: (z: number) => void;
    setCrowdX: (x: number) => void;
    setLateralInput: (x: number) => void;
    setTime: (t: number) => void;
    startLevel: () => void;
    applyGate: (op: string, value: number) => void;
    hitObstacle: (loss: number) => void;
    collectCoins: (value: number) => void;
    damageBoss: (amount: number) => void;
    endLevel: (won: boolean) => void;
    applyEndRampMultiplier: (mult: number) => void;
    buyUpgrade: (key: keyof Upgrades) => void;
    goToShop: () => void;
    goToMenu: () => void;
    markSegmentPassed: (index: number) => void;
    loadSave: () => void;
}

function loadFromStorage(): {
    coins: number;
    upgrades: Upgrades;
    currentLevel: number;
} {
    if (typeof window === "undefined") {
        return {
            coins: 0,
            upgrades: { startCount: 0, speed: 0, damage: 0, income: 0 },
            currentLevel: 0,
        };
    }
    try {
        const saved = localStorage.getItem("crowdRunnerSave");
        if (saved) {
            return JSON.parse(saved);
        }
    } catch {
        // ignore
    }
    return {
        coins: 0,
        upgrades: { startCount: 0, speed: 0, damage: 0, income: 0 },
        currentLevel: 0,
    };
}

function saveToStorage(state: {
    coins: number;
    upgrades: Upgrades;
    currentLevel: number;
}) {
    if (typeof window === "undefined") return;
    try {
        localStorage.setItem("crowdRunnerSave", JSON.stringify(state));
    } catch {
        // ignore
    }
}

export const useGameStore = create<GameState>((set, get) => ({
    phase: "menu",
    crowdCount: 5,
    currentLevel: 0,
    crowdZ: 0,
    crowdX: 0,
    lateralInput: 0,
    coins: 0,
    runCoins: 0,
    bossHP: 0,
    bossMaxHP: 0,
    bossDefeated: false,
    levelSegments: [],
    upgrades: { startCount: 0, speed: 0, damage: 0, income: 0 },
    gameOver: false,
    levelWon: false,
    endRampMultiplier: 1,
    endRampStep: -1,
    levelLength: 100,
    time: 0,

    setPhase: (phase) => set({ phase }),
    setCrowdCount: (count) =>
        set({ crowdCount: Math.min(Math.max(0, Math.round(count)), MAX_UNITS) }),
    setCrowdZ: (z) => set({ crowdZ: z }),
    setCrowdX: (x) => set({ crowdX: x }),
    setLateralInput: (x) => set({ lateralInput: x }),
    setTime: (t) => set({ time: t }),

    startLevel: () => {
        const state = get();
        const levelIndex = state.currentLevel % levels.length;
        const level = levels[levelIndex];
        const startCount =
            level.startCount +
            UPGRADE_VALUES.startCount[state.upgrades.startCount];
        const segments = level.segments.map((s) => ({ ...s, passed: false, collected: false }));
        const maxSegZ = segments.length > 0 ? Math.max(...segments.map((s) => s.z)) : 80;
        const levelLen = maxSegZ + 35; // segments + boss offset + ramp
        set({
            phase: "countdown",
            crowdCount: Math.min(startCount, MAX_UNITS),
            crowdZ: 0,
            crowdX: 0,
            lateralInput: 0,
            runCoins: 0,
            bossHP: level.bossHP,
            bossMaxHP: level.bossHP,
            bossDefeated: false,
            levelSegments: segments,
            gameOver: false,
            levelWon: false,
            endRampMultiplier: 1,
            endRampStep: -1,
            levelLength: levelLen,
            time: 0,
        });
    },

    applyGate: (op, value) => {
        const state = get();
        let newCount = state.crowdCount;
        switch (op) {
            case "+":
                newCount = state.crowdCount + value;
                break;
            case "-":
                newCount = state.crowdCount - value;
                break;
            case "*":
                newCount = Math.round(state.crowdCount * value);
                break;
            case "/":
                newCount = Math.round(state.crowdCount / value);
                break;
        }
        newCount = Math.min(Math.max(1, newCount), MAX_UNITS);
        set({ crowdCount: newCount });
        if (newCount <= 0) {
            set({ phase: "results", gameOver: true, levelWon: false });
        }
    },

    hitObstacle: (loss) => {
        const state = get();
        const newCount = Math.max(0, state.crowdCount - loss);
        set({ crowdCount: newCount });
        if (newCount <= 0) {
            set({ phase: "results", gameOver: true, levelWon: false });
        }
    },

    collectCoins: (value) => {
        const state = get();
        const incomeMultiplier =
            UPGRADE_VALUES.income[state.upgrades.income];
        const earned = Math.round(value * incomeMultiplier);
        set({ runCoins: state.runCoins + earned });
    },

    damageBoss: (amount) => {
        const state = get();
        const damageMultiplier =
            UPGRADE_VALUES.damage[state.upgrades.damage];
        const damage = Math.round(amount * damageMultiplier);
        const newHP = Math.max(0, state.bossHP - damage);
        const newCount = Math.max(0, state.crowdCount - amount);
        set({ bossHP: newHP, crowdCount: newCount });
        if (newHP <= 0) {
            set({ bossDefeated: true });
        }
        if (newCount <= 0 && newHP > 0) {
            set({ phase: "results", gameOver: true, levelWon: false });
        }
    },

    endLevel: (won) => {
        const state = get();
        const totalCoins = state.coins + Math.round(state.runCoins * state.endRampMultiplier);
        const newLevel = won ? state.currentLevel + 1 : state.currentLevel;
        set({
            phase: "results",
            levelWon: won,
            gameOver: !won,
            coins: totalCoins,
            currentLevel: newLevel,
        });
        saveToStorage({
            coins: totalCoins,
            upgrades: state.upgrades,
            currentLevel: newLevel,
        });
    },

    applyEndRampMultiplier: (mult) => {
        set({ endRampMultiplier: mult });
    },

    buyUpgrade: (key) => {
        const state = get();
        const level = state.upgrades[key];
        const costs = UPGRADE_COSTS[key];
        if (level >= costs.length) return;
        const cost = costs[level];
        if (state.coins < cost) return;
        const newUpgrades = { ...state.upgrades, [key]: level + 1 };
        const newCoins = state.coins - cost;
        set({ upgrades: newUpgrades, coins: newCoins });
        saveToStorage({
            coins: newCoins,
            upgrades: newUpgrades,
            currentLevel: state.currentLevel,
        });
    },

    goToShop: () => set({ phase: "shop" }),
    goToMenu: () => set({ phase: "menu" }),

    markSegmentPassed: (index) => {
        const state = get();
        const segments = [...state.levelSegments];
        const seg = segments[index];
        if (seg) {
            if (seg.type === "gates") {
                segments[index] = { ...seg, passed: true };
            } else if (seg.type === "obstacle") {
                segments[index] = { ...seg, passed: true };
            } else if (seg.type === "coins") {
                segments[index] = { ...seg, collected: true };
            }
            set({ levelSegments: segments });
        }
    },

    loadSave: () => {
        const saved = loadFromStorage();
        set({
            coins: saved.coins,
            upgrades: saved.upgrades,
            currentLevel: saved.currentLevel,
        });
    },
}));
