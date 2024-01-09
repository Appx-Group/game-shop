"use client";
import "./styles.scss";

import Link from "next/link";
import { isClient } from "@/utils";
import { authService } from "@/services";
import { useForm } from "react-hook-form";
import { useAuthContext } from "@/context";
import { Button, Loading } from "@/components/ui";
import { useSearchParams } from "next/navigation";
import { Form, InputGroup } from "@/components/form";
import { useLoading, useMessage, useRouter } from "@/hooks";

import type { TResponse } from "@/app/types";
import type { TLoginForm, TLoginResponse } from "./types";

export default function LoginPage() {
    const searchParams = useSearchParams();
    const { message } = useMessage();
    const { redirect } = useRouter();
    const { logIn, isAuthenticated } = useAuthContext();
    const { isLoading, startLoad, stopLoad } = useLoading();
    const { handleSubmit, register, reset } = useForm<TLoginForm>();

    const redirectUrl = searchParams.get("redirect") ?? "/";

    if (!isClient()) return <Loading />;
    if (isAuthenticated) redirect("/");

    const onSubmit = async (data: TLoginForm) => {
        startLoad();
        const response = await authService._login<TResponse<TLoginResponse>>(
            data
        );
        stopLoad();
        if (
            response.success &&
            !!response.data?.accessToken.length &&
            !!response.data?.refreshToken.length
        ) {
            logIn(response.data.accessToken, response.data.refreshToken);
            reset();
            redirect(redirectUrl);
            message.success("Logged in successfully!");
        } else {
            message.error(response.error.message ?? "User not found!");
        }
    };

    return (
        <main className="login__page">
            <div className="container">
                <Form
                    onSubmit={handleSubmit(onSubmit)}
                    className="login__page--form"
                >
                    <div className="login__page--form-title">
                        <h1>Welcome Back!</h1>
                        <p>Log in to your account and continue shopping</p>
                    </div>

                    <div className="login__page--form-inputs">
                        <InputGroup
                            id="email"
                            label="Email"
                            register={register("email", {
                                required: "Please fill the input",
                            })}
                        />
                        <InputGroup
                            id="password"
                            label="Password"
                            type="password"
                            register={register("password", {
                                required: "Please fill the input",
                            })}
                        />
                    </div>

                    <div className="login__page--form-actions">
                        <span className="login__page--form-actions-signup">
                            Don&apos;t have an account?{" "}
                            <Link href="/signup">Sign Up</Link>
                        </span>
                        <Button
                            type="submit"
                            className="login__btn"
                            disabled={isLoading}
                            loading={isLoading}
                        >
                            Log In
                        </Button>
                    </div>
                </Form>
            </div>
        </main>
    );
}
