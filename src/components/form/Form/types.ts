import type { ReactNode } from "react";

interface FormProps {
    children: ReactNode;
    className?: string;
    onSubmit: (props: any) => void;
}

export type { FormProps };
