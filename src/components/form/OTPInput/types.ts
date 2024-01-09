interface OTPInputProps {
    type?: string;
    digits?: number;
    defaultValue?: string | null;
    onFinish: (otp: string) => Promise<{
        success: boolean | undefined;
        redirectUrl: string;
        callBack?: () => void;
    }>;
    className?: string;
}

export type { OTPInputProps };
