"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";
import { BOSS_SIZE } from "../constants";
import { useGameStore } from "../store";

interface BossProps {
    z: number;
    hp: number;
    maxHP: number;
}

export function Boss({ z, hp, maxHP }: BossProps) {
    const meshRef = useRef<THREE.Mesh>(null);
    const phase = useGameStore((s) => s.phase);

    useFrame((_, delta) => {
        if (!meshRef.current) return;
        // Shake when being hit
        if (phase === "boss" && hp > 0) {
            meshRef.current.position.x =
                Math.sin(Date.now() * 0.05) * 0.15;
        } else {
            meshRef.current.position.x = 0;
        }
    });

    if (hp <= 0 && phase !== "playing") return null;

    const hpPercent = Math.max(0, hp / maxHP);

    return (
        <group position={[0, 0, z]}>
            {/* Boss body */}
            <mesh ref={meshRef} position={[0, BOSS_SIZE / 2, 0]}>
                <boxGeometry
                    args={[BOSS_SIZE, BOSS_SIZE, BOSS_SIZE * 0.8]}
                />
                <meshLambertMaterial
                    color={hp > 0 ? "#8e24aa" : "#424242"}
                />
            </mesh>

            {/* Boss eyes */}
            <mesh position={[-0.8, BOSS_SIZE * 0.65, BOSS_SIZE * 0.35]}>
                <sphereGeometry args={[0.35, 8, 8]} />
                <meshLambertMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0.8, BOSS_SIZE * 0.65, BOSS_SIZE * 0.35]}>
                <sphereGeometry args={[0.35, 8, 8]} />
                <meshLambertMaterial color="#ffffff" />
            </mesh>

            {/* Pupils */}
            <mesh position={[-0.8, BOSS_SIZE * 0.65, BOSS_SIZE * 0.4 + 0.15]}>
                <sphereGeometry args={[0.15, 8, 8]} />
                <meshLambertMaterial color="#000000" />
            </mesh>
            <mesh position={[0.8, BOSS_SIZE * 0.65, BOSS_SIZE * 0.4 + 0.15]}>
                <sphereGeometry args={[0.15, 8, 8]} />
                <meshLambertMaterial color="#000000" />
            </mesh>

            {/* HP number above head */}
            <Text
                position={[0, BOSS_SIZE + 1.5, 0]}
                fontSize={1.5}
                color="#ff1744"
                anchorX="center"
                anchorY="middle"
                font={undefined}
            >
                {`HP: ${hp}`}
            </Text>

            {/* HP bar background */}
            <mesh position={[0, BOSS_SIZE + 0.5, BOSS_SIZE * 0.35]}>
                <boxGeometry args={[BOSS_SIZE + 1, 0.3, 0.1]} />
                <meshBasicMaterial color="#333333" />
            </mesh>

            {/* HP bar fill */}
            <mesh
                position={[
                    -(BOSS_SIZE + 1) * (1 - hpPercent) * 0.5,
                    BOSS_SIZE + 0.5,
                    BOSS_SIZE * 0.35 + 0.06,
                ]}
            >
                <boxGeometry
                    args={[(BOSS_SIZE + 1) * hpPercent, 0.25, 0.1]}
                />
                <meshBasicMaterial color="#ff1744" />
            </mesh>
        </group>
    );
}
