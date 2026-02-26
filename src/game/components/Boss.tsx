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
            body.position.y = BOSS_SIZE * 0.55 + Math.sin(Date.now() * 0.002) * 0.15;
        }
    });

    if (hp <= 0 && phase !== "playing") return null;

    const hpPercent = Math.max(0, hp / maxHP);
    const S = BOSS_SIZE;
    const bossColor = hp > 0 ? "#E74C3C" : "#424242";
    const darkColor = "#C0392B";

    return (
        <group ref={groupRef} position={[0, 0, z]}>
            {/* Head - large sphere */}
            <mesh position={[0, S * 1.15, 0]}>
                <sphereGeometry args={[S * 0.35, 12, 10]} />
                <meshPhongMaterial color={bossColor} shininess={20} />
            </mesh>

            {/* Body / torso */}
            <mesh ref={bodyRef} position={[0, S * 0.55, 0]}>
                <capsuleGeometry args={[S * 0.28, S * 0.5, 6, 10]} />
                <meshPhongMaterial color={bossColor} shininess={20} />
            </mesh>

            {/* Left arm - spread out menacingly */}
            <mesh position={[-S * 0.55, S * 0.7, 0]} rotation={[0, 0, 0.6]}>
                <capsuleGeometry args={[S * 0.1, S * 0.45, 4, 6]} />
                <meshPhongMaterial color={darkColor} shininess={15} />
            </mesh>

            {/* Right arm - spread out */}
            <mesh position={[S * 0.55, S * 0.7, 0]} rotation={[0, 0, -0.6]}>
                <capsuleGeometry args={[S * 0.1, S * 0.45, 4, 6]} />
                <meshPhongMaterial color={darkColor} shininess={15} />
            </mesh>

            {/* Left leg */}
            <mesh position={[-S * 0.15, S * 0.15, 0]}>
                <capsuleGeometry args={[S * 0.12, S * 0.35, 4, 6]} />
                <meshPhongMaterial color={darkColor} shininess={15} />
            </mesh>

            {/* Right leg */}
            <mesh position={[S * 0.15, S * 0.15, 0]}>
                <capsuleGeometry args={[S * 0.12, S * 0.35, 4, 6]} />
                <meshPhongMaterial color={darkColor} shininess={15} />
            </mesh>

            {/* Eyes */}
            <mesh position={[-0.55, S * 1.2, S * 0.3]}>
                <sphereGeometry args={[0.3, 8, 8]} />
                <meshPhongMaterial color="#ffffff" shininess={100} />
            </mesh>
            <mesh position={[0.55, S * 1.2, S * 0.3]}>
                <sphereGeometry args={[0.3, 8, 8]} />
                <meshPhongMaterial color="#ffffff" shininess={100} />
            </mesh>

            {/* Angry pupils */}
            <mesh position={[-0.55, S * 1.18, S * 0.3 + 0.18]}>
                <sphereGeometry args={[0.15, 8, 8]} />
                <meshBasicMaterial color="#1a1a1a" />
            </mesh>
            <mesh position={[0.55, S * 1.18, S * 0.3 + 0.18]}>
                <sphereGeometry args={[0.15, 8, 8]} />
                <meshBasicMaterial color="#1a1a1a" />
            </mesh>

            {/* Angry eyebrows */}
            <mesh position={[-0.55, S * 1.32, S * 0.32]} rotation={[0, 0, 0.3]}>
                <boxGeometry args={[0.5, 0.1, 0.15]} />
                <meshBasicMaterial color="#1a1a1a" />
            </mesh>
            <mesh position={[0.55, S * 1.32, S * 0.32]} rotation={[0, 0, -0.3]}>
                <boxGeometry args={[0.5, 0.1, 0.15]} />
                <meshBasicMaterial color="#1a1a1a" />
            </mesh>

            {/* Mouth - angry frown */}
            <mesh position={[0, S * 1.0, S * 0.32]}>
                <boxGeometry args={[0.8, 0.12, 0.1]} />
                <meshBasicMaterial color="#1a1a1a" />
            </mesh>

            {/* HP text */}
            <Html position={[0, S * 1.55 + 1, 0]} center style={{ pointerEvents: "none" }}>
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
            <mesh position={[0, S * 1.55, S * 0.2]}>
                <boxGeometry args={[S + 1.5, 0.35, 0.1]} />
                <meshBasicMaterial color="#1a1a1a" />
            </mesh>

            {/* HP bar fill */}
            {hpPercent > 0 && (
                <mesh
                    position={[
                        -(S + 1.5) * (1 - hpPercent) * 0.5,
                        S * 1.55,
                        S * 0.2 + 0.06,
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
