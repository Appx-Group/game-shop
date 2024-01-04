import "./styles.scss";

import clsx from "clsx";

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
            className={clsx("input", variant, className)}
            {...register}
            {...rest}
        />
    );
}
