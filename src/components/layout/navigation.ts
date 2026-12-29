export const sectionIds = ["services", "work", "experience", "about", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];
