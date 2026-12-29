import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

/** Fondos del escritorio: cielo, astro, y tres capas de montañas de atrás hacia delante. */
const WALLPAPERS = [
  { sky: "#CFE6DA", orb: "#F5BE32", hills: ["#7FB59A", "#2F7D5F", "#00513A"], stars: false },
  { sky: "#F5BE32", orb: "#FFF6DC", hills: ["#D98F2B", "#2F6B50", "#0B3B2B"], stars: false },
  { sky: "#0C1F1A", orb: "#F3EFE0", hills: ["#17463A", "#0F3329", "#07201A"], stars: true },
];
export const wallpaperCount = WALLPAPERS.length;

const STARS = [[28, 30], [64, 14], [110, 22], [186, 22], [292, 58], [214, 60], [300, 20], [176, 84]];

const useClock = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 10_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
};

/** Escritorio del portátil: un paisaje y la hora de quien visita. Lienzo de 320 x 200. */
export const Desktop = ({ wallpaper }: { wallpaper: number }) => {
  const { lang } = useLanguage();
  const now = useClock();
  const w = WALLPAPERS[wallpaper];

  return (
    <svg viewBox="0 0 320 200" className="desktop" aria-hidden>
      <g key={wallpaper} className="desktop-paper">
        <rect width="320" height="200" fill={w.sky} />
        {w.stars && STARS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.2" fill="#fff" />)}
        <circle cx="250" cy="98" r="24" fill={w.orb} />
        <path d="M0 138L46 108L88 132L142 98L196 134L246 106L320 142V200H0Z" fill={w.hills[0]} />
        <path d="M0 158C44 128 88 134 132 152S232 166 320 128V200H0Z" fill={w.hills[1]} />
        <path d="M0 176C60 154 120 160 176 174S276 184 320 164V200H0Z" fill={w.hills[2]} />
      </g>
      {/* Barra de tareas */}
      <g transform="translate(0 178)">
        <rect width="320" height="22" fill="#0A0F0C" />
        <g transform="translate(12 6)" fill="#F5BE32">
          <circle cx="5" cy="5" r="5" />
        </g>
        <g fill="none" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M34 8h4l1.500 2h6.500v7h-12z" />
          <path d="M60 7h12v10h-12zM60 10h12" />
          <path d="M86 8l4 4-4 4M92 16h5" />
        </g>
        <text x="308" y="15" textAnchor="end" className="desktop-clock">{now.toLocaleTimeString(lang, { hour: "numeric", minute: "2-digit" })}</text>
      </g>
    </svg>
  );
};
