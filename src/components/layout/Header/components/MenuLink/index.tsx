"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import type { MenuLinkProps } from "./types";

import "./styles.scss";

export default function MenuLink({ href, name }: MenuLinkProps) {
    const pathName = usePathname();

    const isActive = pathName === href;
    return (
        <Link className={clsx("menu__link", isActive && "_active")} href={href}>
            {name}
        </Link>
    );
}
