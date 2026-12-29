import { SimpleHeader } from "@/components/layout/SimpleHeader";
import { CvButton } from "@/components/common/CvButton";
import { useLanguage } from "@/contexts/LanguageContext";
import { ExperienceBlock } from "@/features/portfolio/ExperienceBlock";
import { HireBlock, StackBlock } from "@/features/portfolio/HireBlock";
import { PortfolioHero } from "@/features/portfolio/PortfolioHero";
import { ProjectsBlock } from "@/features/portfolio/ProjectsBlock";
import { usePage } from "@/hooks/use-page";

/** /portafolio: para quien contrata. No enlaza a los servicios para negocios. */
const Portfolio = () => {
  const { t } = useLanguage();
  usePage(t.portfolio.role);

  return (
    <div className="overflow-x-clip bg-white text-ink">
      <SimpleHeader><CvButton className="btn btn-outline-ink btn-sm" /></SimpleHeader>
      <main>
        <PortfolioHero />
        <ExperienceBlock />
        <ProjectsBlock />
        <StackBlock />
        <HireBlock />
      </main>
    </div>
  );
};

export default Portfolio;
