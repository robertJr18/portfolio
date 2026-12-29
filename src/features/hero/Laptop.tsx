import { useEffect, useRef, useState } from "react";
import { ChevronRight, Power } from "lucide-react";
import { BrandMark } from "@/components/common/BrandMark";
import { useLanguage } from "@/contexts/LanguageContext";
import { useGaze } from "@/hooks/use-gaze";
import { useTilt } from "@/hooks/use-tilt";
import { Desktop, wallpaperCount } from "./Desktop";
import { Keyboard } from "./Keyboard";
import "./laptop.css";

const BOOT_MS = 1300;

/** Se enciende y se suspende con su botón. Encendido, enseña un escritorio. */
export const Laptop = () => {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  /** El aviso solo sale hasta el primer encendido; al recargar la página vuelve. */
  const [hint, setHint] = useState(true);
  const [ready, setReady] = useState(false);
  /** Tocar la pantalla o usar las flechas del teclado cambia el fondo. */
  const [wallpaper, setWallpaper] = useState(0);

  useGaze(ref);
  const allowTilt = useTilt(ref);

  const power = (next: boolean) => {
    setReady(false);
    setOn(next);
    setHint(false);
    allowTilt();
  };
  const move = (by: number) => setWallpaper((w) => (w + by + wallpaperCount) % wallpaperCount);

  useEffect(() => {
    if (!on) return;
    const id = window.setTimeout(() => setReady(true), BOOT_MS);
    return () => window.clearTimeout(id);
  }, [on]);

  // Lo que se escribe en el teclado real se ilumina en la misma tecla del portátil.
  useEffect(() => {
    if (!on) return;
    const root = ref.current;
    const timers = new Set<number>();
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.("input, textarea, [role=dialog]");
      if (!typing && e.code === "ArrowRight") move(1);
      if (!typing && e.code === "ArrowLeft") move(-1);
      const key = e.code && root?.querySelector<HTMLElement>(`[data-code="${CSS.escape(e.code)}"]`);
      if (!key) return;
      key.dataset.lit = "true";
      const id = window.setTimeout(() => {
        delete key.dataset.lit;
        timers.delete(id);
      }, 140);
      timers.add(id);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      timers.forEach((id) => window.clearTimeout(id));
      root?.querySelectorAll<HTMLElement>("[data-lit]").forEach((key) => delete key.dataset.lit);
    };
  }, [on]);

  return (
    <div className="laptop-wrap">
      <p className="laptop-hint" data-hidden={!hint} aria-hidden>{t.hero.hint}</p>
      <div ref={ref} className="laptop" data-on={on}>
        <div className="laptop-body">
          <button
            type="button"
            className="laptop-lid"
            aria-label={on ? t.hero.nextWallpaper : t.hero.powerOn}
            onClick={() => (on ? move(1) : power(true))}
          >
            <span className="laptop-screen" data-boot={on && !ready}>
              {on && !ready && <BrandMark className="laptop-logo" />}
              {on && ready && <Desktop wallpaper={wallpaper} />}
            </span>
          </button>
          <span className="laptop-deck">
            <span className="laptop-top">
              <i className="laptop-speaker" />
              <span className="laptop-press" aria-hidden>{t.hero.press}<ChevronRight strokeWidth={3.5} /></span>
              <button type="button" className="laptop-power" aria-pressed={on} aria-label={on ? t.hero.powerOff : t.hero.powerOn} onClick={() => power(!on)}>
                <Power aria-hidden strokeWidth={3} />
              </button>
            </span>
            <Keyboard onMove={on ? move : undefined} />
            <span className="laptop-pad" />
          </span>
        </div>
      </div>
    </div>
  );
};
