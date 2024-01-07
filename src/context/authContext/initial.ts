import type { AuthContextType } from "./types";

const initialState: AuthContextType = {
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
};

export { initialState };
