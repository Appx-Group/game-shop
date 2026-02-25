"use client";

import { useEffect, useRef, useState } from "react";

interface FloatEntry {
    id: number;
    text: string;
    color: string;
    y: number;
    opacity: number;
    scale: number;
    life: number;
}

let nextId = 0;
let pendingTexts: Array<{ text: string; color: string }> = [];

export function addFloatingText(text: string, color: string) {
    pendingTexts.push({ text, color });
}

export function FloatingText() {
    const [entries, setEntries] = useState<FloatEntry[]>([]);
    const rafRef = useRef(0);
    const lastTimeRef = useRef(0);

    useEffect(() => {
        function loop(time: number) {
            const dt = lastTimeRef.current ? (time - lastTimeRef.current) / 1000 : 0.016;
            lastTimeRef.current = time;

            setEntries((prev) => {
                let next = prev;

                // Add pending texts
                if (pendingTexts.length > 0) {
                    const newEntries = pendingTexts.map((p) => ({
                        id: nextId++,
                        text: p.text,
                        color: p.color,
                        y: 0,
                        opacity: 1,
                        scale: 1.5,
                        life: 0,
                    }));
                    pendingTexts = [];
                    next = [...next, ...newEntries];
                }

                // Update existing
                next = next
                    .map((e) => ({
                        ...e,
                        y: e.y - 60 * dt,
                        life: e.life + dt,
                        opacity: Math.max(0, 1 - e.life / 1.2),
                        scale: 1 + Math.max(0, 0.5 - e.life * 2),
                    }))
                    .filter((e) => e.life < 1.2);

                return next;
            });

            rafRef.current = requestAnimationFrame(loop);
        }
        rafRef.current = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(rafRef.current);
    }, []);

    if (entries.length === 0) return null;

    return (
        <div
            style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                zIndex: 15,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            {entries.map((e) => (
                <div
                    key={e.id}
                    style={{
                        position: "absolute",
                        top: `calc(40% + ${e.y}px)`,
                        fontSize: "42px",
                        fontWeight: 900,
                        fontFamily: "'Roboto', sans-serif",
                        color: e.color,
                        opacity: e.opacity,
                        transform: `scale(${e.scale})`,
                        textShadow: "0 2px 8px rgba(0,0,0,0.7), 0 0 20px rgba(0,0,0,0.3)",
                        whiteSpace: "nowrap",
                    }}
                >
                    {e.text}
                </div>
            ))}
        </div>
    );
}
