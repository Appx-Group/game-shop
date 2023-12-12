import "./styles.scss";

import type { SectionProps } from "./types";

export function Section({ title, children, className }: SectionProps) {
    return (
        <section className={`section ${className || ""}`}>
            <div className="container">
                <div className={`section__header ${className || ""}__header`}>
                    <h4 className={`section__title ${className || ""}__title`}>
                        {title}
                    </h4>
                </div>

                {children}
            </div>
        </section>
    );
}
