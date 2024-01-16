"use client";
import { isClient } from "@/utils";
import { Loading } from "@/components/ui";
import { useAuthContext } from "@/context";
import { useMessage, useRouter } from "@/hooks";

export default function LogoutPage() {
    const { message } = useMessage();
    const { redirect } = useRouter();
    const { logOut } = useAuthContext();

    if (!isClient()) return <Loading />;
    logOut(() => message.info("You have been logged out!"));

    return redirect("/login");
}
