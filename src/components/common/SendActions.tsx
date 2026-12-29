import { useState } from "react";
import { Copy, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/content/profile";
import { useLanguage } from "@/contexts/LanguageContext";
import { emailLink, whatsappUrl } from "@/lib/brief";

/** Enviar un texto por WhatsApp o correo, o copiarlo. */
export const SendActions = ({ subject, message }: { subject: string; message: string }) => {
  const { t } = useLanguage();
  const c = t.contact;
  const [copyState, setCopyState] = useState<{ message: string; ok: boolean } | null>(null);
  // Si el mensaje cambia después de copiarlo, el aviso deja de ser cierto y desaparece.
  const copied = copyState?.message === message ? copyState : null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopyState({ message, ok: true });
    } catch {
      setCopyState({ message, ok: false });
    }
  };

  return (
    <>
      <div className="mt-6 flex flex-wrap gap-3">
        {profile.whatsapp && (
          <a href={whatsappUrl(profile.whatsapp, message)} target="_blank" rel="noopener noreferrer" className="btn btn-emerald">
            <MessageCircle aria-hidden className="h-5 w-5" />
            {c.whatsapp}
          </a>
        )}
        <a {...emailLink(profile.email, subject, message)} className="btn btn-emerald">
          <Mail aria-hidden className="h-5 w-5" />
          {c.email}
        </a>
        <button type="button" onClick={copy} className="btn btn-outline-ink">
          <Copy aria-hidden className="h-5 w-5" />
          {c.copy}
        </button>
      </div>
      <p role="status" className="mt-3 min-h-6 font-semibold">{copied && (copied.ok ? c.copied : c.copyFailed)}</p>
    </>
  );
};
