import type { LevelDef } from "../types";

export const levels: LevelDef[] = [
    // Level 1: Tutorial - easy gates only
    {
        startCount: 5,
        speed: 1,
        segments: [
            { type: "gates", z: 20, left: { op: "+", value: 5 }, right: { op: "+", value: 3 } },
            { type: "coins", z: 35, value: 10 },
            { type: "gates", z: 50, left: { op: "*", value: 2 }, right: { op: "+", value: 8 } },
            { type: "coins", z: 65, value: 15 },
            { type: "gates", z: 80, left: { op: "+", value: 10 }, right: { op: "*", value: 2 } },
        ],
        bossHP: 20,
        endRampMultipliers: [2, 3, 5],
    },
    // Level 2: Introduction to obstacles
    {
        startCount: 8,
        speed: 1,
        segments: [
            { type: "gates", z: 20, left: { op: "+", value: 8 }, right: { op: "*", value: 2 } },
            { type: "obstacle", z: 40, pattern: "center", loss: 3 },
            { type: "coins", z: 50, value: 10 },
            { type: "gates", z: 60, left: { op: "*", value: 2 }, right: { op: "+", value: 15 } },
            { type: "obstacle", z: 75, pattern: "left", loss: 5 },
            { type: "gates", z: 90, left: { op: "+", value: 10 }, right: { op: "*", value: 3 } },
        ],
        bossHP: 40,
        endRampMultipliers: [2, 3, 5],
    },
    // Level 3: Trickier choices
    {
        startCount: 10,
        speed: 1,
        segments: [
            { type: "gates", z: 20, left: { op: "*", value: 3 }, right: { op: "+", value: 20 } },
            { type: "obstacle", z: 35, pattern: "right", loss: 5 },
            { type: "coins", z: 45, value: 15 },
            { type: "gates", z: 55, left: { op: "-", value: 5 }, right: { op: "*", value: 2 } },
            { type: "obstacle", z: 70, pattern: "center", loss: 8 },
            { type: "gates", z: 85, left: { op: "*", value: 2 }, right: { op: "+", value: 25 } },
            { type: "coins", z: 95, value: 20 },
        ],
        bossHP: 60,
        endRampMultipliers: [2, 3, 5, 10],
    },
    // Level 4: Division gates appear
    {
        startCount: 12,
        speed: 1.1,
        segments: [
            { type: "gates", z: 20, left: { op: "*", value: 3 }, right: { op: "/", value: 2 } },
            { type: "coins", z: 30, value: 10 },
            { type: "obstacle", z: 40, pattern: "left", loss: 5 },
            { type: "gates", z: 55, left: { op: "+", value: 15 }, right: { op: "*", value: 2 } },
            { type: "obstacle", z: 65, pattern: "narrow", loss: 6 },
            { type: "gates", z: 80, left: { op: "*", value: 2 }, right: { op: "-", value: 10 } },
            { type: "gates", z: 95, left: { op: "+", value: 20 }, right: { op: "*", value: 3 } },
        ],
        bossHP: 80,
        endRampMultipliers: [2, 3, 5, 10],
    },
    // Level 5: More obstacles
    {
        startCount: 10,
        speed: 1.1,
        segments: [
            { type: "gates", z: 20, left: { op: "*", value: 2 }, right: { op: "+", value: 10 } },
            { type: "obstacle", z: 32, pattern: "center", loss: 5 },
            { type: "obstacle", z: 42, pattern: "right", loss: 4 },
            { type: "gates", z: 55, left: { op: "+", value: 20 }, right: { op: "*", value: 3 } },
            { type: "coins", z: 65, value: 20 },
            { type: "obstacle", z: 75, pattern: "left", loss: 8 },
            { type: "gates", z: 90, left: { op: "*", value: 2 }, right: { op: "+", value: 30 } },
            { type: "coins", z: 100, value: 25 },
        ],
        bossHP: 100,
        endRampMultipliers: [2, 3, 5, 10],
    },
    // Level 6: High-risk high-reward
    {
        startCount: 8,
        speed: 1.2,
        segments: [
            { type: "gates", z: 20, left: { op: "*", value: 5 }, right: { op: "+", value: 5 } },
            { type: "obstacle", z: 35, pattern: "narrow", loss: 10 },
            { type: "gates", z: 50, left: { op: "/", value: 3 }, right: { op: "*", value: 2 } },
            { type: "coins", z: 60, value: 25 },
            { type: "obstacle", z: 70, pattern: "center", loss: 10 },
            { type: "gates", z: 85, left: { op: "*", value: 3 }, right: { op: "-", value: 15 } },
            { type: "gates", z: 100, left: { op: "+", value: 50 }, right: { op: "*", value: 2 } },
        ],
        bossHP: 120,
        endRampMultipliers: [2, 3, 5, 10],
    },
    // Level 7: Dense obstacle course
    {
        startCount: 15,
        speed: 1.2,
        segments: [
            { type: "gates", z: 15, left: { op: "*", value: 2 }, right: { op: "+", value: 12 } },
            { type: "obstacle", z: 25, pattern: "left", loss: 5 },
            { type: "obstacle", z: 33, pattern: "right", loss: 5 },
            { type: "obstacle", z: 41, pattern: "center", loss: 8 },
            { type: "coins", z: 48, value: 20 },
            { type: "gates", z: 55, left: { op: "*", value: 3 }, right: { op: "+", value: 25 } },
            { type: "obstacle", z: 68, pattern: "narrow", loss: 10 },
            { type: "gates", z: 82, left: { op: "+", value: 30 }, right: { op: "*", value: 2 } },
            { type: "coins", z: 92, value: 30 },
        ],
        bossHP: 140,
        endRampMultipliers: [2, 3, 5, 10],
    },
    // Level 8: Multiplier madness
    {
        startCount: 5,
        speed: 1.3,
        segments: [
            { type: "gates", z: 20, left: { op: "*", value: 3 }, right: { op: "*", value: 2 } },
            { type: "gates", z: 35, left: { op: "*", value: 2 }, right: { op: "/", value: 2 } },
            { type: "obstacle", z: 48, pattern: "center", loss: 10 },
            { type: "coins", z: 55, value: 25 },
            { type: "gates", z: 65, left: { op: "*", value: 2 }, right: { op: "*", value: 3 } },
            { type: "obstacle", z: 78, pattern: "narrow", loss: 15 },
            { type: "gates", z: 90, left: { op: "+", value: 50 }, right: { op: "*", value: 2 } },
        ],
        bossHP: 160,
        endRampMultipliers: [2, 3, 5, 10],
    },
    // Level 9: Gauntlet
    {
        startCount: 12,
        speed: 1.3,
        segments: [
            { type: "gates", z: 15, left: { op: "+", value: 10 }, right: { op: "*", value: 2 } },
            { type: "obstacle", z: 25, pattern: "left", loss: 8 },
            { type: "gates", z: 35, left: { op: "*", value: 2 }, right: { op: "-", value: 5 } },
            { type: "obstacle", z: 45, pattern: "right", loss: 8 },
            { type: "coins", z: 52, value: 20 },
            { type: "gates", z: 60, left: { op: "+", value: 20 }, right: { op: "*", value: 3 } },
            { type: "obstacle", z: 72, pattern: "center", loss: 12 },
            { type: "obstacle", z: 82, pattern: "narrow", loss: 10 },
            { type: "gates", z: 95, left: { op: "*", value: 2 }, right: { op: "+", value: 40 } },
            { type: "coins", z: 105, value: 35 },
        ],
        bossHP: 180,
        endRampMultipliers: [2, 3, 5, 10],
    },
    // Level 10: The Final Challenge
    {
        startCount: 10,
        speed: 1.4,
        segments: [
            { type: "gates", z: 15, left: { op: "*", value: 3 }, right: { op: "+", value: 15 } },
            { type: "obstacle", z: 25, pattern: "center", loss: 10 },
            { type: "gates", z: 35, left: { op: "/", value: 2 }, right: { op: "*", value: 2 } },
            { type: "obstacle", z: 45, pattern: "narrow", loss: 12 },
            { type: "coins", z: 52, value: 30 },
            { type: "gates", z: 60, left: { op: "*", value: 3 }, right: { op: "-", value: 20 } },
            { type: "obstacle", z: 70, pattern: "left", loss: 10 },
            { type: "obstacle", z: 78, pattern: "right", loss: 10 },
            { type: "gates", z: 88, left: { op: "+", value: 50 }, right: { op: "*", value: 2 } },
            { type: "obstacle", z: 100, pattern: "center", loss: 15 },
            { type: "gates", z: 112, left: { op: "*", value: 3 }, right: { op: "*", value: 2 } },
            { type: "coins", z: 120, value: 50 },
        ],
        bossHP: 250,
        endRampMultipliers: [2, 3, 5, 10],
    },
];
