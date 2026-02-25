"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
    TRACK_WIDTH,
    TRACK_SEGMENT_LENGTH,
    TRACK_SEGMENT_COUNT,
} from "../constants";
import { useGameStore } from "../store";

const LANE_MARK_COLOR = "#4a6e4a";
const GRASS_COLORS = ["#2d5a2d", "#2a5429", "#305e30", "#285225"];

export function Track() {
    const groupRef = useRef<THREE.Group>(null);
    const positionsRef = useRef<number[]>([]);

    const segments = useMemo(() => {
        const segs: Array<{ z: number; index: number }> = [];
        for (let i = 0; i < TRACK_SEGMENT_COUNT; i++) {
            segs.push({ z: i * TRACK_SEGMENT_LENGTH, index: i });
        }
        positionsRef.current = segs.map((s) => s.z);
        return segs;
    }, []);

    useFrame(() => {
        const state = useGameStore.getState();
        const crowdZ = state.crowdZ;
        const group = groupRef.current;
        if (!group) return;

        const totalLength = TRACK_SEGMENT_COUNT * TRACK_SEGMENT_LENGTH;

        for (let i = 0; i < group.children.length; i++) {
            const child = group.children[i];
            let segZ = positionsRef.current[i];
            while (segZ + TRACK_SEGMENT_LENGTH < crowdZ - TRACK_SEGMENT_LENGTH * 2) {
                segZ += totalLength;
            }
            positionsRef.current[i] = segZ;
            child.position.z = segZ + TRACK_SEGMENT_LENGTH / 2;
        }
    });

    return (
        <group ref={groupRef}>
            {segments.map((seg, i) => (
                <group key={i}>
                    {/* Track surface */}
                    <mesh
                        rotation={[-Math.PI / 2, 0, 0]}
                        position={[0, -0.01, seg.z + TRACK_SEGMENT_LENGTH / 2]}
                    >
                        <planeGeometry args={[TRACK_WIDTH, TRACK_SEGMENT_LENGTH]} />
                        <meshPhongMaterial color={GRASS_COLORS[i % GRASS_COLORS.length]} />
                    </mesh>

                    {/* Center lane dashes */}
                    {[0, 0.25, 0.5, 0.75].map((frac) => (
                        <mesh
                            key={frac}
                            rotation={[-Math.PI / 2, 0, 0]}
                            position={[0, 0.005, seg.z + TRACK_SEGMENT_LENGTH * frac + 2]}
                        >
                            <planeGeometry args={[0.15, 2.5]} />
                            <meshBasicMaterial color={LANE_MARK_COLOR} transparent opacity={0.4} />
                        </mesh>
                    ))}

                    {/* Left wall */}
                    <mesh position={[-TRACK_WIDTH / 2 - 0.2, 0.35, seg.z + TRACK_SEGMENT_LENGTH / 2]}>
                        <boxGeometry args={[0.4, 0.7, TRACK_SEGMENT_LENGTH]} />
                        <meshPhongMaterial color="#5d4037" />
                    </mesh>
                    {/* Left wall top strip */}
                    <mesh position={[-TRACK_WIDTH / 2 - 0.2, 0.72, seg.z + TRACK_SEGMENT_LENGTH / 2]}>
                        <boxGeometry args={[0.45, 0.06, TRACK_SEGMENT_LENGTH]} />
                        <meshPhongMaterial color="#ff9800" />
                    </mesh>

                    {/* Right wall */}
                    <mesh position={[TRACK_WIDTH / 2 + 0.2, 0.35, seg.z + TRACK_SEGMENT_LENGTH / 2]}>
                        <boxGeometry args={[0.4, 0.7, TRACK_SEGMENT_LENGTH]} />
                        <meshPhongMaterial color="#5d4037" />
                    </mesh>
                    {/* Right wall top strip */}
                    <mesh position={[TRACK_WIDTH / 2 + 0.2, 0.72, seg.z + TRACK_SEGMENT_LENGTH / 2]}>
                        <boxGeometry args={[0.45, 0.06, TRACK_SEGMENT_LENGTH]} />
                        <meshPhongMaterial color="#ff9800" />
                    </mesh>

                    {/* Outer ground (grass beyond walls) */}
                    <mesh
                        rotation={[-Math.PI / 2, 0, 0]}
                        position={[-TRACK_WIDTH / 2 - 5, -0.02, seg.z + TRACK_SEGMENT_LENGTH / 2]}
                    >
                        <planeGeometry args={[10, TRACK_SEGMENT_LENGTH]} />
                        <meshLambertMaterial color="#1b3a1b" />
                    </mesh>
                    <mesh
                        rotation={[-Math.PI / 2, 0, 0]}
                        position={[TRACK_WIDTH / 2 + 5, -0.02, seg.z + TRACK_SEGMENT_LENGTH / 2]}
                    >
                        <planeGeometry args={[10, TRACK_SEGMENT_LENGTH]} />
                        <meshLambertMaterial color="#1b3a1b" />
                    </mesh>
                </group>
            ))}
        </group>
    );
}
