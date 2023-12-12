import "./styles.scss";

import { Input } from "@/components/form";

import type { CheckboxProps } from "./types";

export function Checkbox({
    id,
    label,
    className,
    variant = "primary",
    register,
}: CheckboxProps) {
    return (
        <div className={`custom-checkbox ${variant} ${className}`}>
            <Input type="checkbox" id={id} register={register} />
            <label htmlFor={id}>{label}</label>
        </div>
    );
}
