// Tests supabase-setup.sql against a real PostgreSQL 16 (PGlite) with a minimal Supabase-like auth stub.
const fs = require('fs');
const { PGlite } = require('@electric-sql/pglite');
const SQL = fs.readFileSync(require('path').join(__dirname, '../team/supabase-setup.sql'), 'utf8');
const U = { founder: '11111111-1111-1111-1111-111111111111', fin: '22222222-2222-2222-2222-222222222222', mkt: '33333333-3333-3333-3333-333333333333', stranger: '44444444-4444-4444-4444-444444444444' };
let pass = 0, fail = 0;
function ok(name, cond, extra) { if (cond) { pass++; console.log('PASS', name); } else { fail++; console.log('FAIL', name, extra || ''); } }

(async () => {
  const db = new PGlite();
  // --- Supabase-like environment: roles, auth schema, auth.uid() from the JWT claim
  await db.exec(`
    create role authenticated nologin; create role anon nologin;
    create schema auth;
    create table auth.users (id uuid primary key, email text);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema auth to authenticated, anon; grant execute on function auth.uid() to authenticated, anon;
  `);
  await db.exec(SQL);
  await db.exec(`
    grant usage on schema public to authenticated, anon;
    insert into auth.users values ('${U.founder}','f@x'),('${U.fin}','fin@x'),('${U.mkt}','mkt@x'),('${U.stranger}','s@x');
    insert into public.members (id,name,email,role,departments) values
      ('${U.founder}','Founder','f@x','founder','{partnerships}'),
      ('${U.fin}','Fin Member','fin@x','member','{finance}'),
      ('${U.mkt}','Mkt Member','mkt@x','member','{marketing}');
    insert into public.companies (name,status) values ('Firma A','contacted');
    insert into public.templates (name) values ('Vorlage');
    insert into public.expenses (item,amount) values ('Ausgabe',10);
    insert into public.incomes (source,amount) values ('Spende',50);
    insert into public.purchases (item,price) values ('Kauf',5);
    insert into public.posts (title) values ('Post');
    insert into public.events (name,start_date) values ('Event','2027-04-20');
    insert into public.tasks (title,dept,owner) values ('Finanz-Aufgabe','finance',null),('Marketing-Aufgabe','marketing','${U.founder}'),('Partner-Aufgabe für Fin','partnerships','${U.fin}');
  `);

  async function as(uid, fn, role) {
    await db.exec(`set role ${role || 'authenticated'}`);
    await db.query(`select set_config('request.jwt.claim.sub', $1, false)`, [uid || '']);
    try { return await fn(); } finally { await db.exec('reset role'); }
  }
  const count = async (t) => (await db.query(`select count(*)::int as n from public.${t}`)).rows[0].n;
  const tryq = async (q, p) => { try { const r = await db.query(q, p); return { ok: true, n: r.affectedRows, rows: r.rows }; } catch (e) { return { ok: false, err: e.message }; } };
  const all = ['members', 'companies', 'templates', 'events', 'tasks', 'expenses', 'incomes', 'purchases', 'posts'];

  // founder sees everything
  await as(U.founder, async () => { for (const t of all) ok(`founder reads ${t}`, (await count(t)) > 0); });

  // finance member
  await as(U.fin, async () => {
    ok('fin: no companies', (await count('companies')) === 0);
    ok('fin: no templates', (await count('templates')) === 0);
    ok('fin: no posts', (await count('posts')) === 0);
    ok('fin: sees expenses', (await count('expenses')) === 1);
    ok('fin: sees incomes', (await count('incomes')) === 1);
    ok('fin: sees events (calendar)', (await count('events')) === 1);
    ok('fin: sees team', (await count('members')) === 3);
    const tasks = (await db.query('select title from public.tasks order by title')).rows.map(r => r.title);
    ok('fin: own dept task + task assigned to them, not marketing', tasks.length === 2 && !tasks.includes('Marketing-Aufgabe'), JSON.stringify(tasks));
    ok('fin: cannot insert company', !(await tryq(`insert into public.companies (name) values ('Hack')`)).ok);
    ok('fin: can insert expense', (await tryq(`insert into public.expenses (item,amount) values ('Neu',1)`)).ok);
    const promo = await tryq(`update public.members set role='founder' where id=$1`, [U.fin]);
    ok('fin: cannot make self founder', promo.ok && promo.n === 0, JSON.stringify(promo));
    const dept = await tryq(`update public.members set departments='{finance,partnerships}' where id=$1`, [U.fin]);
    ok('fin: cannot add departments to self', dept.ok && dept.n === 0, JSON.stringify(dept));
    ok('fin: cannot insert member', !(await tryq(`insert into public.members (id,name,role) values ($1,'x','founder')`, [U.stranger])).ok);
    ok('fin: cannot create partnerships task', !(await tryq(`insert into public.tasks (title,dept) values ('x','partnerships')`)).ok);
    const ev = await tryq(`update public.events set name='x'`);
    ok('fin: cannot edit events', ev.ok && ev.n === 0, JSON.stringify(ev));
    ok('fin: cannot create events', !(await tryq(`insert into public.events (name,start_date) values ('x','2027-01-01')`)).ok);
    const td = await tryq(`update public.tasks set status='done' where title='Partner-Aufgabe für Fin'`);
    ok('fin: can tick off a task assigned to them', td.ok && td.n === 1, JSON.stringify(td));
    const del = await tryq(`delete from public.tasks where title='Partner-Aufgabe für Fin'`);
    ok('fin: cannot delete another dept task', del.ok && del.n === 0, JSON.stringify(del));
  });

  // marketing member
  await as(U.mkt, async () => {
    ok('mkt: sees posts', (await count('posts')) === 1);
    ok('mkt: no expenses', (await count('expenses')) === 0);
    ok('mkt: no incomes', (await count('incomes')) === 0);
    ok('mkt: no purchases', (await count('purchases')) === 0);
    ok('mkt: no companies', (await count('companies')) === 0);
    ok('mkt: can insert post', (await tryq(`insert into public.posts (title) values ('Neu')`)).ok);
    ok('mkt: cannot insert expense', !(await tryq(`insert into public.expenses (item,amount) values ('x',1)`)).ok);
  });

  // signed-in account without a members row, and anonymous visitor
  await as(U.stranger, async () => { for (const t of all) ok(`stranger sees no ${t}`, (await count(t)) === 0); });
  await as('', async () => { for (const t of all) { const r = await tryq(`select count(*) from public.${t}`); ok(`anon blocked from ${t}`, !r.ok || r.rows[0].count == 0, JSON.stringify(r)); } }, 'anon');

  // founder can manage members
  await as(U.founder, async () => {
    const r = await tryq(`update public.members set departments='{finance,events}' where id=$1`, [U.fin]);
    ok('founder: can change departments', r.ok && r.n === 1, JSON.stringify(r));
  });
  console.log(`\n${pass} passed, ${fail} failed`);
})().catch(e => { console.error('ERROR', e.message); process.exit(1); });
