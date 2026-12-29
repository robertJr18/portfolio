import { Github, Linkedin } from "lucide-react";
import photo from "@/assets/images/profile.jpg";
import { CvButton } from "@/components/common/CvButton";
import { profile } from "@/content/profile";
import { useLanguage } from "@/contexts/LanguageContext";

const external = { target: "_blank", rel: "noopener noreferrer", className: "btn btn-outline-ink" } as const;

export const PortfolioHero = () => {
  const { t } = useLanguage();
  const p = t.portfolio;

  return (
    <section className="wrap grid items-center gap-x-16 gap-y-10 pb-20 pt-4 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:pb-28 md:pt-8 lg:gap-x-24">
      <img src={photo} alt={t.about.alt} width={800} height={1000} className="aspect-[4/4.2] w-full rounded-2xl object-cover object-top md:order-last md:aspect-[4/5]" />
      <div>
        <h1 className="display text-[clamp(2.5rem,5.6vw,5rem)] leading-[0.98]">{profile.name}</h1>
        <p className="mt-4 text-xl font-semibold md:text-2xl">{p.role}</p>
        <div className="mt-6 max-w-[56ch] space-y-4 text-lg text-muted-foreground">
          {p.intro.map((text) => <p key={text}>{text}</p>)}
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          <CvButton className="btn btn-ink" />
          <a href={profile.github} {...external}><Github aria-hidden className="h-5 w-5" />GitHub</a>
          <a href={profile.linkedin} {...external}><Linkedin aria-hidden className="h-5 w-5" />LinkedIn</a>
        </div>
      </div>
    </section>
  );
};
