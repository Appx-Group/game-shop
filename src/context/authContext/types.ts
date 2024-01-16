type AuthContextType = {
    accessToken: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
    logIn: (accessToken: string, refreshToken: string) => void;
    logOut: (callBack?: () => void) => void;
};

export type { AuthContextType };
