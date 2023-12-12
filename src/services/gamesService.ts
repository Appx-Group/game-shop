import { GET } from "./request";
import { gameUrlBySlug, gamesUrl } from "@/utils/urls";

export const gamesService = {
    _getAll: async <T>(): Promise<T> =>
        await GET(gamesUrl).then((res) => res.json()),
    _getBySlug: async <T>(slug: string): Promise<T> =>
        await GET(gameUrlBySlug(slug)).then((res) => res.json()),
};
