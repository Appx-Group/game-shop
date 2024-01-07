"use client";
import "./styles.scss";

import { OTPInput } from "@/components/form";
import { Button, Loading } from "@/components/ui";
import { useAuth, useLocalStorage, useRouter } from "@/hooks";
import { EMAIL_LOCAL_KEY, formatConfirmEmail, isClient } from "@/utils";

export default function Confirm() {
    const { redirect } = useRouter();
    const { getLocal } = useLocalStorage();
    const { isAuthenticated } = useAuth();

    const email = getLocal<string>(EMAIL_LOCAL_KEY);

    if (!isClient()) return <Loading />;
    if (!email?.length) redirect("<back>");
    if (isAuthenticated) redirect("<back>");

    const onFinish = (otp: string) => {
        return { success: otp === "123456" };
    };

    return (
        <main className="confirm__page">
            <div className="container">
                <div className="confirm__page--title">
                    <h1>Verify Your Account</h1>
                    <p>
                        <span>
                            We emailed you the 6 digit code to{" "}
                            {typeof email === "string" &&
                                formatConfirmEmail(email)}
                        </span>
                        <span>
                            Enter the code below to confirm you email address.
                        </span>
                    </p>
                </div>
                <OTPInput onFinish={(otp: string) => onFinish(otp)} />
                <Button>RESEND</Button>
            </div>
        </main>
    );
}
