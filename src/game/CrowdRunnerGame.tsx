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

            {/* Lighting - bright daylight setup */}
            <ambientLight intensity={0.7} color="#ffffff" />
            <directionalLight
                position={[10, 30, 15]}
                intensity={1.3}
                color="#fff8e8"
            />
            <directionalLight
                position={[-5, 15, -10]}
                intensity={0.4}
                color="#c4d4ff"
            />
            {/* Rim light from behind for depth */}
            <directionalLight
                position={[0, 8, 30]}
                intensity={0.25}
                color="#ffdd99"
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
            <mesh position={[0, 60, 200]} rotation={[-0.2, 0, 0]}>
                <planeGeometry args={[800, 300]} />
                <meshBasicMaterial color="#87CEEB" />
            </mesh>
            <mesh position={[0, -5, 250]} rotation={[-0.8, 0, 0]}>
                <planeGeometry args={[800, 200]} />
                <meshBasicMaterial color="#B0E0E6" />
            </mesh>

            {/* Distant clouds - decorative */}
            {[50, 100, 160, 230, 310].map((cz, i) => (
                <mesh
                    key={`cloud-${i}`}
                    position={[
                        (i % 2 === 0 ? -1 : 1) * (12 + i * 4),
                        25 + (i % 3) * 4,
                        cz,
                    ]}
                >
                    <sphereGeometry args={[3 + i * 0.7, 8, 6]} />
                    <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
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
                    position: [0, 18, -8],
                    fov: 50,
                    near: 0.1,
                    far: 500,
                }}
                gl={{ antialias: true, alpha: false }}
                style={{ width: "100%", height: "100%" }}
            >
                <color attach="background" args={["#87CEEB"]} />
                <fog attach="fog" args={["#87CEEB", 150, 350]} />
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
