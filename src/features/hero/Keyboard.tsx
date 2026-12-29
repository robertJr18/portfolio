type Key = { code: string; label: string; top?: string; width?: number; shape?: "enter" | "up" | "down" | "blank" };

const letters = (text: string): Key[] => [...text].map((l) => ({ code: `Key${l}`, label: l }));
const k = (code: string, label: string, width = 1, top?: string): Key => ({ code, label, width, top });

const UNITS = 15;

/**
 * Distribución española de Latinoamérica: cada fila suma 15 unidades.
 * `code` es el de KeyboardEvent.code, para iluminar la misma tecla que se pulsa.
 */
const ROWS: Key[][] = [
  [k("Backquote", "|", 1, "°"), ...[..."1234567890"].map((n, i) => k(`Digit${n}`, n, 1, "!\"#$%&/()="[i])), k("Minus", "'", 1, "?"), k("Equal", "¿", 1, "¡"), k("Backspace", "⟵", 2)],
  [k("Tab", "tab", 1.5), ...letters("QWERTYUIOP"), k("BracketLeft", "´", 1, "¨"), k("BracketRight", "+", 1, "*"), { code: "Enter", label: "enter", width: 1.5, shape: "enter" }],
  [k("CapsLock", "bloq", 1.75), ...letters("ASDFGHJKL"), k("Semicolon", "Ñ"), k("Quote", "{", 1, "["), k("Backslash", "}", 1, "]"), { code: "", label: "", width: 1.25, shape: "blank" }],
  [k("ShiftLeft", "shift", 1.25), k("IntlBackslash", "<", 1, ">"), ...letters("ZXCVBNM"), k("Comma", ",", 1, ";"), k("Period", ".", 1, ":"), k("Slash", "-", 1, "_"), k("ShiftRight", "shift", 2.75)],
  [k("ControlLeft", "ctrl", 1.25), k("Fn", "fn"), k("MetaLeft", "win"), k("AltLeft", "alt", 1.25), k("Space", "", 5.25), k("AltRight", "alt gr", 1.25), k("ControlRight", "ctrl")],
];

const Cap = ({ code, label, top, shape, onClick }: Key & { onClick?: () => void }) => (
  <i onClick={onClick} className="laptop-key" data-code={code} data-shape={shape} data-small={(label.length > 1 && label !== "⟵") || undefined}>
    {top && <span className="laptop-key-top">{top}</span>}
    {label}
  </i>
);

const share = (width = 1) => ({ width: `${(width / UNITS) * 100}%` });

interface Props {
  /** Pasa al servicio anterior (-1) o siguiente (1). Con el teclado real lo gestiona Laptop. */
  onMove?: (by: number) => void;
}

/** Flechas en T invertida: arriba y abajo, de media altura, comparten columna. */
const Arrows = ({ onMove }: Props) => (
  <>
    <span className="laptop-slot" style={share()}><Cap code="ArrowLeft" label="◂" onClick={() => onMove?.(-1)} /></span>
    <span className="laptop-slot laptop-updown" style={share()}>
      <Cap code="ArrowUp" label="▴" shape="up" onClick={() => onMove?.(-1)} />
      <Cap code="ArrowDown" label="▾" shape="down" onClick={() => onMove?.(1)} />
    </span>
    <span className="laptop-slot" style={share()}><Cap code="ArrowRight" label="▸" onClick={() => onMove?.(1)} /></span>
  </>
);

export const Keyboard = ({ onMove }: Props) => (
  <span className="laptop-keys" aria-hidden>
    {ROWS.map((row, i) => (
      <span key={i} className="laptop-row">
        {row.map((key) => (
          <span key={key.code} className="laptop-slot" style={share(key.width)}>
            {key.shape !== "blank" && <Cap {...key} />}
          </span>
        ))}
        {i === ROWS.length - 1 && <Arrows onMove={onMove} />}
      </span>
    ))}
  </span>
);
