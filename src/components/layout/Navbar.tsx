import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandMark } from "@/components/common/BrandMark";
import { profile } from "@/content/profile";
import { useLanguage } from "@/contexts/LanguageContext";
import { useActiveSection } from "@/hooks/use-active-section";
import { SectionLink } from "./SectionLink";
import { SectionLinks } from "./SectionLinks";
import { SectionRail } from "./SectionRail";
import { sectionIds } from "./navigation";

/** Secciones de fondo negro: al pasar sobre ellas el vidrio se vuelve oscuro. */
const darkAt = (y: number) =>
  ["experience", "contact"].some((id) => {
    const box = document.getElementById(id)?.getBoundingClientRect();
    return !!box && box.top <= y && box.bottom > y;
  });

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setDark(darkAt(40));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`topbar fixed inset-x-0 top-0 z-50 ${open ? "bg-white" : ""}`} data-glass={scrolled && !open} data-dark={dark && !open}>
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
          <SectionLink to="top" aria-label={`${profile.name}. ${t.nav.home}`} className="flex items-center gap-3">
            <BrandMark className="h-9 w-11" />
            <span className="display hidden text-lg sm:inline">{profile.name}</span>
          </SectionLink>

          <SectionLinks active={active} />

          <div className="flex items-center gap-1 md:gap-2">
            <button type="button" onClick={toggleLang} aria-label={t.nav.language} className="icon-btn font-bold">
              {lang === "es" ? "EN" : "ES"}
            </button>
            <Link to="/solicitar" className="nav-cta">{t.nav.cta}</Link>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-label={t.nav.menu} aria-expanded={open} aria-controls="mobile-menu" className="icon-btn lg:hidden">
              {open ? <X aria-hidden className="h-6 w-6" /> : <Menu aria-hidden className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" className="wrap flex flex-col pb-6 lg:hidden">
            {sectionIds.map((id) => (
              <SectionLink key={id} to={id} onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined} className="display border-t border-border py-4 text-left text-2xl aria-[current]:text-emerald">
                {t.nav[id]}
              </SectionLink>
            ))}
          </nav>
        )}
      </header>
      <SectionRail active={active} hidden={open} />
    </>
  );
};
