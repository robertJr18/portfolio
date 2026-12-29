import { CopyEmail } from "@/components/common/CopyEmail";
import { CvButton } from "@/components/common/CvButton";
import { profile } from "@/content/profile";
import { stack } from "@/content/stack";
import { useLanguage } from "@/contexts/LanguageContext";
import { emailLink } from "@/lib/brief";

export const StackBlock = () => {
  const { t } = useLanguage();

  return (
    <section className="section bg-secondary">
      <div className="wrap grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_2.4fr]">
        <h2 className="display text-3xl">{t.experience.stackTitle}</h2>
        <dl className="border-t border-border">
          {(Object.keys(stack) as (keyof typeof stack)[]).map((group) => (
            <div key={group} className="grid gap-x-8 gap-y-1 border-b border-border py-4 sm:grid-cols-[11rem_1fr]">
              <dt className="text-muted-foreground">{t.experience.stack[group]}</dt>
              <dd className="text-lg font-semibold">{stack[group].join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export const HireBlock = () => {
  const { t } = useLanguage();
  const h = t.portfolio.hire;

  return (
    <section className="section">
      <div className="wrap">
        <h2 className="display max-w-[20ch] text-3xl md:text-5xl">{h.title}</h2>
        <p className="mt-5 max-w-[52ch] text-lg text-muted-foreground">{h.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a {...emailLink(profile.email, t.brief.jobSubject, "")} className="btn btn-ink">{h.write}</a>
          <CvButton className="btn btn-outline-ink" />
        </div>
        <CopyEmail className="mt-6" />
      </div>
    </section>
  );
};
