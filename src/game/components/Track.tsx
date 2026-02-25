"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";
import {
    TRACK_WIDTH,
    TRACK_SEGMENT_LENGTH,
    TRACK_SEGMENT_COUNT,
} from "../constants";
import { useGameStore } from "../store";

export function Track() {
    const groupRef = useRef<THREE.Group>(null);

    const segments = useMemo(() => {
        const segs: Array<{ z: number; index: number }> = [];
        for (let i = 0; i < TRACK_SEGMENT_COUNT; i++) {
            segs.push({
                z: i * TRACK_SEGMENT_LENGTH,
                index: i,
            });
        }
        return segs;
    }, []);

    const positionsRef = useRef(
        segments.map((s) => s.z)
    );

    useFrame(() => {
        const state = useGameStore.getState();
        const crowdZ = state.crowdZ;
        const group = groupRef.current;
        if (!group) return;

        const totalLength = TRACK_SEGMENT_COUNT * TRACK_SEGMENT_LENGTH;

        for (let i = 0; i < group.children.length; i++) {
            const child = group.children[i] as THREE.Mesh;
            let segZ = positionsRef.current[i];

            // Recycle segments that are far behind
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
                    {/* Main track surface */}
                    <mesh
                        rotation={[-Math.PI / 2, 0, 0]}
                        position={[
                            0,
                            -0.01,
                            seg.z + TRACK_SEGMENT_LENGTH / 2,
                        ]}
                    >
                        <planeGeometry
                            args={[TRACK_WIDTH, TRACK_SEGMENT_LENGTH]}
                        />
                        <meshLambertMaterial
                            color={i % 2 === 0 ? "#3a5f3a" : "#345534"}
                        />
                    </mesh>

                    {/* Left wall */}
                    <mesh
                        position={[
                            -TRACK_WIDTH / 2 - 0.15,
                            0.3,
                            seg.z + TRACK_SEGMENT_LENGTH / 2,
                        ]}
                    >
                        <boxGeometry
                            args={[0.3, 0.6, TRACK_SEGMENT_LENGTH]}
                        />
                        <meshLambertMaterial color="#5d4037" />
                    </mesh>

                    {/* Right wall */}
                    <mesh
                        position={[
                            TRACK_WIDTH / 2 + 0.15,
                            0.3,
                            seg.z + TRACK_SEGMENT_LENGTH / 2,
                        ]}
                    >
                        <boxGeometry
                            args={[0.3, 0.6, TRACK_SEGMENT_LENGTH]}
                        />
                        <meshLambertMaterial color="#5d4037" />
                    </mesh>
                </group>
            ))}
        </group>
    );
}
