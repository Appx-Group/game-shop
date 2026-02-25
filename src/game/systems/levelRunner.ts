import { useGameStore } from "../store";
import { UPGRADE_VALUES, BASE_SPEED, END_RAMP_SPEED, END_RAMP_TIMEOUT, END_RAMP_STEP_DEPTH } from "../constants";
import { processSegments, checkEndRampStep } from "./collisionSystem";
import type { CrowdData } from "./crowdSystem";
import { setCrowdCount } from "./crowdSystem";
import type { GateSegment } from "../types";
import { particlePool } from "../components/Particles";
import { triggerShake } from "../components/GameCamera";
import { levels } from "../levels/levels";
import { addFloatingText } from "../ui/FloatingText";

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

let endRampTimer = 0;

export function updateEndRamp(dt: number) {
    const state = useGameStore.getState();
    if (state.phase !== "endRamp") return;

    endRampTimer += dt;
    const newZ = state.crowdZ + END_RAMP_SPEED * dt;
    useGameStore.setState({ crowdZ: newZ, time: state.time + dt });

    const endRampZ = getEndRampZ();
    const levelIndex = state.currentLevel % levels.length;
    const levelDef = levels[levelIndex];
    const multipliers = levelDef.endRampMultipliers;

    const step = checkEndRampStep(newZ, endRampZ, multipliers);
    const prevStep = state.endRampStep;

    if (step > prevStep) {
        const mult = multipliers[step];
        useGameStore.getState().applyEndRampMultiplier(mult);
        useGameStore.setState({ endRampStep: step });
        particlePool.emit(0, (step + 1) * 0.5 + 1, endRampZ + step * END_RAMP_STEP_DEPTH, 20, true);
        triggerShake(0.2);
        addFloatingText(`x${mult}!`, "#ffd700");
    }

    // End condition: passed all steps or timeout
    const lastStepZ = endRampZ + (multipliers.length - 1) * END_RAMP_STEP_DEPTH;
    if (newZ > lastStepZ + END_RAMP_STEP_DEPTH * 2 || endRampTimer > END_RAMP_TIMEOUT) {
        endRampTimer = 0;
        useGameStore.getState().endLevel(true);
    }
}

export function resetEndRampTimer() {
    endRampTimer = 0;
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

    const { gateResults, obstacleHits, coinCollects } = processSegments(
        state.levelSegments,
        prevCrowdZ,
        newZ,
        crowdX
    );

    // Apply gate effects with particles
    for (const result of gateResults) {
        const gate = state.levelSegments[result.index] as GateSegment;
        const effect = result.side === "left" ? gate.left : gate.right;
        const prevCount = useGameStore.getState().crowdCount;
        useGameStore.getState().applyGate(effect.op, effect.value);
        useGameStore.getState().markSegmentPassed(result.index);
        const newCount = useGameStore.getState().crowdCount;
        setCrowdCount(crowdData, newCount);

        // Emit particles at gate position
        const good = newCount > prevCount;
        particlePool.emit(crowdX, 1.5, gate.z, good ? 25 : 15, good);
        const label = `${effect.op}${effect.value}`;
        addFloatingText(label, good ? "#4caf50" : "#f44336");
        if (good) {
            triggerShake(0.15);
        } else {
            triggerShake(0.3);
        }
    }

    // Apply obstacle hits with particles
    for (const idx of obstacleHits) {
        const obstacle = state.levelSegments[idx];
        if (obstacle.type === "obstacle") {
            useGameStore.getState().hitObstacle(obstacle.loss);
            useGameStore.getState().markSegmentPassed(idx);
            setCrowdCount(crowdData, useGameStore.getState().crowdCount);

            particlePool.emit(crowdX, 1, obstacle.z, 12, false);
            triggerShake(0.25);
            addFloatingText(`-${obstacle.loss}`, "#f44336");
        }
    }

    // Collect coins with particles
    for (const idx of coinCollects) {
        const coin = state.levelSegments[idx];
        if (coin.type === "coins") {
            useGameStore.getState().collectCoins(coin.value);
            useGameStore.getState().markSegmentPassed(idx);

            particlePool.emit(0, 1.5, coin.z, 10, true);
            addFloatingText(`+${coin.value}`, "#ffd700");
        }
    }

    // Check if reached boss
    const bossZ = getBossZ();
    if (newZ >= bossZ && state.phase === "playing") {
        useGameStore.setState({ phase: "boss" });
        triggerShake(0.5);
    }

    // Check game over
    if (useGameStore.getState().crowdCount <= 0) {
        useGameStore.getState().endLevel(false);
    }
}
