/**
 * Vercel la llama una vez al día (`crons` en vercel.json). El plan gratis de Supabase pausa
 * los proyectos con poca actividad en una semana, y estas consultas cuentan como actividad.
 */
export async function GET() {
  const { VITE_SUPABASE_URL: url, VITE_SUPABASE_KEY: key } = process.env;
  if (!url || !key) return new Response("Falta configurar Supabase", { status: 500 });
  for (let i = 0; i < 5; i++) {
    const response = await fetch(`${url}/rest/v1/rpc/ping`, { headers: { apikey: key }, cache: "no-store" });
    if (!response.ok) return new Response(`Supabase respondió ${response.status}`, { status: 502 });
  }
  return new Response("ok");
}
