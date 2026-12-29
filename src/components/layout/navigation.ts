export const sectionIds = ["services", "work", "experience", "about", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];

/** Baja hasta la sección y pasa allí el foco, para que el teclado continúe desde ese punto. */
export const goToSection = (id: string) => {
  const section = document.getElementById(id);
  if (!section) return;
  if (!section.hasAttribute("tabindex")) section.tabIndex = -1;
  section.focus({ preventScroll: true });
  section.scrollIntoView();
};
