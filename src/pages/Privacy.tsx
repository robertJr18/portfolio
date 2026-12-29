import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { SimpleHeader } from "@/components/layout/SimpleHeader";
import { policy } from "@/content/privacy";
import { useLanguage } from "@/contexts/LanguageContext";
import { PolicyText } from "@/features/privacy/PolicyText";
import { usePage } from "@/hooks/use-page";

/** /privacidad: la política como documento. De aquí sale también el PDF. */
const Privacy = () => {
  const { t, lang } = useLanguage();
  const p = policy[lang];
  usePage(p.title);

  return (
    <div className="min-h-[100svh] bg-white text-ink">
      <div className="no-print">
        <SimpleHeader showName={false}>
          <Link to="/" aria-label={t.request.home} className="icon-btn"><X aria-hidden className="h-6 w-6" /></Link>
        </SimpleHeader>
      </div>
      <main className="policy-page mx-auto max-w-[46rem] px-5 pb-20 pt-8 sm:px-6">
        <h1 className="policy-title mb-3">{p.title}</h1>
        <a href={p.pdf} download className="no-print btn btn-ink btn-sm mb-6 mt-2">{t.privacy.download}</a>
        <PolicyText />
      </main>
    </div>
  );
};

export default Privacy;
