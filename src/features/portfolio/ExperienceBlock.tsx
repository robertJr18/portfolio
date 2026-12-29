import { jobs } from "@/content/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

export const ExperienceBlock = () => {
  const { t } = useLanguage();
  const x = t.portfolio.experience;

  return (
    <section className="section bg-secondary">
      <div className="wrap">
        <h2 className="display text-3xl md:text-4xl">{x.title}</h2>
        <p className="mt-6 text-xl font-semibold">{x.role}</p>
        <p className="mt-1 text-lg text-muted-foreground">{x.org}</p>
        <p className="mt-1 text-lg text-muted-foreground">{x.dates}</p>
        <ul className="mt-8 border-t border-border">
          {jobs.map((job) => {
            const copy = x.items[job.id];
            return (
              <li key={job.id} className="grid gap-x-12 gap-y-3 border-b border-border py-8 lg:grid-cols-[1fr_1.7fr]">
                <div>
                  <h3 className="text-xl font-bold leading-snug">{copy.name}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{job.stack.join(", ")}</p>
                  {job.url && <a href={job.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.portfolio.site}: ${copy.name}`} className="link mt-2 inline-block py-1">{t.portfolio.site}</a>}
                </div>
                <ul className="max-w-[62ch] list-disc space-y-2 pl-5 marker:text-muted-foreground">
                  {copy.did.map((line) => <li key={line}>{line}</li>)}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
