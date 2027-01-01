-- Progresso do PeTerra: uma linha por pessoa, que só ela lê e muda.
create table public.progresso (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  dados jsonb not null check (pg_column_size(dados) < 1000000),
  atualizado_em timestamptz not null default now()
);

alter table public.progresso enable row level security;

create policy "ler o próprio" on public.progresso for select to authenticated using ((select auth.uid()) = user_id);
create policy "criar o próprio" on public.progresso for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "mudar o próprio" on public.progresso for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

revoke all on public.progresso from anon;
grant select, insert, update on public.progresso to authenticated;

create function public.marcar_hora() returns trigger language plpgsql set search_path = '' as $$
begin
  new.atualizado_em := now();
  return new;
end $$;

create trigger progresso_hora before insert or update on public.progresso for each row execute function public.marcar_hora();
