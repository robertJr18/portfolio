-- Solicitudes de la encuesta. Pégalo en Supabase: SQL Editor > New query > Run.
-- Cualquiera puede enviar una solicitud; solo quien esté en `admins` puede verlas.

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create table public.requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 1 and 80),
  email text not null check (char_length(email) <= 160 and email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  whatsapp text check (whatsapp ~ '^[0-9+() -]{7,25}$'),
  answers jsonb not null default '{}' check (jsonb_typeof(answers) = 'object' and pg_column_size(answers) < 2000),
  details text check (char_length(details) <= 1500),
  lang text not null default 'es' check (lang in ('es', 'en')),
  policy date not null, -- versión de la política de datos que aceptó; created_at es cuándo
  status text not null default 'new' check (status in ('new', 'contacted', 'won', 'closed')),
  notes text not null default '' check (char_length(notes) <= 4000)
);
create index requests_created_at on public.requests (created_at desc);
alter table public.requests enable row level security;

create function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- La web solo puede escribir estas columnas: ni estado, ni notas, ni leer nada.
revoke all on public.requests from anon, authenticated;
grant insert (name, email, whatsapp, answers, details, lang, policy) on public.requests to anon, authenticated;
grant select, delete on public.requests to authenticated;
grant update (status, notes) on public.requests to authenticated;

create policy "enviar solicitud" on public.requests for insert to anon, authenticated with check (true);
create policy "ver" on public.requests for select to authenticated using ((select public.is_admin()));
create policy "gestionar" on public.requests for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "borrar" on public.requests for delete to authenticated using ((select public.is_admin()));

-- Freno contra abusos: nadie envía con el correo de quien administra el panel (en Gmail los puntos
-- y lo que sigue a "+" no cuentan) y como mucho entran 40 solicitudes por hora.
create or replace function public.limit_requests() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  account text := replace(split_part(split_part(lower(btrim(new.email)), '@', 1), '+', 1), '.', '');
  domain text := replace(split_part(lower(btrim(new.email)), '@', 2), 'googlemail.com', 'gmail.com');
begin
  if exists (
    select 1 from auth.users u join public.admins a on a.user_id = u.id
    where replace(split_part(split_part(lower(u.email), '@', 1), '+', 1), '.', '') = account
      and split_part(lower(u.email), '@', 2) = domain
  ) then
    raise exception 'Correo no permitido';
  end if;
  if (select count(*) from public.requests where created_at > now() - interval '1 hour') >= 40 then
    raise exception 'Demasiadas solicitudes';
  end if;
  return new;
end $$;
revoke all on function public.limit_requests() from public, anon, authenticated;
create trigger limit_requests before insert on public.requests
  for each row execute function public.limit_requests();

-- Consulta diaria de api/latido.js, para que el plan gratis no pause el proyecto. No muestra datos.
create function public.ping() returns boolean language sql stable set search_path = '' as $$ select true $$;
grant execute on function public.ping() to anon;

-- La política promete borrar lo que no se convirtió en proyecto: cada mes se borra lo de más de un año.
create extension if not exists pg_cron with schema pg_catalog;
select cron.schedule('borrar solicitudes viejas', '0 6 1 * *',
  $$ delete from public.requests where status <> 'won' and created_at < now() - interval '1 year' $$);
