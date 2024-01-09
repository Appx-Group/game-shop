"use client";
import { useMessageContext } from "@/context";

export function useMessage() {
    const { addMessage } = useMessageContext();

    const message = {
        success: (message: string) => addMessage({ type: "success", message }),
        error: (message: string) => addMessage({ type: "error", message }),
        warning: (message: string) => addMessage({ type: "warning", message }),
        info: (message: string) => addMessage({ type: "info", message }),
    };

    return { message };
}
