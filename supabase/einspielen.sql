-- All migrations in one file, for pasting into the SQL Editor of the Supabase project. Safe to run again.

-- The leaderboard of the Schneeball-Gruß: who hit best among the recipients of one company's greeting.
--
-- To install: open the Supabase project (region Frankfurt), SQL Editor, paste this whole file, run. Running it
-- again does no harm. Then add a company (see the end of this file) and put the project address and its
-- publishable key into kunden/anbieter.json.
--
-- What is kept, and why so little:
--   eintraege   one row per player and company: the name the player chose to show, the best score, the round, two
--               times, a random number of the device and the fingerprint of a secret that only the device knows.
--               No e-mail address, no real name unless the player types one, no address of the device.
--   anfragen    for a day or two: how often one sender called, as a salted fingerprint that cannot be read back.
-- Nothing in these tables can be read or written from outside directly. The only way in are the three functions
-- at the bottom, and they check every value.

create table if not exists public.firmen (
  schluessel text primary key check (schluessel ~ '^[a-z0-9-]{1,40}$'),
  name text not null,
  -- The last day on which scores count. After it the list stays readable and frozen. Thirty days later the
  -- entries are deleted.
  ende date,
  aktiv boolean not null default true,
  erstellt timestamptz not null default now()
);

create table if not exists public.eintraege (
  id uuid primary key default gen_random_uuid(),
  firma text not null references public.firmen (schluessel) on delete cascade,
  geraet uuid not null,
  geheim text not null,
  name text not null,
  punkte integer not null,
  runde integer not null default 1,
  erstellt timestamptz not null default now(),
  -- When the best score was reached: of two equal scores the earlier one ranks higher.
  erreicht timestamptz not null default now(),
  -- When this device last reported anything.
  gemeldet timestamptz not null default now(),
  unique (firma, geraet)
);
create index if not exists eintraege_rang on public.eintraege (firma, punkte desc, erreicht asc);

create table if not exists public.anfragen (
  kennung text not null,
  fenster timestamptz not null,
  anzahl integer not null default 1,
  primary key (kennung, fenster)
);

create table if not exists public.einstellung (
  schluessel text primary key,
  wert text not null
);
-- The salt for the fingerprints of senders. It never leaves the database.
insert into public.einstellung (schluessel, wert)
values ('salz', replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''))
on conflict (schluessel) do nothing;

alter table public.firmen enable row level security;
alter table public.eintraege enable row level security;
alter table public.anfragen enable row level security;
alter table public.einstellung enable row level security;
-- No policy is defined on purpose: with row level security on, that means nobody gets at a row from outside.
do $$
begin
  if exists (select from pg_roles where rolname = 'anon') then
    revoke all on public.firmen, public.eintraege, public.anfragen, public.einstellung from anon, authenticated;
  end if;
end $$;

-- A name for the list: 2 to 20 characters, letters (also with accents), digits, space, dot, hyphen, apostrophe,
-- with at least one letter. The few words nobody wants to read on a company's list are turned away. Answers the
-- tidy name, or null.
create or replace function public.name_saeubern(roh text) returns text
language plpgsql immutable set search_path = '' as $$
declare
  sauber text := btrim(regexp_replace(coalesce(roh, ''), '\s+', ' ', 'g'));
begin
  if sauber !~ '^[A-Za-zÀ-ÖØ-öø-ÿĀ-ž0-9 .''-]{2,20}$' then return null; end if;
  if sauber !~ '[A-Za-zÀ-ÖØ-öø-ÿĀ-ž]' then return null; end if;
  if lower(sauber) ~ '(nazi|hitler|fick|fotze|wichs|schlampe|nutte|fuck|bitch|cunt|porn)' then return null; end if;
  if lower(sauber) ~ '(^|[^a-zäöüß])(arsch|hure|shit)' then return null; end if;
  return sauber;
end $$;

-- Counts a call of one kind from one sender, in windows of some minutes, and refuses when there are too many.
-- The sender is known only as a fingerprint of its address, salted and tied to the day.
create or replace function public.anfrage_zaehlen(art text, grenze integer, minuten integer) returns void
language plpgsql security definer set search_path = '' as $$
declare
  kopf json := nullif(current_setting('request.headers', true), '')::json;
  absender text := btrim(coalesce(kopf ->> 'cf-connecting-ip', kopf ->> 'x-real-ip', split_part(coalesce(kopf ->> 'x-forwarded-for', ''), ',', 1)));
  salz text;
  wer text;
  jetzt timestamptz := to_timestamp(floor(extract(epoch from now()) / (minuten * 60)) * minuten * 60);
  zahl integer;
begin
  -- No address: the call did not come through the web interface.
  if absender = '' then return; end if;
  select e.wert into salz from public.einstellung e where e.schluessel = 'salz';
  wer := encode(sha256(convert_to(art || '|' || absender || '|' || coalesce(salz, '') || '|' || current_date::text, 'UTF8')), 'hex');
  insert into public.anfragen as a (kennung, fenster, anzahl) values (wer, jetzt, 1)
  on conflict (kennung, fenster) do update set anzahl = a.anzahl + 1
  returning a.anzahl into zahl;
  if zahl > grenze then raise exception 'zu_viele_anfragen'; end if;
  -- Now and then the old counts are swept out, so this works without a timetable.
  if random() < 0.02 then delete from public.anfragen a where a.fenster < now() - interval '2 days'; end if;
end $$;

-- Deletes what is due: the entries of companies whose last day is more than thirty days ago, and old counts.
create or replace function public.aufraeumen() returns integer
language plpgsql security definer set search_path = '' as $$
declare
  weg integer;
begin
  delete from public.eintraege e using public.firmen f
  where f.schluessel = e.firma and f.ende is not null and f.ende < (now() at time zone 'Europe/Berlin')::date - 30;
  get diagnostics weg = row_count;
  delete from public.anfragen a where a.fenster < now() - interval '2 days';
  return weg;
end $$;

-- The list of one company. Input: { "firma": "...", "geraet": "...", "punkte": 1234 }, the last two optional.
-- Answers the first ten, how many take part, the place of this device if it has an entry, and the place a score
-- would have if it were entered now.
create or replace function public.bestenliste(json) returns json
language plpgsql security definer set search_path = '' as $$
declare
  v_firma text := lower(coalesce($1 ->> 'firma', ''));
  v_geraet uuid;
  v_punkte integer;
  f public.firmen;
  heute date := (now() at time zone 'Europe/Berlin')::date;
  antwort json;
begin
  perform public.anfrage_zaehlen('lesen', 300, 10);
  begin
    v_geraet := nullif($1 ->> 'geraet', '')::uuid;
    v_punkte := nullif($1 ->> 'punkte', '')::integer;
  exception when others then raise exception 'ungueltig';
  end;
  select * into f from public.firmen x where x.schluessel = v_firma and x.aktiv;
  if not found then raise exception 'unbekannte_firma'; end if;
  -- Thirty days after the last day the entries go, even if nobody has swept.
  if f.ende is not null and f.ende < heute - 30 then
    delete from public.eintraege e where e.firma = v_firma;
  end if;
  with rang as (
    select e.name, e.punkte, e.geraet, row_number() over (order by e.punkte desc, e.erreicht asc, e.id) as platz
    from public.eintraege e where e.firma = v_firma
  )
  select json_build_object(
    'firma', f.name,
    'ende', f.ende,
    'offen', f.ende is null or heute <= f.ende,
    'teilnehmer', (select count(*) from rang),
    'stand', coalesce((select json_agg(json_build_object('platz', r.platz, 'name', r.name, 'punkte', r.punkte, 'ich', r.geraet = v_geraet) order by r.platz)
                       from rang r where r.platz <= 10), '[]'::json),
    'ich', (select json_build_object('platz', r.platz, 'name', r.name, 'punkte', r.punkte) from rang r where r.geraet = v_geraet),
    'waere', case when v_punkte is null then null else (select count(*) + 1 from rang r where r.punkte >= v_punkte and r.geraet is distinct from v_geraet) end
  ) into antwort;
  return antwort;
end $$;

-- Enters a score, or improves the entry of this device.
-- Input: { "firma", "geraet", "geheim", "name", "punkte", "runde" }. A device has one entry per company. It keeps
-- its best score; the name can be changed. Only whoever knows the secret of the device can change the entry.
create or replace function public.punkte_melden(json) returns json
language plpgsql security definer set search_path = '' as $$
declare
  v_firma text := lower(coalesce($1 ->> 'firma', ''));
  v_geraet uuid;
  v_geheim text := coalesce($1 ->> 'geheim', '');
  v_name text := public.name_saeubern($1 ->> 'name');
  v_punkte integer;
  v_runde integer;
  f public.firmen;
  alt public.eintraege;
  pruef text;
begin
  perform public.anfrage_zaehlen('melden', 40, 10);
  begin
    v_geraet := ($1 ->> 'geraet')::uuid;
    v_punkte := ($1 ->> 'punkte')::integer;
    v_runde := coalesce(nullif($1 ->> 'runde', '')::integer, 1);
  exception when others then raise exception 'ungueltig';
  end;
  if v_geraet is null or length(v_geheim) < 16 or length(v_geheim) > 80 then raise exception 'ungueltig'; end if;
  select * into f from public.firmen x where x.schluessel = v_firma and x.aktiv;
  if not found then raise exception 'unbekannte_firma'; end if;
  if f.ende is not null and (now() at time zone 'Europe/Berlin')::date > f.ende then raise exception 'beendet'; end if;
  if v_name is null then raise exception 'name_ungueltig'; end if;
  -- Every score in the game is a multiple of five, and nobody gets near 6000 in forty seconds.
  if v_punkte is null or v_punkte < 5 or v_punkte > 6000 or v_punkte % 5 <> 0 then raise exception 'unglaubwuerdig'; end if;
  if v_runde < 1 or v_runde > 99 then raise exception 'ungueltig'; end if;
  pruef := encode(sha256(convert_to(v_geheim, 'UTF8')), 'hex');

  select * into alt from public.eintraege e where e.firma = v_firma and e.geraet = v_geraet;
  if found then
    if alt.geheim <> pruef then raise exception 'nicht_erlaubt'; end if;
    -- A round takes forty seconds: nobody has a new score sooner.
    if alt.gemeldet > now() - interval '20 seconds' then raise exception 'zu_schnell'; end if;
    update public.eintraege e set
      name = v_name,
      punkte = greatest(e.punkte, v_punkte),
      runde = greatest(e.runde, v_runde),
      erreicht = case when v_punkte > e.punkte then now() else e.erreicht end,
      gemeldet = now()
    where e.id = alt.id;
  else
    -- New entries from one sender, and in one list altogether, have a limit.
    perform public.anfrage_zaehlen('neu', 12, 60);
    if (select count(*) from public.eintraege e where e.firma = v_firma) >= 5000 then raise exception 'liste_voll'; end if;
    insert into public.eintraege (firma, geraet, geheim, name, punkte, runde) values (v_firma, v_geraet, pruef, v_name, v_punkte, v_runde);
  end if;
  return public.bestenliste(json_build_object('firma', v_firma, 'geraet', v_geraet));
end $$;

-- Takes the entry of this device off the list. Input: { "firma", "geraet", "geheim" }.
create or replace function public.eintrag_loeschen(json) returns json
language plpgsql security definer set search_path = '' as $$
declare
  v_firma text := lower(coalesce($1 ->> 'firma', ''));
  v_geraet uuid;
  weg integer;
begin
  perform public.anfrage_zaehlen('melden', 40, 10);
  begin
    v_geraet := ($1 ->> 'geraet')::uuid;
  exception when others then raise exception 'ungueltig';
  end;
  delete from public.eintraege e
  where e.firma = v_firma and e.geraet = v_geraet
    and e.geheim = encode(sha256(convert_to(coalesce($1 ->> 'geheim', ''), 'UTF8')), 'hex');
  get diagnostics weg = row_count;
  return json_build_object('geloescht', weg > 0);
end $$;

-- Only the three functions of the list can be called from outside.
revoke execute on function public.name_saeubern(text), public.anfrage_zaehlen(text, integer, integer), public.aufraeumen() from public;
do $$
begin
  if exists (select from pg_roles where rolname = 'anon') then
    revoke execute on function public.name_saeubern(text), public.anfrage_zaehlen(text, integer, integer), public.aufraeumen() from anon, authenticated;
    grant execute on function public.bestenliste(json), public.punkte_melden(json), public.eintrag_loeschen(json) to anon, authenticated;
  end if;
  -- With the timetable extension switched on, the sweep runs every night.
  if exists (select from pg_extension where extname = 'pg_cron') then
    perform cron.schedule('bestenliste-aufraeumen', '17 3 * * *', 'select public.aufraeumen()');
  end if;
end $$;

-- ---------------------------------------------------------------------------------------------------------------
-- Day to day, in the SQL Editor:
--
-- A new company gets a list (the key is the one in its link, ...?mueller):
--   insert into public.firmen (schluessel, name, ende) values ('mueller', 'Müller GmbH', '2027-01-06');
-- Take an entry off the list:
--   delete from public.eintraege where firma = 'mueller' and name = 'Der Name';
-- The result for the company, after the last day:
--   select row_number() over (order by punkte desc, erreicht) as platz, name, punkte, runde, erreicht
--   from public.eintraege where firma = 'mueller' order by 1;
-- End a list early, or delete it with everything in it:
--   update public.firmen set ende = current_date where schluessel = 'mueller';
--   delete from public.firmen where schluessel = 'mueller';
-- A company for trying the real leaderboard: .../?probe shows its list. Delete it with
--   delete from public.firmen where schluessel = 'probe';
insert into public.firmen (schluessel, name, ende) values ('probe', 'Probe GmbH', '2027-01-31')
on conflict (schluessel) do nothing;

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
