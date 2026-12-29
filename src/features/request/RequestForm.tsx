import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { SendActions } from "@/components/common/SendActions";
import { profile } from "@/content/profile";
import { Avatar } from "@/features/hero/Avatar";
import { isNeed, pathFor, type Answers, type StepId } from "@/content/request";
import { useLanguage } from "@/contexts/LanguageContext";
import { whatsappUrl } from "@/lib/brief";
import { buildSummary, hasDatabase, mailRequest, saveRequest, type Contact } from "@/lib/request";
import { clearDraft, readDraft, saveDraft } from "./draft";
import { ContactStep } from "./ContactStep";
import { OptionStep } from "./OptionStep";

type Status = "asking" | "sending" | "sent" | "manual" | "failed";

const emptyContact: Contact = { name: "", email: "", whatsapp: "", details: "" };

/**
 * Encuesta por pasos. El paso va en la URL (?paso=2) para que el botón "atrás" del celular
 * vuelva a la pregunta anterior, y las respuestas sobreviven a una recarga.
 * La solicitud se guarda en Supabase (se ve en /panel) y, con `profile.formKey`, también llega
 * al correo. Sin nada configurado, o si falla, se ofrece mandar el resumen a mano.
 */
export const RequestForm = () => {
  const { t, lang } = useLanguage();
  const r = t.request;
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [saved] = useState(readDraft);
  // /solicitar?servicio=web llega con la primera pregunta ya respondida.
  const [answers, setAnswers] = useState<Answers>(() => {
    const need = params.get("servicio");
    return isNeed(need) && need !== saved?.answers.need?.[0] ? { need: [need] } : saved?.answers ?? {};
  });
  const [contact, setContact] = useState<Contact>({ ...emptyContact, ...saved?.contact });
  const [status, setStatus] = useState<Status>("asking");
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  const path = pathFor(answers);
  const total = path.length + 1;
  // Nunca más allá de la primera pregunta sin responder, aunque la URL diga otra cosa.
  const pending = path.findIndex((id) => !answers[id]?.length);
  const furthest = pending < 0 ? path.length : pending;
  const wanted = Number(params.get("paso") ?? (params.get("servicio") ? 2 : 1)) - 1;
  const step = Math.min(Math.max(Number.isInteger(wanted) ? wanted : 0, 0), furthest);
  const id: StepId | undefined = path[step];

  const asking = status === "asking" || status === "sending";
  const subject = t.brief.subject;
  const summary = buildSummary(answers, contact, r);
  const title = asking ? (id ? r.steps[id].title : r.contact.title) : r.done[status].title;

  useEffect(() => {
    if (asking) saveDraft({ answers, contact });
  }, [answers, contact, asking]);

  // Al cambiar de pregunta, el foco va al título para que el lector de pantalla la lea.
  useEffect(() => {
    if (first.current) first.current = false;
    else {
      heading.current?.focus({ preventScroll: !asking });
      if (!asking) window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [step, asking]);

  const next = () => setParams({ paso: String(step + 2) }, { preventScrollReset: true });
  // Si se llegó por la encuesta, se retrocede en el historial; si no, se abre el paso anterior.
  const back = () => (params.get("paso") ? navigate(-1) : setParams({ paso: String(step) }, { replace: true }));

  const submit = async () => {
    if (!hasDatabase && !profile.formKey) return setStatus("manual");
    setStatus("sending");
    try {
      const mail = () => mailRequest(profile.formKey, subject, summary, contact);
      if (hasDatabase) {
        await saveRequest(answers, contact, lang);
        // El aviso por correo es un extra: si falla, la solicitud ya está guardada.
        if (profile.formKey) mail().catch(() => undefined);
      } else await mail();
      clearDraft();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <>
      <h1 className={asking ? "heading pt-4" : "sr-only"}>{r.title}</h1>
      {asking ? <p className="mb-8 mt-3 text-lg">{r.intro}</p> : <div className="request-avatar"><Avatar follow={false} /></div>}
      <div className="request-card">
        {asking && (
          <div className="mb-7 flex min-h-11 items-center gap-4">
            {step > 0 && (
              <button type="button" onClick={back} aria-label={r.back} className="icon-btn -ml-2 hover:bg-white/15"><ArrowLeft aria-hidden className="h-6 w-6" /></button>
            )}
            <div role="progressbar" aria-label={r.progress} aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1} className="h-2 flex-1 overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-gold transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${((step + 1) / total) * 100}%` }} />
            </div>
            <p aria-hidden className="font-semibold tabular-nums text-white/75">{step + 1}/{total}</p>
          </div>
        )}

        <h2 ref={heading} tabIndex={-1} className="display text-[1.75rem] leading-[1.08] outline-none md:text-4xl">{title}</h2>

        {asking && id && <OptionStep key={id} id={id} value={answers[id] ?? []} onChange={(value) => setAnswers({ ...answers, [id]: value })} onNext={next} />}
        {asking && !id && <ContactStep value={contact} sending={status === "sending"} onChange={setContact} onSubmit={submit} />}

        {!asking && (
          <>
            <p className="mt-4 max-w-[52ch] text-lg text-white/85">{r.done[status].text}</p>
            {status !== "sent" && (
              <div className="mt-7 rounded-xl bg-white p-6 text-ink">
                <p className="whitespace-pre-line">{summary}</p>
                <SendActions subject={subject} message={summary} />
              </div>
            )}
            <Link to="/" className="btn btn-outline-white mt-7">{r.home}</Link>
          </>
        )}
      </div>

      {asking && (
        <p className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-muted-foreground">
          {profile.whatsapp && (
            <a href={whatsappUrl(profile.whatsapp, `${t.brief.hello}. ${t.brief.subject}.`)} target="_blank" rel="noopener noreferrer" className="link py-1">{r.chat}</a>
          )}
          <Link to="/portafolio" className="link py-1">{r.hiring}</Link>
        </p>
      )}
    </>
  );
};
