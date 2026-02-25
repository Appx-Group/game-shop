"use client";

import { useCallback, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Crowd } from "./components/Crowd";
import { Track } from "./components/Track";
import { GameCamera } from "./components/GameCamera";
import { GatePair } from "./components/GatePair";
import { Obstacle } from "./components/Obstacle";
import { Coin } from "./components/Coin";
import { Boss } from "./components/Boss";
import { EndRamp } from "./components/EndRamp";
import { HUD } from "./ui/HUD";
import { MainMenu } from "./ui/MainMenu";
import { Results } from "./ui/Results";
import { UpgradeShop } from "./ui/UpgradeShop";
import { BossHP } from "./ui/BossHP";
import { useGameStore } from "./store";
import { getBossZ, getEndRampZ } from "./systems/levelRunner";
import { levels } from "./levels/levels";

function Scene() {
    const phase = useGameStore((s) => s.phase);
    const levelSegments = useGameStore((s) => s.levelSegments);
    const bossHP = useGameStore((s) => s.bossHP);
    const bossMaxHP = useGameStore((s) => s.bossMaxHP);
    const currentLevel = useGameStore((s) => s.currentLevel);

    const levelDef = levels[currentLevel % levels.length];
    const bossZ = levelSegments.length > 0
        ? Math.max(...levelSegments.map((s) => s.z)) + 20
        : 100;
    const endRampZ = bossZ + 15;

    return (
        <>
            <GameCamera />

            {/* Lighting */}
            <ambientLight intensity={0.6} />
            <directionalLight
                position={[10, 20, 10]}
                intensity={0.8}
                castShadow={false}
            />

            {/* Track */}
            <Track />

            {/* Crowd */}
            <Crowd />

            {/* Level segments */}
            {(phase === "playing" || phase === "boss") &&
                levelSegments.map((seg, i) => {
                    switch (seg.type) {
                        case "gates":
                            return (
                                <GatePair
                                    key={`gate-${i}`}
                                    z={seg.z}
                                    left={seg.left}
                                    right={seg.right}
                                    passed={seg.passed}
                                />
                            );
                        case "obstacle":
                            return (
                                <Obstacle
                                    key={`obs-${i}`}
                                    z={seg.z}
                                    pattern={seg.pattern}
                                    passed={seg.passed}
                                />
                            );
                        case "coins":
                            return (
                                <Coin
                                    key={`coin-${i}`}
                                    z={seg.z}
                                    collected={seg.collected}
                                />
                            );
                        default:
                            return null;
                    }
                })}

            {/* Boss */}
            {(phase === "playing" || phase === "boss") && (
                <Boss z={bossZ} hp={bossHP} maxHP={bossMaxHP} />
            )}

            {/* End Ramp */}
            {(phase === "playing" || phase === "boss") && levelDef && (
                <EndRamp
                    z={endRampZ}
                    multipliers={levelDef.endRampMultipliers}
                />
            )}

            {/* Sky / background plane */}
            <mesh position={[0, 20, 200]} rotation={[0, 0, 0]}>
                <planeGeometry args={[500, 100]} />
                <meshBasicMaterial color="#87ceeb" />
            </mesh>
        </>
    );
}

export function CrowdRunnerGame() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isDragging = useRef(false);
    const lastTouchX = useRef(0);

    const setLateralInput = useGameStore((s) => s.setLateralInput);

    const handlePointerDown = useCallback(
        (e: React.PointerEvent) => {
            isDragging.current = true;
            lastTouchX.current = e.clientX;
        },
        []
    );

    const handlePointerMove = useCallback(
        (e: React.PointerEvent) => {
            if (!isDragging.current) return;
            const dx = e.clientX - lastTouchX.current;
            lastTouchX.current = e.clientX;
            const sensitivity = 0.015;
            const input = Math.max(-1, Math.min(1, dx * sensitivity));
            setLateralInput(input);
        },
        [setLateralInput]
    );

    const handlePointerUp = useCallback(() => {
        isDragging.current = false;
        setLateralInput(0);
    }, [setLateralInput]);

    // Keyboard controls
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft" || e.key === "a") {
                setLateralInput(-1);
            } else if (e.key === "ArrowRight" || e.key === "d") {
                setLateralInput(1);
            }
        };
        const handleKeyUp = (e: KeyboardEvent) => {
            if (
                e.key === "ArrowLeft" ||
                e.key === "a" ||
                e.key === "ArrowRight" ||
                e.key === "d"
            ) {
                setLateralInput(0);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
        };
    }, [setLateralInput]);

    return (
        <div
            ref={containerRef}
            style={{
                width: "100%",
                height: "100%",
                position: "relative",
                touchAction: "none",
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
        >
            <Canvas
                camera={{
                    position: [0, 8, -10],
                    fov: 60,
                    near: 0.1,
                    far: 500,
                }}
                gl={{ antialias: true, alpha: false }}
                style={{ width: "100%", height: "100%" }}
            >
                <color attach="background" args={["#1a1a2e"]} />
                <fog attach="fog" args={["#1a1a2e", 80, 200]} />
                <Scene />
            </Canvas>

            {/* UI Overlays */}
            <HUD />
            <BossHP />
            <MainMenu />
            <Results />
            <UpgradeShop />
        </div>
    );
}
