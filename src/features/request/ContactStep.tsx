import { useState, type FormEvent } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { isEmail, isPhone, type Contact } from "@/lib/request";

interface Props {
  value: Contact;
  sending: boolean;
  onChange: (value: Contact) => void;
  onSubmit: () => void;
}

export const ContactStep = ({ value, sending, onChange, onSubmit }: Props) => {
  const { t } = useLanguage();
  const c = t.request.contact;
  const [checked, setChecked] = useState(false);
  const errors = {
    name: value.name.trim() ? "" : c.nameError,
    email: isEmail(value.email) ? "" : c.emailError,
    whatsapp: !value.whatsapp.trim() || isPhone(value.whatsapp) ? "" : c.whatsappError,
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setChecked(true);
    const wrong = (["name", "email", "whatsapp"] as const).find((id) => errors[id]);
    if (wrong) return e.currentTarget.querySelector<HTMLInputElement>(`#request-${wrong}`)?.focus();
    if (!sending) onSubmit();
  };

  const field = (id: "name" | "email" | "whatsapp", autoComplete: string, maxLength: number, type = "text") => {
    const error = checked ? errors[id] : "";
    return (
      <div>
        <label htmlFor={`request-${id}`} className="font-bold">{c[id]}{id === "whatsapp" && ` ${c.optional}`}</label>
        <input
          id={`request-${id}`}
          type={type}
          required={id !== "whatsapp"}
          value={value[id]}
          onChange={(e) => onChange({ ...value, [id]: e.target.value })}
          autoComplete={autoComplete}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `request-${id}-error` : undefined}
          className="request-input"
        />
        {error && <p id={`request-${id}-error`} className="mt-1.5 font-semibold text-gold">{error}</p>}
      </div>
    );
  };

  return (
    <form noValidate onSubmit={submit} className="mt-7 grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">{field("name", "name", 80)}</div>
      {field("email", "email", 160, "email")}
      {field("whatsapp", "tel", 25, "tel")}
      <div className="sm:col-span-2">
        <label htmlFor="request-details" className="font-bold">{c.details} {c.optional}</label>
        <textarea id="request-details" placeholder={c.detailsHint} rows={3} maxLength={1500} value={value.details} onChange={(e) => onChange({ ...value, details: e.target.value })} className="request-input resize-y py-3" />
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button type="submit" aria-disabled={sending} className="btn btn-gold">{sending ? c.sending : c.send}</button>
        <p className="text-sm text-white/75">{c.privacy}</p>
      </div>
    </form>
  );
};
