interface OTPInputProps {
    type?: string;
    digits?: number;
    onFinish: (
        otp: string
    ) => Promise<{ success: boolean | undefined; redirectUrl: string }>;
    className?: string;
}

export type { OTPInputProps };
