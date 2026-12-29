import type { ClientRequest, PanelApi } from "./api";

const ago = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();
const base = { lang: "es", notes: "", policy: "2026-12-29" };

/** Datos inventados para ver el panel en desarrollo sin conectar la base: /panel?demo */
let rows: ClientRequest[] = [
  { ...base, id: "1", created_at: ago(1), name: "Cliente de ejemplo 1", email: "ejemplo1@example.com", whatsapp: "+57 300 000 0001", answers: { need: ["system"], system: ["excel"], timing: ["now"] }, details: "Vendemos repuestos y llevamos las ventas del día en tres archivos distintos. A fin de mes nunca cuadran.", status: "new" },
  { ...base, id: "2", created_at: ago(20), name: "Cliente de ejemplo 2", email: "ejemplo2@example.com", whatsapp: null, answers: { need: ["web"], web: ["social"], timing: ["month"] }, details: null, status: "new" },
  { ...base, id: "3", created_at: ago(75), name: "Cliente de ejemplo 3", email: "ejemplo3@example.com", whatsapp: "+57 300 000 0003", answers: { need: ["care"], care: ["broken"], timing: ["now"] }, details: "La página se cae los fines de semana.", status: "contacted", notes: "Le propuse una llamada el lunes." },
  { ...base, id: "4", created_at: ago(400), name: "Cliente de ejemplo 4", email: "ejemplo4@example.com", whatsapp: null, answers: { need: ["connect"], connect: ["sheets", "messages"], timing: ["exploring"] }, details: null, status: "closed" },
];

export const demoApi: PanelApi = {
  list: async () => rows,
  update: async (id, changes) => { rows = rows.map((r) => (r.id === id ? { ...r, ...changes } : r)); },
  remove: async (id) => { rows = rows.filter((r) => r.id !== id); },
};
