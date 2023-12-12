import type { ReactNode } from "react";
import type { InputProps } from "../Input/types";

interface InputGroupProps extends InputProps {
    id: string;
    label: string;
    prefixAction?: ReactNode;
}

export type { InputGroupProps };
