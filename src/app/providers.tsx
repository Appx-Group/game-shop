"use client";
import { CartProvider } from "@/context";
import { ProviderProps } from "@/context/types";

export function Providers({ children }: ProviderProps) {
    return <CartProvider>{children}</CartProvider>;
}
