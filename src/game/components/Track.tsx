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

const ROAD_COLORS = ["#555566", "#525263", "#585870", "#504f60"];
const SIDEWALK_COLOR = "#c8c0b0";
const CURB_COLOR = "#999999";
const SIDEWALK_WIDTH = 2;
const BUILDING_ZONE_START = TRACK_WIDTH / 2 + SIDEWALK_WIDTH + 0.5;

const BUILDING_COLORS = [
    "#FFB3BA", "#BAFFC9", "#BAE1FF", "#FFFFBA",
    "#E8BAFF", "#FFD9BA", "#C9BAFF", "#BAFFEF",
    "#FFB3D9", "#D4FFBA", "#B3D9FF", "#FFF0BA",
];

// Seeded random for consistent decoration placement
function seededRandom(seed: number): number {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
}

interface Decoration {
    x: number;
    z: number;
    type: "building" | "lamppost" | "smalltree";
    scale: number;
    colorIndex: number;
    height: number;
}

function generateDecorations(segIndex: number): Decoration[] {
    const decos: Decoration[] = [];

    // Buildings on both sides
    const buildingCount = 2 + Math.floor(seededRandom(segIndex * 7 + 1) * 2);
    for (let i = 0; i < buildingCount; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const x = side * (BUILDING_ZONE_START + 1.5 + seededRandom(segIndex * 13 + i * 3) * 2);
        const z = seededRandom(segIndex * 17 + i * 5) * TRACK_SEGMENT_LENGTH;
        const height = 3 + seededRandom(segIndex * 31 + i * 7) * 5;
        const colorIndex = Math.floor(seededRandom(segIndex * 41 + i * 11) * BUILDING_COLORS.length);
        decos.push({ x, z, type: "building", scale: 1, colorIndex, height });
    }

    // Lamp posts on sidewalks
    const lampCount = 2;
    for (let i = 0; i < lampCount; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const x = side * (TRACK_WIDTH / 2 + SIDEWALK_WIDTH * 0.6);
        const z = (i * 0.5 + 0.25) * TRACK_SEGMENT_LENGTH;
        decos.push({ x, z, type: "lamppost", scale: 1, colorIndex: 0, height: 3 });
    }

    // Small trees on sidewalks
    const treeCount = 1 + Math.floor(seededRandom(segIndex * 53 + 3) * 2);
    for (let i = 0; i < treeCount; i++) {
        const side = i % 2 === 0 ? 1 : -1;
        const x = side * (TRACK_WIDTH / 2 + SIDEWALK_WIDTH * 0.4);
        const z = seededRandom(segIndex * 61 + i * 13) * TRACK_SEGMENT_LENGTH;
        const scale = 0.6 + seededRandom(segIndex * 71 + i * 17) * 0.4;
        decos.push({ x, z, type: "smalltree", scale, colorIndex: 0, height: 0 });
    }

    return decos;
}

function BuildingDeco({ x, z, height, colorIndex }: { x: number; z: number; height: number; colorIndex: number }) {
    const buildingColor = BUILDING_COLORS[colorIndex % BUILDING_COLORS.length];
    const width = 2 + Math.abs(Math.sin(x * 3.7)) * 1.5;
    const depth = 2 + Math.abs(Math.cos(z * 2.3)) * 1;

    // Window rows
    const windowRows = Math.floor(height / 1.2);
    const windowCols = Math.max(1, Math.floor(width / 0.8));

    return (
        <group position={[x, 0, z]}>
            {/* Building body */}
            <mesh position={[0, height / 2, 0]}>
                <boxGeometry args={[width, height, depth]} />
                <meshPhongMaterial color={buildingColor} shininess={10} />
            </mesh>
            {/* Roof */}
            <mesh position={[0, height + 0.1, 0]}>
                <boxGeometry args={[width + 0.1, 0.2, depth + 0.1]} />
                <meshPhongMaterial color="#888888" />
            </mesh>
            {/* Windows on front face */}
            {Array.from({ length: windowRows }, (_, row) =>
                Array.from({ length: windowCols }, (_, col) => (
                    <mesh
                        key={`w${row}-${col}`}
                        position={[
                            -width / 2 + 0.4 + col * (width / (windowCols + 0.5)),
                            1 + row * 1.2,
                            depth / 2 + 0.01,
                        ]}
                    >
                        <planeGeometry args={[0.35, 0.5]} />
                        <meshBasicMaterial color="#87CEEB" />
                    </mesh>
                ))
            )}
        </group>
    );
}

function LampPostDeco({ x, z }: { x: number; z: number }) {
    return (
        <group position={[x, 0, z]}>
            {/* Pole */}
            <mesh position={[0, 1.5, 0]}>
                <cylinderGeometry args={[0.04, 0.06, 3, 6]} />
                <meshPhongMaterial color="#555555" />
            </mesh>
            {/* Lamp */}
            <mesh position={[0, 3.1, 0]}>
                <sphereGeometry args={[0.15, 8, 6]} />
                <meshBasicMaterial color="#FFF8DC" />
            </mesh>
            {/* Glow */}
            <pointLight position={[0, 3.1, 0]} color="#FFF8DC" intensity={0.3} distance={5} />
        </group>
    );
}

function SmallTreeDeco({ x, z, scale }: { x: number; z: number; scale: number }) {
    return (
        <group position={[x, 0, z]} scale={scale}>
            {/* Trunk */}
            <mesh position={[0, 0.5, 0]}>
                <cylinderGeometry args={[0.08, 0.1, 1, 6]} />
                <meshLambertMaterial color="#8B6914" />
            </mesh>
            {/* Round canopy */}
            <mesh position={[0, 1.4, 0]}>
                <sphereGeometry args={[0.6, 8, 6]} />
                <meshLambertMaterial color="#4CAF50" />
            </mesh>
            <mesh position={[0, 1.8, 0]}>
                <sphereGeometry args={[0.4, 8, 6]} />
                <meshLambertMaterial color="#66BB6A" />
            </mesh>
        </group>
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
                    {/* Road surface */}
                    <mesh
                        rotation={[-Math.PI / 2, 0, 0]}
                        position={[0, -0.01, seg.z + TRACK_SEGMENT_LENGTH / 2]}
                    >
                        <planeGeometry args={[TRACK_WIDTH, TRACK_SEGMENT_LENGTH]} />
                        <meshPhongMaterial color={ROAD_COLORS[i % ROAD_COLORS.length]} />
                    </mesh>

                    {/* White center lane dashes */}
                    {[0, 0.25, 0.5, 0.75].map((frac) => (
                        <mesh
                            key={frac}
                            rotation={[-Math.PI / 2, 0, 0]}
                            position={[0, 0.005, seg.z + TRACK_SEGMENT_LENGTH * frac + 2]}
                        >
                            <planeGeometry args={[0.15, 2.5]} />
                            <meshBasicMaterial color="#ffffff" transparent opacity={0.7} />
                        </mesh>
                    ))}

                    {/* White edge lines */}
                    <mesh
                        rotation={[-Math.PI / 2, 0, 0]}
                        position={[-TRACK_WIDTH / 2 + 0.15, 0.005, seg.z + TRACK_SEGMENT_LENGTH / 2]}
                    >
                        <planeGeometry args={[0.1, TRACK_SEGMENT_LENGTH]} />
                        <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
                    </mesh>
                    <mesh
                        rotation={[-Math.PI / 2, 0, 0]}
                        position={[TRACK_WIDTH / 2 - 0.15, 0.005, seg.z + TRACK_SEGMENT_LENGTH / 2]}
                    >
                        <planeGeometry args={[0.1, TRACK_SEGMENT_LENGTH]} />
                        <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
                    </mesh>

                    {/* Left curb */}
                    <mesh position={[-TRACK_WIDTH / 2 - 0.1, 0.075, seg.z + TRACK_SEGMENT_LENGTH / 2]}>
                        <boxGeometry args={[0.2, 0.15, TRACK_SEGMENT_LENGTH]} />
                        <meshPhongMaterial color={CURB_COLOR} />
                    </mesh>

                    {/* Right curb */}
                    <mesh position={[TRACK_WIDTH / 2 + 0.1, 0.075, seg.z + TRACK_SEGMENT_LENGTH / 2]}>
                        <boxGeometry args={[0.2, 0.15, TRACK_SEGMENT_LENGTH]} />
                        <meshPhongMaterial color={CURB_COLOR} />
                    </mesh>

                    {/* Left sidewalk */}
                    <mesh
                        position={[-TRACK_WIDTH / 2 - SIDEWALK_WIDTH / 2 - 0.2, 0.05, seg.z + TRACK_SEGMENT_LENGTH / 2]}
                    >
                        <boxGeometry args={[SIDEWALK_WIDTH, 0.1, TRACK_SEGMENT_LENGTH]} />
                        <meshPhongMaterial color={SIDEWALK_COLOR} />
                    </mesh>

                    {/* Right sidewalk */}
                    <mesh
                        position={[TRACK_WIDTH / 2 + SIDEWALK_WIDTH / 2 + 0.2, 0.05, seg.z + TRACK_SEGMENT_LENGTH / 2]}
                    >
                        <boxGeometry args={[SIDEWALK_WIDTH, 0.1, TRACK_SEGMENT_LENGTH]} />
                        <meshPhongMaterial color={SIDEWALK_COLOR} />
                    </mesh>

                    {/* Outer ground (park areas beyond buildings) */}
                    <mesh
                        rotation={[-Math.PI / 2, 0, 0]}
                        position={[-TRACK_WIDTH / 2 - SIDEWALK_WIDTH - 8, -0.02, seg.z + TRACK_SEGMENT_LENGTH / 2]}
                    >
                        <planeGeometry args={[12, TRACK_SEGMENT_LENGTH]} />
                        <meshLambertMaterial color="#7CB342" />
                    </mesh>
                    <mesh
                        rotation={[-Math.PI / 2, 0, 0]}
                        position={[TRACK_WIDTH / 2 + SIDEWALK_WIDTH + 8, -0.02, seg.z + TRACK_SEGMENT_LENGTH / 2]}
                    >
                        <planeGeometry args={[12, TRACK_SEGMENT_LENGTH]} />
                        <meshLambertMaterial color="#7CB342" />
                    </mesh>

                    {/* Decorations */}
                    {generateDecorations(i).map((d, di) => {
                        const dz = seg.z + d.z;
                        if (d.type === "building") {
                            return <BuildingDeco key={`d${di}`} x={d.x} z={dz} height={d.height} colorIndex={d.colorIndex} />;
                        }
                        if (d.type === "lamppost") {
                            return <LampPostDeco key={`d${di}`} x={d.x} z={dz} />;
                        }
                        return <SmallTreeDeco key={`d${di}`} x={d.x} z={dz} scale={d.scale} />;
                    })}
                </group>
            ))}
        </group>
    );
}
