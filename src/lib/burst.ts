const GOLD = "#f5be32";
const EMERALD = "#00513a";

const dot = (x: number, y: number, size: number, css: string) => {
  const el = document.createElement("i");
  el.style.cssText = `position:absolute;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;border-radius:50%;${css}`;
  return el;
};

/**
 * Burbuja que revienta en un punto de la pantalla: salpica, vibra donde el equipo lo permite y
 * crece hasta cubrirlo todo. `onCovered` cambia la página detrás, y la burbuja se desvanece.
 */
export const burst = (x: number, y: number, onCovered: () => void) => {
  const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (still || !Element.prototype.animate) return onCovered();

  navigator.vibrate?.([18, 45, 30]);
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:fixed;inset:0;z-index:100;overflow:hidden;pointer-events:none";
  document.body.append(layer);

  // Por dentro es del color de la página siguiente; el borde es lo que se ve pasar.
  const reach = 2 * Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 80;
  const bubble = dot(x, y, reach, `background:#fff;border:22px solid ${GOLD};box-shadow:inset 0 0 0 8px ${EMERALD}`);
  layer.append(bubble);

  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + 0.2;
    const far = 62 + (i % 3) * 26;
    const drop = dot(x, y, 6 + (i % 4) * 4, `background:${i % 3 ? GOLD : EMERALD}`);
    layer.append(drop);
    drop.animate(
      [
        { transform: "translate(0, 0) scale(1)" },
        { transform: `translate(${Math.cos(angle) * far}px, ${Math.sin(angle) * far}px) scale(1)`, offset: 0.6 },
        { transform: `translate(${Math.cos(angle) * far * 1.15}px, ${Math.sin(angle) * far * 1.15 + 14}px) scale(0)` },
      ],
      { duration: 460, easing: "cubic-bezier(0.1, 0.7, 0.3, 1)", fill: "both" },
    );
  }

  const grow = bubble.animate([{ transform: "scale(0)" }, { transform: "scale(1)" }], { duration: 520, delay: 110, easing: "cubic-bezier(0.55, 0, 0.35, 1)", fill: "both" });
  grow.onfinish = () => {
    onCovered();
    layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, delay: 40, easing: "ease-out", fill: "both" }).onfinish = () => layer.remove();
  };
};
