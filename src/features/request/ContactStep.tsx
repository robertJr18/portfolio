import { lazy, Suspense, useState, type FormEvent } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { isEmail, isOwnEmail, isPhone, type Contact } from "@/lib/request";

// Aparte: solo se descargan al llegar a este paso.
const CountryPicker = lazy(() => import("./CountryPicker"));
const PolicyDialog = lazy(() => import("@/features/privacy/PolicyDialog"));

interface Props {
  value: Contact;
  sending: boolean;
  onChange: (value: Contact) => void;
  onSubmit: () => void;
}

type Field = "name" | "email" | "whatsapp";

export const ContactStep = ({ value, sending, onChange, onSubmit }: Props) => {
  const { t } = useLanguage();
  const c = t.request.contact;
  const [checked, setChecked] = useState(false);
  const [reading, setReading] = useState(false);
  const errors = {
    name: value.name.trim() ? "" : c.nameError,
    email: !isEmail(value.email) ? c.emailError : isOwnEmail(value.email) ? c.emailOwn : "",
    whatsapp: !value.whatsapp.trim() || isPhone(value.whatsapp) ? "" : c.whatsappError,
    accepted: value.accepted ? "" : c.acceptError,
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setChecked(true);
    const wrong = (["name", "email", "whatsapp", "accepted"] as const).find((id) => errors[id]);
    if (wrong) return e.currentTarget.querySelector<HTMLInputElement>(`#request-${wrong}`)?.focus();
    if (!sending) onSubmit();
  };

  const status = (id: keyof typeof errors) => {
    const error = checked ? errors[id] : "";
    return {
      aria: { "aria-invalid": Boolean(error), "aria-describedby": error ? `request-${id}-error` : undefined },
      message: error && <p id={`request-${id}-error`} className="mt-1.5 font-semibold text-gold">{error}</p>,
    };
  };

  const label = (id: Field) => (
    <label htmlFor={`request-${id}`} className="font-bold">{c[id]}{id === "whatsapp" && ` ${c.optional}`}</label>
  );

  const input = (id: Field, autoComplete: string, maxLength: number, type = "text") => (
    <input
      id={`request-${id}`}
      type={type}
      required={id !== "whatsapp"}
      value={value[id]}
      onChange={(e) => onChange({ ...value, [id]: e.target.value })}
      autoComplete={autoComplete}
      maxLength={maxLength}
      {...status(id).aria}
      className="request-input"
    />
  );

  return (
    <form noValidate onSubmit={submit} className="mt-7 grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">{label("name")}{input("name", "name", 80)}{status("name").message}</div>
      <div>{label("email")}{input("email", "email", 160, "email")}{status("email").message}</div>
      <div>
        {label("whatsapp")}
        <div className="flex gap-2">
          <Suspense fallback={<span className="request-country" />}>
            <CountryPicker value={value.country} onChange={(country) => onChange({ ...value, country })} />
          </Suspense>
          <div className="min-w-0 flex-1">{input("whatsapp", "tel-national", 19, "tel")}</div>
        </div>
        {status("whatsapp").message}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="request-details" className="font-bold">{c.details} {c.optional}</label>
        <textarea id="request-details" placeholder={c.detailsHint} rows={3} maxLength={1500} value={value.details} onChange={(e) => onChange({ ...value, details: e.target.value })} className="request-input resize-y py-3" />
      </div>
      <div className="sm:col-span-2">
        <div className="flex flex-wrap items-center gap-x-5">
          <label className="flex cursor-pointer items-center gap-3 py-2.5 font-semibold leading-snug">
            <input id="request-accepted" type="checkbox" required checked={value.accepted} onChange={(e) => onChange({ ...value, accepted: e.target.checked })} {...status("accepted").aria} className="request-check" />
            {c.accept}
          </label>
          <button type="button" onClick={() => setReading(true)} aria-haspopup="dialog" className="link py-2.5 font-semibold">{c.policy}</button>
        </div>
        {status("accepted").message}
      </div>
      <button type="submit" aria-disabled={sending} className="btn btn-gold justify-self-start sm:col-span-2">{sending ? c.sending : c.send}</button>
      {reading && <Suspense fallback={null}><PolicyDialog onClose={() => setReading(false)} /></Suspense>}
    </form>
  );
};
