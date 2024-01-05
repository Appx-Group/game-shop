import "./not-found.scss";

import Link from "next/link";

export default function NotFound() {
    return (
        <main className="not-found">
            <div className="container">
                <h1 className="not-found__title">
                    Looks like we lost that page…
                </h1>
                <Link href="/" className="button primary">
                    Back home
                </Link>
            </div>
        </main>
    );
}
