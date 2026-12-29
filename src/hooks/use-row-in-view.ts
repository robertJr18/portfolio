import { useEffect, useState, type RefObject } from "react";

/** Índice del hijo que cruza el centro de la pantalla, o -1 si ninguno. */
export const useRowInView = (ref: RefObject<HTMLElement>) => {
  const [row, setRow] = useState(-1);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      const rows = Array.from(ref.current?.children ?? []);
      setRow(rows.findIndex((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= middle && r.bottom > middle;
      }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ref]);

  return [row, setRow] as const;
};
