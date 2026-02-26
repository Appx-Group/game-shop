"use client";

import { useEffect, useRef, useState } from "react";
import { useGameStore } from "../store";
import { COUNTDOWN_DURATION } from "../constants";

const STEPS = ["3", "2", "1", "GO!"];

export function Countdown() {
    const phase = useGameStore((s) => s.phase);
    const [step, setStep] = useState(0);
    const [scale, setScale] = useState(2);
    const [opacity, setOpacity] = useState(1);
    const rafRef = useRef(0);
    const startRef = useRef(0);
    const stepRef = useRef(0);
    const activeRef = useRef(false);

    useEffect(() => {
        if (phase !== "countdown") {
            activeRef.current = false;
            return;
        }

        activeRef.current = true;
        stepRef.current = 0;
        setStep(0);
        setScale(2);
        setOpacity(1);
        startRef.current = performance.now();

        function loop(time: number) {
            if (!activeRef.current) return;

            const elapsed = (time - startRef.current) / 1000;
            const currentStep = stepRef.current;
            const stepElapsed = elapsed - currentStep * COUNTDOWN_DURATION;
            const frac = stepElapsed / COUNTDOWN_DURATION;

            // Animate: scale from 2 -> 1, opacity from 1 -> fade at end
            setScale(2 - frac * 1);
            setOpacity(frac < 0.7 ? 1 : 1 - (frac - 0.7) / 0.3);

            if (frac >= 1) {
                const next = currentStep + 1;
                if (next >= STEPS.length) {
                    activeRef.current = false;
                    useGameStore.setState({ phase: "playing" });
                    return;
                }
                stepRef.current = next;
                setStep(next);
                startRef.current = time - next * COUNTDOWN_DURATION * 1000;
            }

            rafRef.current = requestAnimationFrame(loop);
        }

        rafRef.current = requestAnimationFrame(loop);
        return () => {
            activeRef.current = false;
            cancelAnimationFrame(rafRef.current);
        };
    }, [phase]);

    if (phase !== "countdown") return null;

    const isGo = STEPS[step] === "GO!";

    return (
        <div
            style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
                zIndex: 25,
            }}
        >
            <div
                style={{
                    fontSize: isGo ? "80px" : "120px",
                    fontWeight: 900,
                    fontFamily: "'Roboto', sans-serif",
                    color: isGo ? "#4caf50" : "#ffffff",
                    opacity,
                    transform: `scale(${scale})`,
                    textShadow: "0 4px 20px rgba(0,0,0,0.8), 0 0 40px rgba(0,0,0,0.4)",
                }}
            >
                {STEPS[step]}
            </div>
        </div>
    );
}
