import { useCallback, useEffect, useState } from "react";
import { LogOut, RefreshCw } from "lucide-react";
import { es } from "@/i18n/es";
import { statuses, type Changes, type ClientRequest, type PanelApi, type RequestStatus } from "./api";
import { RequestDetail } from "./RequestDetail";

const needs = es.request.steps.need.options as Record<string, string>;

/** Bandeja: la lista a un lado y la solicitud elegida al otro. */
export const Inbox = ({ api, onExit }: { api: PanelApi; onExit?: () => void }) => {
  const [rows, setRows] = useState<ClientRequest[] | null>(null);
  const [filter, setFilter] = useState<RequestStatus | "all">("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    try {
      setRows(await api.list());
      setError("");
    } catch {
      setError("No se pudieron cargar las solicitudes.");
    }
  }, [api]);

  useEffect(() => {
    load();
    // Al volver a la pestaña se buscan solicitudes nuevas.
    const onFocus = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", onFocus);
    return () => document.removeEventListener("visibilitychange", onFocus);
  }, [load]);

  const refresh = async () => {
    setLoading(true);
    await load();
    setLoading(false);
  };
  const change = async (id: string, changes: Changes) => {
    try {
      await api.update(id, changes);
      setRows((all) => all && all.map((r) => (r.id === id ? { ...r, ...changes } : r)));
      setError("");
      return true;
    } catch {
      setError("No se guardó el cambio. Intenta de nuevo.");
      return false;
    }
  };
  const remove = async (id: string) => {
    try {
      await api.remove(id);
      setRows((all) => all && all.filter((r) => r.id !== id));
      setOpenId(null);
      setError("");
    } catch {
      setError("No se pudo borrar. Intenta de nuevo.");
    }
  };

  const count = (id: RequestStatus) => rows?.filter((r) => r.status === id).length ?? 0;
  const shown = rows?.filter((r) => filter === "all" || r.status === filter) ?? [];
  const open = rows?.find((r) => r.id === openId);

  return (
    <div className="wrap pb-16">
      <header className="flex min-h-[5.5rem] flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
        <h1 className="display text-2xl">Solicitudes</h1>
        <div className="flex items-center gap-2">
          <button type="button" onClick={refresh} disabled={loading} className="panel-btn"><RefreshCw aria-hidden className={loading ? "motion-safe:animate-spin" : ""} />Actualizar</button>
          {onExit && <button type="button" onClick={onExit} className="panel-btn"><LogOut aria-hidden />Salir</button>}
        </div>
      </header>
      {error && <p role="alert" className="mb-5 rounded-lg bg-destructive px-4 py-3 font-semibold text-white">{error}</p>}

      <div className="grid gap-x-12 lg:grid-cols-[24rem_minmax(0,1fr)]">
        <section aria-label="Lista" className={open ? "hidden lg:block" : ""}>
          <div role="group" aria-label="Filtrar por estado" className="flex flex-wrap gap-1">
            <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")} className="panel-tab">Todas <b>{rows?.length ?? 0}</b></button>
            {(Object.keys(statuses) as RequestStatus[]).map((id) => (
              <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className="panel-tab"><span className="panel-dot" data-status={id} />{statuses[id]} <b>{count(id)}</b></button>
            ))}
          </div>
          <ul className="mt-4 space-y-1 border-t border-border pt-4">
            {shown.map((r) => (
              <li key={r.id}>
                <button type="button" onClick={() => setOpenId(r.id)} aria-current={r.id === openId || undefined} className="panel-row">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className={`truncate text-lg ${r.status === "new" ? "font-bold" : ""}`}>{r.name}</span>
                    <time dateTime={r.created_at} className="shrink-0 text-sm opacity-75">{new Date(r.created_at).toLocaleDateString("es", { day: "numeric", month: "short" })}</time>
                  </span>
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="truncate opacity-75">{needs[r.answers.need?.[0] ?? ""] ?? "Sin respuesta"}</span>
                    <span className="flex shrink-0 items-center gap-2 text-sm font-semibold"><span className="panel-dot" data-status={r.status} />{statuses[r.status]}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {rows && !shown.length && <p className="py-8 text-muted-foreground">{rows.length ? "No hay solicitudes con este estado." : "Aún no hay solicitudes. Cuando alguien termine la encuesta, aparecerá aquí."}</p>}
          {!rows && !error && <p className="py-8 text-muted-foreground">Cargando…</p>}
        </section>
        <section aria-label="Detalle" className={open ? "" : "hidden lg:block"}>
          {open ? (
            <RequestDetail key={open.id} request={open} onBack={() => setOpenId(null)} onChange={(changes) => change(open.id, changes)} onRemove={() => remove(open.id)} />
          ) : (
            <p className="pt-3 text-muted-foreground">Elige una solicitud para ver toda la información.</p>
          )}
        </section>
      </div>
    </div>
  );
};
