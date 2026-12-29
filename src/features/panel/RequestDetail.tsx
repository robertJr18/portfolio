import { useState } from "react";
import { ArrowLeft, Check, Mail, MessageCircle, Trash2 } from "lucide-react";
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
  const [asking, setAsking] = useState(false);
  const hello = r.lang === "en" ? `Hi ${r.name}, I'm Robert. Thanks for your request.` : `Hola ${r.name}, soy Robert. Gracias por tu solicitud.`;
  const subject = r.lang === "en" ? "About your request" : "Sobre tu solicitud";

  return (
    <article>
      <button type="button" onClick={onBack} className="panel-btn mb-6 lg:!hidden"><ArrowLeft aria-hidden />Todas</button>
      <p className="text-muted-foreground">{new Date(r.created_at).toLocaleString("es", { dateStyle: "full", timeStyle: "short" })}</p>
      <h2 className="display mt-1 break-words text-3xl">{r.name}</h2>
      <p className="mt-2 break-all">{r.email}</p>
      {r.whatsapp && <p>{r.whatsapp}</p>}

      <div className="mt-5 flex flex-wrap gap-3">
        <a {...emailLink(r.email, subject, hello)} className="panel-btn panel-btn-main"><Mail aria-hidden />Responder por correo</a>
        {r.whatsapp && <a href={whatsappUrl(r.whatsapp.replace(/\D/g, ""), hello)} target="_blank" rel="noopener noreferrer" className="panel-btn"><MessageCircle aria-hidden />WhatsApp</a>}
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

      <p className="mt-6 text-muted-foreground">Autorizó la política de datos del {r.policy}</p>

      <p id="panel-status" className="mt-8 font-bold">Estado</p>
      <div role="group" aria-labelledby="panel-status" className="panel-states">
        {(Object.keys(statuses) as RequestStatus[]).map((id) => (
          <button key={id} type="button" aria-pressed={r.status === id} onClick={() => r.status !== id && onChange({ status: id })} className="panel-tab"><span className="panel-dot" data-status={id} />{statuses[id]}</button>
        ))}
      </div>
      <label className="mt-6 block font-bold">
        Notas para ti
        <textarea value={notes} rows={4} maxLength={4000} onChange={(e) => { setNotes(e.target.value); setSaved(false); }} className="panel-input resize-y py-3 font-normal" />
      </label>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button type="button" disabled={notes === r.notes} onClick={async () => setSaved(await onChange({ notes }))} className="panel-btn panel-btn-main"><Check aria-hidden />Guardar notas</button>
          <span role="status" className="font-semibold">{saved && "Guardado"}</span>
        </div>
        {asking ? (
          <div role="group" aria-label="Confirmar" className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-semibold">No se puede deshacer</span>
            <button type="button" autoFocus onClick={() => setAsking(false)} className="panel-btn">Cancelar</button>
            <button type="button" onClick={onRemove} className="panel-btn panel-btn-danger"><Trash2 aria-hidden />Sí, borrar</button>
          </div>
        ) : (
          <button type="button" onClick={() => setAsking(true)} className="panel-btn panel-btn-danger"><Trash2 aria-hidden />Borrar</button>
        )}
      </div>
    </article>
  );
};
