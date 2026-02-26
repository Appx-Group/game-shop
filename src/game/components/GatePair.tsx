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
    const baseColor = good ? "#2ECC71" : "#E74C3C";
    const glowColor = good ? "#58D68D" : "#EC7063";
    const label = formatGateLabel(effect);

    useFrame(() => {
        if (!fillRef.current || opacity < 0.5) return;
        const mat = fillRef.current.material as THREE.MeshBasicMaterial;
        const pulse = 0.45 + Math.sin(Date.now() * 0.004) * 0.15;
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
                    opacity={opacity * 0.55}
                    side={THREE.DoubleSide}
                />
            </mesh>
            {/* Frame top - capsule bar */}
            <mesh position={[0, GATE_HEIGHT / 2 - 0.15, 0]} rotation={[0, 0, Math.PI / 2]}>
                <capsuleGeometry args={[0.15, GATE_WIDTH, 6, 8]} />
                <meshPhongMaterial color={baseColor} transparent opacity={opacity} shininess={30} />
            </mesh>
            {/* Frame left post - cylinder */}
            <mesh position={[-GATE_WIDTH / 2, 0, 0]}>
                <cylinderGeometry args={[0.15, 0.15, GATE_HEIGHT, 8]} />
                <meshPhongMaterial color={baseColor} transparent opacity={opacity} shininess={30} />
            </mesh>
            {/* Frame right post - cylinder */}
            <mesh position={[GATE_WIDTH / 2, 0, 0]}>
                <cylinderGeometry args={[0.15, 0.15, GATE_HEIGHT, 8]} />
                <meshPhongMaterial color={baseColor} transparent opacity={opacity} shininess={30} />
            </mesh>
            {/* Label */}
            <Html position={[0, 0, 0.3]} center style={{ pointerEvents: "none" }}>
                <div style={{
                    fontSize: "42px",
                    fontWeight: 900,
                    color: "white",
                    textShadow: "0 2px 8px rgba(0,0,0,0.7), 0 0 3px #000",
                    whiteSpace: "nowrap",
                    fontFamily: "sans-serif",
                    userSelect: "none",
                }}>{label}</div>
            </Html>
            {/* Ground glow - visible from overhead */}
            <mesh position={[0, -GATE_HEIGHT / 2 + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[GATE_WIDTH, 2]} />
                <meshBasicMaterial color={glowColor} transparent opacity={opacity * 0.3} side={THREE.DoubleSide} />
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
                <cylinderGeometry args={[0.12, 0.12, GATE_HEIGHT, 8]} />
                <meshPhongMaterial color="#e0e0e0" transparent opacity={opacity * 0.7} shininess={40} />
            </mesh>
        </group>
    );
}
