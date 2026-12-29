const G = "M36.6 11.6A7.4 7.4 0 1 0 37.6 18.4h-5.4";
const R = "M13 25V10.5h7a4.3 4.3 0 0 1 0 8.6h-7M19.8 19.1l5.4 5.9";

/**
 * Logo: un portátil con las iniciales; la R va delante de la G.
 * Toma el color del texto; --logo-bg es el fondo y --logo-g el color de la G.
 */
export const BrandMark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 48 40" aria-hidden className={`inline-block ${className}`} fill="none">
    <rect x="4" y="2" width="40" height="29" rx="6" stroke="currentColor" strokeWidth="3" />
    <path d="M0 34h48l-3 5H3z" fill="currentColor" />
    <path d={G} stroke="var(--logo-g, #00513A)" strokeWidth="3.6" />
    <path d={R} stroke="var(--logo-bg, #fff)" strokeWidth="7" />
    <path d={R} stroke="currentColor" strokeWidth="3.8" />
  </svg>
);
