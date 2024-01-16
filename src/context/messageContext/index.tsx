"use client";
import { initialState } from "./initial";
import { createContext, useContext, useState } from "react";

import type { IMessage } from "./types";
import type { ProviderProps } from "@/context/types";

const messageContext = createContext(initialState);
export const useMessageContext = () => useContext(messageContext);

export function MessageProvider({ children }: ProviderProps) {
    const [messages, setMessages] = useState<IMessage[]>([]);

    const addMessage = (message: IMessage) => {
        setMessages((prevMessages) => [...prevMessages, message]);
        setTimeout(() => {
            setMessages((prevMessages) =>
                prevMessages.filter((prevMessage) => prevMessage !== message)
            );
        }, 3000);
    };

    return (
        <messageContext.Provider value={{ messages, addMessage }}>
            {children}
        </messageContext.Provider>
    );
}
