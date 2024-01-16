import "./styles.scss";

import clsx from "clsx";

import type { ButtonProps } from "./types";

export function Button({
    children,
    className,
    loading,
    variant = "primary",
    ...rest
}: ButtonProps) {
    return (
        <button className={clsx("button", variant, className)} {...rest}>
            {!loading ? (
                children
            ) : (
                <span className="button__loading">
                    <div className="button__loading--dot first"></div>
                    <div className="button__loading--dot second"></div>
                    <div className="button__loading--dot third"></div>
                </span>
            )}
        </button>
    );
}
