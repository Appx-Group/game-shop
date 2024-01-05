"use client";
import "./styles.scss";

import { useError } from "@/hooks";
import { Button } from "@/components/ui";

import type { ErrorPageProps } from "@/app/types";

export function Error({ error, reset }: ErrorPageProps) {
    const { logError } = useError();

    logError(error);

    return (
        <main className="error-page">
            <div className="container">
                <h1 className="error-page__title">Something went wrong!</h1>
                <Button onClick={() => reset()}>Try again</Button>
            </div>
        </main>
    );
}
