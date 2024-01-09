"use client";
import "./styles.scss";

import { Message } from "@/components/ui";
import { useMessageContext } from "@/context";

export function Messages() {
    const { messages } = useMessageContext();

    return (
        <div className="messages" id="messages">
            {messages.map(({ message, type }, index) => (
                <Message key={index} type={type}>
                    {message}
                </Message>
            ))}
        </div>
    );
}
