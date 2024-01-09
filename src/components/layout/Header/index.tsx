"use client";
import "./styles.scss";

import clsx from "clsx";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui";
import { useAuthContext } from "@/context";
import { useCartContext } from "@/context";

import Menu from "./components/Menu";
import Avatar from "./components/Avatar";
import CartBtn from "./components/CartBtn";

export function Header() {
    const {
        methods: { openCart },
    } = useCartContext();
    const { isAuthenticated } = useAuthContext();
    const [openMenu, setOpenMenu] = useState(false);

    const closeMenu = () => {
        setOpenMenu(false);
    };
    return (
        <header className="header">
            <div className="header__wrap">
                <div className="header__left">
                    <Link href="/" className="header__logo">
                        <Icon.logo />
                    </Link>
                </div>
                <div className={clsx("header__right", openMenu && "open")}>
                    <Menu closeMenu={closeMenu} />
                    <div className="header__tools">
                        <CartBtn onClick={openCart} />
                        {isAuthenticated ? (
                            <Link href="/profile" onClick={closeMenu}>
                                <Avatar />
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                onClick={closeMenu}
                                className="header__login"
                            >
                                Login / Sign Up
                            </Link>
                        )}
                    </div>
                </div>
                <button
                    id="burger-menu"
                    className={clsx("header__burger", openMenu && "close")}
                    onClick={() => setOpenMenu((prev) => !prev)}
                >
                    <span></span>
                </button>
            </div>
        </header>
    );
}
