"use client";
import "./styles.scss";

import { TResponse } from "@/app/types";
import { userService } from "@/services";
import { OTPInput } from "@/components/form";
import { Button, Loading } from "@/components/ui";
import {
    CONFIRM_DATE_LOCAL_KEY,
    EMAIL_LOCAL_KEY,
    formatConfirmEmail,
    isClient,
} from "@/utils";
import { useAuth, useLocalStorage, useRouter, useTimer } from "@/hooks";

export default function Confirm() {
    const { isAuthenticated } = useAuth();
    const { redirect, reload } = useRouter();
    const { getLocal, setLocal, removeLocal } = useLocalStorage();

    const email = getLocal<string>(EMAIL_LOCAL_KEY);
    const date = getLocal<Date | string>(CONFIRM_DATE_LOCAL_KEY);

    const { minutes, seconds, timeOver, parse, stopTimer } = useTimer(
        2,
        "minutes",
        new Date(date as string)
    );

    if (timeOver) {
        // removeLocal(EMAIL_LOCAL_KEY);
        // removeLocal(CONFIRM_DATE_LOCAL_KEY);
    }

    const resend = () => {
        setLocal(CONFIRM_DATE_LOCAL_KEY, new Date());
        reload();
    };

    if (!isClient()) return <Loading />;
    if (!email?.length) redirect("<back>");
    if (isAuthenticated) redirect("<back>");

    const onFinish = async (otp: string) => {
        const response = await userService._confirm<
            TResponse<{ isEmailConfirmed: boolean }>
        >(email as string, Number(otp));

        return {
            success: response.data?.isEmailConfirmed,
            redirectUrl: "/",
        };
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
                    {!timeOver && (
                        <span className="counterdown">
                            {parse(minutes)}:{parse(seconds)}
                        </span>
                    )}
                </div>
                <OTPInput onFinish={(otp: string) => onFinish(otp)} />
                <Button disabled={!timeOver} onClick={resend}>
                    RESEND
                </Button>
            </div>
        </main>
    );
}
