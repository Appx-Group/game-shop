"use client";

import { useMemo } from "react";
import { Text } from "@react-three/drei";
import { GATE_WIDTH, GATE_HEIGHT, GATE_GAP } from "../constants";
import type { GateEffect } from "../types";

interface GateProps {
    z: number;
    left: GateEffect;
    right: GateEffect;
    passed?: boolean;
}

function formatGateLabel(effect: GateEffect): string {
    switch (effect.op) {
        case "+":
            return `+${effect.value}`;
        case "-":
            return `-${effect.value}`;
        case "*":
            return `x${effect.value}`;
        case "/":
            return `/${effect.value}`;
    }
}

function isGoodGate(effect: GateEffect): boolean {
    switch (effect.op) {
        case "+":
        case "*":
            return true;
        case "-":
        case "/":
            return false;
    }
}

function SingleGate({
    x,
    z,
    effect,
    opacity,
}: {
    x: number;
    z: number;
    effect: GateEffect;
    opacity: number;
}) {
    const good = isGoodGate(effect);
    const color = good ? "#4caf50" : "#f44336";
    const label = formatGateLabel(effect);

    return (
        <group position={[x, GATE_HEIGHT / 2, z]}>
            <mesh>
                <boxGeometry args={[GATE_WIDTH, GATE_HEIGHT, 0.3]} />
                <meshLambertMaterial
                    color={color}
                    transparent
                    opacity={opacity * 0.7}
                />
            </mesh>
            <Text
                position={[0, 0, 0.2]}
                fontSize={1.2}
                color="white"
                anchorX="center"
                anchorY="middle"
                font={undefined}
            >
                {label}
            </Text>
            {/* Gate frame - top bar */}
            <mesh position={[0, GATE_HEIGHT / 2 - 0.1, 0]}>
                <boxGeometry args={[GATE_WIDTH + 0.2, 0.2, 0.4]} />
                <meshLambertMaterial
                    color={color}
                    transparent
                    opacity={opacity}
                />
            </mesh>
            {/* Gate frame - left post */}
            <mesh position={[-GATE_WIDTH / 2, 0, 0]}>
                <boxGeometry args={[0.2, GATE_HEIGHT, 0.4]} />
                <meshLambertMaterial
                    color={color}
                    transparent
                    opacity={opacity}
                />
            </mesh>
            {/* Gate frame - right post */}
            <mesh position={[GATE_WIDTH / 2, 0, 0]}>
                <boxGeometry args={[0.2, GATE_HEIGHT, 0.4]} />
                <meshLambertMaterial
                    color={color}
                    transparent
                    opacity={opacity}
                />
            </mesh>
        </group>
    );
}

export function GatePair({ z, left, right, passed }: GateProps) {
    const opacity = passed ? 0.2 : 1;
    const leftX = -(GATE_WIDTH / 2 + GATE_GAP / 2);
    const rightX = GATE_WIDTH / 2 + GATE_GAP / 2;

    return (
        <group>
            <SingleGate x={leftX} z={z} effect={left} opacity={opacity} />
            <SingleGate x={rightX} z={z} effect={right} opacity={opacity} />
            {/* Center divider */}
            <mesh position={[0, GATE_HEIGHT / 2, z]}>
                <boxGeometry args={[0.15, GATE_HEIGHT, 0.4]} />
                <meshLambertMaterial color="#ffffff" transparent opacity={opacity * 0.5} />
            </mesh>
        </group>
    );
}
