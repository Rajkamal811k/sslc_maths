import { createContext, useContext, useState } from "react";
import { translations } from "../i18n/translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem("magizh_lang") || "en");

  const toggleLanguage = (nextLang) => {
    const order = ["en", "ta", "tg"];
    const target = nextLang || order[(order.indexOf(lang) + 1) % order.length];
    setLang(target);
    localStorage.setItem("magizh_lang", target);
  };

  const t = translations[lang] || translations.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang: toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
