import { useRef } from "react";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { serviceIds } from "@/content/services";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRowInView } from "@/hooks/use-row-in-view";

export const ServicesSection = () => {
  const { t } = useLanguage();
  const list = useRef<HTMLUListElement>(null);
  // Una sola fila en negro: la del centro al bajar, o la que señala el cursor.
  const [active, setActive] = useRowInView(list);

  return (
    <section id="services" className="section">
      <div className="wrap">
        <h2 className="heading max-w-[17ch]">{t.services.title}</h2>
      </div>
      <ul ref={list} className="mt-12 border-t border-border">
        {serviceIds.map((id, i) => {
          const s = t.services.items[id];
          return (
            <li key={id} data-active={active === i} onPointerMove={(e) => e.pointerType === "mouse" && setActive(i)} className="service-row border-b border-border">
              <div className="wrap grid gap-x-10 gap-y-5 py-9 md:grid-cols-2 lg:grid-cols-[1.25fr_1.2fr_1fr_auto] lg:items-center">
                <h3 className="display text-[1.65rem] leading-[1.08] md:text-3xl">{s.title}</h3>
                <p className="max-w-[46ch] text-[1.0625rem]">{s.text}</p>
                <ul aria-label={t.services.includes} className="space-y-1.5">
                  {s.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check aria-hidden className="service-check mt-1 h-4 w-4 shrink-0" strokeWidth={3} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/solicitar?servicio=${id}`}
                  aria-label={`${t.services.ask}: ${s.title}`}
                  className="btn btn-outline justify-self-start"
                >
                  {t.services.ask}
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
