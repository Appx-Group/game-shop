"use client";
import "./styles.scss";

import Link from "next/link";
import { userService } from "@/services";
import { Button } from "@/components/ui";
import { useForm } from "react-hook-form";
import { Form, InputGroup } from "@/components/form";
import { CONFIRM_DATE_LOCAL_KEY, EMAIL_LOCAL_KEY } from "@/utils";
import { useLoading, useLocalStorage, useMessage, useRouter } from "@/hooks";

import type { TResponse } from "@/app/types";
import type { TSignupForm, TSignupResponse } from "./types";

export default function SignUp() {
    const { message } = useMessage();
    const { redirect } = useRouter();
    const { setLocal } = useLocalStorage();
    const { isLoading, startLoad, stopLoad } = useLoading();
    const { handleSubmit, register, reset } = useForm<TSignupForm>();

    const onSubmit = async ({ email }: TSignupForm) => {
        startLoad();
        const response = await userService._signup<TResponse<TSignupResponse>>(
            email
        );
        stopLoad();
        if (response.data?.code === "CONFIRMATION_LINK_SENT") {
            setLocal<string>(EMAIL_LOCAL_KEY, email);
            setLocal<Date | string>(CONFIRM_DATE_LOCAL_KEY, new Date());
            reset();
            redirect("/confirm");
        } else {
            message.error(response.error.message);
        }
    };

    return (
        <main className="signup__page">
            <div className="container">
                <Form
                    onSubmit={handleSubmit(onSubmit)}
                    className="signup__page--form"
                >
                    <div className="signup__page--form-title">
                        <h1>Create an Account!</h1>
                        <p>
                            Enter Email account that we will send 6 digit code
                            to confirm Signup process
                        </p>
                    </div>

                    <InputGroup
                        id="email"
                        label="Email"
                        register={register("email", {
                            required: "Please fill the input",
                        })}
                    />

                    <div className="signup__page--form-actions">
                        <span className="signup__page--form-actions-login">
                            Already have an account?{" "}
                            <Link href="/login">Login</Link>
                        </span>
                        <Button
                            type="submit"
                            className="signup__btn"
                            disabled={isLoading}
                            loading={isLoading}
                        >
                            Sign Up
                        </Button>
                    </div>
                </Form>
            </div>
        </main>
    );
}
