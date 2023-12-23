"use client";
import { ProviderProps } from "./types";
import { createContext, useContext, useState } from "react";

type CartContextType = {
    isOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
};

const initialState: CartContextType = {
    isOpen: false,
    openCart: () => {},
    closeCart: () => {},
};

const cartContext = createContext(initialState);

export const useCartContext = () => useContext(cartContext);

export function CartProvider({ children }: ProviderProps) {
    const [isOpen, setIsOpen] = useState(false);

    const openCart = () => setIsOpen(true);

    const closeCart = () => setIsOpen(false);

    return (
        <cartContext.Provider value={{ isOpen, openCart, closeCart }}>
            {children}
        </cartContext.Provider>
    );
}
