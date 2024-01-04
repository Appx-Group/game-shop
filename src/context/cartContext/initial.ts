import type { CartContextType } from "./types";

const initialState: CartContextType = {
    isOpen: false,
    cart: [],
    methods: {
        openCart: () => {},
        closeCart: () => {},
        addToCart: () => {},
        deleteFromCart: () => {},
        increaseQuantity: () => {},
        decreaseQuantity: () => {},
    },
};

export { initialState };
