import { motion } from "framer-motion";
import { Github, MapPin, ArrowDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />

      <div className="relative z-10 section-container flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-center md:text-left flex flex-col items-center md:items-start"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 justify-center md:justify-start">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{t.heroLocation}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-4">
            Robert <span className="gradient-text">González</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-2xl">
            {t.heroTitle}
          </p>

          <p className="text-muted-foreground leading-relaxed max-w-2xl mb-10 text-sm md:text-base">
            {t.heroBio}
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:brightness-110 transition-all duration-200"
            >
              {t.heroViewProjects}
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/robertJr18"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground hover:border-primary/50 hover:text-primary transition-all duration-200"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground hover:border-primary/50 hover:text-primary transition-all duration-200"
            >
              {t.heroContact}
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-8 flex items-center gap-2 text-xs text-muted-foreground justify-center md:justify-start"
          >
            <span>{t.cmdHint}</span>
            <kbd className="px-1.5 py-0.5 rounded bg-secondary border border-border text-[10px] font-mono">⌘K</kbd>
            <span>{t.cmdOr}</span>
            <kbd className="px-1.5 py-0.5 rounded bg-secondary border border-border text-[10px] font-mono">Ctrl+K</kbd>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-shrink-0"
        >
          <div className="relative animate-float">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/40 via-primary/5 to-transparent blur-2xl"
            />
            <div
              className="relative w-56 h-[17.5rem] md:w-72 md:h-[22.5rem] rounded-[1.75rem] p-[2px] bg-gradient-to-br from-primary/70 via-primary/20 to-primary/50"
              style={{ boxShadow: "0 0 48px hsl(187 100% 42% / 0.2)" }}
            >
              <img
                src="/profile.jpg"
                alt="Robert González"
                width={800}
                height={1000}
                className="w-full h-full object-cover object-top rounded-[calc(1.75rem-2px)]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
