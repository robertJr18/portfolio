import { useEffect, useRef, useState } from "react";
import { stack } from "@/content/stack";
import { useLanguage } from "@/contexts/LanguageContext";
import "./stack.css";

type Group = keyof typeof stack;
const groups = Object.keys(stack) as Group[];

/**
 * Todas las tecnologías en grande. La pantalla se queda fija y, al deslizar, se enciende un área
 * y se apagan las demás. El desplazamiento es el normal del navegador. En el celular no se fija
 * nada: cada área es un bloque que aparece al llegar a él y se queda, para leerlo sin prisa.
 */
export const StackList = () => {
  const { t } = useLanguage();
  const track = useRef<HTMLDivElement>(null);
  /** null cuando no hay recorrido (celular): todas encendidas. */
  const [active, setActive] = useState<number | null>(0);
  /** Áreas que ya aparecieron; solo importa en el celular. */
  const [seen, setSeen] = useState<number[]>([]);

  /** Lo que se puede bajar mientras la pantalla está fija. */
  const range = () => (track.current?.offsetHeight ?? 0) - (track.current?.firstElementChild as HTMLElement).offsetHeight;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = track.current;
      if (!el) return;
      const total = range();
      if (total <= 0) return setActive(null);
      const done = Math.max(0, -el.getBoundingClientRect().top / total);
      setActive(Math.min(groups.length - 1, Math.floor(done * groups.length)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return setSeen(groups.map((_, i) => i));
    const blocks = [...track.current!.querySelectorAll(".stack-group ul")];
    const observer = new IntersectionObserver((entries) => {
      const arrived = entries.filter((e) => e.isIntersecting).map((e) => blocks.indexOf(e.target));
      if (arrived.length) setSeen((all) => [...new Set([...all, ...arrived])]);
    }, { rootMargin: "0px 0px -12% 0px" });
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  const goTo = (i: number) => {
    const el = track.current;
    if (el) window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + ((i + 0.5) / groups.length) * range() });
  };

  return (
    <div ref={track} className="stack-track">
      <div className="stack-stage">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            <h3 className="display text-2xl">{t.experience.stackTitle}</h3>
            <div className="stack-tabs">
              {groups.map((group, i) => (
                <button key={group} type="button" aria-current={active === i || undefined} onClick={() => goTo(i)} className="stack-tab glass-dark">
                  {t.experience.stack[group]}
                </button>
              ))}
            </div>
          </div>
          <div className="stack-words display">
            {groups.map((group, i) => (
              <div key={group} className="stack-group" data-off={active !== null && active !== i} data-seen={seen.includes(i)}>
                <h4 className="stack-name">{t.experience.stack[group]}</h4>
                <ul>{stack[group].map((name) => <li key={name}>{name}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
