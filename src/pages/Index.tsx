import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import TechStackSection from "@/components/TechStackSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import CommandPalette from "@/components/CommandPalette";

const Index = () => (
  <div className="min-h-screen bg-background">
    <CommandPalette />
    <Navbar />
    <HeroSection />
    <ExperienceSection />
    <ProjectsSection />
    <TechStackSection />
    <AboutSection />
    <ContactSection />
    <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border">
      © {new Date().getFullYear()} Robert González
    </footer>
  </div>
);

export default Index;
