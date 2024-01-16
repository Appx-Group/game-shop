interface IMessage {
    type: "success" | "error" | "warning" | "info";
    message: string;
}

type MessageContextType = {
    messages: IMessage[];
    addMessage: (message: IMessage) => void;
};

export type { IMessage, MessageContextType };
