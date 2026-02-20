"use client";
import Link from "next/link";
import { useLang } from "@/i18n/LangContext";

export default function BlogCard({ slug, image, tagKey, titleKey, descKey }) {
    const { t } = useLang();
    return (
        <Link href={`/blog/${slug}`} className="blog-card" style={{ textDecoration: "none", color: "inherit" }}>
            <div
                className="blog-img"
                style={{ backgroundImage: `url('${image}')` }}
            ></div>
            <div className="blog-content">
                <span className="blog-tag">{t(tagKey)}</span>
                <h3>{t(titleKey)}</h3>
                <p>{t(descKey)}</p>
                <span className="read-more">{t("read_more")}</span>
            </div>
        </Link>
    );
}
