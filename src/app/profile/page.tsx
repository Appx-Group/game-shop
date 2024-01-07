"use client";
import "./styles.scss";

import Link from "next/link";
import { useAuth } from "@/hooks";
import { useRouter } from "@/hooks";
import { useForm } from "react-hook-form";
import { formatCurrency, isClient } from "@/utils";
import { Button, Icon, Loading } from "@/components/ui";
import { Checkbox, Form, InputGroup } from "@/components/form";

import type { TProfileForm } from "./types";

export default function UserProfile() {
    const { redirect } = useRouter();
    const { isAuthenticated } = useAuth();
    const { handleSubmit, register } = useForm<TProfileForm>();

    if (!isClient()) return <Loading />;
    if (!isAuthenticated) redirect("/login", { redirect: "/profile" });

    function onSubmit(event: TProfileForm) {
        console.log(event);
    }

    return (
        <main className="user-profile">
            <div className="container">
                <header className="user-profile__header">
                    <h1 className="user-profile__title">My Profile</h1>
                    <Link href="/logout" className="user-profile__logout">
                        Log Out <Icon.logout />
                    </Link>
                </header>

                <Form
                    onSubmit={handleSubmit(onSubmit)}
                    className="user-profile__form"
                >
                    <div className="user-profile__data">
                        <InputGroup
                            id="first-name"
                            label="First Name"
                            defaultValue="Sadulla"
                            register={register("first_name")}
                        />
                        <InputGroup
                            id="last-name"
                            label="Last Name"
                            register={register("last_name")}
                        />
                        <InputGroup
                            id="email"
                            label="Email"
                            defaultValue="alisherov@gmail.com"
                            register={register("email")}
                        />
                        <InputGroup
                            disabled
                            id="password"
                            label="Password"
                            type="password"
                            defaultValue={"Alisherov_044".replace(/./g, "*")}
                            prefixAction={
                                <Button type="button" variant="prefix">
                                    reset
                                </Button>
                            }
                        />
                        <InputGroup
                            mask
                            id="phone-number"
                            label="Phone Number"
                            type="tel"
                            register={register("phone_number")}
                        />
                        <InputGroup
                            disabled
                            id="wallet"
                            label="Wallet"
                            defaultValue={formatCurrency(15)}
                            prefixAction={
                                <Button type="button" variant="prefix">
                                    add
                                </Button>
                            }
                        />
                    </div>

                    <div className="user-profile__notifications">
                        <Checkbox
                            id="sms-notification"
                            label="I want to receive SMS notifications."
                            register={register("sms_notification")}
                        />
                        <Checkbox
                            id="email-notification"
                            label="I want to receive emails about Game-Shop updates and news."
                            register={register("email_notification")}
                        />
                    </div>

                    <Button type="submit" className="save-btn">
                        Save
                    </Button>
                </Form>
            </div>
        </main>
    );
}
