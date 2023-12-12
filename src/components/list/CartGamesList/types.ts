import type { IProduct } from "@/components/ui/GameCard/types";

type TQuantity = {
    quantity: number;
};

interface IProductWithQuantity extends TQuantity, IProduct {}

interface CartGamesListProps {
    games: IProductWithQuantity[];
}

export type { CartGamesListProps };
