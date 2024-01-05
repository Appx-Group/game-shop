import "./styles.scss";

import InputMask from "react-input-mask";
import clsx from "clsx";

import type { InputProps } from "./types";

export function Input({
    className,
    variant = "primary",
    type = "text",
    register,
    mask,
    maskChar,
    maskPlaceholder,
    ...rest
}: InputProps) {
    return typeof mask !== "undefined" ? (
        <InputMask
            type={type}
            className={`input ${variant} ${className}`}
            mask={mask}
            maskChar={maskChar}
            maskPlaceholder={maskPlaceholder}
            {...register}
            {...rest}
        />
    ) : (
        <input
            type={type}
            className={clsx("input", variant, className)}
            {...register}
            {...rest}
        />
    );
}
