"use client";
import { useParams } from "next/navigation";
import { useLang } from "@/i18n/LangContext";
import { getTourBySlug } from "@/data/tours";

export default function TourDetail() {
    const params = useParams();
    const { lang, t } = useLang();
    const tour = getTourBySlug(params.slug);

    if (!tour) {
        return (
            <main className="page-content" style={{ textAlign: "center", padding: "8rem 2rem" }}>
                <h1>Tour not found</h1>
            </main>
        );
    }

    const timeline = tour.timeline[lang] || tour.timeline.ru;
    const includes = tour.includes[lang] || tour.includes.ru;

    return (
        <>
            <header
                className="tour-header"
                style={{ backgroundImage: `url('${tour.image}')` }}
            >
                <div className="tour-header-content">
                    <h1>{tour.title[lang]}</h1>
                    <p style={{ fontSize: "1.5rem" }}>{tour.subtitle[lang]}</p>
                </div>
            </header>

            <div className="tour-content-container">
                <div className="tour-main">
                    <h2>{t("tour_about")}</h2>
                    <p>{tour.description[lang]}</p>

                    <h3 style={{ marginTop: "2rem" }}>{t("tour_program")}</h3>
                    <div className="timeline">
                        {timeline.map((item, i) => (
                            <div className="timeline-item" key={i}>
                                <span className="timeline-time">{item.time}</span>
                                <h4>{item.title}</h4>
                                {item.desc && <p>{item.desc}</p>}
                            </div>
                        ))}
                    </div>
                </div>

                <aside className="tour-sidebar">
                    <div className="tour-price">
                        {tour.price}{" "}
                        <span style={{ fontSize: "1rem", color: "#666", fontWeight: 400 }}>
                            {t("per_person")}
                        </span>
                    </div>
                    <button
                        className="btn-gold"
                        style={{ width: "100%", marginBottom: "2rem" }}
                    >
                        {t("tour_book")}
                    </button>

                    <div className="tour-meta-grid">
                        <div>
                            <strong>{t("tour_duration")}</strong>
                            <br />
                            {tour.duration[lang]}
                        </div>
                        <div>
                            <strong>{t("tour_difficulty")}</strong>
                            <br />
                            {tour.difficulty[lang]}
                        </div>
                        <div>
                            <strong>{t("tour_group")}</strong>
                            <br />
                            {tour.groupSize[lang]}
                        </div>
                        <div>
                            <strong>{t("tour_transport")}</strong>
                            <br />
                            {tour.transport}
                        </div>
                    </div>

                    <hr style={{ border: 0, borderTop: "1px solid #ddd", margin: "2rem 0" }} />

                    <h4>{t("tour_includes")}</h4>
                    <ul className="features-list" style={{ marginTop: "1rem" }}>
                        {includes.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                </aside>
            </div>
        </>
    );
}
