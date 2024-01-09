import { POST } from "./request";
import { confirmationUrl, signupUrl } from "@/utils";

export const userService = {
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
};
