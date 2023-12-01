import "./styles.scss";

import { GameProductCard } from "@/components/ui";

import type { GameProductsListProps } from "./types";

export function GameProductsList({
    products,
    parentSlug,
}: GameProductsListProps) {
    return (
        <div className="game-products__list">
            {products.map((product) => (
                <GameProductCard
                    product={product}
                    parentSlug={parentSlug}
                    key={product.id}
                />
            ))}
        </div>
    );
}
