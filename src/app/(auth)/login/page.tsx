"use client";
import "./styles.scss";

import Link from "next/link";
import { Button } from "@/components/ui";
import { useForm } from "react-hook-form";
import { Form, InputGroup } from "@/components/form";

import type { TLoginForm } from "./types";

export default function Login() {
    const { handleSubmit, register } = useForm<TLoginForm>();

    function onSubmit(event: TLoginForm) {
        console.log(event);
    }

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
                            register={register("password", {
                                required: "Please fill the input",
                            })}
                        />
                    </div>

                    <div className="login__page--form-actions">
                        <span className="login__page--form-actions-signup">
                            Don&squo;t have an account?{" "}
                            <Link href="/signup">Sign Up</Link>
                        </span>
                        <Button type="submit" className="login__btn">
                            Log In
                        </Button>
                    </div>
                </Form>
            </div>
        </main>
    );
}
