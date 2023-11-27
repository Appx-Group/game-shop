import "./styles.scss";

import { GameCard } from "@/components/ui";

import type { GamesListProps } from "./types";

export function GamesList({ games }: GamesListProps) {
    return (
        <div className="container">
            <div className="games__list">
                {games.map((game) => (
                    <GameCard game={game} key={game.id} />
                ))}
            </div>
        </div>
    );
}
