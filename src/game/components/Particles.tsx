"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const MAX_PARTICLES = 200;
const PARTICLE_LIFE = 1.2;

interface Particle {
    active: boolean;
    life: number;
    x: number;
    y: number;
    z: number;
    vx: number;
    vy: number;
    vz: number;
    color: THREE.Color;
    size: number;
}

const tempMatrix = new THREE.Matrix4();
const tempColor = new THREE.Color();

const GOOD_COLORS = ["#4caf50", "#81c784", "#a5d6a7", "#c8e6c9", "#ffeb3b", "#fff176"];
const BAD_COLORS = ["#f44336", "#ef5350", "#e57373", "#ff8a65", "#ff5722"];

class ParticlePool {
    particles: Particle[] = [];
    constructor() {
        for (let i = 0; i < MAX_PARTICLES; i++) {
            this.particles.push({
                active: false, life: 0,
                x: 0, y: 0, z: 0,
                vx: 0, vy: 0, vz: 0,
                color: new THREE.Color(), size: 1,
            });
        }
    }

    emit(x: number, y: number, z: number, count: number, good: boolean) {
        const colors = good ? GOOD_COLORS : BAD_COLORS;
        let spawned = 0;
        for (let i = 0; i < MAX_PARTICLES && spawned < count; i++) {
            const p = this.particles[i];
            if (!p.active) {
                p.active = true;
                p.life = PARTICLE_LIFE;
                p.x = x + (Math.random() - 0.5) * 2;
                p.y = y + Math.random() * 1.5;
                p.z = z + (Math.random() - 0.5) * 2;
                p.vx = (Math.random() - 0.5) * 8;
                p.vy = Math.random() * 8 + 3;
                p.vz = (Math.random() - 0.5) * 8;
                p.color.set(colors[Math.floor(Math.random() * colors.length)]);
                p.size = 0.1 + Math.random() * 0.2;
                spawned++;
            }
        }
    }

    update(dt: number) {
        for (const p of this.particles) {
            if (!p.active) continue;
            p.life -= dt;
            if (p.life <= 0) {
                p.active = false;
                continue;
            }
            p.vy -= 15 * dt; // gravity
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.z += p.vz * dt;
        }
    }
}

// Singleton pool accessible from outside
export const particlePool = new ParticlePool();

export function Particles() {
    const meshRef = useRef<THREE.InstancedMesh>(null);

    const geometry = useMemo(() => new THREE.BoxGeometry(0.15, 0.15, 0.15), []);
    const material = useMemo(
        () => new THREE.MeshBasicMaterial({ transparent: true }),
        []
    );

    useFrame((_, delta) => {
        const dt = Math.min(delta, 0.05);
        const mesh = meshRef.current;
        if (!mesh) return;

        particlePool.update(dt);

        let count = 0;
        for (let i = 0; i < MAX_PARTICLES; i++) {
            const p = particlePool.particles[i];
            if (!p.active) continue;

            const alpha = Math.min(1, p.life / (PARTICLE_LIFE * 0.3));
            const scale = p.size * (0.5 + p.life / PARTICLE_LIFE * 0.5);

            tempMatrix.makeScale(scale, scale, scale);
            tempMatrix.setPosition(p.x, p.y, p.z);
            mesh.setMatrixAt(count, tempMatrix);

            tempColor.copy(p.color);
            mesh.setColorAt(count, tempColor);
            count++;
        }

        mesh.count = count;
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    });

    return (
        <instancedMesh
            ref={meshRef}
            args={[geometry, material, MAX_PARTICLES]}
            frustumCulled={false}
        />
    );
}
