import { serviceIds, timingIds } from "./services";

/**
 * Encuesta de /solicitar: cuatro pasos. Solo se pregunta lo que cambia la respuesta de
 * Robert; metas y presupuesto se hablan después. Los textos están en src/i18n.
 */
export const needOptions = [...serviceIds, "unsure"] as const;

export const steps = {
  need: { options: needOptions, multiple: false },
  web: { options: ["none", "social", "old"], multiple: false },
  system: { options: ["paper", "excel", "software"], multiple: false },
  care: { options: ["outdated", "broken", "changes"], multiple: false },
  connect: { options: ["sheets", "billing", "messages", "other"], multiple: true },
  unsure: { options: ["clients", "time", "order"], multiple: false },
  timing: { options: timingIds, multiple: false },
} as const;

export type StepId = keyof typeof steps;
export type NeedOption = (typeof needOptions)[number];
export type Answers = Partial<Record<StepId, string[]>>;

/** La segunda pregunta depende de la primera; el paso siguiente al último es el contacto. */
export const pathFor = (answers: Answers): StepId[] => ["need", (answers.need?.[0] ?? "web") as NeedOption, "timing"];
export const isNeed = (value: string | null): value is NeedOption => needOptions.some((id) => id === value);
