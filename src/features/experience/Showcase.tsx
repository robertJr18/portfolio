import { Lock, LockOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { showcase } from "@/content/projects";
import { useLanguage } from "@/contexts/LanguageContext";

/** Capturas borrosas de trabajos reales: al señalarlas se aclaran un poco y se abre el candado. */
export const Showcase = () => {
  const { t } = useLanguage();
  const x = t.experience;

  return (
    <ul className="grid gap-4 sm:grid-cols-2 md:gap-6">
      {showcase.map(({ id, image, need }) => (
        <li key={id}>
          <Link to={`/solicitar?servicio=${need}`} className="showcase">
            <img src={image} alt="" width={640} height={400} loading="lazy" />
            <span className="showcase-body">
              <span className="showcase-lock glass-dark" aria-hidden><Lock /><LockOpen /></span>
              <span className="display text-xl leading-tight md:text-2xl">{x.showcase[id]}</span>
              <span className="showcase-hint">{x.unlock}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};
