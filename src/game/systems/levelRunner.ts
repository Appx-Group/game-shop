import { useGameStore } from "../store";
import { UPGRADE_VALUES, BASE_SPEED } from "../constants";
import { processSegments } from "./collisionSystem";
import type { CrowdData } from "./crowdSystem";
import { setCrowdCount } from "./crowdSystem";
import type { GateSegment } from "../types";

export function getLevelSpeed(): number {
    const state = useGameStore.getState();
    const speedBonus = UPGRADE_VALUES.speed[state.upgrades.speed];
    return BASE_SPEED + speedBonus;
}

export function getBossZ(): number {
    const state = useGameStore.getState();
    const segments = state.levelSegments;
    if (segments.length === 0) return 100;
    return Math.max(...segments.map((s) => s.z)) + 20;
}

export function getEndRampZ(): number {
    return getBossZ() + 15;
}

export function updateLevelRunner(
    dt: number,
    crowdData: CrowdData,
    prevCrowdZ: number
) {
    const state = useGameStore.getState();
    if (state.phase !== "playing") return;

    const speed = getLevelSpeed();
    const newZ = state.crowdZ + speed * dt;
    const crowdX = state.crowdX;

    useGameStore.setState({ crowdZ: newZ });

    // Process segment collisions
    const { gateResults, obstacleHits, coinCollects } = processSegments(
        state.levelSegments,
        prevCrowdZ,
        newZ,
        crowdX
    );

    // Apply gate effects
    for (const result of gateResults) {
        const gate = state.levelSegments[result.index] as GateSegment;
        const effect = result.side === "left" ? gate.left : gate.right;
        useGameStore.getState().applyGate(effect.op, effect.value);
        useGameStore.getState().markSegmentPassed(result.index);
        setCrowdCount(crowdData, useGameStore.getState().crowdCount);
    }

    // Apply obstacle hits
    for (const idx of obstacleHits) {
        const obstacle = state.levelSegments[idx];
        if (obstacle.type === "obstacle") {
            useGameStore.getState().hitObstacle(obstacle.loss);
            useGameStore.getState().markSegmentPassed(idx);
            setCrowdCount(crowdData, useGameStore.getState().crowdCount);
        }
    }

    // Collect coins
    for (const idx of coinCollects) {
        const coin = state.levelSegments[idx];
        if (coin.type === "coins") {
            useGameStore.getState().collectCoins(coin.value);
            useGameStore.getState().markSegmentPassed(idx);
        }
    }

    // Check if reached boss
    const bossZ = getBossZ();
    if (newZ >= bossZ && state.phase === "playing") {
        useGameStore.setState({ phase: "boss" });
    }

    // Check game over
    if (useGameStore.getState().crowdCount <= 0) {
        useGameStore.getState().endLevel(false);
    }
}
