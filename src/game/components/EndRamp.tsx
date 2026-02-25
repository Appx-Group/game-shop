"use client";

import { Html } from "@react-three/drei/web/Html";
import { TRACK_WIDTH, END_RAMP_STEP_HEIGHT, END_RAMP_STEP_DEPTH } from "../constants";

interface EndRampProps {
    z: number;
    multipliers: number[];
    currentStep?: number;
}

const STEP_COLORS = ["#43a047", "#1e88e5", "#fb8c00", "#e53935"];
const STEP_GLOW = ["#66bb6a", "#42a5f5", "#ffa726", "#ef5350"];

export function EndRamp({ z, multipliers, currentStep = -1 }: EndRampProps) {
    return (
        <group>
            {multipliers.map((mult, i) => {
                const stepZ = z + i * END_RAMP_STEP_DEPTH;
                const stepY = (i + 1) * END_RAMP_STEP_HEIGHT;
                const isActive = i <= currentStep;
                const color = isActive ? "#ffffff" : STEP_COLORS[i % STEP_COLORS.length];
                const glow = isActive ? "#ffeb3b" : STEP_GLOW[i % STEP_GLOW.length];

                return (
                    <group key={i}>
                        {/* Step platform */}
                        <mesh position={[0, stepY / 2, stepZ]}>
                            <boxGeometry
                                args={[TRACK_WIDTH, stepY, END_RAMP_STEP_DEPTH]}
                            />
                            <meshPhongMaterial
                                color={color}
                                shininess={isActive ? 100 : 50}
                                emissive={isActive ? "#ffeb3b" : "#000000"}
                                emissiveIntensity={isActive ? 0.3 : 0}
                                transparent
                                opacity={isActive ? 1 : 0.85}
                            />
                        </mesh>
                        {/* Glow strip on top face */}
                        <mesh
                            position={[0, stepY + 0.01, stepZ]}
                            rotation={[-Math.PI / 2, 0, 0]}
                        >
                            <planeGeometry args={[TRACK_WIDTH, END_RAMP_STEP_DEPTH]} />
                            <meshBasicMaterial
                                color={glow}
                                transparent
                                opacity={0.4}
                            />
                        </mesh>
                        {/* Label */}
                        <Html position={[0, stepY + 0.9, stepZ]} center style={{ pointerEvents: "none" }}>
                            <div style={{
                                fontSize: "36px",
                                fontWeight: 900,
                                color: isActive ? "#ffeb3b" : "white",
                                textShadow: "0 2px 6px rgba(0,0,0,0.8), 0 0 2px #000",
                                whiteSpace: "nowrap",
                                fontFamily: "sans-serif",
                                userSelect: "none",
                            }}>{`x${mult}`}</div>
                        </Html>
                    </group>
                );
            })}
        </group>
    );
}
