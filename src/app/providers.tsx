"use client";
import {
    AuthProvider,
    CartProvider,
    GamesProvider,
    MessageProvider,
} from "@/context";

import type { ProviderProps } from "@/context/types";

export function Providers({ children }: ProviderProps) {
    return (
        <AuthProvider>
            <CartProvider>
                <MessageProvider>
                    <GamesProvider>{children}</GamesProvider>
                </MessageProvider>
            </CartProvider>
        </AuthProvider>
    );
}
