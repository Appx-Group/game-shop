import type { InputProps } from "@/components/form/Input/types";

interface InputMaskProps extends InputProps {
    mask?: string;
    maskchar?: string;
    maskplaceholder?: string;
}

export type { InputMaskProps };
