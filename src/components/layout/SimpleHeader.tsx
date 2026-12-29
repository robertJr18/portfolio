import type { ReactNode } from "react";
import { BrandMark } from "@/components/common/BrandMark";
import { profile } from "@/content/profile";
import { useLanguage } from "@/contexts/LanguageContext";

/** Cabecera sin menú, para las páginas de un solo propósito. */
export const SimpleHeader = ({ children, showName = true }: { children: ReactNode; showName?: boolean }) => {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <header className="wrap flex h-[4.5rem] items-center justify-between">
      <p className="flex items-center gap-3">
        <BrandMark className="h-9 w-11" />
        {showName && <span className="display hidden text-lg sm:inline">{profile.name}</span>}
      </p>
      <div className="flex items-center gap-2">
        <button type="button" onClick={toggleLang} aria-label={t.nav.language} className="icon-btn font-bold">{lang === "es" ? "EN" : "ES"}</button>
        {children}
      </div>
    </header>
  );
};
