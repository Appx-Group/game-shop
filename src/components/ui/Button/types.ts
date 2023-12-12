import { ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
    className?: string;
    variant?: "primary" | "secondary" | "fetch-more";
}

export type { ButtonProps };
