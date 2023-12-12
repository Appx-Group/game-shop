import { IProduct } from "@/components/ui/GameCard/types";

interface GameProductsListProps {
    products: IProduct[];
    parentSlug: string;
}

export type { GameProductsListProps };
