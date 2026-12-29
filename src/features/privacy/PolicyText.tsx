import { policy } from "@/content/privacy";
import { useLanguage } from "@/contexts/LanguageContext";
import "./privacy.css";

/** El texto de la política, sin el título: lo usan la página y la ventana de la encuesta. */
export const PolicyText = () => {
  const { lang } = useLanguage();
  const p = policy[lang];

  return (
    <div className="policy">
      <p className="policy-date">{p.updated}</p>
      {p.sections.map(({ title, body }, i) => (
        <section key={title}>
          <h3>{i + 1}. {title}</h3>
          {body.map((block, j) =>
            typeof block === "string" ? <p key={j}>{block}</p> : <ul key={j}>{block.map((item) => <li key={item}>{item}</li>)}</ul>,
          )}
        </section>
      ))}
    </div>
  );
};
