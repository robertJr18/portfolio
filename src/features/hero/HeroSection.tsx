import { SlideButton } from "@/components/common/SlideButton";
import { useLanguage } from "@/contexts/LanguageContext";
import { Avatar } from "./Avatar";
import { Laptop } from "./Laptop";

export const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative z-10 flex min-h-[calc(100svh-3rem)] flex-col overflow-x-clip bg-white text-ink">
      <div className="wrap grid flex-1 items-end gap-x-10 gap-y-10 pt-[4.75rem] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
        <div className="self-center lg:pb-8">
          <div className="hero-title">
            <Avatar />
            <h1 className="display uppercase leading-none">
              {t.hero.title[0]} <span className="block">{t.hero.title[1]}</span>
            </h1>
          </div>
          <p className="mt-5 max-w-[34rem] text-lg md:text-xl">{t.hero.intro}</p>
          <div className="mt-8"><SlideButton to="/solicitar">{t.hero.cta}</SlideButton></div>
        </div>

        {/* El portátil sobresale por debajo de la franja negra */}
        <div className="relative z-10 mx-auto -mb-[7.5rem] w-full max-w-[34rem] lg:max-w-[min(34rem,68svh)]">
          <Laptop />
        </div>
      </div>
      <div className="h-16 bg-ink" />
    </section>
  );
};
