-- A company for trying the real leaderboard: .../?probe shows its list. Delete it with
--   delete from public.firmen where schluessel = 'probe';
insert into public.firmen (schluessel, name, ende) values ('probe', 'Probe GmbH', '2027-01-31')
on conflict (schluessel) do nothing;
