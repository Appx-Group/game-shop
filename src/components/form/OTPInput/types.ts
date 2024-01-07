interface OTPInputProps {
    type?: string;
    digits?: number;
    onFinish: (otp: string) => { success: boolean };
    className?: string;
}

export type { OTPInputProps };
