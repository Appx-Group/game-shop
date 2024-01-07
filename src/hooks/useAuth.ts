"use client";
import { useLocalStorage } from "@/hooks";
import { ACCESS_TOKEN_LOCAL_KEY, REFRESH_TOKEN_LOCAL_KEY } from "@/utils";

export function useAuth() {
    const { getLocal } = useLocalStorage();

    const accessToken = getLocal<string>(ACCESS_TOKEN_LOCAL_KEY);
    const refreshToken = getLocal<string>(REFRESH_TOKEN_LOCAL_KEY);

    return { accessToken, refreshToken, isAuthenticated: !!accessToken };
}
