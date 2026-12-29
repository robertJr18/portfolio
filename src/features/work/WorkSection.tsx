import { Github } from "lucide-react";
import { profile } from "@/content/profile";
import { liveSites, teamProjects } from "@/content/projects";
import { useLanguage } from "@/contexts/LanguageContext";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export const WorkSection = () => {
  const { t } = useLanguage();
  const w = t.work;

  return (
    <section id="work" className="section bg-secondary">
      <div className="wrap">
        <h2 className="heading max-w-[16ch]">{w.title}</h2>

        <div className="mt-12 space-y-8">
          {liveSites.map((site, i) => {
            const copy = w.items[site.id];
            const flip = i % 2 === 1;
            return (
              <article key={site.id} className={`grid overflow-hidden rounded-2xl bg-ink text-white ${flip ? "lg:grid-cols-[1fr_1.6fr]" : "lg:grid-cols-[1.6fr_1fr]"}`}>
                <img src={site.image} alt={copy.alt} width={1440} height={900} loading="lazy" className={`h-full w-full object-cover object-top ${flip ? "lg:order-last" : ""}`} />
                <div className="flex flex-col p-7 md:p-10">
                  <h3 className="display text-3xl leading-tight md:text-4xl">{copy.name}</h3>
                  <p className="mt-4 text-white/85">{copy.text}</p>
                  <p className="mt-4 text-sm text-white/70">{site.stack.join(", ")}</p>
                  <a href={site.url} {...external} aria-label={`${w.visit}: ${copy.name}`} className="btn btn-gold mt-8 self-start lg:mt-auto">
                    {w.visit}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {teamProjects.map((p) => {
            const copy = w.items[p.id];
            return (
              <article key={p.id}>
                <img src={p.image} alt={copy.alt} loading="lazy" className="aspect-[16/9.4] w-full rounded-2xl border border-border object-cover object-top" />
                <h3 className="display mt-5 text-2xl">{p.name}</h3>
                <p className="mt-1 font-semibold text-primary">{copy.tag}</p>
                <p className="mt-3 max-w-[55ch]">{copy.text}</p>
                <p className="mt-3 text-sm text-muted-foreground">{p.stack.join(", ")}</p>
                <a href={p.code} {...external} aria-label={`${w.code}: ${p.name}`} className="link mt-4 inline-flex items-center gap-2">
                  <Github aria-hidden className="h-4 w-4" />
                  {w.code}
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-border pt-10">
          <div>
            <h3 className="display text-2xl md:text-3xl">{w.more.title}</h3>
            <p className="mt-2 text-lg">{w.more.text}</p>
          </div>
          <a href={profile.github} {...external} className="btn btn-glass">
            <Github aria-hidden className="h-5 w-5" />
            {w.more.cta}
          </a>
        </div>
      </div>
    </section>
  );
};
