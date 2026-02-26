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
        // Subtle pulse
        const scale = 1 + Math.sin(Date.now() * 0.005) * 0.02;
        meshRef.current.scale.y = scale;
    });

    const coneCount = Math.max(1, Math.floor(width / 1.2));

    return (
        <group ref={meshRef} position={[x, 0, z]}>
            {/* Main barrier body - orange construction barrier */}
            <mesh position={[0, OBSTACLE_HEIGHT / 2, 0]}>
                <boxGeometry args={[width, OBSTACLE_HEIGHT, 1.2]} />
                <meshPhongMaterial
                    color="#FF8C00"
                    transparent
                    opacity={opacity}
                    shininess={20}
                />
            </mesh>
            {/* White stripe across barrier */}
            <mesh position={[0, OBSTACLE_HEIGHT * 0.6, 0.61]}>
                <boxGeometry args={[width - 0.1, OBSTACLE_HEIGHT * 0.2, 0.02]} />
                <meshBasicMaterial
                    color="#ffffff"
                    transparent
                    opacity={opacity}
                />
            </mesh>
            <mesh position={[0, OBSTACLE_HEIGHT * 0.3, 0.61]}>
                <boxGeometry args={[width - 0.1, OBSTACLE_HEIGHT * 0.2, 0.02]} />
                <meshBasicMaterial
                    color="#ffffff"
                    transparent
                    opacity={opacity}
                />
            </mesh>
            {/* Traffic cones on top */}
            {Array.from({ length: coneCount }, (_, i) => {
                const cx = -width / 2 + 0.6 + i * (width / coneCount);
                return (
                    <group key={i} position={[cx, OBSTACLE_HEIGHT + 0.01, 0]}>
                        {/* Cone base */}
                        <mesh position={[0, 0.05, 0]}>
                            <boxGeometry args={[0.3, 0.1, 0.3]} />
                            <meshPhongMaterial color="#333333" transparent opacity={opacity} />
                        </mesh>
                        {/* Cone body */}
                        <mesh position={[0, 0.3, 0]}>
                            <coneGeometry args={[0.15, 0.5, 6]} />
                            <meshPhongMaterial
                                color="#FF6600"
                                transparent
                                opacity={opacity}
                            />
                        </mesh>
                        {/* Cone white stripe */}
                        <mesh position={[0, 0.25, 0]}>
                            <coneGeometry args={[0.12, 0.12, 6]} />
                            <meshBasicMaterial
                                color="#ffffff"
                                transparent
                                opacity={opacity * 0.9}
                            />
                        </mesh>
                    </group>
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
