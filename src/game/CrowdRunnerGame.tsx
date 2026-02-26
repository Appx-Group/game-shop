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
import { Particles } from "./components/Particles";
import { HUD } from "./ui/HUD";
import { MainMenu } from "./ui/MainMenu";
import { Results } from "./ui/Results";
import { UpgradeShop } from "./ui/UpgradeShop";
import { BossHP } from "./ui/BossHP";
import { FloatingText } from "./ui/FloatingText";
import { Countdown } from "./ui/Countdown";
import { useGameStore } from "./store";
import { levels } from "./levels/levels";

function Scene() {
    const phase = useGameStore((s) => s.phase);
    const levelSegments = useGameStore((s) => s.levelSegments);
    const bossHP = useGameStore((s) => s.bossHP);
    const bossMaxHP = useGameStore((s) => s.bossMaxHP);
    const currentLevel = useGameStore((s) => s.currentLevel);
    const endRampStep = useGameStore((s) => s.endRampStep);

    const showLevel = phase === "playing" || phase === "boss" || phase === "countdown" || phase === "endRamp";

    const levelDef = levels[currentLevel % levels.length];
    const bossZ = levelSegments.length > 0
        ? Math.max(...levelSegments.map((s) => s.z)) + 20
        : 100;
    const endRampZ = bossZ + 15;

    return (
        <>
            <GameCamera />

            {/* Lighting - warm sunlight setup */}
            <ambientLight intensity={0.5} color="#b3c6ff" />
            <directionalLight
                position={[8, 25, 15]}
                intensity={1.0}
                color="#fff5e1"
            />
            <directionalLight
                position={[-5, 10, -10]}
                intensity={0.3}
                color="#8fa8ff"
            />
            {/* Rim light from behind for depth */}
            <directionalLight
                position={[0, 5, 30]}
                intensity={0.2}
                color="#ffcc80"
            />

            {/* Track */}
            <Track />

            {/* Crowd */}
            <Crowd />

            {/* Particles */}
            <Particles />

            {/* Level segments */}
            {showLevel &&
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
            {showLevel && (
                <Boss z={bossZ} hp={bossHP} maxHP={bossMaxHP} />
            )}

            {/* End Ramp */}
            {showLevel && levelDef && (
                <EndRamp
                    z={endRampZ}
                    multipliers={levelDef.endRampMultipliers}
                    currentStep={endRampStep}
                />
            )}

            {/* Sky dome - gradient effect using two large planes */}
            <mesh position={[0, 40, 150]} rotation={[-0.2, 0, 0]}>
                <planeGeometry args={[600, 200]} />
                <meshBasicMaterial color="#87ceeb" />
            </mesh>
            <mesh position={[0, -5, 200]} rotation={[-0.8, 0, 0]}>
                <planeGeometry args={[600, 150]} />
                <meshBasicMaterial color="#a8d8ea" />
            </mesh>

            {/* Distant clouds - decorative */}
            {[30, 70, 120, 180, 250].map((cz, i) => (
                <mesh
                    key={`cloud-${i}`}
                    position={[
                        (i % 2 === 0 ? -1 : 1) * (8 + i * 3),
                        15 + (i % 3) * 3,
                        cz,
                    ]}
                >
                    <sphereGeometry args={[2 + i * 0.5, 8, 6]} />
                    <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
                </mesh>
            ))}
        </>
    );
}

export function CrowdRunnerGame() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isDragging = useRef(false);
    const lastTouchX = useRef(0);
    const smoothedInput = useRef(0);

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
            // Dead zone
            if (Math.abs(dx) < 2) return;
            const sensitivity = 0.015;
            const rawInput = Math.max(-1, Math.min(1, dx * sensitivity));
            // Smooth input
            smoothedInput.current += (rawInput - smoothedInput.current) * 0.25;
            setLateralInput(smoothedInput.current);
        },
        [setLateralInput]
    );

    const handlePointerUp = useCallback(() => {
        isDragging.current = false;
        smoothedInput.current = 0;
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
                <color attach="background" args={["#1a2a3e"]} />
                <fog attach="fog" args={["#1a2a3e", 100, 250]} />
                <Scene />
            </Canvas>

            {/* UI Overlays */}
            <HUD />
            <BossHP />
            <FloatingText />
            <Countdown />
            <MainMenu />
            <Results />
            <UpgradeShop />
        </div>
    );
}
