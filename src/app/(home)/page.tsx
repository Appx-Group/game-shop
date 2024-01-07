import { gamesService } from "@/services";
import { GamesList } from "@/components/list";

import type { TResponse } from "@/app/types";
import type { TGame } from "@/components/ui/GameCard/types";

export default async function Home() {
    const response = await gamesService._getAll<
        TResponse<{ games: TGame[] }>
    >();
    const games = response.data?.games;

    if (!games) return;

    return (
        <main>
            <div className="container"></div>
        </main>
    );
}
