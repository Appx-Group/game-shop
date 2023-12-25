export const baseUrl = process.env.BASE_URL;

// game
export const gamesUrl = "games";
export const gameUrlBySlug = (slug: string) => `games/${slug}`;
