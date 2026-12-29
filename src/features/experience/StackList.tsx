import { useState } from "react";
import { stack } from "@/content/stack";
import { useLanguage } from "@/contexts/LanguageContext";
import "./showcase.css";

type Group = keyof typeof stack;
const groups = Object.keys(stack) as Group[];

/** Todas las tecnologías en grande; al elegir un área se apagan las demás. */
export const StackList = () => {
  const { t } = useLanguage();
  const [picked, setPicked] = useState<Group | null>(null);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <h3 className="display text-2xl">{t.experience.stackTitle}</h3>
        <div className="flex flex-wrap gap-2">
          {groups.map((group) => (
            <button key={group} type="button" aria-pressed={picked === group} onClick={() => setPicked(picked === group ? null : group)} className="stack-tab glass-dark">
              {t.experience.stack[group]}
            </button>
          ))}
        </div>
      </div>
      <ul className="stack-words display">
        {groups.flatMap((group) =>
          stack[group].map((name) => <li key={name} data-off={picked !== null && picked !== group}>{name}</li>),
        )}
      </ul>
    </div>
  );
};
