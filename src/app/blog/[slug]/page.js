"use client";
import {
    useParams
} from "next/navigation";
import Link from "next/link";
import { useLang } from "@/i18n/LangContext";
import { getBlogBySlug } from "@/data/blogs";

export default function BlogDetail() {
    const params = useParams();
    const { lang, t } = useLang();
    const blog = getBlogBySlug(params.slug);

    if (!blog) {
        return (
            <main className="page-content" style={{ textAlign: "center", padding: "8rem 2rem" }}>
                <h1>Post not found</h1>
                <Link href="/blog" className="btn-gold" style={{ marginTop: "2rem", display: "inline-block" }}>
                    {t("blog_title")}
                </Link>
            </main>
        );
    }

    const content = blog.content[lang] || blog.content.ru;

    // Simple markdown-to-html: headings, bold, lists
    const renderContent = (text) => {
        return text.split("\n\n").map((block, i) => {
            if (block.startsWith("## ")) {
                return <h2 key={i} style={{ marginTop: "2.5rem", marginBottom: "1rem" }}>{block.replace("## ", "")}</h2>;
            }
            if (block.startsWith("**") && block.endsWith("**")) {
                return <p key={i} style={{ fontWeight: 700, marginBottom: "0.5rem" }}>{block.replace(/\*\*/g, "")}</p>;
            }
            if (block.startsWith("- ")) {
                const items = block.split("\n").filter(l => l.startsWith("- "));
                return (
                    <ul key={i} className="features-list" style={{ margin: "1rem 0 1.5rem 1rem" }}>
                        {items.map((item, j) => (
                            <li key={j}>{item.replace(/^- \*\*(.*?)\*\*/, "$1").replace("- ", "")}</li>
                        ))}
                    </ul>
                );
            }
            return <p key={i} style={{ marginBottom: "1.2rem", lineHeight: 1.8, color: "var(--text-light)" }}>{block}</p>;
        });
    };

    return (
        <>
            <header
                className="tour-header"
                style={{ backgroundImage: `url('${blog.image}')` }}
            >
                <div className="tour-header-content">
                    <span className="blog-tag" style={{ color: "var(--secondary)", fontSize: "0.9rem", marginBottom: "1rem", display: "block" }}>
                        {t(blog.tagKey)}
                    </span>
                    <h1>{t(blog.titleKey)}</h1>
                </div>
            </header>

            <article style={{ maxWidth: 800, margin: "-4rem auto 4rem", background: "white", borderRadius: 20, padding: "3rem", position: "relative", zIndex: 10, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}>
                {renderContent(content)}

                <hr style={{ border: 0, borderTop: "1px solid #eee", margin: "3rem 0 2rem" }} />
                <Link href="/blog" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "none" }}>
                    ← {t("blog_title")}
                </Link>
            </article>
        </>
    );
}
