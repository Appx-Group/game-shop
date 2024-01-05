import "./styles.scss";

import clsx from "clsx";

import type { SectionProps } from "./types";

export function Section({ title, children, className }: SectionProps) {
    return (
        <section className={clsx("section", className)}>
            <div className="container">
                <div
                    className={clsx(
                        "section__header",
                        className && `${className}__header`
                    )}
                >
                    <h4
                        className={clsx(
                            "section__title",
                            className && `${className}__title`
                        )}
                    >
                        {title}
                    </h4>
                </div>

                {children}
            </div>
        </section>
    );
}
