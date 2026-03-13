import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutSection = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="section-container">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {t.aboutTitle1} <span className="gradient-text">{t.aboutTitle2}</span>
      </motion.h2>

      <motion.p
        className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {t.aboutText}
      </motion.p>
    </section>
  );
};

export default AboutSection;
