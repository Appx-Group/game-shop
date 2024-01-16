"use client";
import { isClient } from "@/utils";
import { Loading } from "@/components/ui";
import { useGamesContext } from "@/context";
import { GamesList } from "@/components/list";

export default function HomePage() {
    const { games } = useGamesContext();

    if (!isClient()) return <Loading />;
    if (!games) return;

    return (
        <main>
            <div className="container">
                <GamesList games={games} />
            </div>
        </main>
    );
}
