"use client";
import { createContext, useContext, useState, useCallback } from "react";
import { translations } from "./translations";

const LangContext = createContext();

export function LangProvider({ children }) {
    const [lang, setLang] = useState("ru");

    const t = useCallback(
        (key) => translations[lang]?.[key] || translations.ru[key] || key,
        [lang]
    );

    return (
        <LangContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LangContext.Provider>
    );
}

export function useLang() {
    const ctx = useContext(LangContext);
    if (!ctx) throw new Error("useLang must be used within LangProvider");
    return ctx;
}
