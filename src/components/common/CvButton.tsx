import { Download, Mail } from "lucide-react";
import { cvFileName, cvUrl } from "@/content/cv";
import { profile } from "@/content/profile";
import { useLanguage } from "@/contexts/LanguageContext";
import { emailLink } from "@/lib/brief";

/** Descarga el CV si existe el PDF; mientras no exista, abre un correo para pedirlo. */
export const CvButton = ({ className = "btn btn-gold" }: { className?: string }) => {
  const { t } = useLanguage();

  return cvUrl ? (
    <a href={cvUrl} download={cvFileName} className={className}>
      <Download aria-hidden className="h-5 w-5" />
      {t.cv.download}
    </a>
  ) : (
    <a {...emailLink(profile.email, t.cv.subject, t.cv.body)} className={className}>
      <Mail aria-hidden className="h-5 w-5" />
      {t.cv.request}
    </a>
  );
};
