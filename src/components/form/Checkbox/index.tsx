import "./styles.scss";

import clsx from "clsx";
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
        <div className={clsx("custom-checkbox", variant, className)}>
            <Input type="checkbox" id={id} register={register} />
            <label htmlFor={id}>{label}</label>
        </div>
    );
}
