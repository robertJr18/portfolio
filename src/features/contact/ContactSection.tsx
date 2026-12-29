import { useState } from "react";
import { CopyEmail } from "@/components/common/CopyEmail";
import { RequestButton } from "@/components/common/RequestButton";
import { SendActions } from "@/components/common/SendActions";
import { serviceIds, timingIds, type TimingId } from "@/content/services";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildMessage, type NeedId } from "@/lib/brief";

const needIds: NeedId[] = [...serviceIds, "job"];

export const ContactSection = () => {
  const { t } = useLanguage();
  const c = t.contact;
  const [need, setNeed] = useState<NeedId>("web");
  const [timing, setTiming] = useState<TimingId>("month");
  const message = buildMessage({ need, timing }, t.brief);
  const subject = need === "job" ? t.brief.jobSubject : t.brief.subject;

  return (
    <section id="contact" className="section bg-ink text-white">
      <div className="wrap">
        <div className="text-center"><RequestButton>{c.cta}</RequestButton></div>
      </div>

      <div className="wrap mt-16 md:mt-24">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h2 className="display text-3xl">{c.title}</h2>
            <p className="mt-3 text-lg text-white/85">{c.intro}</p>

            <fieldset className="mt-9">
              <legend className="mb-3 font-bold">{c.need}</legend>
              <div className="flex flex-wrap gap-2.5">
                {needIds.map((id) => (
                  <label key={id} className="chip chip-on-dark">
                    <input type="radio" name="need" value={id} checked={need === id} onChange={() => setNeed(id)} className="sr-only" />
                    {id === "job" ? c.job : t.services.items[id].short}
                  </label>
                ))}
              </div>
            </fieldset>

            {need !== "job" && (
              <fieldset className="mt-8">
                <legend className="mb-3 font-bold">{c.when}</legend>
                <div className="flex flex-wrap gap-2.5">
                  {timingIds.map((id) => (
                    <label key={id} className="chip chip-on-dark">
                      <input type="radio" name="timing" value={id} checked={timing === id} onChange={() => setTiming(id)} className="sr-only" />
                      {c.timing[id]}
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
          </div>

          <div className="self-center rounded-2xl bg-white p-7 text-ink md:p-9">
            <h3 className="font-bold">{c.preview}</h3>
            <p aria-live="polite" className="mt-3 min-h-[8.5rem] text-lg leading-relaxed sm:min-h-[7rem]">{message}</p>
            <SendActions subject={subject} message={message} />
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
          <p className="flex flex-wrap items-center gap-x-2">
            {c.direct}{" "}
            <CopyEmail />
          </p>
        </div>
      </div>
    </section>
  );
};
