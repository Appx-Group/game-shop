import "./styles.scss";

import Link from "next/link";
import Image from "next/image";

import type { GameCardProps } from "./types";

export function GameCard({ game }: GameCardProps) {
    const { name, slug, imgUrl } = game;

    return (
        <Link href={`/games/${slug}`} className="game-card">
            <div className="game-card__img">
                <Image src={imgUrl} width={232} height={310} alt={name} />
            </div>

            <div className="game-card__content">
                <h4 className="game-card__name">{name}</h4>
            </div>
        </Link>
    );
}
