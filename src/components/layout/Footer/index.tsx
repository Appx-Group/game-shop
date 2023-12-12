"use client";
import "./styles.scss";

import Link from "next/link";
import { Icon } from "@/components/ui";

export function Footer() {
    const year = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__social">
                    <div className="footer__social--left">
                        <Link href="<facebook>">
                            <Icon.social.facebook />
                        </Link>

                        <Link href="<twitter>">
                            <Icon.social.twitter />
                        </Link>

                        <Link href="<youTube>">
                            <Icon.social.youTube />
                        </Link>
                    </div>

                    <div className="footer__social--right">
                        <button className="scroll-to-top" onClick={scrollToTop}>
                            <Icon.arrowTop />
                        </button>
                    </div>
                </div>

                <div className="footer__separator" />

                <p className="footer__copyright">
                    &copy; {year}, Game shop, Inc. All rights reserved. Game
                    shop, the Game shop logo, Unreal, Unreal Engine, the Unreal
                    Engine logo, Unreal Tournament, and the Unreal Tournament
                    logo are trademarks or registered trademarks of Game shop,
                    Inc. in the United States of America and elsewhere. Other
                    brands or product names are the trademarks of their
                    respective owners.
                </p>

                <div className="footer__privacy">
                    <Link href="/terms-of-service">Terms of Service</Link>
                    <Link href="/privacy-policy">Privacy Policy</Link>
                    <Link href="/store-refund-policy">Store Refund Policy</Link>
                </div>
            </div>
        </footer>
    );
}
