import { ImagePlus } from "lucide-react";
import { clients } from "@/content/clients";
import { useLanguage } from "@/contexts/LanguageContext";
import "./clients.css";

const MIN_ITEMS = 10;

/** Barra de logos en movimiento continuo. Sin logos todavía, enseña huecos. */
export const ClientsBar = () => {
  const { t } = useLanguage();
  const source: { name: string; logo?: string }[] = clients.length ? clients : [{ name: t.clients.placeholder }];
  // Se repite hasta llenar la pantalla y luego se duplica para que el bucle no tenga salto.
  const repeats = Math.ceil(MIN_ITEMS / source.length) * 2;

  return (
    <section aria-labelledby="clients-title" className="overflow-hidden pb-12 pt-24 lg:pt-20">
      <h2 id="clients-title" className="wrap text-lg font-semibold">{t.clients.title}</h2>
      <div className="clients-track mt-6">
        {Array.from({ length: repeats }, (_, r) => (
          <ul key={r} aria-hidden={r > 0 || undefined} className="flex shrink-0">
            {source.map((c) => (
              <li key={c.name} className="mr-5 grid h-20 w-48 shrink-0 place-items-center">
                {c.logo ? (
                  <img src={c.logo} alt={c.name} className="max-h-[4.5rem] max-w-[85%] object-contain" />
                ) : (
                  <span className="flex h-full w-full items-center justify-center gap-2.5 rounded-xl border-2 border-dashed border-border font-semibold text-muted-foreground">
                    <ImagePlus aria-hidden className="h-5 w-5" />
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
};
