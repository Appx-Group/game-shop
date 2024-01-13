"use client";
import { Error as ErrorComponent } from "@/components/layout";

import type { ErrorPageProps } from "./types";

export default function Error({ error, reset }: ErrorPageProps) {
    return <ErrorComponent error={error} reset={reset} />;
}
