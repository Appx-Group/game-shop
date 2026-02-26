import {
    MAX_UNITS,
    UNIT_SPREAD_RADIUS,
    LERP_SPEED,
    WOBBLE_SPEED_X,
    WOBBLE_SPEED_Z,
    WOBBLE_AMPLITUDE_X,
    WOBBLE_AMPLITUDE_Z,
} from "../constants";

export interface CrowdData {
    positions: Float32Array; // x, y, z per unit
    offsets: Float32Array; // randomX, randomZ per unit
    phases: Float32Array; // phase1, phase2 per unit
    alive: Uint8Array;
    count: number;
}

export function createCrowdData(): CrowdData {
    return {
        positions: new Float32Array(MAX_UNITS * 3),
        offsets: new Float32Array(MAX_UNITS * 2),
        phases: new Float32Array(MAX_UNITS * 2),
        alive: new Uint8Array(MAX_UNITS),
        count: 0,
    };
}

export function initCrowd(data: CrowdData, count: number, startZ: number) {
    data.count = Math.min(count, MAX_UNITS);
    for (let i = 0; i < MAX_UNITS; i++) {
        if (i < data.count) {
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * UNIT_SPREAD_RADIUS;
            data.offsets[i * 2] = Math.cos(angle) * radius;
            data.offsets[i * 2 + 1] = Math.sin(angle) * radius;
            data.phases[i * 2] = Math.random() * Math.PI * 2;
            data.phases[i * 2 + 1] = Math.random() * Math.PI * 2;
            data.positions[i * 3] = data.offsets[i * 2];
            data.positions[i * 3 + 1] = 0;
            data.positions[i * 3 + 2] = startZ + data.offsets[i * 2 + 1];
            data.alive[i] = 1;
        } else {
            data.alive[i] = 0;
            data.positions[i * 3] = 0;
            data.positions[i * 3 + 1] = -100;
            data.positions[i * 3 + 2] = 0;
        }
    }
}

export function updateCrowdPositions(
    data: CrowdData,
    leaderX: number,
    leaderZ: number,
    time: number,
    dt: number
) {
    for (let i = 0; i < data.count; i++) {
        if (!data.alive[i]) continue;
        const ox = data.offsets[i * 2];
        const oz = data.offsets[i * 2 + 1];
        const p1 = data.phases[i * 2];
        const p2 = data.phases[i * 2 + 1];

        const wobbleX = Math.sin(time * WOBBLE_SPEED_X + p1) * WOBBLE_AMPLITUDE_X;
        const wobbleZ = Math.cos(time * WOBBLE_SPEED_Z + p2) * WOBBLE_AMPLITUDE_Z;

        const targetX = leaderX + ox + wobbleX;
        const targetZ = leaderZ + oz + wobbleZ;

        data.positions[i * 3] +=
            (targetX - data.positions[i * 3]) * LERP_SPEED * dt;
        data.positions[i * 3 + 2] +=
            (targetZ - data.positions[i * 3 + 2]) * LERP_SPEED * dt;
        data.positions[i * 3 + 1] = 0;
    }
}

export function setCrowdCount(data: CrowdData, newCount: number) {
    const clamped = Math.min(Math.max(0, newCount), MAX_UNITS);
    if (clamped > data.count) {
        // Spawn new units
        const leaderX =
            data.count > 0 ? data.positions[0] : 0;
        const leaderZ =
            data.count > 0 ? data.positions[2] : 0;
        for (let i = data.count; i < clamped; i++) {
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * UNIT_SPREAD_RADIUS;
            data.offsets[i * 2] = Math.cos(angle) * radius;
            data.offsets[i * 2 + 1] = Math.sin(angle) * radius;
            data.phases[i * 2] = Math.random() * Math.PI * 2;
            data.phases[i * 2 + 1] = Math.random() * Math.PI * 2;
            data.positions[i * 3] = leaderX + data.offsets[i * 2];
            data.positions[i * 3 + 1] = 0;
            data.positions[i * 3 + 2] = leaderZ + data.offsets[i * 2 + 1];
            data.alive[i] = 1;
        }
    } else if (clamped < data.count) {
        // Kill extra units from the back
        for (let i = clamped; i < data.count; i++) {
            data.alive[i] = 0;
            data.positions[i * 3 + 1] = -100;
        }
    }
    data.count = clamped;
}

export function getCrowdCenter(data: CrowdData): { x: number; z: number } {
    if (data.count === 0) return { x: 0, z: 0 };
    let sumX = 0;
    let sumZ = 0;
    let aliveCount = 0;
    for (let i = 0; i < data.count; i++) {
        if (data.alive[i]) {
            sumX += data.positions[i * 3];
            sumZ += data.positions[i * 3 + 2];
            aliveCount++;
        }
    }
    if (aliveCount === 0) return { x: 0, z: 0 };
    return { x: sumX / aliveCount, z: sumZ / aliveCount };
}
