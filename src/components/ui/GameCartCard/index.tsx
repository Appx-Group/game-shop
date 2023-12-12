import "./styles.scss";

import Image from "next/image";
import { formatCurrency } from "@/utils";

import type { GameCartCardProps } from "./types";

export function GameCartCard({ game, quantity }: GameCartCardProps) {
    const { id, name, price, imgUrl } = game;

    return (
        <div className="game-cart-card">
            <div className="game-cart-card__content">
                <div className="game-cart-card__img">
                    <Image fill src={imgUrl} alt={name} />
                </div>

                <div className="game-cart-card__name">
                    <h4>{name}</h4>
                    <h4>Points</h4>
                </div>

                <div className="game-cart-card__quantity-btn">
                    <button className="decrease quantity-controller">-</button>
                    <input
                        type="number"
                        maxLength={3}
                        className="quantity"
                        defaultValue={quantity}
                    />
                    <button className="increase quantity-controller">+</button>
                </div>
            </div>

            <div className="game-cart-card__footer">
                <h4 className="game-cart-card__price">
                    {formatCurrency(price)}
                </h4>
                <button className="game-cart-card__remove-btn">Remove</button>
            </div>
        </div>
    );
}
