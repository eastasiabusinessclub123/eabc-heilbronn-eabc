-- East Asia Business & Culture Club – register the five founders (run once, after supabase-setup.sql)
-- 1. Create the five logins first: Authentication → Users → Add user → Create new user (tick "Auto Confirm User").
-- 2. Replace the five e-mail addresses below with the ones you used there (keep the single quotes).
-- 3. SQL Editor → New query → paste everything → Run. The table at the end must show all five names.
-- Running it again is harmless: it only updates the entries.

insert into public.members (id, name, email, title, role, departments)
select u.id, v.name, u.email, v.title, 'founder', v.depts
from (values
  ('DANIEL@example.com', 'Daniel',    'Founder · Head of Partnerships', '{partnerships}'::text[]),
  ('LINZHE@example.com', 'Linzhe Wu', 'Co-Founder',                     '{}'::text[]),
  ('FLYNN@example.com',  'Flynn',     'Head of Finance',                '{finance}'::text[]),
  ('ZIHAO@example.com',  'Zihao',     'Head of Events & Marketing',     '{events,marketing}'::text[]),
  ('AMELIE@example.com', 'Amelie',    'Head of Operations',             '{operations}'::text[])
) as v (email, name, title, depts)
join auth.users u on lower(u.email) = lower(trim(v.email))
on conflict (id) do update
  set name = excluded.name, email = excluded.email, title = excluded.title,
      role = excluded.role, departments = excluded.departments;

-- three mail templates for Partnerships (skipped if they already exist)
insert into public.templates (name, subject, body)
select v.name, v.subject, v.body
from (values
  ('Erstkontakt', 'Kooperation mit dem East Asia Business & Culture Club',
   E'Sehr geehrte/r {{contact}},\n\nwir sind der East Asia Business & Culture Club, eine studentische Initiative am TUM Campus Heilbronn. {{company}} arbeitet mit Partnern in Ostasien – genau dafür interessieren sich unsere Mitglieder.\n\nHätten Sie Interesse an einem kurzen Gespräch, etwa über einen Vortrag oder einen Firmenbesuch?\n\nViele Grüße\n{{sender}}'),
  ('Nachfassen', 'Kurze Nachfrage: East Asia Club × {{company}}',
   E'Hallo {{contact}},\n\nich wollte kurz an meine Nachricht anknüpfen. Passt Ihnen ein 15-minütiges Telefonat in den nächsten zwei Wochen?\n\nBeste Grüße\n{{sender}}'),
  ('Einladung Event', 'Einladung: {{event}}',
   E'Hallo {{contact}},\n\nwir laden {{company}} herzlich zu „{{event}}“ ein. Wir würden uns freuen, Sie dort zu begrüßen.\n\nViele Grüße\n{{sender}}')
) as v (name, subject, body)
where not exists (select 1 from public.templates t where t.name = v.name);

-- check: all five names should appear here
select name, email, title, departments from public.members order by created_at;
