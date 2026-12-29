import { useEffect, type RefObject } from "react";

/**
 * Escribe en el elemento --gx y --gy (de -1 a 1): hacia dónde está el cursor.
 * Solo con ratón: al tocar la pantalla no hay nada que seguir, y mirar el dedo incomoda.
 * Va directo a CSS para no provocar renders de React.
 */
export const useGaze = (ref: RefObject<HTMLElement>, enabled = true) => {
  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    let x = 0;
    let y = 0;

    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = x - (r.left + r.width / 2);
      const dy = y - (r.top + r.height / 2);
      const distance = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, distance / 260);
      el.style.setProperty("--gx", ((dx / distance) * reach).toFixed(3));
      el.style.setProperty("--gy", ((dy / distance) * reach).toFixed(3));
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      cancelAnimationFrame(frame);
    };
  }, [ref, enabled]);
};
