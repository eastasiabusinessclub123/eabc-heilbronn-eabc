/* East Asia Club – team area data layer.
   Two back ends behind one interface:
   - Supabase (config.js filled in): real accounts, data shared by the team, access enforced
     by the database itself (row level security, see supabase-setup.sql).
   - Demo (config.js empty): example data in this browser only, pick a person to sign in.
   Interface: Store.mode, init(), session(), signIn(), signInDemo(), signOut(),
              list(col), add(col, obj), update(col, id, patch), remove(col, id), resetDemo() */
(function () {
  "use strict";
  var COLS = ["members", "companies", "templates", "events", "tasks", "expenses", "incomes", "purchases", "posts"];
  var cfg = window.EABCC_TEAM_CONFIG || {};
  var useSupabase = !!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase && window.supabase.createClient);

  function uid() { return (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(16).slice(2)); }
  function today(offset) { var d = new Date(); d.setDate(d.getDate() + (offset || 0)); return d.toISOString().slice(0, 10); }

  /* ------------------------------------------------------------------ demo */
  var KEY = "eabcc-team-demo-v2", SKEY = "eabcc-team-demo-session";
  function seed() {
    var members = [
      { id: "m-daniel", name: "Daniel", email: "", role: "founder", title: "Founder · Head of Partnerships", departments: ["partnerships"] },
      { id: "m-linzhe", name: "Linzhe Wu", email: "", role: "founder", title: "Co-Founder", departments: [] },
      { id: "m-flynn", name: "Flynn", email: "", role: "founder", title: "Head of Finance", departments: ["finance"] },
      { id: "m-zihao", name: "Zihao", email: "", role: "founder", title: "Head of Events & Marketing", departments: ["events", "marketing"] },
      { id: "m-amelie", name: "Amelie", email: "", role: "founder", title: "Head of Operations", departments: ["operations"] }
    ];
    var templates = [
      { id: uid(), name: "Erstkontakt", subject: "Kooperation mit dem East Asia Business & Culture Club", body: "Sehr geehrte/r {{contact}},\n\nwir sind der East Asia Business & Culture Club, eine studentische Initiative am TUM Campus Heilbronn. {{company}} arbeitet mit Partnern in Ostasien – genau dafür interessieren sich unsere Mitglieder.\n\nHätten Sie Interesse an einem kurzen Gespräch, etwa über einen Vortrag oder einen Firmenbesuch?\n\nViele Grüße\n{{sender}}" },
      { id: uid(), name: "Nachfassen", subject: "Kurze Nachfrage: East Asia Club × {{company}}", body: "Hallo {{contact}},\n\nich wollte kurz an meine Nachricht anknüpfen. Passt Ihnen ein 15-minütiges Telefonat in den nächsten zwei Wochen?\n\nBeste Grüße\n{{sender}}" },
      { id: uid(), name: "Einladung Event", subject: "Einladung: {{event}}", body: "Hallo {{contact}},\n\nwir laden {{company}} herzlich zu „{{event}}“ ein. Wir würden uns freuen, Sie dort zu begrüßen.\n\nViele Grüße\n{{sender}}" }
    ];
    return { members: members, companies: [], templates: templates, events: [], tasks: [], expenses: [], incomes: [], purchases: [], posts: [] };
  }
  function load() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (!d) { d = seed(); save(d); }
    return d;
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  var demoData = null;

  var Demo = {
    mode: "demo",
    init: function () { demoData = load(); return Promise.resolve(); },
    session: function () {
      var id = null; try { id = sessionStorage.getItem(SKEY); } catch (e) {}
      var me = id && demoData.members.filter(function (m) { return m.id === id; })[0];
      return Promise.resolve(me || null);
    },
    signInDemo: function (id) { try { sessionStorage.setItem(SKEY, id); } catch (e) {} return Demo.session(); },
    signIn: function () { return Promise.reject(new Error("demo")); },
    signOut: function () { try { sessionStorage.removeItem(SKEY); } catch (e) {} return Promise.resolve(); },
    list: function (col) { return Promise.resolve(JSON.parse(JSON.stringify(demoData[col] || []))); },
    add: function (col, obj) { obj = Object.assign({ id: uid(), created_at: today() }, obj); demoData[col].push(obj); save(demoData); return Promise.resolve(obj); },
    update: function (col, id, patch) {
      var r = demoData[col].filter(function (x) { return x.id === id; })[0];
      if (r) Object.assign(r, patch); save(demoData); return Promise.resolve(r);
    },
    remove: function (col, id) { demoData[col] = demoData[col].filter(function (x) { return x.id !== id; }); save(demoData); return Promise.resolve(); },
    resetDemo: function () { demoData = seed(); save(demoData); return Promise.resolve(); }
  };

  /* -------------------------------------------------------------- supabase */
  var sb = null, meRow = null;
  /* read the hash before supabase-js consumes it: a password-reset link lands here */
  var linkHash = location.hash, linkInfo = { recovery: /type=recovery/.test(linkHash), error: /error_code=|error=/.test(linkHash) };
  function check(res) { if (res.error) throw res.error; return res.data; }
  var Supa = {
    mode: "supabase",
    init: function () { sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey); return Promise.resolve(); },
    session: function () {
      return sb.auth.getSession().then(function (r) {
        var s = r.data && r.data.session; if (!s) return null;
        return sb.from("members").select("*").eq("id", s.user.id).maybeSingle().then(function (q) {
          if (q.error) throw q.error;
          meRow = q.data || { id: s.user.id, email: s.user.email, name: s.user.email, role: "none", departments: [] };
          return meRow;
        });
      });
    },
    signIn: function (email, password) {
      return sb.auth.signInWithPassword({ email: email, password: password }).then(function (r) { if (r.error) throw r.error; return Supa.session(); });
    },
    signInDemo: function () { return Promise.reject(new Error("not demo")); },
    signOut: function () { return sb.auth.signOut(); },
    link: linkInfo,
    resetPassword: function (email, redirectTo) { return sb.auth.resetPasswordForEmail(email, { redirectTo: redirectTo }).then(function (r) { if (r.error) throw r.error; }); },
    updatePassword: function (pw) { return sb.auth.updateUser({ password: pw }).then(function (r) { if (r.error) throw r.error; }); },
    list: function (col) { return sb.from(col).select("*").then(check); },
    add: function (col, obj) { return sb.from(col).insert(obj).select().single().then(check); },
    update: function (col, id, patch) { return sb.from(col).update(patch).eq("id", id).select().maybeSingle().then(check); },
    remove: function (col, id) { return sb.from(col).delete().eq("id", id).then(check); },
    resetDemo: function () { return Promise.resolve(); }
  };

  window.Store = useSupabase ? Supa : Demo;
  window.Store.COLS = COLS;
})();
