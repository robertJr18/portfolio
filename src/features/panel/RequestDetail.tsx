import { useState } from "react";
import { ArrowLeft, Mail, MessageCircle, Trash2 } from "lucide-react";
import type { Answers } from "@/content/request";
import { es } from "@/i18n/es";
import { emailLink, whatsappUrl } from "@/lib/brief";
import { describeAnswers } from "@/lib/request";
import { statuses, type Changes, type ClientRequest, type RequestStatus } from "./api";

interface Props {
  request: ClientRequest;
  onBack: () => void;
  onChange: (changes: Changes) => Promise<boolean>;
  onRemove: () => void;
}

/** wa.me exige indicativo; un celular colombiano suele escribirse sin él. */
const international = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return /^3\d{9}$/.test(digits) ? `57${digits}` : digits;
};

const safeAnswers = (answers: Answers) => {
  try {
    return describeAnswers(answers, es.request);
  } catch {
    return Object.entries(answers).map(([key, value]): [string, string] => [key, String(value)]);
  }
};

export const RequestDetail = ({ request: r, onBack, onChange, onRemove }: Props) => {
  const [notes, setNotes] = useState(r.notes);
  const [saved, setSaved] = useState(false);
  const hello = r.lang === "en" ? `Hi ${r.name}, I'm Robert. Thanks for your request.` : `Hola ${r.name}, soy Robert. Gracias por tu solicitud.`;
  const subject = r.lang === "en" ? "About your request" : "Sobre tu solicitud";

  return (
    <article>
      <button type="button" onClick={onBack} className="link mb-6 inline-flex items-center gap-2 py-2 lg:hidden"><ArrowLeft aria-hidden className="h-5 w-5" />Todas</button>
      <p className="text-muted-foreground">{new Date(r.created_at).toLocaleString("es", { dateStyle: "full", timeStyle: "short" })}</p>
      <h2 className="display mt-1 break-words text-3xl">{r.name}</h2>
      <p className="mt-2 break-all">{r.email}</p>
      {r.whatsapp && <p>{r.whatsapp}</p>}

      <div className="mt-5 flex flex-wrap gap-3">
        <a {...emailLink(r.email, subject, hello)} className="btn btn-ink"><Mail aria-hidden className="h-5 w-5" />Responder por correo</a>
        {r.whatsapp && <a href={whatsappUrl(international(r.whatsapp), hello)} target="_blank" rel="noopener noreferrer" className="btn btn-outline-ink"><MessageCircle aria-hidden className="h-5 w-5" />WhatsApp</a>}
      </div>

      <dl className="mt-8 border-t border-border">
        {safeAnswers(r.answers).map(([label, value]) => (
          <div key={label} className="grid gap-x-6 border-b border-border py-3 sm:grid-cols-[11rem_1fr]">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      {r.details && <p className="mt-6 max-w-[65ch] whitespace-pre-line break-words text-lg">{r.details}</p>}

      <label className="mt-8 block font-bold">
        Estado
        <select value={r.status} onChange={(e) => onChange({ status: e.target.value as RequestStatus })} className="panel-input max-w-xs">
          {Object.entries(statuses).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      <label className="mt-6 block font-bold">
        Notas para ti
        <textarea value={notes} rows={4} maxLength={4000} onChange={(e) => { setNotes(e.target.value); setSaved(false); }} className="panel-input resize-y py-3 font-normal" />
      </label>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button type="button" disabled={notes === r.notes} onClick={async () => setSaved(await onChange({ notes }))} className="btn btn-outline-ink disabled:opacity-45">Guardar notas</button>
          <span role="status" className="font-semibold">{saved && "Guardado"}</span>
        </div>
        <button type="button" onClick={() => window.confirm(`¿Borrar la solicitud de ${r.name}? No se puede deshacer.`) && onRemove()} className="link inline-flex items-center gap-2 py-2 text-destructive"><Trash2 aria-hidden className="h-4 w-4" />Borrar</button>
      </div>
    </article>
  );
};
