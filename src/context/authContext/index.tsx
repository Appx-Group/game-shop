"use client";
import { initialState } from "./initial";
import { useLocalStorage } from "@/hooks";
import { createContext, useContext, useEffect, useState } from "react";
import { ACCESS_TOKEN_LOCAL_KEY, REFRESH_TOKEN_LOCAL_KEY } from "@/utils";

import type { ProviderProps } from "@/context/types";

const authContext = createContext(initialState);
export const useAuthContext = () => useContext(authContext);

export function AuthProvider({ children }: ProviderProps) {
    const [accessToken, setAccessToken] = useState<string>("");
    const [refreshToken, setRefreshToken] = useState<string>("");
    const { getLocal, removeLocal, setLocal } = useLocalStorage();

    useEffect(() => {
        const accessToken = getLocal<string>(ACCESS_TOKEN_LOCAL_KEY);
        const refreshToken = getLocal<string>(REFRESH_TOKEN_LOCAL_KEY);
        if (!!accessToken && !!refreshToken) {
            setAccessToken(accessToken);
            setRefreshToken(refreshToken);
        }
    }, []);

    const logOut = (callBack?: () => void) => {
        setAccessToken("");
        setRefreshToken("");
        removeLocal(ACCESS_TOKEN_LOCAL_KEY);
        removeLocal(REFRESH_TOKEN_LOCAL_KEY);

        if (callBack) callBack();
    };

    const logIn = (accessToken: string, refreshToken: string) => {
        setAccessToken(accessToken);
        setRefreshToken(refreshToken);
        setLocal(ACCESS_TOKEN_LOCAL_KEY, accessToken);
        setLocal(REFRESH_TOKEN_LOCAL_KEY, refreshToken);
    };

    return (
        <authContext.Provider
            value={{
                accessToken,
                refreshToken,
                isAuthenticated: !!accessToken && !!refreshToken,
                logIn,
                logOut,
            }}
        >
            {children}
        </authContext.Provider>
    );
}
