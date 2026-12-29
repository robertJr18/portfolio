import { Check, X } from "lucide-react";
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

/** En móvil cada fila pasa a ser un bloque; los `role` conservan la semántica de tabla. */
export const CompareSection = () => {
  const { t } = useLanguage();
  const c = t.compare;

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

        <table role="table" className="mt-10 block w-full border-collapse text-left lg:table lg:table-fixed">
          <thead role="rowgroup" className="sr-only lg:not-sr-only lg:table-header-group">
            <tr role="row">
              <th role="columnheader" scope="col" className="w-[17%] pb-5"><span className="sr-only">{c.topic}</span></th>
              {c.options.map((o, i) => (
                <th key={o} role="columnheader" scope="col" className={`display px-6 text-xl ${i === 0 ? "rounded-t-2xl bg-ink py-5 text-white" : "py-5"}`}>{o}</th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="block lg:table-row-group">
            {c.rows.map((row) => (
              <tr key={row.topic} role="row" className="block border-t border-border py-6 lg:table-row lg:py-0">
                <th role="rowheader" scope="row" className="block pb-3 text-lg font-bold lg:table-cell lg:py-5 lg:pr-4 lg:align-top lg:text-base">{row.topic}</th>
                {row.cells.map(([level, text], i) => {
                  return (
                    <td key={i} role="cell" className={`block py-2 lg:table-cell lg:px-6 lg:py-5 lg:align-top ${i === 0 ? "lg:bg-secondary" : ""}`}>
                      <span className="flex items-start gap-2.5">
                        <Level level={level} label={c.levels[level]} />
                        <span className={level === 2 ? "font-semibold" : ""}>
                          <span className="block text-sm font-normal text-muted-foreground lg:hidden">{c.options[i]}</span>
                          {text}
                        </span>
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
