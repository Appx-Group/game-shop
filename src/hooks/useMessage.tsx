"use client";
import { useMessageContext } from "@/context";

export function useMessage() {
    const { addMessage } = useMessageContext();

    const message = {
        success: (message: string | string[]) =>
            addMessage({
                type: "success",
                message:
                    typeof message === "string" ? message : message.join(" "),
            }),
        error: (message: string | string[]) =>
            addMessage({
                type: "error",
                message:
                    typeof message === "string" ? message : message.join(" "),
            }),
        warning: (message: string | string[]) =>
            addMessage({
                type: "warning",
                message:
                    typeof message === "string" ? message : message.join(" "),
            }),
        info: (message: string | string[]) =>
            addMessage({
                type: "info",
                message:
                    typeof message === "string" ? message : message.join(" "),
            }),
    };

    return { message };
}
