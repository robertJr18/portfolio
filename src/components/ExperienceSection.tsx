import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowUpRight,
  Boxes,
  FolderKanban,
  Globe,
  LayoutDashboard,
  MapPin,
  QrCode,
  Server,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Optional photo for the CITS card (e.g. "/experience/cits.jpg").
 * While it is null, the decorative CITS visual is shown instead.
 */
const CITS_PHOTO: string | null = null;

const CITS_URL = "https://cits.unimagdalena.edu.co";

const reveal: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

/** Counts up once when scrolled into view; writes to the DOM directly to avoid re-renders. */
const CountUp = ({ to, suffix = "" }: { to: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = `${to}${suffix}`;
      return;
    }
    const controls = animate(0, to, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => (el.textContent = `${Math.round(v)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, reduce, to, suffix]);

  return <span ref={ref}>0{suffix}</span>;
};

/** Card with a cursor-following glow (CSS variables only, no React state). */
const SpotlightCard = ({
  children,
  className = "",
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) => {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      custom={index}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      onPointerMove={onMove}
      className={`spotlight-card group rounded-2xl border border-border bg-card p-6 card-glow ${className}`}
    >
      {children}
    </motion.div>
  );
};

const IconTile = ({ children }: { children: ReactNode }) => (
  <div className="w-10 h-10 shrink-0 rounded-xl grid place-items-center bg-primary/10 text-primary border border-primary/20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
    {children}
  </div>
);

const Tags = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-2 mt-5">
    {items.map((tag) => (
      <span
        key={tag}
        className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground border border-border"
      >
        {tag}
      </span>
    ))}
  </div>
);

/** Decorative CITS visual: contour lines evoking the Sierra Nevada de Santa Marta. */
const CitsVisual = () => {
  const reduce = useReducedMotion();
  const ridges = [
    "M0 300 L60 240 L110 270 L170 180 L230 250 L290 150 L350 230 L400 200 L400 400 L0 400 Z",
    "M0 330 L70 280 L130 300 L200 230 L260 290 L320 210 L400 270 L400 400 L0 400 Z",
    "M0 360 L80 320 L150 345 L220 300 L300 340 L360 300 L400 320 L400 400 L0 400 Z",
  ];

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-card to-card">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <svg
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 w-full h-full"
        aria-hidden
      >
        {ridges.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill={`hsl(var(--primary) / ${0.05 + i * 0.05})`}
            stroke="hsl(var(--primary))"
            strokeOpacity={0.55 - i * 0.12}
            strokeWidth={1.5}
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.2 + i * 0.25, ease: "easeInOut" }}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <span className="text-5xl md:text-6xl font-bold tracking-tight gradient-text">CITS</span>
      </div>
    </div>
  );
};

const ExperienceSection = () => {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  // Subtle parallax on the photo while the card crosses the viewport.
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"]);

  const stats = [
    { value: 1, suffix: "", label: t.expStatYears },
    { value: 3, suffix: "+", label: t.expStatSystems },
    { value: 1, suffix: "", label: t.expStatSite },
  ];

  return (
    <section id="experience" className="section-container relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 right-0 w-[420px] h-[420px] rounded-full bg-primary/5 blur-3xl"
      />

      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {t.expTitle1} <span className="gradient-text">{t.expTitle2}</span>
      </motion.h2>

      {/* Main card */}
      <motion.div
        ref={cardRef}
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="beam-border relative rounded-3xl bg-card overflow-hidden"
      >
        <div className="grid md:grid-cols-[5fr_7fr]">
          {/* Visual */}
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[460px] overflow-hidden bg-secondary">
            {CITS_PHOTO ? (
              <motion.img
                src={CITS_PHOTO}
                alt={t.expPhotoAlt}
                loading="lazy"
                decoding="async"
                style={{ y: photoY }}
                className="absolute inset-0 w-full h-full object-cover scale-[1.15]"
              />
            ) : (
              <CitsVisual />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-card/70" />
          </div>

          {/* Content */}
          <div className="relative p-6 sm:p-8 md:p-10 flex flex-col">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground mb-4">
              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary font-medium">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-primary opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-primary" />
                </span>
                {t.expPeriod}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                {t.expLocation}
              </span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-foreground">{t.expRole}</h3>
            <p className="mt-1 text-primary font-medium">{t.expOrg}</p>
            <p className="text-sm text-muted-foreground">{t.expOrgFull}</p>

            <p className="mt-5 text-muted-foreground leading-relaxed text-sm md:text-base">{t.expIntro}</p>

            <dl className="mt-6 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-border bg-secondary/50 px-3 py-3">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl md:text-3xl font-bold gradient-text tabular-nums">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </dd>
                  <dd className="text-[11px] md:text-xs text-muted-foreground leading-snug mt-1">{s.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto pt-7">
              <a
                href={CITS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:brightness-110 transition-all duration-200"
              >
                <Globe className="w-4 h-4" />
                {t.expVisitSite}
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Highlights */}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <SpotlightCard index={0} className="md:col-span-2 lg:col-span-3">
          <div className="flex items-start gap-4">
            <IconTile>
              <LayoutDashboard className="w-5 h-5" />
            </IconTile>
            <div>
              <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {t.expH1Title}
              </h4>
              <p className="text-sm text-muted-foreground mt-1">{t.expH1Desc}</p>
            </div>
          </div>
          <div className="mt-5 grid sm:grid-cols-2 gap-4">
            {[
              { icon: <QrCode className="w-4 h-4" />, text: t.expH1a },
              { icon: <FolderKanban className="w-4 h-4" />, text: t.expH1b },
            ].map((item, i) => (
              <div
                key={i}
                className="flex gap-3 rounded-xl border border-border bg-secondary/40 p-4 transition-colors duration-300 hover:border-primary/30"
              >
                <span className="mt-0.5 text-primary">{item.icon}</span>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard index={1} className="md:col-span-2 lg:col-span-1 flex flex-col">
          <IconTile>
            <Globe className="w-5 h-5" />
          </IconTile>
          <h4 className="mt-4 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {t.expH2Title}
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed mt-2">{t.expH2Desc}</p>
          <Tags items={["Next.js", "TypeScript", "Tailwind CSS"]} />
          <a
            href={CITS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowUpRight className="w-4 h-4" />
            cits.unimagdalena.edu.co
          </a>
        </SpotlightCard>

        <SpotlightCard index={2}>
          <IconTile>
            <Server className="w-5 h-5" />
          </IconTile>
          <h4 className="mt-4 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {t.expH3Title}
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed mt-2">{t.expH3Desc}</p>
          <Tags items={["Python", "Flask", "Django", "SQLite", "Java"]} />
        </SpotlightCard>

        <SpotlightCard index={3}>
          <IconTile>
            <Boxes className="w-5 h-5" />
          </IconTile>
          <h4 className="mt-4 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {t.expH4Title}
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed mt-2">{t.expH4Desc}</p>
          <Tags items={["Refactoring", "Design Patterns", "Testing", "Deploy"]} />
        </SpotlightCard>
      </div>
    </section>
  );
};

export default ExperienceSection;
