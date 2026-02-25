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
import { updateLevelRunner, getLevelSpeed } from "../systems/levelRunner";
import { useGameStore } from "../store";
import {
    BOSS_FIGHT_CHARGE_SPEED,
    BOSS_DAMAGE_INTERVAL,
} from "../constants";

const tempMatrix = new THREE.Matrix4();
const tempColor = new THREE.Color();

const CROWD_COLORS = [
    "#4fc3f7",
    "#81c784",
    "#fff176",
    "#ff8a65",
    "#ce93d8",
    "#f48fb1",
    "#80deea",
    "#a5d6a7",
];

export function Crowd() {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const crowdDataRef = useRef(createCrowdData());
    const prevCrowdZRef = useRef(0);
    const prevCountRef = useRef(0);
    const bossDamageTimerRef = useRef(0);

    const geometry = useMemo(() => {
        const geo = new THREE.CapsuleGeometry(UNIT_SIZE, UNIT_SIZE * 2, 4, 8);
        return geo;
    }, []);

    const material = useMemo(() => {
        return new THREE.MeshLambertMaterial({ vertexColors: false });
    }, []);

    // Initialize instance colors
    useEffect(() => {
        const mesh = meshRef.current;
        if (!mesh) return;
        for (let i = 0; i < MAX_UNITS; i++) {
            tempColor.set(CROWD_COLORS[i % CROWD_COLORS.length]);
            mesh.setColorAt(i, tempColor);
        }
        if (mesh.instanceColor) {
            mesh.instanceColor.needsUpdate = true;
        }
    }, []);

    // Subscribe to phase changes to init/reset crowd
    useEffect(() => {
        const unsubscribe = useGameStore.subscribe(
            (state) => {
                if (state.phase === "playing" && prevCountRef.current === 0) {
                    initCrowd(
                        crowdDataRef.current,
                        state.crowdCount,
                        0
                    );
                    prevCrowdZRef.current = 0;
                    prevCountRef.current = state.crowdCount;
                }
                if (state.phase === "menu" || state.phase === "shop") {
                    prevCountRef.current = 0;
                }
            }
        );
        return () => unsubscribe();
    }, []);

    useFrame((_, delta) => {
        const dt = Math.min(delta, 0.05); // clamp to prevent spiral
        const state = useGameStore.getState();
        const mesh = meshRef.current;
        if (!mesh) return;

        if (state.phase === "playing") {
            const prevZ = state.crowdZ;
            prevCrowdZRef.current = prevZ;

            // Update lateral movement
            const lateralSpeed = 6;
            let newX =
                state.crowdX + state.lateralInput * lateralSpeed * dt;
            newX = Math.max(
                -TRACK_HALF_WIDTH + 1,
                Math.min(TRACK_HALF_WIDTH - 1, newX)
            );
            useGameStore.setState({ crowdX: newX });

            // Run level logic (advances Z, checks collisions)
            updateLevelRunner(dt, crowdDataRef.current, prevZ);

            // Sync crowd count if changed by gates/obstacles
            const currentCount = useGameStore.getState().crowdCount;
            if (currentCount !== crowdDataRef.current.count) {
                setCrowdCount(crowdDataRef.current, currentCount);
            }

            // Update unit positions
            const currentState = useGameStore.getState();
            updateCrowdPositions(
                crowdDataRef.current,
                currentState.crowdX,
                currentState.crowdZ,
                currentState.time + dt,
                dt
            );
            useGameStore.setState({ time: currentState.time + dt });
        } else if (state.phase === "boss") {
            // Boss fight: units charge forward
            bossDamageTimerRef.current += dt;
            if (bossDamageTimerRef.current >= BOSS_DAMAGE_INTERVAL) {
                bossDamageTimerRef.current = 0;
                if (state.crowdCount > 0 && state.bossHP > 0) {
                    useGameStore.getState().damageBoss(1);
                    setCrowdCount(
                        crowdDataRef.current,
                        useGameStore.getState().crowdCount
                    );
                }
            }

            // Check boss defeated -> end ramp or results
            const currentState = useGameStore.getState();
            if (currentState.bossDefeated && currentState.phase === "boss") {
                useGameStore.getState().endLevel(true);
            }
            if (currentState.crowdCount <= 0 && currentState.bossHP > 0) {
                useGameStore.getState().endLevel(false);
            }

            // Animate units charging
            updateCrowdPositions(
                crowdDataRef.current,
                state.crowdX,
                state.crowdZ + BOSS_FIGHT_CHARGE_SPEED * dt,
                state.time + dt,
                dt
            );
            useGameStore.setState({
                crowdZ: state.crowdZ + BOSS_FIGHT_CHARGE_SPEED * 0.3 * dt,
                time: state.time + dt,
            });
        }

        // Update InstancedMesh matrices
        const data = crowdDataRef.current;
        mesh.count = data.count;
        for (let i = 0; i < data.count; i++) {
            tempMatrix.makeTranslation(
                data.positions[i * 3],
                data.positions[i * 3 + 1] + UNIT_SIZE * 1.5,
                data.positions[i * 3 + 2]
            );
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
