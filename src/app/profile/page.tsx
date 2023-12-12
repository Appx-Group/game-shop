"use client";
import "./styles.scss";

import Link from "next/link";
import { useState } from "react";
import { formatCurrency } from "@/utils";
import { useForm } from "react-hook-form";
import { Button, Icon } from "@/components/ui";
import { Checkbox, Form, InputGroup } from "@/components/form";

type Props = {
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    sms_notification: string;
    email_notification: string;
};

export default function UserProfile() {
    const { handleSubmit, register } = useForm<Props>();
    const [maskedValue, setMaskedValue] = useState<string>("");

    function onSubmit(event: Props) {
        console.log(event);
    }

    function handleMaskedValue(e: string) {
        const values = e
            .split("")
            .filter((x) => !isNaN(Number(x)) && x !== " ");

        console.log(values);

        console.log(
            `+(${values[0] ?? "_"}${values[1] ?? "_"}${
                values[2] ?? "_"
            }) ${values.slice(3, 5)} ${values.slice(5, 8)}-${values.slice(
                8,
                10
            )}-${values.slice(10)}`
        );

        setMaskedValue(
            `+(${values.slice(0, 3)}) ${values.slice(3, 5)} ${values.slice(
                5,
                8
            )}-${values.slice(8, 10)}-${values.slice(10)}`
        );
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
                            defaultValue="_________"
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
                            defaultValue={"Alisherov_044".replaceAll(/./g, "*")}
                            prefixAction={
                                <Button variant="none" className="prefix">
                                    reset
                                </Button>
                            }
                        />
                        <InputGroup
                            id="phone-number"
                            label="Phone Number"
                            type="tel"
                            value={maskedValue}
                            onChange={(e) => handleMaskedValue(e.target.value)}
                            register={register("phone_number")}
                        />
                        <InputGroup
                            disabled
                            id="wallet"
                            label="Wallet"
                            defaultValue={formatCurrency(15)}
                            prefixAction={
                                <Button variant="none" className="prefix">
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
