// export const baseUrl = process.env.BASE_URL;
export const baseUrl = "https://partner-shop-api.main-gate.appx.uz/api";

// game
export const gamesUrl = "game";
export const gameUrlBySlug = (slug: string) => `game/${slug}`;

// user
export const loginUrl = "user/login";
export const signupUrl = "user/signup";
export const registerUrl = "user/register";
export const confirmationUrl = "user/confirmation";
