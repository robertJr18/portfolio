import { motion } from "framer-motion";
import { Github, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="section-container">
      <motion.div
        className="text-center max-w-lg mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title text-center">
          {t.contactTitle1} <span className="gradient-text">{t.contactTitle2}</span>
        </h2>

        <p className="text-muted-foreground mb-8">{t.contactText}</p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href="mailto:roberteloy08@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:brightness-110 transition-all duration-200"
          >
            <Mail className="w-4 h-4" />
            {t.contactEmail}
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
        </div>

        <p className="text-sm text-muted-foreground">roberteloy08@gmail.com</p>
      </motion.div>
    </section>
  );
};

export default ContactSection;
