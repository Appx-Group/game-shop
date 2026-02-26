"use client";

import dynamic from "next/dynamic";

const CrowdRunnerGame = dynamic(
    () => import("@/game/CrowdRunnerGame").then((mod) => mod.CrowdRunnerGame),
    { ssr: false }
);

export default function CrowdRunnerPage() {
    return <CrowdRunnerGame />;
}
