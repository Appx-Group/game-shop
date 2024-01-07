import "./styles.scss";

import { Input, InputMask } from "@/components/form";

import type { InputGroupProps } from "./types";

export function InputGroup({
    id,
    label,
    prefixAction,
    mask = false,
    ...rest
}: InputGroupProps) {
    return (
        <div className="input-group">
            <header className="input-group__header">
                <label htmlFor={id}>{label}</label>
                {prefixAction ? prefixAction : null}
            </header>
            {mask ? (
                <InputMask id={id} {...rest} />
            ) : (
                <Input id={id} {...rest} />
            )}
        </div>
    );
}
