import { Check } from "lucide-react";
import { steps, type StepId } from "@/content/request";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  id: StepId;
  value: string[];
  onChange: (value: string[]) => void;
  onNext: () => void;
}

/** Una pregunta. Con una sola respuesta posible, tocarla pasa a la siguiente. */
export const OptionStep = ({ id, value, onChange, onNext }: Props) => {
  const { t } = useLanguage();
  const { options, multiple } = steps[id];
  const labels = t.request.steps[id].options as Record<string, string>;

  const pick = (option: string) => {
    if (multiple) return onChange(value.includes(option) ? value.filter((v) => v !== option) : [...value, option]);
    onChange([option]);
    onNext();
  };

  return (
    <>
      {multiple && <p className="mt-2 text-white/75">{t.request.several}</p>}
      <ul className="mt-7 grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const chosen = value.includes(option);
          return (
            <li key={option}>
              <button type="button" aria-pressed={chosen} onClick={() => pick(option)} className="request-option">
                {labels[option]}
                {chosen && <Check aria-hidden className="h-5 w-5 shrink-0" strokeWidth={3} />}
              </button>
            </li>
          );
        })}
      </ul>
      {multiple && (
        <button type="button" disabled={!value.length} onClick={onNext} className="btn btn-gold mt-7 disabled:opacity-40">
          {t.request.next}
        </button>
      )}
    </>
  );
};
