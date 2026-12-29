import type { Dictionary } from "@/i18n/es";
import type { ServiceId, TimingId } from "@/content/services";

export type NeedId = ServiceId | "job";

export interface Brief {
  need: NeedId;
  timing: TimingId;
}

/** Convierte lo que eligió el visitante en un mensaje listo para enviar. */
export const buildMessage = ({ need, timing }: Brief, t: Dictionary["brief"]) => {
  const parts = [`${t.hello}.`, t.need[need]];
  if (need !== "job") parts.push(t.timing[timing]);
  parts.push(t.close);
  return parts.join(" ");
};

export const mailtoUrl = (email: string, subject: string, body: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/**
 * Enlace para escribir un correo. En el celular abre la app de correo. En computador muchos no
 * tienen ninguna configurada y `mailto:` no hace nada, así que se abre Gmail en otra pestaña.
 */
export const emailLink = (email: string, subject: string, body: string) =>
  window.matchMedia?.("(pointer: coarse)").matches
    ? { href: mailtoUrl(email, subject, body) }
    : {
        href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
        target: "_blank",
        rel: "noopener noreferrer",
      };

export const whatsappUrl = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
