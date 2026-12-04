-- 0003 — Kaarten buiten de site (bv. via Dave) meetellen in de teller
-- Draai dit in het Supabase-project "Updreef-Klanten": SQL Editor → New query → plak → Run.
-- Veilig om opnieuw te draaien.
-- Eigen tabel i.p.v. een kolom op 'shows': die tabel is leeg (de shows komen uit data.ts)
-- en een rij toevoegen zou de ingebouwde showlijst op de site vervangen.

create table if not exists public.event_kaarten (
  event_slug text primary key,
  kaarten_extra integer not null default 0 check (kaarten_extra >= 0),
  updated_at timestamptz not null default now()
);

alter table public.event_kaarten enable row level security;

-- Dit project geeft tabellen geen automatische rechten: de admin (ingelogd) expliciet toegang geven.
grant select, insert, update, delete on public.event_kaarten to authenticated;

drop policy if exists "authenticated full access event_kaarten" on public.event_kaarten;
create policy "authenticated full access event_kaarten"
  on public.event_kaarten for all
  to authenticated
  using (true)
  with check (true);

-- De Kuil: het oude vaste startgetal (28) wordt de beginwaarde, zodat de teller niet terugspringt.
insert into public.event_kaarten (event_slug, kaarten_extra)
values ('feest-de-kuil', 28)
on conflict (event_slug) do nothing;

-- Teller = aanmeldingen via de site + kaarten buiten de site. Alleen het aantal, geen persoonsgegevens.
create or replace function public.event_teller(p_event_slug text)
returns integer
language sql
security definer
set search_path = public
as $$
  select
    (select count(*)::int from public.event_rsvps
      where event_slug = p_event_slug and coming = true)
    + coalesce((select kaarten_extra from public.event_kaarten where event_slug = p_event_slug), 0);
$$;

grant execute on function public.event_teller(text) to anon, authenticated;
