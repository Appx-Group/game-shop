import type { ComponentProps } from "react";

interface InputProps extends ComponentProps<"input"> {
    className?: string;
    variant?: "primary" | "secondary";
    register?: any;
    mask?: string;
    maskChar?: string;
    maskPlaceholder?: string;
}

export type { InputProps };
