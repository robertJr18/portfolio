import type { Answers } from "@/content/request";
import type { Contact } from "@/lib/request";

interface Draft {
  answers: Answers;
  contact: Contact;
}

const KEY = "solicitud";

/** Respuestas a medias: solo en esta pestaña, y se borran al cerrarla o al enviar. */
export const readDraft = (): Draft | null => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "null");
  } catch {
    return null;
  }
};

export const saveDraft = (draft: Draft) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    /* sin almacenamiento, la encuesta sigue funcionando */
  }
};

export const clearDraft = () => {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* nada que borrar */
  }
};
