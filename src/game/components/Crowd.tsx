"use client";

import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MAX_UNITS, UNIT_SIZE, TRACK_HALF_WIDTH } from "../constants";
import {
    createCrowdData,
    initCrowd,
    updateCrowdPositions,
    setCrowdCount,
} from "../systems/crowdSystem";
import { updateLevelRunner, updateEndRamp, resetEndRampTimer } from "../systems/levelRunner";
import { useGameStore } from "../store";
import {
    BOSS_FIGHT_CHARGE_SPEED,
    BOSS_DAMAGE_INTERVAL,
    END_RAMP_SPEED,
} from "../constants";

const tempMatrix = new THREE.Matrix4();
const tempScale = new THREE.Matrix4();
const tempColor = new THREE.Color();

const CROWD_COLORS = [
    "#29B6F6", "#66BB6A", "#FFEE58", "#FF7043",
    "#AB47BC", "#EC407A", "#26C6DA", "#9CCC65",
    "#42A5F5", "#FF8A65", "#7E57C2", "#26A69A",
];

function mergeGeos(geometries: THREE.BufferGeometry[]): THREE.BufferGeometry {
    let totalVerts = 0;
    let totalIdx = 0;
    for (const g of geometries) {
        totalVerts += g.attributes.position.count;
        totalIdx += g.index ? g.index.count : g.attributes.position.count;
    }
    const positions = new Float32Array(totalVerts * 3);
    const normals = new Float32Array(totalVerts * 3);
    const indices: number[] = [];
    let vo = 0;
    for (const g of geometries) {
        const pos = g.attributes.position;
        const norm = g.attributes.normal;
        for (let i = 0; i < pos.count; i++) {
            positions[(vo + i) * 3] = pos.getX(i);
            positions[(vo + i) * 3 + 1] = pos.getY(i);
            positions[(vo + i) * 3 + 2] = pos.getZ(i);
        }
        if (norm) {
            for (let i = 0; i < norm.count; i++) {
                normals[(vo + i) * 3] = norm.getX(i);
                normals[(vo + i) * 3 + 1] = norm.getY(i);
                normals[(vo + i) * 3 + 2] = norm.getZ(i);
            }
        }
        if (g.index) {
            for (let i = 0; i < g.index.count; i++) {
                indices.push(g.index.getX(i) + vo);
            }
        } else {
            for (let i = 0; i < pos.count; i++) {
                indices.push(vo + i);
            }
        }
        vo += pos.count;
    }
    const merged = new THREE.BufferGeometry();
    merged.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    merged.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
    merged.setIndex(indices);
    return merged;
}

function createStickmanGeometry(): THREE.BufferGeometry {
    const s = UNIT_SIZE;

    // Head
    const head = new THREE.SphereGeometry(s * 0.65, 8, 6);
    head.translate(0, s * 3.6, 0);

    // Body / torso
    const body = new THREE.CapsuleGeometry(s * 0.4, s * 1.2, 4, 8);
    body.translate(0, s * 2.1, 0);

    // Left arm
    const lArm = new THREE.CapsuleGeometry(s * 0.14, s * 0.9, 3, 4);
    lArm.rotateZ(0.35);
    lArm.translate(-s * 0.8, s * 2.3, 0);

    // Right arm
    const rArm = new THREE.CapsuleGeometry(s * 0.14, s * 0.9, 3, 4);
    rArm.rotateZ(-0.35);
    rArm.translate(s * 0.8, s * 2.3, 0);

    // Left leg
    const lLeg = new THREE.CapsuleGeometry(s * 0.17, s * 0.9, 3, 4);
    lLeg.translate(-s * 0.28, s * 0.55, 0);

    // Right leg
    const rLeg = new THREE.CapsuleGeometry(s * 0.17, s * 0.9, 3, 4);
    rLeg.translate(s * 0.28, s * 0.55, 0);

    return mergeGeos([head, body, lArm, rArm, lLeg, rLeg]);
}

export function Crowd() {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const crowdDataRef = useRef(createCrowdData());
    const prevCountRef = useRef(0);
    const bossDamageTimerRef = useRef(0);

    const geometry = useMemo(() => createStickmanGeometry(), []);

    const material = useMemo(() => {
        return new THREE.MeshPhongMaterial({ shininess: 10, emissive: "#111111", emissiveIntensity: 0.15 });
    }, []);

    // Initialize instance colors
    useEffect(() => {
        const mesh = meshRef.current;
        if (!mesh) return;
        for (let i = 0; i < MAX_UNITS; i++) {
            tempColor.set(CROWD_COLORS[i % CROWD_COLORS.length]);
            mesh.setColorAt(i, tempColor);
        }
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }, []);

    // Subscribe to phase changes to init/reset crowd
    useEffect(() => {
        const unsubscribe = useGameStore.subscribe((state) => {
            if ((state.phase === "playing" || state.phase === "countdown") && prevCountRef.current === 0) {
                initCrowd(crowdDataRef.current, state.crowdCount, 0);
                prevCountRef.current = state.crowdCount;
            }
            if (state.phase === "menu" || state.phase === "shop") {
                prevCountRef.current = 0;
            }
        });
        return () => unsubscribe();
    }, []);

    useFrame((_, delta) => {
        const dt = Math.min(delta, 0.05);
        const state = useGameStore.getState();
        const mesh = meshRef.current;
        if (!mesh) return;

        if (state.phase === "playing") {
            const prevZ = state.crowdZ;

            const lateralSpeed = 6;
            let newX = state.crowdX + state.lateralInput * lateralSpeed * dt;
            newX = Math.max(-TRACK_HALF_WIDTH + 1, Math.min(TRACK_HALF_WIDTH - 1, newX));
            useGameStore.setState({ crowdX: newX });

            updateLevelRunner(dt, crowdDataRef.current, prevZ);

            const currentCount = useGameStore.getState().crowdCount;
            if (currentCount !== crowdDataRef.current.count) {
                setCrowdCount(crowdDataRef.current, currentCount);
            }

            const cs = useGameStore.getState();
            updateCrowdPositions(crowdDataRef.current, cs.crowdX, cs.crowdZ, cs.time + dt, dt);
            useGameStore.setState({ time: cs.time + dt });
        } else if (state.phase === "boss") {
            bossDamageTimerRef.current += dt;
            if (bossDamageTimerRef.current >= BOSS_DAMAGE_INTERVAL) {
                bossDamageTimerRef.current = 0;
                if (state.crowdCount > 0 && state.bossHP > 0) {
                    useGameStore.getState().damageBoss(1);
                    setCrowdCount(crowdDataRef.current, useGameStore.getState().crowdCount);
                }
            }

            const cs = useGameStore.getState();
            if (cs.bossDefeated && cs.phase === "boss") {
                resetEndRampTimer();
                useGameStore.setState({ phase: "endRamp" });
            }
            if (cs.crowdCount <= 0 && cs.bossHP > 0) {
                useGameStore.getState().endLevel(false);
            }

            updateCrowdPositions(
                crowdDataRef.current,
                state.crowdX,
                state.crowdZ + BOSS_FIGHT_CHARGE_SPEED * dt,
                state.time + dt, dt
            );
            useGameStore.setState({
                crowdZ: state.crowdZ + BOSS_FIGHT_CHARGE_SPEED * 0.3 * dt,
                time: state.time + dt,
            });
        } else if (state.phase === "countdown") {
            // Show crowd idle with bounce, no forward movement
            updateCrowdPositions(crowdDataRef.current, state.crowdX, state.crowdZ, state.time + dt, dt);
            useGameStore.setState({ time: state.time + dt });
        } else if (state.phase === "endRamp") {
            updateEndRamp(dt);
            const cs = useGameStore.getState();
            updateCrowdPositions(crowdDataRef.current, cs.crowdX, cs.crowdZ, cs.time, dt);
        } else if (state.phase === "menu") {
            // Demo crowd - idle bounce at origin
            if (crowdDataRef.current.count === 0) {
                initCrowd(crowdDataRef.current, 20, 0);
            }
            updateCrowdPositions(crowdDataRef.current, 0, state.time * 3, state.time + dt, dt);
            useGameStore.setState({ time: state.time + dt });
        }

        // Update InstancedMesh matrices with running bounce animation
        const data = crowdDataRef.current;
        const time = useGameStore.getState().time;
        mesh.count = data.count;

        for (let i = 0; i < data.count; i++) {
            const p1 = data.phases[i * 2];
            // Running bounce - each unit bobs at its own phase
            const bounce = Math.abs(Math.sin(time * 10 + p1 * 5)) * UNIT_SIZE * 0.5;
            // Slight scale wobble for liveliness
            const sw = 1 + Math.sin(time * 8 + p1 * 3) * 0.02;

            tempMatrix.makeTranslation(
                data.positions[i * 3],
                data.positions[i * 3 + 1] + bounce,
                data.positions[i * 3 + 2]
            );
            tempScale.makeScale(sw, 1, sw);
            tempMatrix.multiply(tempScale);
            mesh.setMatrixAt(i, tempMatrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh
            ref={meshRef}
            args={[geometry, material, MAX_UNITS]}
            frustumCulled={false}
        />
    );
}
