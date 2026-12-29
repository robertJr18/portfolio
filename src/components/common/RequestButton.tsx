import type { PointerEvent } from "react";
import { Link } from "react-router-dom";

/** Botón de vidrio para solicitar, con una luz dorada que sigue al cursor. */
export const RequestButton = ({ children }: { children: string }) => {
  const shine = (e: PointerEvent<HTMLAnchorElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  return (
    <Link to="/solicitar" onPointerMove={shine} className="request-button glass-dark display"><span>{children}</span></Link>
  );
};
