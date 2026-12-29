import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { CopyEmail } from "@/components/common/CopyEmail";
import { profile } from "@/content/profile";
import { serviceIds } from "@/content/services";
import { useLanguage } from "@/contexts/LanguageContext";
import { SectionLink } from "./SectionLink";
import { sectionIds } from "./navigation";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export const Footer = () => {
  const { t } = useLanguage();
  const f = t.footer;

  return (
    <footer className="overflow-hidden bg-white text-ink">
      <div className="wrap pt-16 md:pt-20">
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <p className="display max-w-[14ch] text-3xl leading-[1.05]">{f.closing}</p>
            <CopyEmail className="mt-5 text-lg" />
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/solicitar" className="btn btn-emerald">{t.contact.cta}</Link>
            </div>
          </div>

          <nav aria-label={f.explore}>
            <h2 className="font-bold">{f.explore}</h2>
            <ul className="mt-3">
              {sectionIds.map((id) => (
                <li key={id}><SectionLink to={id} className="footer-link">{t.nav[id]}</SectionLink></li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.nav.services}>
            <h2 className="font-bold">{t.nav.services}</h2>
            <ul className="mt-3">
              {serviceIds.map((id) => (
                <li key={id}><Link to={`/solicitar?servicio=${id}`} className="footer-link">{t.services.items[id].short}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-bold">{f.networks}</h2>
            <ul className="mt-3">
              <li><Link to="/portfolio" className="footer-link">{f.portfolio}</Link></li>
              <li><a href={profile.linkedin} {...external} className="footer-link">LinkedIn</a></li>
              <li><a href={profile.github} {...external} className="footer-link">GitHub</a></li>
              <li><Link to="/privacidad" className="footer-link">{f.privacy}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-border pt-5 text-muted-foreground">
          <p>© {new Date().getFullYear()} {profile.name}. {f.place}</p>
          <SectionLink to="top" className="footer-link inline-flex items-center gap-2">{f.top}<ArrowUp aria-hidden className="h-4 w-4" /></SectionLink>
        </div>
      </div>
      <p aria-hidden className="footer-name display">Robert González</p>
    </footer>
  );
};
