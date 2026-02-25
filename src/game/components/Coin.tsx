"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CoinProps {
    z: number;
    collected?: boolean;
}

export function Coin({ z, collected }: CoinProps) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((_, delta) => {
        if (meshRef.current && !collected) {
            meshRef.current.rotation.y += delta * 3;
        }
    });

    if (collected) return null;

    return (
        <mesh ref={meshRef} position={[0, 1.2, z]}>
            <cylinderGeometry args={[0.6, 0.6, 0.15, 16]} />
            <meshLambertMaterial color="#ffd700" />
        </mesh>
    );
}
