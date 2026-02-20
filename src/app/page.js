"use client";
import Link from "next/link";
import { useLang } from "@/i18n/LangContext";
import { tours } from "@/data/tours";
import TourCard from "@/components/TourCard";
import BlogCard from "@/components/BlogCard";

export default function Home() {
  const { t, lang } = useLang();

  return (
    <>
      {/* Hero */}
      <header
        className="hero"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('/images/hero.png')",
        }}
      >
        <div className="hero-content">
          <h1 className="reveal-text">
            {t("hero_title_1")} <span>{t("hero_title_2")}</span>
          </h1>
          <p>{t("hero_subtitle")}</p>
          <div className="hero-btns">
            <Link href="/tours" className="btn-gold">
              {t("hero_btn_tours")}
            </Link>
            <Link href="/about" className="btn-outline">
              {t("hero_btn_about")}
            </Link>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </header>

      {/* Featured Tours */}
      <section id="tours" className="tours-section">
        <div className="section-header">
          <span className="subtitle">{t("tours_subtitle")}</span>
          <h2>{t("tours_title")}</h2>
        </div>
        <div className="tours-grid">
          {tours.slice(0, 3).map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link
            href="/tours"
            className="btn-outline"
            style={{ color: "var(--primary)", borderColor: "var(--primary)" }}
          >
            {t("all_tours")}
          </Link>
        </div>
      </section>

      {/* About Preview */}
      <section id="about" className="about-section">
        <div className="about-container">
          <div className="about-text">
            <span className="subtitle">{t("about_subtitle")}</span>
            <h2>{t("about_title")}</h2>
            <p>{t("about_desc")}</p>
            <ul className="features-list">
              <li>{t("about_feature_1")}</li>
              <li>{t("about_feature_2")}</li>
              <li>{t("about_feature_3")}</li>
            </ul>
          </div>
          <div className="about-image">
            <img
              src="/images/about.jpg"
              alt="About Us"
            />
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section id="blog" className="blog-section">
        <div className="section-header">
          <span className="subtitle">{t("blog_subtitle")}</span>
          <h2>{t("blog_title")}</h2>
        </div>
        <div className="blog-grid">
          <BlogCard
            slug="georgia-attractions"
            image="/images/blog1.jpg"
            tagKey="tag_articles"
            titleKey="blog_1_title"
            descKey="blog_1_desc"
          />
          <BlogCard
            slug="ski-resorts"
            image="/images/blog2.jpg"
            tagKey="tag_guide"
            titleKey="blog_2_title"
            descKey="blog_2_desc"
          />
          <BlogCard
            slug="ureki-beach"
            image="/images/ureki.jpg"
            tagKey="tag_tips"
            titleKey="blog_3_title"
            descKey="blog_3_desc"
          />
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="reviews-section">
        <div className="section-header">
          <span className="subtitle">{t("reviews_subtitle")}</span>
          <h2>{t("reviews_title")}</h2>
        </div>
        <div className="reviews-grid">
          <div className="review-card">
            <p className="review-text">{t("review_1")}</p>
            <p className="review-author">{t("review_1_author")}</p>
          </div>
          <div className="review-card">
            <p className="review-text">{t("review_2")}</p>
            <p className="review-author">{t("review_2_author")}</p>
          </div>
          <div className="review-card">
            <p className="review-text">{t("review_3")}</p>
            <p className="review-author">{t("review_3_author")}</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="booking-cta">
        <div className="cta-card">
          <h2>{t("cta_title")}</h2>
          <p>{t("cta_desc")}</p>
          <form className="cta-form">
            <input type="text" placeholder={t("cta_name")} required />
            <input type="tel" placeholder={t("cta_phone")} required />
            <button type="submit" className="btn-primary">
              {t("cta_submit")}
            </button>
          </form>
          <div className="messenger-icons">
            <span>Viber</span>
            <span>WhatsApp</span>
            <span>Telegram</span>
          </div>
        </div>
      </section>
    </>
  );
}
