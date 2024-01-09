import type { ComponentProps, ReactNode } from "react";

interface ButtonProps extends ComponentProps<"button"> {
    children: ReactNode;
    className?: string;
    loading?: boolean;
    variant?: "primary" | "secondary" | "fetch-more" | "prefix" | "none";
}

export type { ButtonProps };
