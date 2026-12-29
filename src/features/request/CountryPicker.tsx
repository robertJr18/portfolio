import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { countries, type CountryId } from "@/content/countries";
import { useLanguage } from "@/contexts/LanguageContext";
import { Flag } from "./Flag";

interface Props {
  value: CountryId;
  onChange: (value: CountryId) => void;
}

const plain = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Encuentra por nombre, sin importar tildes, o por indicativo. Primero lo que empieza igual. */
const match = (_: string, search: string, keywords: string[] = []) => {
  const query = plain(search);
  const words = keywords.map(plain);
  return words.some((w) => w.startsWith(query)) ? 1 : words.some((w) => w.includes(query)) ? 0.5 : 0;
};

/** Botón con la bandera y el indicativo; abre la lista de países con buscador. */
const CountryPicker = ({ value, onChange }: Props) => {
  const { t, lang } = useLanguage();
  const c = t.request.contact;
  const [open, setOpen] = useState(false);
  const code = countries.find(([id]) => id === value)?.[1];
  const list = useMemo(() => {
    const names = new Intl.DisplayNames([lang], { type: "region" });
    return countries.map(([id, code]) => ({ id, code, name: names.of(id) ?? id })).sort((a, b) => a.name.localeCompare(b.name, lang));
  }, [lang]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger aria-label={`${c.country}: ${list.find((x) => x.id === value)?.name} +${code}`} className="request-country">
        <Flag id={value} />+{code}<ChevronDown aria-hidden className="h-4 w-4 opacity-70" />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[min(21rem,calc(100vw-2rem))] p-0">
        <Command filter={match} defaultValue={value}>
          <CommandInput placeholder={c.countrySearch} className="text-base" />
          <CommandList>
            <CommandEmpty>{c.countryEmpty}</CommandEmpty>
            {list.map(({ id, code, name }) => (
              <CommandItem key={id} value={id} keywords={[name, `+${code}`, code]} onSelect={() => { onChange(id); setOpen(false); }} className="gap-3 px-3 py-2.5 text-base">
                <Flag id={id} />
                <span className="flex-1">{name}</span>
                <span className="tabular-nums text-muted-foreground">+{code}</span>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default CountryPicker;
