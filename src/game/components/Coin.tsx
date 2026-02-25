"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CoinProps {
    z: number;
    collected?: boolean;
}

export function Coin({ z, collected }: CoinProps) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((_, delta) => {
        if (groupRef.current && !collected) {
            groupRef.current.rotation.y += delta * 3;
            groupRef.current.position.y = 1.2 + Math.sin(Date.now() * 0.003) * 0.2;
        }
    });

    if (collected) return null;

    return (
        <group ref={groupRef} position={[0, 1.2, z]}>
            {/* Main coin */}
            <mesh>
                <cylinderGeometry args={[0.6, 0.6, 0.12, 16]} />
                <meshPhongMaterial
                    color="#ffd700"
                    shininess={100}
                    emissive="#ff8f00"
                    emissiveIntensity={0.3}
                />
            </mesh>
            {/* Coin emboss */}
            <mesh position={[0, 0.07, 0]}>
                <cylinderGeometry args={[0.35, 0.35, 0.02, 12]} />
                <meshPhongMaterial color="#ffab00" shininess={120} />
            </mesh>
            {/* Point light glow */}
            <pointLight color="#ffd700" intensity={0.5} distance={4} />
        </group>
    );
}
