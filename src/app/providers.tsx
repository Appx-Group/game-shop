"use client";
import { AuthProvider, CartProvider } from "@/context";

import type { ProviderProps } from "@/context/types";

export function Providers({ children }: ProviderProps) {
    return (
        <AuthProvider>
            <CartProvider>{children}</CartProvider>
        </AuthProvider>
    );
}
