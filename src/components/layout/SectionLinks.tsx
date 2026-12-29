import { useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { SectionLink } from "./SectionLink";
import { sectionIds, type SectionId } from "./navigation";

const links = sectionIds.filter((id) => id !== "contact");

/** Enlaces de escritorio: una pastilla negra se desliza hasta la sección que se está viendo. */
export const SectionLinks = ({ active }: { active: SectionId | null }) => {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const visible = active !== null && active !== "contact";

  useLayoutEffect(() => {
    const place = () => {
      const link = ref.current?.querySelector<HTMLElement>("[aria-current]");
      if (link) setPill({ left: link.offsetLeft, width: link.offsetWidth });
    };
    place();
    document.fonts?.ready.then(place);
  }, [active, t]);

  return (
    <nav ref={ref} className="glass relative hidden rounded-full p-1 lg:flex">
      <span
        aria-hidden
        className="absolute inset-y-1 left-0 glass-pill rounded-full bg-ink transition-all duration-300 motion-reduce:transition-none"
        style={{ width: pill.width, transform: `translateX(${pill.left}px)`, opacity: visible ? 1 : 0 }}
      />
      {links.map((id) => (
        <SectionLink
          key={id}
          to={id}
          aria-current={active === id ? "location" : undefined}
          className="section-link relative rounded-full px-4 py-2.5 font-semibold leading-tight transition-colors"
        >
          {t.nav[id]}
        </SectionLink>
      ))}
    </nav>
  );
};
