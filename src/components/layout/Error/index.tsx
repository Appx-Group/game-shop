"use client";
import "./styles.scss";

interface ErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export function Error({ error, reset }: ErrorProps) {
    return (
        <main className="error-page">
            <div className="container">
                <h1 className="error-page__title">Something went wrong!</h1>
                <button onClick={() => reset()}>Try again</button>
            </div>
        </main>
    );
}
