type TRegisterForm = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
};

type TRegisterResponse = {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    confirmationCode: number | null;
    isEmailConfirmed: boolean;
    wallet: {
        id: number;
        balance: string;
        status: "ACTIVE" | "INACTIVE" | string;
        type: "DEFAULT" | "PREMIUM" | string;
    };
};

export type { TRegisterForm, TRegisterResponse };
