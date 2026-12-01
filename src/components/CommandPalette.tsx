import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Moon, Sun, Globe, ArrowRight } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();

  const sections = [
    { label: t.navExperience, href: "#experience" },
    { label: t.navProjects, href: "#projects" },
    { label: t.navStack, href: "#stack" },
    { label: t.navAbout, href: "#about" },
    { label: t.navContact, href: "#contact" },
  ];

  const actions = [
    {
      label: t.cmdToggleTheme,
      icon: theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
      action: () => { toggleTheme(); setOpen(false); },
    },
    {
      label: t.cmdToggleLang,
      icon: <Globe className="w-4 h-4" />,
      action: () => { setLang(lang === "en" ? "es" : "en"); setOpen(false); },
    },
  ];

  const filteredSections = sections.filter((s) =>
    s.label.toLowerCase().includes(query.toLowerCase())
  );
  const filteredActions = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        setQuery("");
      }
      if (e.key === "Escape") setOpen(false);
    },
    []
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.div
            className="fixed top-[20%] left-1/2 z-[101] w-[90vw] max-w-lg -translate-x-1/2 rounded-xl border border-border bg-card shadow-2xl overflow-hidden"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.cmdPlaceholder}
                className="flex-1 bg-transparent text-foreground text-sm outline-none placeholder:text-muted-foreground"
              />
              <kbd className="text-xs text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">ESC</kbd>
            </div>

            <div className="max-h-64 overflow-y-auto p-2">
              {filteredSections.length > 0 && (
                <div className="mb-2">
                  <p className="text-xs text-muted-foreground px-2 py-1 uppercase tracking-wider">{t.cmdNavigate}</p>
                  {filteredSections.map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-foreground hover:bg-secondary transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-primary" />
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
              {filteredActions.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground px-2 py-1 uppercase tracking-wider">{t.cmdActions}</p>
                  {filteredActions.map((a) => (
                    <button
                      key={a.label}
                      onClick={a.action}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-foreground hover:bg-secondary transition-colors w-full text-left"
                    >
                      <span className="text-primary">{a.icon}</span>
                      {a.label}
                    </button>
                  ))}
                </div>
              )}
              {filteredSections.length === 0 && filteredActions.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-6">No results</p>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
