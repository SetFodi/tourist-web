"use client";
import { useLang } from "@/i18n/LangContext";
import { blogs } from "@/data/blogs";
import BlogCard from "@/components/BlogCard";

export default function BlogPage() {
    const { t } = useLang();

    return (
        <main className="page-content">
            <section className="blog-section">
                <div className="section-header">
                    <span className="subtitle">{t("blog_subtitle")}</span>
                    <h2>{t("blog_title")}</h2>
                </div>
                <div className="blog-grid">
                    {blogs.map((blog) => (
                        <BlogCard
                            key={blog.slug}
                            slug={blog.slug}
                            image={blog.image}
                            tagKey={blog.tagKey}
                            titleKey={blog.titleKey}
                            descKey={blog.descKey}
                        />
                    ))}
                </div>
            </section>
        </main>
    );
}
