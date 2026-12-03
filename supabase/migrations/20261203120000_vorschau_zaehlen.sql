-- Counts how far a preview gets that was sent to a company: opened, unwrapped, played.
--
-- To install: after supabase/bestenliste.sql (this file uses its counter of calls and its table of settings), open
-- the SQL Editor of the Supabase project, paste this whole file, run. Running it again does no harm.
--
-- What is kept, and why so little:
--   vorschauen  one row per company name from a preview link: three counts and two times. Nothing about who opened
--               it: no name of a recipient, no address, no device.
-- The table cannot be read or written from outside. Counting goes through one function that checks every value.
-- Reading goes through another, and only with the key whose fingerprint lies in the settings.

create table if not exists public.vorschauen (
  -- The company's name as it stands in the link, in lower case.
  marke text primary key check (char_length(marke) between 1 and 40),
  -- The name the way it was written when it was first seen.
  name text not null,
  geoeffnet integer not null default 0,
  ausgepackt integer not null default 0,
  gespielt integer not null default 0,
  erstmals timestamptz not null default now(),
  zuletzt timestamptz not null default now()
);

alter table public.vorschauen enable row level security;
-- No policy is defined on purpose: with row level security on, that means nobody gets at a row from outside.
do $$
begin
  if exists (select from pg_roles where rolname = 'anon') then
    revoke all on public.vorschauen from anon, authenticated;
  end if;
end $$;

-- Counts one step of one preview. Input: { "marke": "Müller GmbH", "schritt": "geoeffnet" | "ausgepackt" | "gespielt" }.
-- Counts that nobody has added to for ninety days are deleted on the way.
create or replace function public.vorschau_zaehlen(json) returns json
language plpgsql security definer set search_path = '' as $$
declare
  v_name text := btrim(regexp_replace(coalesce($1 ->> 'marke', ''), '\s+', ' ', 'g'));
  v_marke text := lower(v_name);
  v_schritt text := coalesce($1 ->> 'schritt', '');
begin
  perform public.anfrage_zaehlen('vorschau', 60, 10);
  -- A company name from a link: short, and nothing in it that could be read as markup or as part of an address.
  if char_length(v_name) < 1 or char_length(v_name) > 40 or v_name ~ '[<>{}\[\]\\/|^`"=?#]' then raise exception 'ungueltig'; end if;
  if v_schritt not in ('geoeffnet', 'ausgepackt', 'gespielt') then raise exception 'ungueltig'; end if;
  delete from public.vorschauen v where v.zuletzt < now() - interval '90 days';
  -- The table takes a limited number of names, so nobody can fill it with invented ones.
  if not exists (select from public.vorschauen v where v.marke = v_marke)
     and (select count(*) from public.vorschauen) >= 3000 then
    return json_build_object('gezaehlt', false);
  end if;
  insert into public.vorschauen as v (marke, name, geoeffnet, ausgepackt, gespielt)
  values (v_marke, v_name, (v_schritt = 'geoeffnet')::integer, (v_schritt = 'ausgepackt')::integer, (v_schritt = 'gespielt')::integer)
  on conflict (marke) do update set
    geoeffnet = v.geoeffnet + excluded.geoeffnet,
    ausgepackt = v.ausgepackt + excluded.ausgepackt,
    gespielt = v.gespielt + excluded.gespielt,
    zuletzt = now();
  return json_build_object('gezaehlt', true);
end $$;

-- The counts, for whoever sent the previews. Input: { "schluessel": "..." }, the key whose fingerprint lies in the
-- settings as "vorschau_lesen". Without that setting nobody can read.
create or replace function public.vorschau_stand(json) returns json
language plpgsql security definer set search_path = '' as $$
declare
  soll text;
  ist text := encode(sha256(convert_to(coalesce($1 ->> 'schluessel', ''), 'UTF8')), 'hex');
begin
  perform public.anfrage_zaehlen('stand', 120, 10);
  select e.wert into soll from public.einstellung e where e.schluessel = 'vorschau_lesen';
  if soll is null or soll <> ist then raise exception 'nicht_erlaubt'; end if;
  delete from public.vorschauen v where v.zuletzt < now() - interval '90 days';
  return json_build_object('vorschauen', coalesce((
    select json_agg(json_build_object('name', v.name, 'geoeffnet', v.geoeffnet, 'ausgepackt', v.ausgepackt,
                                      'gespielt', v.gespielt, 'erstmals', v.erstmals, 'zuletzt', v.zuletzt) order by v.zuletzt desc)
    from public.vorschauen v), '[]'::json));
end $$;

-- The fingerprint (SHA-256) of the key that reads the counts. The key itself is not in any file: it stands in
-- the link that opens the outreach tool with the counts.
insert into public.einstellung (schluessel, wert)
values ('vorschau_lesen', '6b30013250b142dd24ae72ba6b46f5f3e51bece0221be5a27df33a6af5552cc4')
on conflict (schluessel) do update set wert = excluded.wert;

do $$
begin
  if exists (select from pg_roles where rolname = 'anon') then
    grant execute on function public.vorschau_zaehlen(json), public.vorschau_stand(json) to anon, authenticated;
  end if;
  -- With the timetable extension switched on, old counts also go every night.
  if exists (select from pg_extension where extname = 'pg_cron') then
    perform cron.schedule('vorschau-aufraeumen', '23 3 * * *', $job$delete from public.vorschauen where zuletzt < now() - interval '90 days'$job$);
  end if;
end $$;

-- ---------------------------------------------------------------------------------------------------------------
-- Day to day, in the SQL Editor:
--
-- The counts:
--   select name, geoeffnet, ausgepackt, gespielt, zuletzt from public.vorschauen order by zuletzt desc;
-- Delete the count of one company, for instance because it objected:
--   delete from public.vorschauen where marke = lower('Müller GmbH');
-- Delete all counts:
--   delete from public.vorschauen;
