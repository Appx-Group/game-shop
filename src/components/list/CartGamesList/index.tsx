import "./styles.scss";

import { GameCartCard } from "@/components/ui";

import type { CartGamesListProps } from "./types";

export function CartGamesList({ games }: CartGamesListProps) {
    return (
        <div className="cart-games__list">
            {games.map((game) => (
                <GameCartCard
                    game={game}
                    key={game.id}
                    quantity={game.quantity}
                />
            ))}
        </div>
    );
}
