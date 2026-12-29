import { featured, more } from "@/content/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export const ProjectsBlock = () => {
  const { t } = useLanguage();
  const p = t.portfolio;
  const items = p.projects.items;

  return (
    <section className="section">
      <div className="wrap">
        <h2 className="display text-3xl md:text-4xl">{p.projects.title}</h2>
        <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {featured.map((project) => (
            <article key={project.id}>
              <img src={project.image} alt={t.work.items[project.id].alt} loading="lazy" className="aspect-[16/9.4] w-full rounded-2xl border border-border object-cover object-top" />
              <h3 className="display mt-5 text-2xl">{project.name}</h3>
              <p className="mt-2 max-w-[56ch]">{items[project.id].what}</p>
              <p className="mt-3 max-w-[56ch]"><strong>{p.mine}</strong> {items[project.id].mine}</p>
              <p className="mt-3 text-sm text-muted-foreground">{project.stack.join(", ")}</p>
              <a href={project.code} {...external} aria-label={`${p.code}: ${project.name}`} className="link mt-2 inline-block py-1">{p.code}</a>
            </article>
          ))}
        </div>
        <ul className="mt-14 border-t border-border">
          {more.map((project) => (
            <li key={project.id} className="grid gap-x-10 gap-y-1.5 border-b border-border py-6 md:grid-cols-[1fr_1.9fr_auto] md:items-start">
              <div>
                <h3 className="text-lg font-bold leading-snug">{"name" in items[project.id] ? (items[project.id] as { name: string }).name : project.name}</h3>
                <p className="text-sm text-muted-foreground">{project.stack.join(", ")}</p>
              </div>
              <p className="max-w-[62ch]">{items[project.id].what} {items[project.id].mine && <><strong>{p.mine}</strong> {items[project.id].mine}</>}</p>
              <a href={project.url} {...external} aria-label={`${p[project.kind]}: ${project.name}`} className="link justify-self-start py-1">{p[project.kind]}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
