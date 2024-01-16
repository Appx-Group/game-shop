import type { ReactNode } from "react";

interface MessageProps {
    children: ReactNode;
    type: "success" | "error" | "warning" | "info";
}

export type { MessageProps };
