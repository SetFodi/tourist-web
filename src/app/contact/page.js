"use client";
import { useLang } from "@/i18n/LangContext";

export default function ContactPage() {
    const { t } = useLang();

    return (
        <main className="page-content">
            <section className="booking-cta">
                <div className="cta-card">
                    <h2>{t("contact_title")}</h2>
                    <p>{t("contact_desc")}</p>
                    <div
                        style={{
                            margin: "2rem 0",
                            fontSize: "1.5rem",
                            fontWeight: 800,
                        }}
                    >
                        {t("footer_phone")}
                    </div>
                    <form className="cta-form">
                        <input type="text" placeholder={t("cta_name")} required />
                        <input type="tel" placeholder={t("cta_phone")} required />
                        <button type="submit" className="btn-primary">
                            {t("contact_submit")}
                        </button>
                    </form>
                    <div className="messenger-icons">
                        <span>Viber</span>
                        <span>WhatsApp</span>
                        <span>Telegram</span>
                    </div>
                </div>
            </section>

            <section
                style={{
                    padding: "4rem 2rem",
                    maxWidth: 800,
                    margin: "0 auto",
                    textAlign: "center",
                }}
            >
                <h2>{t("contact_map_title")}</h2>
                <p>{t("contact_map_desc")}</p>
                <div
                    style={{
                        marginTop: "2rem",
                        background: "#eee",
                        height: 300,
                        borderRadius: 20,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#888",
                    }}
                >
                    [Карта Батуми]
                </div>
            </section>
        </main>
    );
}
