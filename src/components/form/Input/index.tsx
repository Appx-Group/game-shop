import "./styles.scss";

import type { InputProps } from "./types";

export function Input({
    className,
    variant = "primary",
    type = "text",
    register,
    ...rest
}: InputProps) {
    return (
        <input
            type={type}
            className={`input ${variant} ${className}`}
            {...register}
            {...rest}
        />
    );
}
