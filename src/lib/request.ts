import { pathFor, type Answers } from "@/content/request";
import type { Dictionary } from "@/i18n/es";

export interface Contact {
  name: string;
  email: string;
  whatsapp: string;
  details: string;
}

export const supabaseUrl: string = import.meta.env.VITE_SUPABASE_URL ?? "";
export const supabaseKey: string = import.meta.env.VITE_SUPABASE_KEY ?? "";
export const hasDatabase = Boolean(supabaseUrl && supabaseKey);

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
export const isPhone = (value: string) => /^[+()\d\s-]{7,25}$/.test(value.trim()) && value.replace(/\D/g, "").length >= 7;

/** Las respuestas legibles, como pares de nombre y valor. */
export const describeAnswers = (answers: Answers, t: Dictionary["request"]) =>
  pathFor(answers)
    .map((id): [string, string] => {
      const labels = t.steps[id].options as Record<string, string>;
      return [t.steps[id].short, (answers[id] ?? []).map((option) => labels[option] ?? option).join(", ")];
    })
    .filter(([, value]) => value);

/** Todo como texto, una línea por dato: es lo que se envía a mano si no hay conexión. */
export const buildSummary = (answers: Answers, contact: Contact, t: Dictionary["request"]) => {
  const c = t.contact;
  const lines: [string, string][] = [
    ...describeAnswers(answers, t),
    [c.name, contact.name],
    [c.email, contact.email],
    [c.whatsapp, contact.whatsapp],
    [c.details, contact.details],
  ];
  return lines.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`).join("\n");
};

const post = async (url: string, headers: Record<string, string>, body: unknown) => {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 15000);
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: abort.signal,
  }).finally(() => clearTimeout(timer));
  if (!response.ok) throw new Error(`Envío rechazado: ${response.status}`);
};

/** Guarda la solicitud en Supabase, donde la muestra /panel. Lanza si no se pudo. */
export const saveRequest = (answers: Answers, contact: Contact, lang: string) => {
  // Solo las respuestas del camino recorrido, no las de una opción que se cambió.
  const kept = Object.fromEntries(pathFor(answers).map((id) => [id, answers[id] ?? []]));
  return post(`${supabaseUrl}/rest/v1/requests`, { apikey: supabaseKey, Prefer: "return=minimal" }, {
    name: contact.name.trim(),
    email: contact.email.trim(),
    whatsapp: contact.whatsapp.trim() || null,
    details: contact.details.trim() || null,
    answers: kept,
    lang,
  });
};

/** Envía la solicitud al correo de Robert mediante Web3Forms. Lanza si no se pudo entregar. */
export const mailRequest = (key: string, subject: string, message: string, contact: Contact) =>
  post("https://api.web3forms.com/submit", { Accept: "application/json" }, {
    access_key: key,
    subject,
    from_name: contact.name.trim(),
    email: contact.email.trim(),
    message,
  });
