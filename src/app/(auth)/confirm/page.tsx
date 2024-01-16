"use client";
import "./styles.scss";

import { useEffect } from "react";
import { TResponse } from "@/app/types";
import { authService } from "@/services";
import { OTPInput } from "@/components/form";
import { Button, Loading } from "@/components/ui";
import { useSearchParams } from "next/navigation";
import {
    CONFIRM_DATE_LOCAL_KEY,
    EMAIL_LOCAL_KEY,
    formatConfirmEmail,
    isClient,
} from "@/utils";
import {
    useAuth,
    useLocalStorage,
    useMessage,
    useRouter,
    useTimer,
} from "@/hooks";

export default function ConfirmPage() {
    const searchParams = useSearchParams();
    const { message } = useMessage();
    const { isAuthenticated } = useAuth();
    const { redirect, reload } = useRouter();
    const { getLocal, setLocal, removeLocal } = useLocalStorage();

    const redirectedCode = searchParams.get("code");

    const email = getLocal<string>(EMAIL_LOCAL_KEY);
    const date = getLocal<Date | string>(CONFIRM_DATE_LOCAL_KEY);

    const { minutes, seconds, timeOver, parse, stopTimer } = useTimer(
        2,
        "minutes",
        new Date(date as string)
    );

    const { timeOver: timeOut, stopTimer: stopTimeOut } = useTimer(
        5,
        "minutes",
        new Date(date as string)
    );

    useEffect(() => {
        if (timeOut) {
            removeLocal(EMAIL_LOCAL_KEY);
            removeLocal(CONFIRM_DATE_LOCAL_KEY);
            message.warning("Time out. Please try again!");
        }
    }, [timeOut]);

    if (!isClient()) return <Loading />;
    if (!email?.length) redirect("<back>");
    if (isAuthenticated) redirect("/");

    const resend = () => {
        setLocal(CONFIRM_DATE_LOCAL_KEY, new Date());
        reload();
    };

    const onFinish = async (otp: string) => {
        const response = await authService._confirm<
            TResponse<{ isEmailConfirmed: boolean }>
        >(email as string, Number(otp));

        return {
            success: response.data?.isEmailConfirmed,
            redirectUrl: "/register",
            callBack: () => {
                stopTimer();
                stopTimeOut();
                removeLocal(CONFIRM_DATE_LOCAL_KEY);
            },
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
                    <span className="counterdown">
                        {parse(minutes)}:{parse(seconds)}
                    </span>
                </div>
                <OTPInput
                    onFinish={(otp: string) => onFinish(otp)}
                    defaultValue={redirectedCode}
                />
                <Button disabled={!timeOver} onClick={resend}>
                    RESEND
                </Button>
            </div>
        </main>
    );
}
