import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/** Última posición de la portada mientras la pestaña siga abierta. */
let homeScroll = 0;

/**
 * Al volver a la portada desde otra página aparece justo donde se dejó, sin recorrido.
 * El desplazamiento suave solo se activa ya estando en ella, para los enlaces del menú.
 */
export const ScrollKeeper = () => {
  const { pathname } = useLocation();
  const first = useRef(true);

  useLayoutEffect(() => {
    const home = pathname === "/";
    if (!first.current) window.scrollTo({ top: home ? homeScroll : 0, behavior: "instant" });
    first.current = false;
    if (!home) return;

    const root = document.documentElement;
    const save = () => { homeScroll = window.scrollY; };
    const id = window.setTimeout(() => { root.dataset.smooth = "true"; }, 400);
    window.addEventListener("scroll", save, { passive: true });
    return () => {
      window.clearTimeout(id);
      delete root.dataset.smooth;
      window.removeEventListener("scroll", save);
    };
  }, [pathname]);

  return null;
};
