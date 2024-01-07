import { GET } from "./request";
import { gameUrlBySlug, gamesUrl } from "@/utils/urls";

export const gamesService = {
    _getAll: async <T>(accessToken?: string | null): Promise<T> =>
        await GET(gamesUrl, {
            headers: { Authorization: `Bearer ${accessToken}` },
        }).then((res) => res.json()),
    _getBySlug: async <T>(
        slug: string,
        accessToken?: string | null
    ): Promise<T> =>
        await GET(gameUrlBySlug(slug), {
            headers: { Authorization: `Bearer ${accessToken}` },
        }).then((res) => res.json()),
};
