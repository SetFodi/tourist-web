"use client";
import { useLang } from "@/i18n/LangContext";
import { tours } from "@/data/tours";
import TourCard from "@/components/TourCard";

export default function ToursPage() {
    const { t } = useLang();

    return (
        <main className="page-content">
            <section className="tours-section">
                <div className="section-header">
                    <span className="subtitle">{t("tours_page_subtitle")}</span>
                    <h2>{t("tours_page_title")}</h2>
                </div>
                <div className="tours-grid">
                    {tours.map((tour) => (
                        <TourCard key={tour.slug} tour={tour} />
                    ))}
                </div>
            </section>
        </main>
    );
}
