import "./styles.scss";

import { Input } from "@/components/form";

import type { InputGroupProps } from "./types";

export function InputGroup({
    id,
    label,
    prefixAction,
    ...rest
}: InputGroupProps) {
    return (
        <div className="input-group">
            <header className="input-group__header">
                <label htmlFor={id}>{label}</label>
                {prefixAction ? prefixAction : null}
            </header>
            <Input {...rest} id={id} />
        </div>
    );
}
