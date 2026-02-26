import "@/styles/main.scss";

import { Roboto } from "next/font/google";

import type { Metadata } from "next";
import type { ReactNode } from "react";

const roboto = Roboto({
    subsets: ["latin"],
    weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
    title: "Crowd Runner",
    description: "A 3D crowd runner game",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body className={roboto.className}>{children}</body>
        </html>
    );
}
