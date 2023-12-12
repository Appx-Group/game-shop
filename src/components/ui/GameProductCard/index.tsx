import "./styles.scss";

import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui";
import { formatCurrency } from "@/utils";

import type { GameProductCardProps } from "./types";

export function GameProductCard({ product, parentSlug }: GameProductCardProps) {
    const { name, imgUrl, price, slug } = product;

    return (
        <div className="game-product-card">
            <div className="game-product-card__img">
                <Image fill src={imgUrl} alt={name} />
            </div>

            <div className="game-product-card__content">
                <Link
                    href={`/games/${parentSlug}/${slug}`}
                    className="game-product-card__name"
                >
                    {name}
                </Link>
                <div className="game-product-card__price">
                    {formatCurrency(price)}
                </div>
            </div>

            <button className="game-product-card__cart-btn">
                <Icon.cartIcon />
            </button>
        </div>
    );
}
