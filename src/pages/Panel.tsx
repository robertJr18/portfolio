import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { api, supabase } from "@/features/panel/api";
import { demoApi } from "@/features/panel/demo";
import { Inbox } from "@/features/panel/Inbox";
import { Login } from "@/features/panel/Login";
import { usePage } from "@/hooks/use-page";
import "@/features/panel/panel.css";

const demo = import.meta.env.DEV && new URLSearchParams(window.location.search).has("demo");

/** /panel: las solicitudes de la encuesta. Solo para Robert; quien protege los datos es la base. */
const Panel = () => {
  usePage("Solicitudes");
  /** undefined mientras se comprueba si ya había sesión. */
  const [session, setSession] = useState<Session | null | undefined>(undefined);

  useEffect(() => {
    const meta = Object.assign(document.createElement("meta"), { name: "robots", content: "noindex" });
    document.head.append(meta);
    const listener = supabase?.auth.onAuthStateChange((_, next) => setSession(next));
    return () => {
      meta.remove();
      listener?.data.subscription.unsubscribe();
    };
  }, []);

  if (demo) return <Inbox api={demoApi} />;
  if (!supabase) {
    return (
      <main className="wrap max-w-2xl pt-[14vh]">
        <h1 className="display text-3xl">Falta conectar la base de datos</h1>
        <p className="mt-4 text-lg">Pon la URL y la clave de Supabase en .env.local, como indica .env.example.</p>
      </main>
    );
  }
  if (session === undefined) return null;
  return <main>{session ? <Inbox api={api} onExit={() => supabase!.auth.signOut()} /> : <Login />}</main>;
};

export default Panel;
