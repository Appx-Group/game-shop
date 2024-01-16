type TLoginForm = {
    email: string;
    password: string;
};

type TLoginResponse = {
    accessToken: string;
    refreshToken: string;
};

export type { TLoginForm, TLoginResponse };
