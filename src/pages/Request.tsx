import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { SimpleHeader } from "@/components/layout/SimpleHeader";
import { useLanguage } from "@/contexts/LanguageContext";
import { RequestForm } from "@/features/request/RequestForm";
import { usePage } from "@/hooks/use-page";
import "@/features/request/request.css";

/** /solicitar: solo la encuesta, sin menú ni distracciones. */
const Request = () => {
  const { t } = useLanguage();
  usePage(t.request.title);

  return (
    <div className="min-h-[100svh] bg-white pb-12 text-ink">
      <SimpleHeader>
        <Link to="/" aria-label={t.request.home} className="icon-btn"><X aria-hidden className="h-6 w-6" /></Link>
      </SimpleHeader>
      <main className="mx-auto w-full max-w-[58rem] px-4 sm:px-6">
        <RequestForm />
      </main>
    </div>
  );
};

export default Request;
