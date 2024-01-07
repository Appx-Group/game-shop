"use client";
import { useAuth } from "@/hooks";
import { initialState } from "./initial";
import { createContext, useContext } from "react";

import type { ProviderProps } from "@/context/types";

const authContext = createContext(initialState);
export const useAuthContext = () => useContext(authContext);

export function AuthProvider({ children }: ProviderProps) {
    const { accessToken, refreshToken } = useAuth();

    return (
        <authContext.Provider
            value={{
                accessToken,
                refreshToken,
                isAuthenticated: !!accessToken,
            }}
        >
            {children}
        </authContext.Provider>
    );
}
