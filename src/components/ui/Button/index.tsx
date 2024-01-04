import "./styles.scss";

import clsx from "clsx";

import type { ButtonProps } from "./types";

export function Button({
    children,
    className,
    variant = "primary",
}: ButtonProps) {
    return (
        <button className={clsx("button", variant, className)}>
            {children}
        </button>
    );
}
