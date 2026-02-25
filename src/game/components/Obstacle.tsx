"use client";

import { TRACK_HALF_WIDTH, OBSTACLE_HEIGHT } from "../constants";

interface ObstacleProps {
    z: number;
    pattern: "left" | "right" | "center" | "narrow";
    passed?: boolean;
}

function getObstaclePositionAndSize(pattern: string): {
    positions: Array<{ x: number; width: number }>;
} {
    switch (pattern) {
        case "left":
            return {
                positions: [{ x: -TRACK_HALF_WIDTH * 0.5, width: TRACK_HALF_WIDTH * 0.9 }],
            };
        case "right":
            return {
                positions: [{ x: TRACK_HALF_WIDTH * 0.5, width: TRACK_HALF_WIDTH * 0.9 }],
            };
        case "center":
            return {
                positions: [{ x: 0, width: TRACK_HALF_WIDTH * 1.2 }],
            };
        case "narrow":
            return {
                positions: [
                    { x: -TRACK_HALF_WIDTH * 0.7, width: TRACK_HALF_WIDTH * 0.5 },
                    { x: TRACK_HALF_WIDTH * 0.7, width: TRACK_HALF_WIDTH * 0.5 },
                ],
            };
        default:
            return { positions: [{ x: 0, width: TRACK_HALF_WIDTH }] };
    }
}

export function Obstacle({ z, pattern, passed }: ObstacleProps) {
    const { positions } = getObstaclePositionAndSize(pattern);
    const opacity = passed ? 0.2 : 0.85;

    return (
        <group>
            {positions.map((pos, i) => (
                <mesh
                    key={i}
                    position={[pos.x, OBSTACLE_HEIGHT / 2, z]}
                >
                    <boxGeometry
                        args={[pos.width, OBSTACLE_HEIGHT, 1.5]}
                    />
                    <meshLambertMaterial
                        color="#d32f2f"
                        transparent
                        opacity={opacity}
                    />
                </mesh>
            ))}
        </group>
    );
}
