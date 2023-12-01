import "./styles.scss";

import Image from "next/image";
import { gamesService } from "@/services";
import { GameProductsList } from "@/components/list";

import type { TParamsSlug, TResponse } from "@/app/types";
import type { TGame } from "@/components/ui/GameCard/types";

export default async function GameDetails({ params: { slug } }: TParamsSlug) {
    const response = await gamesService._getBySlug<TResponse<TGame>>(slug);
    const game = response.data;

    if (!response.success) console.log(response.error.message);
    if (game === null) return;

    return (
        <main className="game__details">
            <div className="banner__wrapper">
                <Image fill src={game.bannerImgUrl} alt={game.name} />
            </div>

            <div className="container">
                <div className="game__header">
                    <div className="game__img">
                        <Image fill src={game.imgUrl} alt={game.name} />
                    </div>

                    <h2 className="game__name">{game.name}</h2>
                </div>

                <div className="game__description">
                    <p className="about">About {game.name}</p>
                    <p>{game.description}</p>
                </div>

                <div className="game__actions">
                    <div className="game__actions--header">
                        <h4 className="title">Other Stores</h4>
                        <p className="description">
                            Check out the most affordable products.
                        </p>
                    </div>

                    <GameProductsList
                        parentSlug={slug}
                        products={game.products}
                    />

                    <div className="game__actions--footer">
                        <h4 className="guide">Satisfaction guarantee</h4>
                        <h4 className="guide">
                            Get help from our customer service 24/7
                        </h4>
                    </div>
                </div>
            </div>
        </main>
    );
}
