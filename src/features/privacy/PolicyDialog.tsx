import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { policy } from "@/content/privacy";
import { useLanguage } from "@/contexts/LanguageContext";
import { PolicyText } from "./PolicyText";

/** La política sobre la encuesta, para leerla sin perder lo que se está llenando. */
const PolicyDialog = ({ onClose }: { onClose: () => void }) => {
  const { t, lang } = useLanguage();
  const p = policy[lang];

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60" />
        <Dialog.Content aria-describedby={undefined} className="policy-dialog">
          <div className="flex items-start justify-between gap-4 border-b border-border py-4 pl-5 pr-3 sm:pl-8 sm:pr-5">
            <Dialog.Title className="policy-title pt-1.5">{p.title}</Dialog.Title>
            <Dialog.Close aria-label={t.privacy.close} className="icon-btn shrink-0"><X aria-hidden className="h-6 w-6" /></Dialog.Close>
          </div>
          <div tabIndex={0} role="region" aria-label={p.title} className="overflow-y-auto px-5 py-6 outline-none sm:px-8">
            <PolicyText />
          </div>
          <div className="border-t border-border px-5 py-4 sm:px-8">
            <a href={p.pdf} download className="btn btn-ink btn-sm">{t.privacy.download}</a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default PolicyDialog;
