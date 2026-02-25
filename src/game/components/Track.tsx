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

// Seeded random for consistent decoration placement
function seededRandom(seed: number): number {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
}

interface Decoration {
    x: number;
    z: number;
    type: "tree" | "rock" | "bush";
    scale: number;
}

function generateDecorations(segIndex: number): Decoration[] {
    const decos: Decoration[] = [];
    const count = 3 + Math.floor(seededRandom(segIndex * 7 + 1) * 3);
    for (let i = 0; i < count; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const x = side * (TRACK_WIDTH / 2 + 1.5 + seededRandom(segIndex * 13 + i * 3) * 4);
        const z = seededRandom(segIndex * 17 + i * 5) * TRACK_SEGMENT_LENGTH;
        const typeRand = seededRandom(segIndex * 23 + i * 11);
        const type = typeRand < 0.4 ? "tree" : typeRand < 0.7 ? "rock" : "bush";
        const scale = 0.7 + seededRandom(segIndex * 31 + i * 7) * 0.6;
        decos.push({ x, z, type, scale });
    }
    return decos;
}

function TreeDeco({ x, z, scale }: { x: number; z: number; scale: number }) {
    return (
        <group position={[x, 0, z]} scale={scale}>
            {/* Trunk */}
            <mesh position={[0, 0.8, 0]}>
                <cylinderGeometry args={[0.15, 0.2, 1.6, 6]} />
                <meshLambertMaterial color="#5d4037" />
            </mesh>
            {/* Foliage */}
            <mesh position={[0, 2.2, 0]}>
                <coneGeometry args={[0.9, 2, 6]} />
                <meshLambertMaterial color="#2e7d32" />
            </mesh>
            <mesh position={[0, 2.8, 0]}>
                <coneGeometry args={[0.65, 1.4, 6]} />
                <meshLambertMaterial color="#388e3c" />
            </mesh>
        </group>
    );
}

function RockDeco({ x, z, scale }: { x: number; z: number; scale: number }) {
    return (
        <mesh position={[x, 0.3 * scale, z]} scale={scale}>
            <dodecahedronGeometry args={[0.5, 0]} />
            <meshLambertMaterial color="#757575" />
        </mesh>
    );
}

function BushDeco({ x, z, scale }: { x: number; z: number; scale: number }) {
    return (
        <mesh position={[x, 0.3 * scale, z]} scale={[scale * 1.2, scale * 0.8, scale]}>
            <sphereGeometry args={[0.5, 6, 5]} />
            <meshLambertMaterial color="#33691e" />
        </mesh>
    );
}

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

                    {/* Decorations */}
                    {generateDecorations(i).map((d, di) => {
                        const dz = seg.z + d.z;
                        if (d.type === "tree") return <TreeDeco key={`d${di}`} x={d.x} z={dz} scale={d.scale} />;
                        if (d.type === "rock") return <RockDeco key={`d${di}`} x={d.x} z={dz} scale={d.scale} />;
                        return <BushDeco key={`d${di}`} x={d.x} z={dz} scale={d.scale} />;
                    })}
                </group>
            ))}
        </group>
    );
}
