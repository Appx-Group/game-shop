"use client";

import { Text } from "@react-three/drei";
import { TRACK_WIDTH, END_RAMP_STEP_HEIGHT, END_RAMP_STEP_DEPTH } from "../constants";

interface EndRampProps {
    z: number;
    multipliers: number[];
}

const STEP_COLORS = ["#4caf50", "#2196f3", "#ff9800", "#f44336"];

export function EndRamp({ z, multipliers }: EndRampProps) {
    return (
        <group>
            {multipliers.map((mult, i) => {
                const stepZ = z + i * END_RAMP_STEP_DEPTH;
                const stepY = (i + 1) * END_RAMP_STEP_HEIGHT;
                const color = STEP_COLORS[i % STEP_COLORS.length];

                return (
                    <group key={i}>
                        <mesh
                            position={[0, stepY / 2, stepZ]}
                        >
                            <boxGeometry
                                args={[
                                    TRACK_WIDTH,
                                    stepY,
                                    END_RAMP_STEP_DEPTH,
                                ]}
                            />
                            <meshLambertMaterial
                                color={color}
                                transparent
                                opacity={0.8}
                            />
                        </mesh>
                        <Text
                            position={[0, stepY + 0.8, stepZ]}
                            fontSize={1.2}
                            color="white"
                            anchorX="center"
                            anchorY="middle"
                            font={undefined}
                        >
                            {`x${mult}`}
                        </Text>
                    </group>
                );
            })}
        </group>
    );
}
