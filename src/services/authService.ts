import { POST } from "./request";
import { confirmationUrl, loginUrl, registerUrl, signupUrl } from "@/utils";

import type { TLoginForm } from "@/app/(auth)/login/types";
import type { TRegisterForm } from "@/app/(auth)/register/types";

export const authService = {
    _signup: async <T>(email: string): Promise<T> =>
        await POST<{ email: string }>(
            signupUrl,
            { email },
            { "content-type": "application/json" }
        ).then((res) => res.json()),
    _confirm: async <T>(email: string, code: number): Promise<T> =>
        await POST<{ email: string; code: number }>(
            confirmationUrl,
            { email, code },
            {
                "content-type": "application/json",
            }
        ).then((res) => res.json()),
    _login: async <T>(data: TLoginForm): Promise<T> =>
        await POST<{ email: string; password: string }>(loginUrl, data, {
            "content-type": "application/json",
        }).then((res) => res.json()),
    _register: async <T>(data: TRegisterForm): Promise<T> =>
        await POST<TRegisterForm>(registerUrl, data, {
            "content-type": "application/json",
        }).then((res) => res.json()),
};
