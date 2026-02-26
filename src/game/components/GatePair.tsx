"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei/web/Html";
import * as THREE from "three";
import { GATE_WIDTH, GATE_HEIGHT, GATE_GAP } from "../constants";
import type { GateEffect } from "../types";

function formatGateLabel(effect: GateEffect): string {
    switch (effect.op) {
        case "+": return `+${effect.value}`;
        case "-": return `-${effect.value}`;
        case "*": return `x${effect.value}`;
        case "/": return `/${effect.value}`;
    }
}

function isGoodGate(effect: GateEffect): boolean {
    return effect.op === "+" || effect.op === "*";
}

function SingleGate({
    x, z, effect, opacity,
}: {
    x: number; z: number; effect: GateEffect; opacity: number;
}) {
    const fillRef = useRef<THREE.Mesh>(null);
    const good = isGoodGate(effect);
    const baseColor = good ? "#2e7d32" : "#c62828";
    const glowColor = good ? "#66bb6a" : "#ef5350";
    const label = formatGateLabel(effect);

    useFrame(() => {
        if (!fillRef.current || opacity < 0.5) return;
        const mat = fillRef.current.material as THREE.MeshBasicMaterial;
        const pulse = 0.4 + Math.sin(Date.now() * 0.004) * 0.15;
        mat.opacity = pulse;
    });

    return (
        <group position={[x, GATE_HEIGHT / 2, z]}>
            {/* Glowing fill */}
            <mesh ref={fillRef}>
                <boxGeometry args={[GATE_WIDTH, GATE_HEIGHT, 0.15]} />
                <meshBasicMaterial
                    color={glowColor}
                    transparent
                    opacity={opacity * 0.45}
                    side={THREE.DoubleSide}
                />
            </mesh>
            {/* Frame top */}
            <mesh position={[0, GATE_HEIGHT / 2 - 0.12, 0]}>
                <boxGeometry args={[GATE_WIDTH + 0.3, 0.25, 0.5]} />
                <meshPhongMaterial color={baseColor} transparent opacity={opacity} shininess={60} />
            </mesh>
            {/* Frame left post */}
            <mesh position={[-GATE_WIDTH / 2, 0, 0]}>
                <boxGeometry args={[0.25, GATE_HEIGHT, 0.5]} />
                <meshPhongMaterial color={baseColor} transparent opacity={opacity} shininess={60} />
            </mesh>
            {/* Frame right post */}
            <mesh position={[GATE_WIDTH / 2, 0, 0]}>
                <boxGeometry args={[0.25, GATE_HEIGHT, 0.5]} />
                <meshPhongMaterial color={baseColor} transparent opacity={opacity} shininess={60} />
            </mesh>
            {/* Label */}
            <Html position={[0, 0, 0.3]} center style={{ pointerEvents: "none" }}>
                <div style={{
                    fontSize: "36px",
                    fontWeight: 900,
                    color: "white",
                    textShadow: "0 2px 6px rgba(0,0,0,0.8), 0 0 2px #000",
                    whiteSpace: "nowrap",
                    fontFamily: "sans-serif",
                    userSelect: "none",
                }}>{label}</div>
            </Html>
            {/* Ground glow */}
            <mesh position={[0, -GATE_HEIGHT / 2 + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[GATE_WIDTH, 1.5]} />
                <meshBasicMaterial color={glowColor} transparent opacity={opacity * 0.25} side={THREE.DoubleSide} />
            </mesh>
        </group>
    );
}

export function GatePair({ z, left, right, passed }: {
    z: number; left: GateEffect; right: GateEffect; passed?: boolean;
}) {
    const opacity = passed ? 0.15 : 1;
    const leftX = -(GATE_WIDTH / 2 + GATE_GAP / 2);
    const rightX = GATE_WIDTH / 2 + GATE_GAP / 2;

    return (
        <group>
            <SingleGate x={leftX} z={z} effect={left} opacity={opacity} />
            <SingleGate x={rightX} z={z} effect={right} opacity={opacity} />
            <mesh position={[0, GATE_HEIGHT / 2, z]}>
                <cylinderGeometry args={[0.1, 0.1, GATE_HEIGHT, 8]} />
                <meshPhongMaterial color="#e0e0e0" transparent opacity={opacity * 0.7} shininess={80} />
            </mesh>
        </group>
    );
}
