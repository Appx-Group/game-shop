type TGame = {
    id: number;
    name: string;
    slug: string;
    description: string;
    imgUrl: string;
    bannerImgUrl: string;
};

interface GameCardProps {
    game: TGame;
}

export type { TGame, GameCardProps };
