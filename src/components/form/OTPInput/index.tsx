"use client";
import "./styles.scss";

import clsx from "clsx";
import { ChangeEvent, KeyboardEvent, useEffect, useRef, useState } from "react";

import type { OTPInputProps } from "./types";

export function OTPInput({
    className,
    onFinish,
    digits = 6,
    type = "number",
}: OTPInputProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isDone, setIsDone] = useState<boolean>(false);
    const [status, setStatus] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [activeInput, setActiveInput] = useState<number>(0);
    const [otp, setOtp] = useState<string[]>(Array(digits).fill(""));

    const onChange = (
        { target: { value } }: ChangeEvent<HTMLInputElement>,
        index: number
    ) => {
        if (isDone) return;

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

        if (key === "Backspace") {
            const newOtp = [...otp];
            if (newOtp[index].length !== 0) {
                newOtp[index] = "";
            } else {
                setActiveInput(index - 1);
            }
            setOtp(newOtp);
        }
    };

    useEffect(() => {
        inputRef.current?.focus();

        for (let each of otp) {
            if (each.length === 0) {
                return;
            }
        }

        setIsDone(true);
        setIsLoading(true);
        const { success } = onFinish(otp.join(""));
        setStatus(success ? "success" : "fail");
        setIsLoading(false);

        setTimeout(() => {
            setOtp(Array(digits).fill(""));
            setIsDone(false);
            setActiveInput(0);
            setStatus(null);
        }, 1000);
    }, [activeInput]);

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
                    maxLength={1}
                    value={otp[index]}
                    onChange={(e) => onChange(e, index)}
                    onFocus={() => setActiveInput(index)}
                    onKeyDown={(e) => onDelete(e, index)}
                    className="otp-input"
                />
            ))}
        </div>
    );
}
