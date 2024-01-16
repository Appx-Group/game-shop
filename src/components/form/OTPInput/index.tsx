"use client";
import "./styles.scss";

import clsx from "clsx";
import { useRouter } from "@/hooks";
import { ChangeEvent, KeyboardEvent, useEffect, useRef, useState } from "react";

import type { OTPInputProps } from "./types";

export function OTPInput({
    className,
    onFinish,
    defaultValue,
    digits = 6,
    type = "number",
}: OTPInputProps) {
    const { redirect, reload } = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const [isDone, setIsDone] = useState<boolean>(false);
    const [status, setStatus] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [activeInput, setActiveInput] = useState<number>(0);
    const [pastedOtp, setPastedOtp] = useState<string>(defaultValue ?? "");
    const [otp, setOtp] = useState<string[]>(Array(digits).fill(""));

    const reset = () => {
        setOtp(Array(digits).fill(""));
        setPastedOtp("");
        setIsDone(false);
        setActiveInput(0);
        setStatus(null);
    };

    const onChange = (
        { target: { value } }: ChangeEvent<HTMLInputElement>,
        index: number
    ) => {
        if (isDone) return;
        if (value.length > 1) setPastedOtp(value);

        const newOtp = [...otp];
        newOtp[index] =
            value.substring(value.length - 1) === newOtp[index]
                ? value.substring(0, 1)
                : value.substring(value.length - 1);
        setOtp(newOtp);

        if (newOtp[index].length !== 0) {
            setActiveInput(index + 1);
        }
    };

    const onDelete = (
        { key }: KeyboardEvent<HTMLInputElement>,
        index: number
    ) => {
        if (isDone) return;

        if (key === "Control") {
            setTimeout(() => {
                setActiveInput(index + 1);
            }, 100);
        }

        if (["e", "E", "+", "-"].includes(key)) {
            reset();
            reload();
        }

        if (key === "Backspace") {
            const newOtp = [...otp];
            const newPastedOtp = [...pastedOtp.split("")];
            if (newOtp[index].length !== 0) {
                newOtp[index] = "";
                newPastedOtp[index] = "";
            } else {
                setActiveInput(index - 1);
                newPastedOtp[index - 1] = "";
            }
            setOtp(newOtp);
            setPastedOtp(newPastedOtp.join(""));
        }
    };

    useEffect(() => {
        if (!!pastedOtp.length) {
            const newOtp = [...otp];
            for (let i = 0; i < pastedOtp.length; i++) {
                newOtp[i] = pastedOtp[i];
            }
            setOtp(newOtp);
            setTimeout(() => {
                setActiveInput(pastedOtp.length);
            }, 100.001);
        }
    }, [pastedOtp]);

    useEffect(() => {
        inputRef.current?.focus();

        for (let each of otp) {
            if (each.length === 0) {
                return;
            }
        }

        const checkCode = async () => {
            const { success, redirectUrl, callBack } = await onFinish(
                otp.join("")
            );
            setStatus(success ? "success" : "fail");

            if (success) {
                setTimeout(() => {
                    redirect(redirectUrl);
                    if (callBack) callBack();
                }, 1000);
            }
        };

        setIsDone(true);
        setIsLoading(true);
        checkCode();
        setIsLoading(false);

        setTimeout(() => {
            reset();
        }, 1000);
    }, [activeInput, pastedOtp, otp]);

    return (
        <div
            className={clsx(
                "otp-inputs__wrapper",
                className,
                isDone && "done",
                isDone && isLoading ? "in-loading" : "in-progress",
                isDone && status
            )}
        >
            {otp.map((_, index) => (
                <input
                    ref={activeInput === index ? inputRef : null}
                    key={index}
                    type={type}
                    value={otp[index]}
                    maxLength={1}
                    onChange={(e) => onChange(e, index)}
                    onFocus={() => setActiveInput(index)}
                    onKeyDown={(e) => onDelete(e, index)}
                    className="otp-input"
                />
            ))}
        </div>
    );
}
