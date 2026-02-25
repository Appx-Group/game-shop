import { GATE_WIDTH, GATE_GAP, TRACK_HALF_WIDTH, END_RAMP_STEP_DEPTH } from "../constants";
import type { Segment, GateSegment, ObstacleSegment, CoinSegment } from "../types";

const GATE_TRIGGER_DEPTH = 1.5;
const OBSTACLE_TRIGGER_DEPTH = 2;
const COIN_TRIGGER_DEPTH = 2;

export function checkGateCollision(
    crowdZ: number,
    gate: GateSegment
): "left" | "right" | null {
    if (gate.passed) return null;
    if (crowdZ >= gate.z - GATE_TRIGGER_DEPTH && crowdZ <= gate.z + GATE_TRIGGER_DEPTH) {
        return null; // will be decided by X position when crossing
    }
    return null;
}

export function checkGateCrossing(
    prevZ: number,
    currentZ: number,
    crowdX: number,
    gate: GateSegment
): "left" | "right" | null {
    if (gate.passed) return null;
    // Check if crowd center has crossed the gate Z position
    if (prevZ < gate.z && currentZ >= gate.z) {
        // Left gate is on negative X, right gate on positive X
        if (crowdX <= 0) return "left";
        return "right";
    }
    return null;
}

export function checkObstacleCollision(
    crowdZ: number,
    crowdX: number,
    obstacle: ObstacleSegment
): boolean {
    if (obstacle.passed) return false;
    if (
        crowdZ >= obstacle.z - OBSTACLE_TRIGGER_DEPTH &&
        crowdZ <= obstacle.z + OBSTACLE_TRIGGER_DEPTH
    ) {
        // Check based on obstacle pattern
        switch (obstacle.pattern) {
            case "left":
                return crowdX < -TRACK_HALF_WIDTH * 0.15;
            case "right":
                return crowdX > TRACK_HALF_WIDTH * 0.15;
            case "center":
                return Math.abs(crowdX) < TRACK_HALF_WIDTH * 0.4;
            case "narrow":
                return Math.abs(crowdX) > TRACK_HALF_WIDTH * 0.3;
        }
    }
    return false;
}

export function checkCoinCollision(
    crowdZ: number,
    coin: CoinSegment
): boolean {
    if (coin.collected) return false;
    return (
        crowdZ >= coin.z - COIN_TRIGGER_DEPTH &&
        crowdZ <= coin.z + COIN_TRIGGER_DEPTH
    );
}

export function checkEndRampStep(
    crowdZ: number,
    endRampZ: number,
    multipliers: number[]
): number {
    // Return the index of the highest step the crowd has reached, or -1
    let best = -1;
    for (let i = 0; i < multipliers.length; i++) {
        const stepZ = endRampZ + i * END_RAMP_STEP_DEPTH;
        if (crowdZ >= stepZ - 1) {
            best = i;
        }
    }
    return best;
}

export function processSegments(
    segments: Segment[],
    prevZ: number,
    currentZ: number,
    crowdX: number
): {
    gateResults: Array<{ index: number; side: "left" | "right" }>;
    obstacleHits: number[];
    coinCollects: number[];
} {
    const gateResults: Array<{ index: number; side: "left" | "right" }> = [];
    const obstacleHits: number[] = [];
    const coinCollects: number[] = [];

    for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        switch (seg.type) {
            case "gates": {
                const side = checkGateCrossing(prevZ, currentZ, crowdX, seg);
                if (side) {
                    gateResults.push({ index: i, side });
                }
                break;
            }
            case "obstacle": {
                if (!seg.passed && checkObstacleCollision(currentZ, crowdX, seg)) {
                    obstacleHits.push(i);
                }
                break;
            }
            case "coins": {
                if (!seg.collected && checkCoinCollision(currentZ, seg)) {
                    coinCollects.push(i);
                }
                break;
            }
        }
    }

    return { gateResults, obstacleHits, coinCollects };
}
