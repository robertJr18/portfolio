import { createClient } from "@supabase/supabase-js";
import type { Answers } from "@/content/request";
import { hasDatabase, supabaseKey, supabaseUrl } from "@/lib/request";

export const statuses = { new: "Nueva", contacted: "Contactada", won: "En proyecto", closed: "Cerrada" } as const;
export type RequestStatus = keyof typeof statuses;

export interface ClientRequest {
  id: string;
  created_at: string;
  name: string;
  email: string;
  whatsapp: string | null;
  answers: Answers;
  details: string | null;
  lang: string;
  /** Versión de la política de datos que aceptó. */
  policy: string;
  status: RequestStatus;
  notes: string;
}

export type Changes = Partial<Pick<ClientRequest, "status" | "notes">>;

export const supabase = hasDatabase ? createClient(supabaseUrl, supabaseKey) : null;

const db = () => {
  if (!supabase) throw new Error("Supabase no está configurado");
  return supabase;
};

export const api = {
  async list(): Promise<ClientRequest[]> {
    const { data, error } = await db().from("requests").select("*").order("created_at", { ascending: false }).limit(500);
    if (error) throw error;
    return data;
  },
  // `select` tras el cambio: sin permiso, la base no da error, solo devuelve cero filas.
  async update(id: string, changes: Changes) {
    const { data, error } = await db().from("requests").update(changes).eq("id", id).select("id");
    if (error || !data.length) throw error ?? new Error("Sin permiso");
  },
  async remove(id: string) {
    const { data, error } = await db().from("requests").delete().eq("id", id).select("id");
    if (error || !data.length) throw error ?? new Error("Sin permiso");
  },
};
export type PanelApi = typeof api;
