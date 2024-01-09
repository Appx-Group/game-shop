import "./styles.scss";

import Link from "next/link";

export function ComingSoon() {
    return (
        <div className="coming-soon">
            <div className="coming-soon__title">
                <h1>Coming Soon</h1>
            </div>

            <div className="coming-soon__actions">
                <Link href="/" className="button primary">
                    Go to store
                </Link>

                <span>or</span>

                <Link href="/" className="button primary">
                    Back home
                </Link>
            </div>
        </div>
    );
}
