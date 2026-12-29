import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/content/profile";
import { useLanguage } from "@/contexts/LanguageContext";

/** La dirección de correo; al tocarla se copia. No depende de tener un programa de correo. */
export const CopyEmail = ({ className = "" }: { className?: string }) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = () => navigator.clipboard?.writeText(profile.email).then(() => setCopied(true), () => undefined);
  const Icon = copied ? Check : Copy;

  return (
    <span className={`inline-flex flex-wrap items-center gap-x-3 ${className}`}>
      <button type="button" onClick={copy} title={t.contact.copyEmail} className="link inline-flex items-center gap-2 break-all py-1 text-left font-semibold">
        {profile.email}
        <Icon aria-hidden className="h-4 w-4 shrink-0" />
      </button>
      <span role="status" className="text-sm font-semibold">{copied && t.contact.emailCopied}</span>
    </span>
  );
};
