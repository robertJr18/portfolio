import { useCallback, useEffect, useState, type RefObject } from "react";

/** Grados de inclinación del celular que equivalen al giro máximo. */
const RANGE = 22;
/** El centro sigue despacio a la mano: cualquier postura acaba siendo la neutra. */
const RECENTER = 0.006;
const EASE = 0.14;

type Permission = { requestPermission?: () => Promise<"granted" | "denied"> };

const clamp = (v: number) => Math.max(-1, Math.min(1, v / RANGE));
/** Diferencia de ángulos sin el salto que dan los sensores al pasar por el límite. */
const delta = (a: number, b: number, period: number) => {
  const d = (((a - b) % period) + period) % period;
  return d > period / 2 ? d - period : d;
};

/**
 * Escribe en el elemento --tx y --ty (de -1 a 1) según se inclina el celular.
 * Necesita https. En iPhone hay que llamar a la función devuelta desde un toque,
 * porque Safari pide permiso.
 */
export const useTilt = (ref: RefObject<HTMLElement>) => {
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const media = (query: string) => window.matchMedia?.(query).matches ?? false;
    if (!el || !media("(pointer: coarse)") || media("(prefers-reduced-motion: reduce)")) return;

    let frame = 0;
    let base: { beta: number; gamma: number } | null = null;
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };

    const draw = () => {
      now.x += (target.x - now.x) * EASE;
      now.y += (target.y - now.y) * EASE;
      el.style.setProperty("--tx", now.x.toFixed(3));
      el.style.setProperty("--ty", now.y.toFixed(3));
      const moving = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.004;
      frame = moving ? requestAnimationFrame(draw) : 0;
    };

    const onTilt = ({ beta, gamma }: DeviceOrientationEvent) => {
      if (beta === null || gamma === null) return;
      base ??= { beta, gamma };
      const b = delta(beta, base.beta, 360);
      const g = delta(gamma, base.gamma, 180);
      base.beta += b * RECENTER;
      base.gamma += g * RECENTER;
      const angle = window.screen.orientation?.angle ?? 0;
      const [x, y] = angle === 90 ? [b, -g] : angle === 270 ? [-b, g] : [g, b];
      target.x = clamp(x);
      target.y = clamp(y);
      if (!frame) frame = requestAnimationFrame(draw);
    };

    // Solo se leen los sensores mientras el elemento está en pantalla.
    const observer = new IntersectionObserver(([entry]) => {
      window.removeEventListener("deviceorientation", onTilt);
      if (entry.isIntersecting) window.addEventListener("deviceorientation", onTilt);
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("deviceorientation", onTilt);
      cancelAnimationFrame(frame);
    };
  }, [ref, granted]);

  return useCallback(() => {
    const sensor = window.DeviceOrientationEvent as unknown as Permission | undefined;
    if (granted || !sensor?.requestPermission) return;
    sensor.requestPermission().then((answer) => setGranted(answer === "granted")).catch(() => undefined);
  }, [granted]);
};
