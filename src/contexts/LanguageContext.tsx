import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { en } from "@/i18n/en";
import { es, type Dictionary } from "@/i18n/es";
import { readSetting, saveSetting } from "@/lib/storage";

export type Lang = "es" | "en";

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: Dictionary;
}

const dictionaries: Record<Lang, Dictionary> = { es, en };

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(() => (readSetting("lang") === "en" ? "en" : "es"));

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    const next = lang === "es" ? "en" : "es";
    saveSetting("lang", next);
    setLang(next);
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
