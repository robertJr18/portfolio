import { useEffect } from "react";
import { profile } from "@/content/profile";

/** Título de la pestaña para las páginas distintas de la portada. */
export const usePage = (title: string) => {
  useEffect(() => {
    const before = document.title;
    document.title = `${title} | ${profile.name}`;
    return () => { document.title = before; };
  }, [title]);
};
