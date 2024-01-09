"use client";
import { AuthProvider, CartProvider, MessageProvider } from "@/context";

import type { ProviderProps } from "@/context/types";

export function Providers({ children }: ProviderProps) {
    return (
        <AuthProvider>
            <CartProvider>
                <MessageProvider>{children}</MessageProvider>
            </CartProvider>
        </AuthProvider>
    );
}
