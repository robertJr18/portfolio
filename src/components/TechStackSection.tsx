import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const TechStackSection = () => {
  const { t } = useLanguage();

  const stackGroups = [
    { title: t.stackBackend, items: ["Java", "Spring Boot", "Spring Security", "JWT", "Python", "FastAPI", "Flask", "Django"] },
    { title: t.stackDatabases, items: ["PostgreSQL", "SQL Server", "SQLite", "Supabase", "SQLAlchemy"] },
    { title: t.stackTools, items: ["Git", "GitHub", "Docker", "Google Cloud"] },
    { title: t.stackFrontend, items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"] },
  ];

  return (
    <section id="stack" className="section-container">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {t.stackTitle1} <span className="gradient-text">{t.stackTitle2}</span>
      </motion.h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stackGroups.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.1 }}
          >
            <h3 className="text-sm font-semibold text-primary mb-4 uppercase tracking-wider">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="text-sm px-3 py-1.5 rounded-lg bg-secondary border border-border text-foreground hover:border-primary/40 hover:text-primary transition-all duration-200 cursor-default"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TechStackSection;
