"use client";

import { useFrame, useThree } from "@react-three/fiber";
import {
    CAMERA_OFFSET_Y,
    CAMERA_OFFSET_Z,
    CAMERA_LOOK_AHEAD,
} from "../constants";
import { useGameStore } from "../store";

export function GameCamera() {
    const { camera } = useThree();

    useFrame(() => {
        const state = useGameStore.getState();
        const targetX = state.crowdX * 0.3;
        const targetZ = state.crowdZ + CAMERA_OFFSET_Z;
        const targetY = CAMERA_OFFSET_Y;

        camera.position.x += (targetX - camera.position.x) * 0.05;
        camera.position.y += (targetY - camera.position.y) * 0.05;
        camera.position.z += (targetZ - camera.position.z) * 0.05;

        camera.lookAt(
            state.crowdX * 0.2,
            0,
            state.crowdZ + CAMERA_LOOK_AHEAD
        );
    });

    return null;
}
