"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei/web/Html";
import * as THREE from "three";
import { BOSS_SIZE } from "../constants";
import { useGameStore } from "../store";
import { particlePool } from "./Particles";

interface BossProps {
    z: number;
    hp: number;
    maxHP: number;
}

export function Boss({ z, hp, maxHP }: BossProps) {
    const groupRef = useRef<THREE.Group>(null);
    const bodyRef = useRef<THREE.Mesh>(null);
    const hitFlashRef = useRef(0);
    const lastHP = useRef(hp);
    const phase = useGameStore((s) => s.phase);

    useFrame((_, delta) => {
        if (!groupRef.current || !bodyRef.current) return;
        const body = bodyRef.current;
        const mat = body.material as THREE.MeshPhongMaterial;

        // Detect HP decrease -> flash white + emit particles
        if (hp < lastHP.current && hp > 0) {
            hitFlashRef.current = 0.15;
            particlePool.emit(0, BOSS_SIZE * 0.5, z, 8, false);
        }
        lastHP.current = hp;

        // Hit flash
        if (hitFlashRef.current > 0) {
            hitFlashRef.current -= delta;
            mat.emissive.setHex(0xffffff);
            mat.emissiveIntensity = hitFlashRef.current * 5;
        } else {
            mat.emissive.setHex(0x000000);
            mat.emissiveIntensity = 0;
        }

        // Shake when fighting
        if (phase === "boss" && hp > 0) {
            groupRef.current.position.x = Math.sin(Date.now() * 0.05) * 0.2;
            groupRef.current.rotation.z = Math.sin(Date.now() * 0.03) * 0.04;
        } else {
            groupRef.current.position.x = 0;
            groupRef.current.rotation.z = 0;
        }

        // Boss defeated -> explode particles
        if (hp <= 0 && phase === "boss") {
            particlePool.emit(0, BOSS_SIZE, z, 40, true);
        }

        // Idle bob
        if (phase === "playing") {
            body.position.y = BOSS_SIZE / 2 + Math.sin(Date.now() * 0.002) * 0.15;
        }
    });

    if (hp <= 0 && phase !== "playing") return null;

    const hpPercent = Math.max(0, hp / maxHP);
    const bodyColor = hp > 0 ? "#7b1fa2" : "#424242";
    const S = BOSS_SIZE;

    return (
        <group ref={groupRef} position={[0, 0, z]}>
            {/* Boss body */}
            <mesh ref={bodyRef} position={[0, S / 2, 0]}>
                <boxGeometry args={[S, S, S * 0.8]} />
                <meshPhongMaterial color={bodyColor} shininess={40} />
            </mesh>

            {/* Horns */}
            <mesh position={[-S * 0.3, S + 0.4, 0]} rotation={[0, 0, 0.3]}>
                <coneGeometry args={[0.2, 1, 6]} />
                <meshPhongMaterial color="#4a148c" />
            </mesh>
            <mesh position={[S * 0.3, S + 0.4, 0]} rotation={[0, 0, -0.3]}>
                <coneGeometry args={[0.2, 1, 6]} />
                <meshPhongMaterial color="#4a148c" />
            </mesh>

            {/* Eyes */}
            <mesh position={[-0.8, S * 0.65, S * 0.38]}>
                <sphereGeometry args={[0.4, 8, 8]} />
                <meshPhongMaterial color="#ffffff" shininess={100} />
            </mesh>
            <mesh position={[0.8, S * 0.65, S * 0.38]}>
                <sphereGeometry args={[0.4, 8, 8]} />
                <meshPhongMaterial color="#ffffff" shininess={100} />
            </mesh>

            {/* Angry pupils */}
            <mesh position={[-0.8, S * 0.62, S * 0.42 + 0.15]}>
                <sphereGeometry args={[0.2, 8, 8]} />
                <meshBasicMaterial color="#d50000" />
            </mesh>
            <mesh position={[0.8, S * 0.62, S * 0.42 + 0.15]}>
                <sphereGeometry args={[0.2, 8, 8]} />
                <meshBasicMaterial color="#d50000" />
            </mesh>

            {/* Mouth */}
            <mesh position={[0, S * 0.35, S * 0.42]}>
                <boxGeometry args={[1.2, 0.25, 0.1]} />
                <meshBasicMaterial color="#d50000" />
            </mesh>

            {/* HP text */}
            <Html position={[0, S + 1.8, 0]} center style={{ pointerEvents: "none" }}>
                <div style={{
                    fontSize: "32px",
                    fontWeight: 900,
                    color: "#ff1744",
                    textShadow: "0 2px 6px rgba(0,0,0,0.8), 0 0 2px #000",
                    whiteSpace: "nowrap",
                    fontFamily: "sans-serif",
                    userSelect: "none",
                }}>{`HP: ${hp}`}</div>
            </Html>

            {/* HP bar bg */}
            <mesh position={[0, S + 0.6, S * 0.35]}>
                <boxGeometry args={[S + 1.5, 0.35, 0.1]} />
                <meshBasicMaterial color="#1a1a1a" />
            </mesh>

            {/* HP bar fill */}
            {hpPercent > 0 && (
                <mesh
                    position={[
                        -(S + 1.5) * (1 - hpPercent) * 0.5,
                        S + 0.6,
                        S * 0.35 + 0.06,
                    ]}
                >
                    <boxGeometry args={[(S + 1.5) * hpPercent, 0.3, 0.1]} />
                    <meshBasicMaterial
                        color={hpPercent > 0.5 ? "#4caf50" : hpPercent > 0.25 ? "#ff9800" : "#f44336"}
                    />
                </mesh>
            )}

            {/* Ground shadow */}
            <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[S * 0.6, 16]} />
                <meshBasicMaterial color="#000000" transparent opacity={0.3} />
            </mesh>
        </group>
    );
}
