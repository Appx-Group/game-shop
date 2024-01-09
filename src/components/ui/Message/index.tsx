"use client";
import "./styles.scss";

import clsx from "clsx";
import { isClient } from "@/utils";
import { createPortal } from "react-dom";
import { Icon, Loading } from "@/components/ui";

import type { MessageProps } from "./types";

export function Message({ children, type }: MessageProps) {
    if (!isClient()) return <Loading />;

    const icons = {
        success: <Icon.message.success />,
        error: <Icon.message.error />,
        warning: <Icon.message.warning />,
        info: <Icon.message.info />,
    };

    return createPortal(
        <div className={clsx("message", type)}>
            <span className="message__text">{children}</span>
            {icons[type]}
        </div>,
        document.getElementById("messages") ?? document.body
    );
}
