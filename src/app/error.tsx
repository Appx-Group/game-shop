"use client";
import { Error as ErrorComponent } from "@/components/layout";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return <ErrorComponent error={error} reset={reset} />;
}
