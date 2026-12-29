import { useState, type FormEvent } from "react";
import { supabase } from "./api";

export const Login = () => {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    const { error } = await supabase!.auth.signInWithPassword({ email: String(form.get("email")), password: String(form.get("password")) });
    setBusy(false);
    if (error) setError(error.status === 400 ? "El correo o la contraseña no coinciden." : "No se pudo entrar. Revisa tu conexión e intenta de nuevo.");
  };

  return (
    <form onSubmit={submit} className="mx-auto mt-[12vh] w-full max-w-sm px-6">
      <h1 className="display text-3xl">Solicitudes</h1>
      <label className="mt-8 block font-bold">Correo<input name="email" type="email" autoComplete="username" required className="panel-input" /></label>
      <label className="mt-5 block font-bold">Contraseña<input name="password" type="password" autoComplete="current-password" required className="panel-input" /></label>
      <p role="alert" className="mt-3 min-h-6 font-semibold text-destructive">{error}</p>
      <button type="submit" disabled={busy} className="panel-btn panel-btn-main mt-2 min-h-12 w-full">{busy ? "Entrando…" : "Entrar"}</button>
    </form>
  );
};
