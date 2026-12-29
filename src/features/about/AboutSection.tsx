import photo from "@/assets/images/profile.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

export const AboutSection = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="section">
      <div className="wrap grid items-center gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="relative mx-auto w-full max-w-sm pb-5 pl-5">
          <div aria-hidden className="absolute bottom-0 left-0 h-[88%] w-[88%] rounded-2xl bg-emerald" />
          <img src={photo} alt={t.about.alt} width={800} height={1000} loading="lazy" className="relative rounded-2xl" />
        </div>
        <div>
          <h2 className="heading">{t.about.title}</h2>
          <div className="mt-6 max-w-[58ch] space-y-4 text-lg">
            {t.about.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
