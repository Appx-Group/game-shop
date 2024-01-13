"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Icon } from "@/components/ui/index";
import Menu from "./components/Menu";
import Avatar from "./components/Avatar";
import CartBtn from "./components/CartBtn";
import { useCartContext } from "@/context";

import "./styles.scss";

export function Header() {
    const {
        methods: { openCart },
    } = useCartContext();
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
                        <Link href="/profile">
                            <Avatar />
                        </Link>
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
