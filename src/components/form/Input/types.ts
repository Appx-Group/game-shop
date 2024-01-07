import type { ComponentProps } from "react";

interface InputProps extends ComponentProps<"input"> {
    className?: string;
    variant?: "primary" | "secondary";
    register?: any;
}

export type { InputProps };
