"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/i18n/LangContext";
import LangSwitcher from "./LangSwitcher";

export default function Navbar() {
    const pathname = usePathname();
    const { t } = useLang();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const isHome = pathname === "/";

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 80);
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close menu on route change
    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    const classes = [
        "navbar",
        isHome ? "navbar-home" : "",
        scrolled ? "scrolled" : "",
    ].filter(Boolean).join(" ");

    const links = [
        { href: "/tours", label: t("nav_tours") },
        { href: "/about", label: t("nav_about") },
        { href: "/blog", label: t("nav_blog") },
        { href: "/contact", label: t("nav_contact") },
    ];

    return (
        <nav className={classes}>
            <div className="nav-container">
                <Link href="/" className="logo">
                    GEORGIA<span>TOURS</span>
                </Link>
                <ul className="nav-links">
                    {links.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={pathname.startsWith(link.href) ? "active" : ""}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <LangSwitcher />
                {isHome && (
                    <button className="btn-primary desktop-only">{t("btn_book")}</button>
                )}
                <button
                    className={`hamburger ${menuOpen ? "open" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
                <ul className="mobile-nav-links">
                    {links.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={pathname.startsWith(link.href) ? "active" : ""}
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="mobile-lang">
                    <LangSwitcher />
                </div>
                {isHome && (
                    <button className="btn-gold" style={{ width: "100%", marginTop: "1rem" }}>
                        {t("btn_book")}
                    </button>
                )}
            </div>
        </nav>
    );
}
