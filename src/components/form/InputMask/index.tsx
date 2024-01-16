import "@/components/form/Input/styles.scss";

import clsx from "clsx";
import ReactInputMask from "react-input-mask";
import { DEFAULT_INPUT_MASK, DEFAULT_INPUT_PLACEHOLDER } from "@/utils";

import type { InputMaskProps } from "./types";

export function InputMask({
    type,
    className,
    mask,
    maskchar,
    maskplaceholder,
    variant = "primary",
    register,
    ...rest
}: InputMaskProps) {
    return (
        <ReactInputMask
            type={type}
            className={clsx("input", variant, className)}
            mask={mask ?? DEFAULT_INPUT_MASK}
            maskchar={maskchar}
            maskplaceholder={maskplaceholder ?? DEFAULT_INPUT_PLACEHOLDER}
            {...register}
            {...rest}
        />
    );
}
