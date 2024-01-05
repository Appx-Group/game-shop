import "./styles.scss";

import type { ButtonProps } from "./types";

export function Button({
    children,
    className,
    variant = "primary",
    ...rest
}: ButtonProps) {
    return (
        <button className={`button ${variant} ${className ?? ""}`} {...rest}>
            {children}
        </button>
    );
}
