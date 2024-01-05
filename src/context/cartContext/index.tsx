"use client";
import { initialState } from "./initial";
import { CART_LOCAL_KEY } from "@/utils";
import { useLocalStorage } from "@/hooks";
import { createContext, useContext, useEffect, useState } from "react";

import type { ICartProduct } from "./types";
import type { ProviderProps } from "@/context/types";

const cartContext = createContext(initialState);
export const useCartContext = () => useContext(cartContext);

export function CartProvider({ children }: ProviderProps) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [cart, setCart] = useState<ICartProduct[]>([]);
    const { getLocal, updateLocal } = useLocalStorage();

    useEffect(() => {
        const localCart = getLocal<ICartProduct[]>(CART_LOCAL_KEY);
        if (localCart) setCart(localCart);
    }, []);

    const methods = {
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addToCart: (product: ICartProduct) => {
            const newCart = [...cart, { ...product, quantity: 1 }];
            setCart(newCart);
            updateLocal<ICartProduct[]>(CART_LOCAL_KEY, newCart);
        },
        deleteFromCart: (id: number) => {
            const newCart = cart.filter((product) => product.id !== id);
            setCart(newCart);
            updateLocal<ICartProduct[]>(CART_LOCAL_KEY, newCart);
        },
        increaseQuantity: (id: number) => {
            const newCart = cart.map((product) =>
                product.id === id
                    ? { ...product, quantity: product.quantity + 1 }
                    : product
            );
            setCart(newCart);
            updateLocal<ICartProduct[]>(CART_LOCAL_KEY, newCart);
        },
        decreaseQuantity: (id: number) => {
            const newCart = cart.map((product) =>
                product.id === id
                    ? { ...product, quantity: product.quantity - 1 }
                    : product
            );
            setCart(newCart);
            updateLocal<ICartProduct[]>(CART_LOCAL_KEY, newCart);
        },
    };

    return (
        <cartContext.Provider value={{ isOpen, cart, methods }}>
            {children}
        </cartContext.Provider>
    );
}
