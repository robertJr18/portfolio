import { useLayoutEffect, useRef } from "react";

/** Titular en el que cada línea crece hasta ocupar todo el ancho. */
export const FitLines = ({ lines }: { lines: readonly string[] }) => {
  const ref = useRef<HTMLHeadingElement>(null);

  // El ancho del texto es proporcional a su tamaño: se mide una vez y el resto lo hace el CSS.
  useLayoutEffect(() => {
    const fit = () =>
      ref.current?.querySelectorAll<HTMLElement>("span").forEach((line) => {
        const size = parseFloat(getComputedStyle(line).fontSize);
        if (line.offsetWidth) line.style.setProperty("--fit", String((100 * size) / line.offsetWidth));
      });
    fit();
    document.fonts?.ready.then(fit);
  }, [lines]);

  return (
    <h2 ref={ref} aria-label={lines.join(" ")} className="fit-lines display">
      {lines.map((line) => <span key={line} aria-hidden>{line}</span>)}
    </h2>
  );
};
