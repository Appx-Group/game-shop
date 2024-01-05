import type { ReactNode } from "react";

interface FormProps {
    children: ReactNode;
    className?: string;
    onSubmit: () => void;
}

export type { FormProps };
