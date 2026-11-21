// Runs supabase-setup.sql + founders.sql on PGlite with a stub auth schema.
const { PGlite } = require('@electric-sql/pglite'); const fs = require('fs'), path = require('path');
(async () => {
  const db = new PGlite();
  await db.exec(`create role anon; create role authenticated; create schema auth;
    create table auth.users (id uuid primary key default gen_random_uuid(), email text);
    create function auth.uid() returns uuid language sql as $$ select null::uuid $$;
    insert into auth.users (email) values ('daniel@x.de'),('Linzhe@X.de'),('flynn@x.de'),('zihao@x.de'),('amelie@x.de'),('other@x.de');`);
  await db.exec(fs.readFileSync(path.join(__dirname, '../team/supabase-setup.sql'), 'utf8'));
  let f = fs.readFileSync(path.join(__dirname, '../supabase/founders.sql'), 'utf8');
  f = f.replace('DANIEL@example.com', 'daniel@x.de').replace('LINZHE@example.com', ' linzhe@x.de').replace('FLYNN@example.com', 'flynn@x.de').replace('ZIHAO@example.com', 'zihao@x.de').replace('AMELIE@example.com', 'amelie@x.de');
  for (let i = 0; i < 2; i++) { const r = await db.exec(f); const last = r[r.length - 1].rows; console.log('run', i + 1, '->', last.map(x => x.name + ' ' + JSON.stringify(x.departments)).join(' | ')); }
  console.log('templates:', (await db.query('select count(*)::int n from public.templates')).rows[0].n);
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
