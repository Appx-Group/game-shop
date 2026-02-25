"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TRACK_HALF_WIDTH, OBSTACLE_HEIGHT } from "../constants";

interface ObstacleProps {
    z: number;
    pattern: "left" | "right" | "center" | "narrow";
    passed?: boolean;
}

function getLayout(pattern: string): Array<{ x: number; width: number }> {
    switch (pattern) {
        case "left":
            return [{ x: -TRACK_HALF_WIDTH * 0.5, width: TRACK_HALF_WIDTH * 0.9 }];
        case "right":
            return [{ x: TRACK_HALF_WIDTH * 0.5, width: TRACK_HALF_WIDTH * 0.9 }];
        case "center":
            return [{ x: 0, width: TRACK_HALF_WIDTH * 1.2 }];
        case "narrow":
            return [
                { x: -TRACK_HALF_WIDTH * 0.7, width: TRACK_HALF_WIDTH * 0.5 },
                { x: TRACK_HALF_WIDTH * 0.7, width: TRACK_HALF_WIDTH * 0.5 },
            ];
        default:
            return [{ x: 0, width: TRACK_HALF_WIDTH }];
    }
}

function ObstacleBlock({ x, width, z, passed }: {
    x: number; width: number; z: number; passed?: boolean;
}) {
    const meshRef = useRef<THREE.Group>(null);
    const opacity = passed ? 0.15 : 0.9;

    useFrame(() => {
        if (!meshRef.current || passed) return;
        // Subtle menacing pulse
        const scale = 1 + Math.sin(Date.now() * 0.005) * 0.02;
        meshRef.current.scale.y = scale;
    });

    return (
        <group ref={meshRef} position={[x, 0, z]}>
            {/* Main obstacle body */}
            <mesh position={[0, OBSTACLE_HEIGHT / 2, 0]}>
                <boxGeometry args={[width, OBSTACLE_HEIGHT, 1.5]} />
                <meshPhongMaterial
                    color="#c62828"
                    transparent
                    opacity={opacity}
                    shininess={30}
                />
            </mesh>
            {/* Danger stripes on top */}
            <mesh position={[0, OBSTACLE_HEIGHT + 0.04, 0]}>
                <boxGeometry args={[width, 0.08, 1.5]} />
                <meshBasicMaterial
                    color="#ffeb3b"
                    transparent
                    opacity={opacity}
                />
            </mesh>
            {/* Spikes on top */}
            {Array.from({ length: Math.floor(width / 0.6) }, (_, i) => {
                const sx = -width / 2 + 0.3 + i * 0.6;
                return (
                    <mesh key={i} position={[sx, OBSTACLE_HEIGHT + 0.3, 0]}>
                        <coneGeometry args={[0.12, 0.5, 4]} />
                        <meshPhongMaterial
                            color="#ff5722"
                            transparent
                            opacity={opacity}
                        />
                    </mesh>
                );
            })}
        </group>
    );
}

export function Obstacle({ z, pattern, passed }: ObstacleProps) {
    const layout = getLayout(pattern);

    return (
        <group>
            {layout.map((pos, i) => (
                <ObstacleBlock
                    key={i}
                    x={pos.x}
                    width={pos.width}
                    z={z}
                    passed={passed}
                />
            ))}
        </group>
    );
}
