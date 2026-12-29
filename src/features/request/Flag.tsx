import flags from "@/assets/flags.webp";
import { countries, type CountryId } from "@/content/countries";

const HEIGHT = 18;

/** Todas las banderas vienen en una sola imagen: Windows no dibuja las de los emojis. */
export const Flag = ({ id }: { id: CountryId }) => (
  <span
    aria-hidden
    className="inline-block w-6 shrink-0 rounded-[3px] ring-1 ring-black/15"
    style={{ height: HEIGHT, background: `url(${flags}) 0 ${-HEIGHT * countries.findIndex(([c]) => c === id)}px / 24px auto` }}
  />
);
