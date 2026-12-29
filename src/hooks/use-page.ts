import { useEffect } from "react";
import { profile } from "@/content/profile";

/** Título de la pestaña para la política y el panel; las demás usan el del HTML. */
export const usePage = (title: string) => {
  useEffect(() => {
    const before = document.title;
    document.title = `${title} | ${profile.name}`;
    return () => { document.title = before; };
  }, [title]);
};
