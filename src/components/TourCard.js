"use client";
import Link from "next/link";
import { useLang } from "@/i18n/LangContext";

export default function TourCard({ tour }) {
    const { lang } = useLang();
    return (
        <Link
            href={`/tours/${tour.slug}`}
            className="tour-card"
            style={{ "--bg-url": `url('${tour.image}')`, textDecoration: "none" }}
        >
            <div className="tour-badge">
                {tour.price} / {lang === "ru" ? "чел" : lang === "en" ? "person" : "ადამ"}
            </div>
            <div className="tour-info">
                <h3>{tour.title[lang]}</h3>
                <p>{tour.shortDesc[lang]}</p>
                <div className="tour-meta">
                    <span>🕒 {tour.duration[lang]}</span>
                    {tour.location && <span>📍 {tour.location[lang]}</span>}
                </div>
            </div>
        </Link>
    );
}
