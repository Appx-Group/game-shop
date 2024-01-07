"use client";
import "./styles.scss";

import Link from "next/link";
import { Button } from "@/components/ui";
import { useForm } from "react-hook-form";
import { useLocalStorage } from "@/hooks";
import { EMAIL_LOCAL_KEY } from "@/utils";
import { Form, InputGroup } from "@/components/form";

import type { TSignupForm } from "./types";

export default function SignUp() {
    const { setLocal } = useLocalStorage();
    const { handleSubmit, register } = useForm<TSignupForm>();

    const onSubmit = (event: TSignupForm) => {
        console.log(event);
        setLocal<string>(EMAIL_LOCAL_KEY, event.email);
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
                        <Button type="submit" className="signup__btn">
                            Sign Up
                        </Button>
                    </div>
                </Form>
            </div>
        </main>
    );
}
