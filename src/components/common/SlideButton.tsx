import { useRef, type MouseEvent, type PointerEvent } from "react";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./slide-button.css";

/** Parte del recorrido que basta para darlo por deslizado. */
const ENOUGH = 0.65;
const FINISH_MS = 320;

/**
 * Enlace que se activa deslizando de izquierda a derecha. Con un toque o con Enter
 * se desliza solo, así nadie se queda sin poder usarlo.
 */
export const SlideButton = ({ to, children }: { to: string; children: string }) => {
  const navigate = useNavigate();
  const ref = useRef<HTMLAnchorElement>(null);
  const drag = useRef({ active: false, start: 0, x: 0, moved: false });
  const busy = useRef(false);

  const place = (x: number) => ref.current?.style.setProperty("--x", `${x}px`);
  /** Recorrido: ancho total menos la perilla (44) y sus márgenes (8 + 8). */
  const travel = () => Math.max(0, (ref.current?.offsetWidth ?? 0) - 60);

  const finish = () => {
    if (busy.current) return;
    busy.current = true;
    place(travel());
    window.setTimeout(() => navigate(to), FINISH_MS);
  };

  const onDown = (e: PointerEvent<HTMLAnchorElement>) => {
    if (busy.current || e.button !== 0) return;
    drag.current = { active: true, start: e.clientX, x: 0, moved: false };
  };
  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const d = drag.current;
    if (!d.active) return;
    const by = e.clientX - d.start;
    if (!d.moved) {
      if (Math.abs(by) < 6) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.drag = "true";
    }
    d.x = Math.max(0, Math.min(travel(), by));
    place(d.x);
  };
  const release = (e: PointerEvent<HTMLAnchorElement>) => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    delete e.currentTarget.dataset.drag;
    if (!d.moved) return;
    if (e.type === "pointerup" && d.x >= travel() * ENOUGH) finish();
    else e.currentTarget.style.removeProperty("--x");
  };
  const onClick = (e: MouseEvent) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    // Tras arrastrar, el navegador también lanza un clic: ese no cuenta.
    if (!drag.current.moved) finish();
    drag.current.moved = false;
  };

  return (
    <a
      ref={ref}
      href={to}
      className="slide"
      draggable={false}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={release}
      onPointerCancel={release}
      onClick={onClick}
    >
      <span className="slide-text">{children}</span>
      <span className="slide-hint" aria-hidden>
        {[0, 1, 2].map((i) => <ChevronRight key={i} strokeWidth={3} />)}
      </span>
      {/* La misma etiqueta en negro sobre oro, recortada hasta donde llega la perilla */}
      <span className="slide-fill" aria-hidden><span className="slide-text">{children}</span></span>
      <span className="slide-knob" aria-hidden><i /><i /><i /></span>
    </a>
  );
};
