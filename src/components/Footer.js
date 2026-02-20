"use client";
import Link from "next/link";
import { useLang } from "@/i18n/LangContext";

export default function Footer({ variant = "full" }) {
    const { t } = useLang();

    if (variant === "minimal") {
        return (
            <footer className="footer">
                <div className="footer-bottom">
                    <p>{t("footer_copy")}</p>
                </div>
            </footer>
        );
    }

    return (
        <footer className="footer">
            <div className="footer-grid">
                <div className="footer-about">
                    <Link href="/" className="logo">
                        GEORGIA<span>TOURS</span>
                    </Link>
                    <p>{t("footer_desc")}</p>
                </div>
                <div className="footer-links">
                    <h4>{t("footer_tours")}</h4>
                    <ul>
                        <li><Link href="/tours">Mountain Ajaria</Link></li>
                        <li><Link href="/tours">Canyons</Link></li>
                        <li><Link href="/tours">Svaneti</Link></li>
                    </ul>
                </div>
                <div className="footer-contact">
                    <h4>{t("footer_contact_title")}</h4>
                    <p>{t("footer_phone")}</p>
                    <p>{t("footer_hours")}</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>{t("footer_copy")}</p>
            </div>
        </footer>
    );
}
