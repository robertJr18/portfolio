import { useState } from "react";
import { Check, Minus, Plus, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

/** Nivel de cada celda: 2 destaca, 1 bien, 0 punto débil. */
const Level = ({ level, label }: { level: number; label: string }) => {
  const Icon = level === 0 ? X : Check;
  const tone = ["bg-destructive/10 text-destructive", "border-2 border-emerald text-emerald", "bg-emerald text-white"][level];
  return (
    <span className={`mt-0.5 grid h-[1.4rem] w-[1.4rem] shrink-0 place-items-center rounded-full ${tone}`}>
      <Icon aria-hidden className="h-3.5 w-3.5" strokeWidth={3.5} />
      <span className="sr-only">{label}: </span>
    </span>
  );
};

const Wide = () => {
  const c = useLanguage().t.compare;

  return (
    <table className="mt-10 hidden w-full table-fixed border-collapse text-left lg:table">
      <thead>
        <tr>
          <th scope="col" className="w-[17%] pb-5"><span className="sr-only">{c.topic}</span></th>
          {c.options.map((o, i) => (
            <th key={o} scope="col" className={`display px-6 py-5 text-xl ${i === 0 ? "rounded-t-2xl bg-ink text-white" : ""}`}>{o}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {c.rows.map((row) => (
          <tr key={row.topic} className="border-t border-border">
            <th scope="row" className="py-5 pr-4 align-top font-bold">{row.topic}</th>
            {row.cells.map(([level, text], i) => (
              <td key={i} className={`px-6 py-5 align-top ${i === 0 ? "bg-secondary" : ""}`}>
                <span className="flex items-start gap-2.5">
                  <Level level={level} label={c.levels[level]} />
                  <span className={level === 2 ? "font-semibold" : ""}>{text}</span>
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

/** Para celular: solo los íconos, y al tocar una fila se abren sus textos. */
const Compact = () => {
  const c = useLanguage().t.compare;
  // La primera empieza abierta, para que se note que las filas se tocan.
  const [open, setOpen] = useState([0]);
  const toggle = (i: number) => setOpen((all) => (all.includes(i) ? all.filter((n) => n !== i) : [...all, i]));

  return (
    <div className="mt-8 lg:hidden">
      <p className="text-muted-foreground">{c.hint}</p>
      <table className="mt-4 w-full table-fixed border-collapse text-left">
        <thead>
          <tr>
            <th scope="col" className="w-[38%]"><span className="sr-only">{c.topic}</span></th>
            {c.short.map((o, i) => (
              <th key={o} scope="col" className={`py-3 text-center text-[0.7rem] font-bold min-[360px]:text-sm ${i === 0 ? "rounded-t-xl bg-ink text-white" : ""}`}>{o}</th>
            ))}
          </tr>
        </thead>
        {c.rows.map((row, i) => {
          const shown = open.includes(i);
          return (
            <tbody key={row.topic} className="border-b border-border">
              <tr onClick={() => toggle(i)} className="cursor-pointer">
                <th scope="row" className="font-bold leading-tight">
                  {/* El clic lo recibe la fila entera; el botón es para el teclado y los lectores */}
                  <button type="button" aria-expanded={shown} aria-controls={`compare-${i}`} className="flex min-h-[3.75rem] w-full items-center gap-1.5 py-2 pr-1 text-left text-[0.92rem]">
                    {shown ? <Minus aria-hidden className="h-4 w-4 shrink-0" /> : <Plus aria-hidden className="h-4 w-4 shrink-0" />}
                    <span className="min-w-0 hyphens-auto break-words">{row.topic}</span>
                  </button>
                </th>
                {row.cells.map(([level], j) => (
                  <td key={j} className={j === 0 ? "bg-secondary" : ""}>
                    <span className="flex justify-center"><Level level={level} label={c.levels[level]} /></span>
                  </td>
                ))}
              </tr>
              <tr id={`compare-${i}`} hidden={!shown}>
                <td colSpan={4} className="pb-5 pt-3">
                  <dl className="space-y-3">
                    {row.cells.map(([, text], j) => (
                      <div key={j} className={`border-l-[3px] pl-3 ${j === 0 ? "border-emerald" : "border-border"}`}>
                        <dt className="text-sm text-muted-foreground">{c.options[j]}</dt>
                        <dd className={j === 0 ? "font-semibold" : ""}>{text}</dd>
                      </div>
                    ))}
                  </dl>
                </td>
              </tr>
            </tbody>
          );
        })}
      </table>
    </div>
  );
};

/** Dos versiones de la misma tabla: con textos en pantalla ancha y con íconos en el celular. */
export const CompareSection = () => {
  const c = useLanguage().t.compare;

  return (
    <section id="compare" className="section">
      <div className="wrap">
        <h2 className="heading max-w-[18ch]">{c.title}</h2>
        <p className="mt-5 max-w-[56ch] text-lg">{c.intro}</p>

        <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2" aria-hidden>
          {[2, 1, 0].map((level) => (
            <li key={level} className="flex items-start gap-2"><Level level={level} label="" />{c.levels[level]}</li>
          ))}
        </ul>

        <Wide />
        <Compact />
      </div>
    </section>
  );
};
