-- East Asia Business & Culture Club – team area
-- Run once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Access rule: founders see everything; other members only their own departments.
-- The database enforces this itself (row level security), not the website.

-- ---------------------------------------------------------------- members
create table if not exists public.members (
  id          uuid primary key references auth.users (id) on delete cascade,
  name        text not null,
  email       text,
  title       text,
  role        text not null default 'member' check (role in ('founder', 'member')),
  departments text[] not null default '{}',
  created_at  timestamptz not null default now()
);

-- helper functions (security definer so they can read members under RLS)
create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members where id = auth.uid());
$$;

create or replace function public.is_founder() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members where id = auth.uid() and role = 'founder');
$$;

create or replace function public.has_dept(d text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.members
    where id = auth.uid() and (role = 'founder' or d = any (departments))
  );
$$;

-- ------------------------------------------------------------ partnerships
create table if not exists public.companies (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  industry     text,
  contact      text,
  email        text,
  status       text not null default 'contacted' check (status in ('contacted', 'replied', 'meeting', 'partner')),
  follow_up    date,
  last_contact date,
  notes        text,
  owner        uuid references public.members (id) on delete set null,
  created_at   timestamptz not null default now()
);

create table if not exists public.templates (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  subject    text,
  body       text,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------------ events
create table if not exists public.events (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  start_date   date not null,
  end_date     date,
  description  text,
  location     text,
  organizers   uuid[] not null default '{}',
  staff        uuid[] not null default '{}',
  partners     uuid[] not null default '{}',
  expected     integer,
  participants integer,
  created_at   timestamptz not null default now()
);

-- ------------------------------------------------------------------- tasks
create table if not exists public.tasks (
  id         uuid primary key default gen_random_uuid(),
  title      text not null,
  dept       text not null check (dept in ('partnerships', 'marketing', 'events', 'finance', 'operations')),
  owner      uuid references public.members (id) on delete set null,
  due        date,
  status     text not null default 'open' check (status in ('open', 'doing', 'done')),
  event_id   uuid references public.events (id) on delete set null,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------- finance
create table if not exists public.expenses (
  id         uuid primary key default gen_random_uuid(),
  date       date not null default current_date,
  item       text not null,
  category   text,
  amount     numeric(10, 2) not null,
  paid_by    text,
  created_at timestamptz not null default now()
);

create table if not exists public.incomes (
  id         uuid primary key default gen_random_uuid(),
  date       date not null default current_date,
  source     text not null,
  kind       text not null default 'donation' check (kind in ('donation', 'sponsoring', 'grant', 'investment')),
  amount     numeric(10, 2) not null,
  note       text,
  created_at timestamptz not null default now()
);

create table if not exists public.purchases (
  id         uuid primary key default gen_random_uuid(),
  item       text not null,
  price      numeric(10, 2) not null default 0,
  qty        integer not null default 1,
  done       boolean not null default false,
  created_at timestamptz not null default now()
);

-- --------------------------------------------------------------- marketing
create table if not exists public.posts (
  id         uuid primary key default gen_random_uuid(),
  date       date,
  channel    text,
  title      text not null,
  status     text not null default 'idea' check (status in ('idea', 'draft', 'scheduled', 'published')),
  event_id   uuid references public.events (id) on delete set null,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------ API access
-- Works whether or not "Grant API access to new tables automatically" was ticked:
-- signed-in users may reach the tables (the rules below then decide row by row),
-- anonymous visitors may not reach them at all.
grant usage on schema public to authenticated;
grant select, insert, update, delete on
  public.members, public.companies, public.templates, public.events, public.tasks,
  public.expenses, public.incomes, public.purchases, public.posts
  to authenticated;
revoke all on
  public.members, public.companies, public.templates, public.events, public.tasks,
  public.expenses, public.incomes, public.purchases, public.posts
  from anon;
grant execute on function public.is_member(), public.is_founder(), public.has_dept(text) to authenticated;
revoke execute on function public.is_member(), public.is_founder(), public.has_dept(text) from anon;

-- ---------------------------------------------------- row level security
alter table public.members   enable row level security;
alter table public.companies enable row level security;
alter table public.templates enable row level security;
alter table public.events    enable row level security;
alter table public.tasks     enable row level security;
alter table public.expenses  enable row level security;
alter table public.incomes   enable row level security;
alter table public.purchases enable row level security;
alter table public.posts     enable row level security;

-- members: every member sees the team; only founders change it
drop policy if exists members_read on public.members;
create policy members_read on public.members for select to authenticated using (public.is_member());
drop policy if exists members_write on public.members;
create policy members_write on public.members for all to authenticated using (public.is_founder()) with check (public.is_founder());

-- partnerships
drop policy if exists companies_all on public.companies;
create policy companies_all on public.companies for all to authenticated
  using (public.has_dept('partnerships')) with check (public.has_dept('partnerships'));
drop policy if exists templates_all on public.templates;
create policy templates_all on public.templates for all to authenticated
  using (public.has_dept('partnerships')) with check (public.has_dept('partnerships'));

-- events: every member reads them (calendar); Events creates and deletes;
-- Events, Operations and Partnerships may update (participants, partners)
drop policy if exists events_read on public.events;
create policy events_read on public.events for select to authenticated using (public.is_member());
drop policy if exists events_insert on public.events;
create policy events_insert on public.events for insert to authenticated with check (public.has_dept('events'));
drop policy if exists events_update on public.events;
create policy events_update on public.events for update to authenticated
  using (public.has_dept('events') or public.has_dept('operations') or public.has_dept('partnerships'))
  with check (public.has_dept('events') or public.has_dept('operations') or public.has_dept('partnerships'));
drop policy if exists events_delete on public.events;
create policy events_delete on public.events for delete to authenticated using (public.has_dept('events'));

-- tasks: your department's tasks, plus any task assigned to you
drop policy if exists tasks_read on public.tasks;
create policy tasks_read on public.tasks for select to authenticated
  using (public.has_dept(dept) or owner = auth.uid());
drop policy if exists tasks_insert on public.tasks;
create policy tasks_insert on public.tasks for insert to authenticated with check (public.has_dept(dept));
drop policy if exists tasks_update on public.tasks;
create policy tasks_update on public.tasks for update to authenticated
  using (public.has_dept(dept) or owner = auth.uid()) with check (public.has_dept(dept) or owner = auth.uid());
drop policy if exists tasks_delete on public.tasks;
create policy tasks_delete on public.tasks for delete to authenticated using (public.has_dept(dept));

-- finance
drop policy if exists expenses_all on public.expenses;
create policy expenses_all on public.expenses for all to authenticated
  using (public.has_dept('finance')) with check (public.has_dept('finance'));
drop policy if exists incomes_all on public.incomes;
create policy incomes_all on public.incomes for all to authenticated
  using (public.has_dept('finance')) with check (public.has_dept('finance'));
drop policy if exists purchases_all on public.purchases;
create policy purchases_all on public.purchases for all to authenticated
  using (public.has_dept('finance')) with check (public.has_dept('finance'));

-- marketing
drop policy if exists posts_all on public.posts;
create policy posts_all on public.posts for all to authenticated
  using (public.has_dept('marketing')) with check (public.has_dept('marketing'));

-- ------------------------------------------------------------ first founder
-- After creating your own login (Authentication → Users → Add user), add yourself:
-- insert into public.members (id, name, email, title, role, departments)
-- select id, 'Daniel', email, 'Founder · Head of Partnerships', 'founder', '{partnerships}'
-- from auth.users where email = 'YOUR-EMAIL@example.com';
