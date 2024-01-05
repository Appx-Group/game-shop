import type { IProduct } from "@/components/ui/GameCard/types";

interface ICartProduct extends IProduct {
    quantity: number;
}

type CartContextType = {
    isOpen: boolean;
    cart: ICartProduct[];
    methods: {
        openCart: () => void;
        closeCart: () => void;
        addToCart: (product: ICartProduct) => void;
        deleteFromCart: (id: number) => void;
        increaseQuantity: (id: number) => void;
        decreaseQuantity: (id: number) => void;
    };
};

export type { CartContextType, ICartProduct };
