"use client";
import { useLang } from "@/i18n/LangContext";

export default function LangSwitcher() {
    const { lang, setLang } = useLang();
    const langs = ["ru", "en", "ge"];
    const labels = { ru: "RU", en: "EN", ge: "GE" };

    return (
        <div className="lang-switcher">
            {langs.map((l) => (
                <button
                    key={l}
                    className={lang === l ? "active" : ""}
                    onClick={() => setLang(l)}
                >
                    {labels[l]}
                </button>
            ))}
        </div>
    );
}
