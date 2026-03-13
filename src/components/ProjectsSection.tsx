import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const ProjectsSection = () => {
  const { t } = useLanguage();

  const projects = [
    {
      name: "BusTransportJR",
      description: t.proj1Desc,
      stack: ["Spring Boot", "PostgreSQL", "JWT", "Spring Security", "Docker", "GitHub Actions"],
      github: "https://github.com/robertJr18/busTransport_JR",
    },
    {
      name: "StudyMatch",
      description: t.proj2Desc,
      stack: ["React", "TypeScript", "Supabase", "Vercel"],
      github: "https://github.com/robertJr18/StudyMatchPlatform",
      live: "https://studymatch.rest",
    },
    {
      name: "Trigonometric Expression Parser",
      description: t.proj3Desc,
      stack: ["Java", "Java AWT", "Compiler Theory"],
      github: "https://github.com/robertJr18/trigonometric-expression-parser",
    },
    {
      name: "NBA Seasons Database",
      description: t.proj4Desc,
      stack: ["SQL Server", "ER Modeling", "Stored Procedures"],
    },
  ];

  return (
    <section id="projects" className="section-container">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {t.projectsTitle1} <span className="gradient-text">{t.projectsTitle2}</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="group rounded-xl border border-border bg-card p-6 card-glow"
          >
            <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
              {project.name}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.stack.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="w-4 h-4" />
                  {t.code}
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  {t.live}
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
