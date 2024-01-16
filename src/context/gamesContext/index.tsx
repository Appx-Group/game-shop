"use client";
import { initialState } from "./initial";
import { gamesService } from "@/services";
import { createContext, useContext, useEffect, useState } from "react";

import type { TResponse } from "@/app/types";
import type { ProviderProps } from "@/context/types";
import type { TGame } from "@/components/ui/GameCard/types";

const gamesContext = createContext(initialState);
export const useGamesContext = () => useContext(gamesContext);

export function GamesProvider({ children }: ProviderProps) {
    const [games, setGames] = useState<TGame[]>([]);

    useEffect(() => {
        const fetchGames = async () => {
            const response = await gamesService._getAll<
                TResponse<{ games: TGame[] }>
            >();

            if (
                response.success &&
                typeof response.data?.games !== "undefined"
            ) {
                setGames(response.data?.games);
            }
        };

        fetchGames();
    }, []);

    return (
        <gamesContext.Provider value={{ games }}>
            {children}
        </gamesContext.Provider>
    );
}
