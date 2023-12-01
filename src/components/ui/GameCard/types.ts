type TGame = {
    id: number;
    name: string;
    slug: string;
    description: string;
    imgUrl: string;
    bannerImgUrl: string;
    products: IProduct[];
};

interface IProduct extends TGame {
    price: number;
    relatedProducts?: IProduct[];
}

interface GameCardProps {
    game: TGame;
}

export type { TGame, IProduct, GameCardProps };
