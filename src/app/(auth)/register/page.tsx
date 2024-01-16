"use client";
import "./styles.scss";

import { authService } from "@/services";
import { useForm } from "react-hook-form";
import { useAuthContext } from "@/context";
import { Button, Loading } from "@/components/ui";
import { EMAIL_LOCAL_KEY, isClient } from "@/utils";
import { Form, InputGroup } from "@/components/form";
import { useLoading, useLocalStorage, useMessage, useRouter } from "@/hooks";

import type { TResponse } from "@/app/types";
import type { TLoginResponse } from "@/app/(auth)/login/types";
import type { TRegisterForm, TRegisterResponse } from "./types";

export default function RegisterPage() {
    const { redirect } = useRouter();
    const { message } = useMessage();
    const { getLocal, removeLocal } = useLocalStorage();
    const { isAuthenticated, logIn } = useAuthContext();
    const { isLoading, startLoad, stopLoad } = useLoading();
    const { handleSubmit, register, reset } = useForm<TRegisterForm>();

    const email = getLocal<string>(EMAIL_LOCAL_KEY);

    if (!isClient()) return <Loading />;
    if (!email?.length) redirect("/signup");
    if (isAuthenticated) redirect("<back>");

    const onSubmit = async (data: TRegisterForm) => {
        data.phone = `+${data.phone.replace(/\D/g, "")}`;

        startLoad();
        const response = await authService._register<
            TResponse<TRegisterResponse>
        >({ ...data, email: email as string });
        stopLoad();

        if (response.success && !!email?.length) {
            const loginResponse = await authService._login<
                TResponse<TLoginResponse>
            >({
                email,
                password: data.password,
            });

            if (
                loginResponse.success &&
                !!loginResponse.data?.accessToken &&
                !!loginResponse.data?.refreshToken
            ) {
                logIn(
                    loginResponse.data.accessToken,
                    loginResponse.data.refreshToken
                );
                reset();
                removeLocal(EMAIL_LOCAL_KEY);
                message.success("Registered successfully!");

                setTimeout(() => {
                    redirect("/");
                }, 200);
            } else {
                message.error(loginResponse.error.message);
            }
        } else {
            message.error(response.error.message ?? "Something went wrong!");
        }
    };

    return (
        <main className="register__page">
            <div className="container">
                <Form
                    onSubmit={handleSubmit(onSubmit)}
                    className="register__form"
                >
                    <div className="register__form--title">
                        <h1>Register</h1>
                        <p>Fill in the form below with your details</p>
                    </div>

                    <div className="register__form--inputs">
                        <InputGroup
                            id="first-name"
                            label="First Name"
                            register={register("firstName")}
                        />
                        <InputGroup
                            id="last-name"
                            label="Last Name"
                            register={register("lastName")}
                        />
                        <InputGroup
                            mask
                            id="phone-number"
                            label="Phone Number"
                            type="tel"
                            register={register("phone")}
                        />
                        <InputGroup
                            type="password"
                            id="password"
                            label="Password"
                            register={register("password")}
                        />
                    </div>

                    <Button
                        type="submit"
                        className="register-btn"
                        disabled={isLoading}
                        loading={isLoading}
                    >
                        Register
                    </Button>
                </Form>
            </div>
        </main>
    );
}
