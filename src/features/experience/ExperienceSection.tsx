import { Link } from "react-router-dom";
import { FitLines } from "@/components/common/FitLines";
import { useLanguage } from "@/contexts/LanguageContext";
import { Showcase } from "./Showcase";
import { StackList } from "./StackList";
import "./showcase.css";

export const ExperienceSection = () => {
  const { t } = useLanguage();
  const x = t.experience;

  return (
    <section id="experience" className="section bg-ink text-white">
      <div className="wrap">
        <FitLines lines={x.title} />
        <div className="mt-14 md:mt-20"><Showcase /></div>
        <Link to="/solicitar" className="btn btn-gold mt-9">{x.cta}</Link>

        <div className="mt-20 md:mt-28">
          <StackList />
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
            <p>{x.hiring}</p>
            <Link to="/portafolio" className="btn btn-glass-dark">{x.portfolio}</Link>
          </div>
        </div>
      </div>
    </section>
  );
};
