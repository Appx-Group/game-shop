import "./styles.scss";

import { ComingSoon } from "@/components/ui";

export default function NewsPage() {
    return (
        <main className="news__page">
            <div className="container">
                <ComingSoon />
            </div>
        </main>
    );
}
