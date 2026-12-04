-- Contador de la campaña "100 amigos para Casa MAgMA".
-- Una sola fila (id = 1). Se edita desde /admin.
create table if not exists public.campaign_stats (
  id smallint primary key default 1 check (id = 1),
  amigos integer not null default 0 check (amigos >= 0),
  meta integer not null default 100 check (meta > 0),
  updated_at timestamptz not null default now()
);

insert into public.campaign_stats (id, amigos, meta)
values (1, 0, 100)
on conflict (id) do nothing;

drop trigger if exists campaign_stats_set_updated_at on public.campaign_stats;
create trigger campaign_stats_set_updated_at
  before update on public.campaign_stats
  for each row
  execute function public.set_updated_at();

alter table public.campaign_stats enable row level security;

-- Sin policies: solo service_role (backend) puede leer/escribir.
revoke all on public.campaign_stats from anon, authenticated;
grant all on public.campaign_stats to service_role;
