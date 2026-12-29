import { useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { SectionLink } from "./SectionLink";
import { sectionIds, type SectionId } from "./navigation";

/** Alto de cada punto; el de la sección activa crece hasta mostrar su nombre. */
const DOT = 30;

/**
 * Versión para celular de SectionLinks: la misma pastilla negra, pero en vertical y
 * pegada al borde derecho. Aparece al llegar a la primera sección.
 */
export const SectionRail = ({ active, hidden }: { active: SectionId | null; hidden: boolean }) => {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const [size, setSize] = useState(DOT);
  const index = active ? sectionIds.indexOf(active) : 0;
  const visible = active !== null && !hidden;

  useLayoutEffect(() => {
    const measure = () => {
      const label = ref.current?.querySelector<HTMLElement>("[aria-current] .rail-label");
      if (label) setSize(label.offsetHeight + 22);
    };
    measure();
    document.fonts?.ready.then(measure);
  }, [active, t]);

  return (
    <nav ref={ref} aria-label={t.nav.sections} className="rail glass" data-visible={visible} data-dark={active === "experience" || active === "contact"}>
      <span aria-hidden className="rail-pill" style={{ height: size, transform: `translateY(${index * DOT}px)` }} />
      {sectionIds.map((id) => (
        <SectionLink key={id} to={id} aria-label={t.nav[id]} aria-current={active === id ? "location" : undefined} style={{ height: active === id ? size : DOT }}>
          <span className="rail-label">{t.nav[id]}</span>
        </SectionLink>
      ))}
    </nav>
  );
};
