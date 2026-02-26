"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
    CAMERA_OFFSET_Y,
    CAMERA_OFFSET_Z,
    CAMERA_LOOK_AHEAD,
} from "../constants";
import { useGameStore } from "../store";

// Screen shake state accessible from outside
export const shakeState = { intensity: 0, decay: 4 };

export function triggerShake(intensity: number) {
    shakeState.intensity = Math.max(shakeState.intensity, intensity);
}

export function GameCamera() {
    const { camera } = useThree();
    const shakeOffset = useRef({ x: 0, y: 0 });

    useFrame((_, delta) => {
        const state = useGameStore.getState();
        const dt = Math.min(delta, 0.05);

        // Base camera target
        const targetX = state.crowdX * 0.15;
        const targetZ = state.crowdZ + CAMERA_OFFSET_Z;
        const targetY = CAMERA_OFFSET_Y;

        // Smooth follow
        camera.position.x += (targetX - camera.position.x + shakeOffset.current.x) * 0.07;
        camera.position.y += (targetY - camera.position.y + shakeOffset.current.y) * 0.07;
        camera.position.z += (targetZ - camera.position.z) * 0.07;

        // Screen shake
        if (shakeState.intensity > 0.001) {
            shakeOffset.current.x = (Math.random() - 0.5) * shakeState.intensity * 0.5;
            shakeOffset.current.y = (Math.random() - 0.5) * shakeState.intensity * 0.3;
            shakeState.intensity *= Math.max(0, 1 - shakeState.decay * dt);
        } else {
            shakeOffset.current.x *= 0.9;
            shakeOffset.current.y *= 0.9;
            shakeState.intensity = 0;
        }

        camera.lookAt(
            state.crowdX * 0.1,
            0,
            state.crowdZ + CAMERA_LOOK_AHEAD
        );
    });

    return null;
}
