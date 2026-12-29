import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SectionLink } from "@/components/layout/SectionLink";
import { useLanguage } from "@/contexts/LanguageContext";
import { AboutSection } from "@/features/about/AboutSection";
import { ClientsBar } from "@/features/clients/ClientsBar";
import { CompareSection } from "@/features/compare/CompareSection";
import { ContactSection } from "@/features/contact/ContactSection";
import { ExperienceSection } from "@/features/experience/ExperienceSection";
import { HeroSection } from "@/features/hero/HeroSection";
import { ServicesSection } from "@/features/services/ServicesSection";
import { WorkSection } from "@/features/work/WorkSection";

const Index = () => {
  const { t } = useLanguage();

  return (
    <>
      <SectionLink to="main" className="skip-link">{t.nav.skip}</SectionLink>
      <Navbar />
      <main id="main">
        <HeroSection />
        <ClientsBar />
        <ServicesSection />
        <WorkSection />
        <CompareSection />
        <ExperienceSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
