"use client";
import "./styles.scss";

import Link from "next/link";
import { formatCurrency } from "@/utils";
import { Button, Icon } from "@/components/ui";
import { useForm, SubmitHandler } from "react-hook-form";
import { Checkbox, Form, InputGroup } from "@/components/form";

type Props = {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    phone_number: string;
    wallet: string;
    sms_notification: string;
    email_notification: string;
};

export default function UserProfile() {
    const { handleSubmit, register } = useForm<SubmitHandler<Props>>();

    function onSubmit(event: SubmitHandler<Props>) {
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
                            value="Sadulla"
                            disabled
                            register={register("first_name")}
                            prefixAction={
                                <button
                                    type="button"
                                    className="prefix-action-btn"
                                >
                                    <Icon.edit />
                                </button>
                            }
                        />
                        <InputGroup
                            id="last-name"
                            label="Last Name"
                            value="_________"
                            disabled
                            register={register("last_name")}
                            prefixAction={
                                <button
                                    type="button"
                                    className="prefix-action-btn add-btn"
                                >
                                    +
                                </button>
                            }
                        />
                        <InputGroup
                            id="email"
                            label="Email"
                            value="alisherov@gmail.com"
                            disabled
                            register={register("email")}
                            prefixAction={
                                <button
                                    type="button"
                                    className="prefix-action-btn"
                                >
                                    <Icon.edit />
                                </button>
                            }
                        />
                        <InputGroup
                            id="password"
                            label="Password"
                            value={"Alisherov_044".replaceAll(/./g, "*")}
                            disabled
                            register={register("password")}
                            prefixAction={
                                <button
                                    type="button"
                                    className="prefix-action-btn"
                                >
                                    <Icon.edit />
                                </button>
                            }
                        />
                        <InputGroup
                            id="phone-number"
                            label="Phone Number"
                            value="+(__) __ ___-__-__"
                            disabled
                            register={register("phone_number")}
                            prefixAction={
                                <button
                                    type="button"
                                    className="prefix-action-btn add-btn"
                                >
                                    +
                                </button>
                            }
                        />
                        <InputGroup
                            id="wallet"
                            label="Wallet"
                            value={formatCurrency(15)}
                            disabled
                            register={register("wallet")}
                            prefixAction={
                                <button
                                    type="button"
                                    className="prefix-action-btn add-btn"
                                >
                                    +
                                </button>
                            }
                        />
                    </div>

                    <div className="user-profile__notifications">
                        <Checkbox
                            id="sms-notification"
                            label="I want to receive SMS notifications."
                            register={register("sms-notification")}
                        />
                        <Checkbox
                            id="email-notification"
                            label="I want to receive emails about Game-Shop updates and news."
                            register={register("email-notification")}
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
