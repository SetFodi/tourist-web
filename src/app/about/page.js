"use client";
import { useLang } from "@/i18n/LangContext";

export default function AboutPage() {
    const { t, lang } = useLang();

    return (
        <main className="page-content">
            <section className="about-section">
                <div className="about-container">
                    <div className="about-text">
                        <span className="subtitle">{t("about_page_story_sub")}</span>
                        <h2>{t("about_page_story_title")}</h2>
                        <p>{t("about_page_story_p1")}</p>
                        <p>{t("about_page_story_p2")}</p>
                    </div>
                    <div className="about-image">
                        <img
                            src="/images/about.jpg"
                            alt="Georgia Culture"
                            style={{
                                borderRadius: "20px",
                                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                            }}
                        />
                    </div>
                </div>

                {/* Values */}
                <div style={{ maxWidth: 1200, margin: "0 auto", padding: "4rem 2rem" }}>
                    <div className="section-header">
                        <h2>{t("about_page_values_title")}</h2>
                    </div>
                    <div className="values-grid">
                        <div className="value-card">
                            <span className="value-icon">🛡️</span>
                            <h3>{t("about_page_safety")}</h3>
                            <p>{t("about_page_safety_desc")}</p>
                        </div>
                        <div className="value-card">
                            <span className="value-icon">🍷</span>
                            <h3>{t("about_page_auth")}</h3>
                            <p>{t("about_page_auth_desc")}</p>
                        </div>
                        <div className="value-card">
                            <span className="value-icon">💬</span>
                            <h3>{t("about_page_comfort")}</h3>
                            <p>{t("about_page_comfort_desc")}</p>
                        </div>
                    </div>
                </div>

                {/* Fleet */}
                <div className="about-container" style={{ marginTop: "4rem" }}>
                    <div className="about-image">
                        <img
                            src="/images/blog1.jpg"
                            alt="Our Fleet"
                            style={{
                                borderRadius: "20px",
                                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                            }}
                        />
                    </div>
                    <div className="about-text">
                        <span className="subtitle">{t("about_page_fleet_sub")}</span>
                        <h2>{t("about_page_fleet_title")}</h2>
                        <p>{t("about_page_fleet_desc")}</p>
                        <ul className="features-list">
                            <li>✅ {lang === "ru" ? "Кондиционер и климат-контроль" : lang === "en" ? "Air conditioning and climate control" : "კონდიციონერი"}</li>
                            <li>✅ {lang === "ru" ? "Откидные сидения" : lang === "en" ? "Reclining seats" : "დასაკეცი სავარძლები"}</li>
                            <li>✅ Wi-Fi</li>
                            <li>✅ {lang === "ru" ? "Вода для каждого гостя" : lang === "en" ? "Water for each guest" : "წყალი თითოეული სტუმრისთვის"}</li>
                        </ul>
                    </div>
                </div>
            </section>
        </main>
    );
}
