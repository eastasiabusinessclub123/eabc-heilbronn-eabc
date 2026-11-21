/* East Asia Club – team area (login, personal terminal, five department pages). Vanilla JS. */
(function () {
  "use strict";
  var DEPTS = ["partnerships", "marketing", "events", "finance", "operations"];
  var STAGES = ["contacted", "replied", "meeting", "partner"];
  var POST_STATES = ["idea", "draft", "scheduled", "published"];
  var TASK_STATES = ["open", "doing", "done"];
  var INCOME_KINDS = ["donation", "sponsoring", "grant", "investment"];

  /* ------------------------------------------------------------ language */
  var T = {
    de: {
      title: "Team-Bereich", demo: "Demo-Modus", demoNote: "Noch keine Datenbank verbunden. Die Daten liegen nur in diesem Browser, und es gibt keinen echten Zugriffsschutz. Wähle eine Person, um dich anzumelden.",
      signinAs: "Anmelden als", email: "E-Mail", password: "Passwort", signin: "Anmelden", signout: "Abmelden", loginFail: "Anmeldung fehlgeschlagen. Prüfe E-Mail und Passwort.",
      noAccess: "Kein Zugriff", noAccessP: "Dieses Department gehört nicht zu deinen Bereichen. Gründer können dir den Zugang freischalten.", noMember: "Dein Konto ist noch keinem Teammitglied zugeordnet. Bitte melde dich bei einem Gründer.",
      backSite: "Zur Website", resetDemo: "Demo-Daten zurücksetzen", themeLight: "Heller Modus", themeDark: "Dunkler Modus", founder: "Gründer", member: "Mitglied",
      overview: "Mein Terminal", partnerships: "Partnerships", marketing: "Marketing", events: "Events", finance: "Finance", operations: "Operations", team: "Team verwalten",
      hello: "Hallo", myTasks: "Meine Aufgaben", noTasks: "Keine offenen Aufgaben.", followDue: "Nachfassen fällig", nothingDue: "Nichts fällig.", nextEvents: "Nächste Events", noEvents: "Keine Events geplant.",
      calendar: "Kalender", myTeam: "Mein Team", founders: "Gründungsteam", today: "Heute", prev: "Vorheriger Monat", next: "Nächster Monat",
      pipeline: "Pipeline", partners: "Partner", templates: "Mail-Vorlagen", reminders: "Erinnerungen", metrics: "Kennzahlen", evplan: "Event-Planung",
      contacted: "Angeschrieben", replied: "Geantwortet", meeting: "Termin", partner: "Partner",
      search: "Suchen …", allInd: "Alle Branchen", addCompany: "Unternehmen", company: "Firma", industry: "Branche", contact: "Ansprechperson", status: "Status", followUp: "Nachfassen am", lastContact: "Letzter Kontakt", notes: "Notizen",
      save: "Speichern", cancel: "Abbrechen", edit: "Bearbeiten", del: "Löschen", add: "Hinzufügen", remove: "Entfernen", deleted: "Gelöscht", undo: "Rückgängig", badAmount: "Bitte einen Betrag größer als 0 eingeben.", badDates: "Das Ende liegt vor dem Beginn.", selected: "Text markiert – mit Strg+C bzw. Cmd+C kopieren",
      addPartner: "Partner hinzufügen", partnerList: "Alle Partner", noPartners: "Noch keine Partner.",
      tplNew: "Neue Vorlage", tplName: "Name", subject: "Betreff", body: "Text", placeholders: "Platzhalter", preview: "Vorschau für", chooseCompany: "Firma wählen", chooseEvent: "Event wählen", copy: "Text kopieren", copied: "Kopiert", openMail: "In Mail-App öffnen", sender: "Absender",
      overdue: "Überfällig", soon: "Nächste 7 Tage", later: "Später", doneAgain: "Erledigt, in 7 Tagen wieder", clearFu: "Erinnerung entfernen",
      total: "Unternehmen gesamt", respRate: "Antwortquote", meetRate: "Terminquote", byIndustry: "Antwortquote je Branche", written: "angeschrieben", answered: "geantwortet",
      upcoming: "Kommende Events", partnersAt: "Beteiligte Partner",
      content: "Content-Plan", channel: "Kanal", date: "Datum", addPost: "Beitrag", idea: "Idee", draft: "Entwurf", scheduled: "Geplant", published: "Veröffentlicht", promote: "Events bewerben", posts: "Beiträge",
      newEvent: "Neues Event", evName: "Name des Events", start: "Beginn", end: "Ende", period: "Zeitraum", description: "Beschreibung", location: "Ort", organizers: "Organisatoren", staff: "Mitarbeitende", expected: "Erwartete Teilnehmer", participants: "Teilnehmer", pastEvents: "Absolvierte Events", count: "Anzahl", sumPart: "Teilnehmer gesamt", avgPart: "Durchschnitt", none: "–",
      income: "Einnahmen", expenses: "Ausgaben", balance: "Kontostand", planned: "Geplante Käufe", available: "Verfügbar nach Käufen", byCat: "Kosten nach Kategorie", item: "Posten", category: "Kategorie", amount: "Betrag", paidBy: "Bezahlt von",
      shopping: "Noch zu kaufen", price: "Preis", qty: "Menge", book: "Als Ausgabe buchen", openSum: "Offen gesamt", donors: "Investoren & Spenden", source: "Person / Unternehmen", kind: "Art", note: "Notiz",
      donation: "Spende", sponsoring: "Sponsoring", grant: "Förderung", investment: "Investition",
      planEvents: "Geplante Events", inDays: "in {n} Tagen", todayL: "heute", helpers: "Helfer", perHelper: "Teilnehmer je Helfer", openTasks: "Offene Aufgaben",
      tasks: "Aufgaben", task: "Aufgabe", owner: "Zuständig", due: "Fällig", event: "Event", open: "Offen", doing: "In Arbeit", done: "Erledigt", addTask: "Aufgabe",
      role: "Rolle", depts: "Departments", title2: "Titel", name: "Name", addMember: "Mitglied hinzufügen", memberNote: "Neue Konten legt ihr in Supabase unter Authentication an (siehe README); hier ordnet ihr Rollen und Departments zu.",
      saved: "Gespeichert", err: "Das hat nicht geklappt", lang: "EN",
      offline: "Keine Verbindung zum Server. Prüfe deine Internetverbindung. In der Claude-Vorschau ist der Login gesperrt, er funktioniert nur auf der echten Website.", forgot: "Passwort vergessen?", forgotH: "Passwort zurücksetzen", forgotP: "Gib deine E-Mail-Adresse ein. Du bekommst einen Link, mit dem du ein neues Passwort festlegst.", sendLink: "Link senden", backLogin: "Zurück zur Anmeldung",
      linkSent: "Falls zu dieser Adresse ein Konto gehört, ist der Link unterwegs. Schau auch im Spam-Ordner nach.", linkBad: "Der Link ist abgelaufen oder wurde schon benutzt. Fordere einfach einen neuen an.",
      account: "Passwort ändern", newPw: "Neues Passwort", newPw2: "Neues Passwort wiederholen", pwHint: "Mindestens 8 Zeichen.", pwShort: "Das Passwort braucht mindestens 8 Zeichen.", pwMismatch: "Die beiden Passwörter stimmen nicht überein.",
      pwSaved: "Passwort geändert", pwRecover: "Lege jetzt dein neues Passwort fest.", pwFail: "Das Passwort konnte nicht geändert werden"
    },
    en: {
      title: "Team area", demo: "Demo mode", demoNote: "No database connected yet. The data lives only in this browser and there is no real access protection. Pick a person to sign in.",
      signinAs: "Sign in as", email: "Email", password: "Password", signin: "Sign in", signout: "Sign out", loginFail: "Sign-in failed. Check your email and password.",
      noAccess: "No access", noAccessP: "This department is not one of yours. A founder can give you access.", noMember: "Your account is not linked to a team member yet. Please contact a founder.",
      backSite: "Back to website", resetDemo: "Reset demo data", themeLight: "Light mode", themeDark: "Dark mode", founder: "Founder", member: "Member",
      overview: "My terminal", partnerships: "Partnerships", marketing: "Marketing", events: "Events", finance: "Finance", operations: "Operations", team: "Manage team",
      hello: "Hello", myTasks: "My tasks", noTasks: "No open tasks.", followDue: "Follow-ups due", nothingDue: "Nothing due.", nextEvents: "Next events", noEvents: "No events planned.",
      calendar: "Calendar", myTeam: "My team", founders: "Founding team", today: "Today", prev: "Previous month", next: "Next month",
      pipeline: "Pipeline", partners: "Partners", templates: "Mail templates", reminders: "Reminders", metrics: "Metrics", evplan: "Event planning",
      contacted: "Contacted", replied: "Replied", meeting: "Meeting", partner: "Partner",
      search: "Search …", allInd: "All industries", addCompany: "Company", company: "Company", industry: "Industry", contact: "Contact person", status: "Status", followUp: "Follow up on", lastContact: "Last contact", notes: "Notes",
      save: "Save", cancel: "Cancel", edit: "Edit", del: "Delete", add: "Add", remove: "Remove", deleted: "Deleted", undo: "Undo", badAmount: "Enter an amount greater than 0.", badDates: "The end is before the start.", selected: "Text selected – copy with Ctrl+C or Cmd+C",
      addPartner: "Add partner", partnerList: "All partners", noPartners: "No partners yet.",
      tplNew: "New template", tplName: "Name", subject: "Subject", body: "Text", placeholders: "Placeholders", preview: "Preview for", chooseCompany: "Choose company", chooseEvent: "Choose event", copy: "Copy text", copied: "Copied", openMail: "Open in mail app", sender: "Sender",
      overdue: "Overdue", soon: "Next 7 days", later: "Later", doneAgain: "Done, again in 7 days", clearFu: "Remove reminder",
      total: "Companies", respRate: "Response rate", meetRate: "Meeting rate", byIndustry: "Response rate by industry", written: "contacted", answered: "replied",
      upcoming: "Upcoming events", partnersAt: "Partners involved",
      content: "Content plan", channel: "Channel", date: "Date", addPost: "Post", idea: "Idea", draft: "Draft", scheduled: "Scheduled", published: "Published", promote: "Events to promote", posts: "posts",
      newEvent: "New event", evName: "Event name", start: "Start", end: "End", period: "Period", description: "Description", location: "Location", organizers: "Organisers", staff: "Staff", expected: "Expected participants", participants: "Participants", pastEvents: "Past events", count: "Events", sumPart: "Participants total", avgPart: "Average", none: "–",
      income: "Income", expenses: "Expenses", balance: "Balance", planned: "Planned purchases", available: "Available after purchases", byCat: "Costs by category", item: "Item", category: "Category", amount: "Amount", paidBy: "Paid by",
      shopping: "Still to buy", price: "Price", qty: "Qty", book: "Book as expense", openSum: "Open total", donors: "Investors & donations", source: "Person / company", kind: "Type", note: "Note",
      donation: "Donation", sponsoring: "Sponsoring", grant: "Grant", investment: "Investment",
      planEvents: "Planned events", inDays: "in {n} days", todayL: "today", helpers: "Helpers", perHelper: "Participants per helper", openTasks: "Open tasks",
      tasks: "Tasks", task: "Task", owner: "Owner", due: "Due", event: "Event", open: "Open", doing: "In progress", done: "Done", addTask: "Task",
      role: "Role", depts: "Departments", title2: "Title", name: "Name", addMember: "Add member", memberNote: "Create new accounts in Supabase under Authentication (see README); here you assign roles and departments.",
      saved: "Saved", err: "That did not work", lang: "DE",
      offline: "No connection to the server. Check your internet connection. In the Claude preview, sign-in is blocked; it only works on the real website.", forgot: "Forgot password?", forgotH: "Reset password", forgotP: "Enter your email address. You will get a link to set a new password.", sendLink: "Send link", backLogin: "Back to sign in",
      linkSent: "If an account belongs to this address, the link is on its way. Check your spam folder too.", linkBad: "This link has expired or was already used. Just request a new one.",
      account: "Change password", newPw: "New password", newPw2: "Repeat new password", pwHint: "At least 8 characters.", pwShort: "The password needs at least 8 characters.", pwMismatch: "The two passwords do not match.",
      pwSaved: "Password changed", pwRecover: "Set your new password now.", pwFail: "The password could not be changed"
    }
  };
  var lang = "de";
  try { var sl = localStorage.getItem("eabcc-team-lang") || localStorage.getItem("eabcc-lang"); if (sl === "en" || sl === "zh") lang = "en"; } catch (e) {}
  function t(k, vars) { var s = (T[lang][k] != null ? T[lang][k] : k); if (vars) for (var v in vars) s = s.replace("{" + v + "}", vars[v]); return s; }

  /* ------------------------------------------------------------- helpers */
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function iso(d) { var x = new Date(d.getTime() - d.getTimezoneOffset() * 6e4); return x.toISOString().slice(0, 10); }
  function today() { return iso(new Date()); }
  function addDays(s, n) { var d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return iso(d); }
  function diffDays(a, b) { return Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5); }
  function fdate(s) { if (!s) return t("none"); var d = new Date(s + "T12:00:00"); if (isNaN(d)) return String(s); return d.toLocaleDateString(lang === "de" ? "de-DE" : "en-GB", { day: "2-digit", month: "short", year: "numeric" }); }
  function fshort(s) { if (!s) return ""; var d = new Date(s + "T12:00:00"); if (isNaN(d)) return String(s); return d.toLocaleDateString(lang === "de" ? "de-DE" : "en-GB", { day: "2-digit", month: "short" }); }
  function period(a, b) { return (!b || a === b) ? fdate(a) : fshort(a) + " – " + fdate(b); }
  function money(n) { return new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-GB", { style: "currency", currency: "EUR" }).format(+n || 0); }
  function num(v) {
    var x = String(v == null ? "" : v).replace(/[\s€]/g, "");
    if (x.indexOf(",") >= 0 && x.lastIndexOf(",") > x.lastIndexOf(".")) x = x.replace(/\./g, "").replace(",", ".");
    else x = x.replace(/,/g, "");
    var n = parseFloat(x); return isNaN(n) ? 0 : Math.round(n * 100) / 100;
  }
  function sum(a, f) { return a.reduce(function (s, x) { return s + (+f(x) || 0); }, 0); }
  function byId(col, id) { return (S.data[col] || []).filter(function (x) { return x.id === id; })[0]; }
  function memberName(id) { var m = byId("members", id); return m ? m.name : ""; }
  function names(ids) { return (ids || []).map(memberName).filter(Boolean).join(", ") || t("none"); }
  function initials(n) { return String(n || "?").trim().charAt(0).toUpperCase(); }

  /* --------------------------------------------------------------- state */
  var S = { me: null, edit: null, toastHtml: "", undo: null, data: {}, route: "overview", sub: { partnerships: "pipeline" }, cal: null, q: "", ind: "", form: null, tpl: null, tplCo: "", tplEv: "", flash: "" };
  function canDept(d) { return !!S.me && (S.me.role === "founder" || (S.me.departments || []).indexOf(d) >= 0); }
  function isFounder() { return !!S.me && S.me.role === "founder"; }
  function myDepts() { return DEPTS.filter(canDept); }

  function loadAll() {
    if (!S.me && Store.mode !== "demo") { Store.COLS.forEach(function (c) { S.data[c] = []; }); return Promise.resolve(); } /* nothing is readable before sign-in */
    return Promise.all(Store.COLS.map(function (c) { return Store.list(c).then(function (r) { S.data[c] = r || []; }, function () { S.data[c] = []; }); }));
  }
  function reload(col) { return Store.list(col).then(function (r) { S.data[col] = r || []; }); }
  function act(p, cols) {
    return p.then(function () { return Promise.all((cols || []).map(reload)); })
      .then(function () { render(); }, function (e) { console.error(e); toast(t("err") + (e && e.message ? ": " + e.message : "")); });
  }
  function toast(msg, withUndo) {
    S.toastHtml = esc(msg) + (withUndo ? " <button type='button' class='toast-btn' data-act='undo'>" + t("undo") + "</button>" : "");
    var el = document.getElementById("toast"); if (el) { el.innerHTML = S.toastHtml; el.hidden = false; }
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { S.toastHtml = ""; S.undo = null; var e2 = document.getElementById("toast"); if (e2) e2.hidden = true; }, withUndo ? 7000 : 3200);
  }

  /* ---------------------------------------------------------------- shell */
  var app = document.getElementById("app");
  function render() {
    document.documentElement.lang = lang;
    if (!S.me) { app.innerHTML = loginView(); return; }
    if (S.me.role === "none") { app.innerHTML = shell("<section class='panel'><h1>" + t("noAccess") + "</h1><p>" + t("noMember") + "</p></section>"); return; }
    var r = S.route, body;
    if (r === "overview") body = overview();
    else if (r === "team" && isFounder()) body = teamAdmin();
    else if (r === "account" && Store.mode !== "demo") body = accountView();
    else if (DEPTS.indexOf(r) >= 0 && canDept(r)) body = ({ partnerships: partnerships, marketing: marketing, events: eventsView, finance: finance, operations: operations })[r]();
    else body = "<section class='panel'><h1>" + t("noAccess") + "</h1><p>" + t("noAccessP") + "</p></section>";
    app.innerHTML = shell(body);
  }
  function shell(body) {
    var nav = "<a href='#overview' class='" + (S.route === "overview" ? "on" : "") + "'><span class='dot dot-me'></span>" + t("overview") + "</a>";
    myDepts().forEach(function (d) { nav += "<a href='#" + d + "' class='" + (S.route === d ? "on" : "") + "'><span class='dot dot-" + d + "'></span>" + t(d) + "</a>"; });
    if (isFounder()) nav += "<a href='#team' class='" + (S.route === "team" ? "on" : "") + "'><span class='dot dot-team'></span>" + t("team") + "</a>";
    return "<div class='layout'><aside class='side'>" +
      "<a class='brand' href='../index.html'>" + logos("") + "</a>" +
      "<p class='side-k'>" + t("title") + (Store.mode === "demo" ? " <span class='badge badge-demo'>" + t("demo") + "</span>" : "") + "</p>" +
      "<nav class='side-nav' aria-label='" + esc(t("title")) + "'>" + nav + "</nav>" +
      "<div class='side-foot'><div class='who'><span class='av'>" + esc(initials(S.me.name)) + "</span><div><b>" + esc(S.me.name) + "</b><small>" + esc(S.me.title || t(S.me.role)) + "</small></div></div>" +
      "<div class='side-btns'>" + themeBtn() + "<button type='button' class='btn-ghost' data-act='lang'>" + t("lang") + "</button><button type='button' class='btn-ghost' data-act='signout'>" + t("signout") + "</button></div>" +
      (Store.mode === "demo" ? "<button type='button' class='linkish' data-act='reset'>" + t("resetDemo") + "</button>" : "") +
      (Store.mode !== "demo" ? "<a class='linkish' href='#account'>" + t("account") + "</a>" : "") +
      "<a class='linkish' href='../index.html'>" + t("backSite") + "</a></div></aside>" +
      "<main class='main' id='main'>" + body + "</main></div><div class='toast' id='toast' role='status'" + (S.toastHtml ? "" : " hidden") + ">" + S.toastHtml + "</div>";
  }

  /* ---------------------------------------------------------------- login */
  function loginView() {
    var inner;
    if (Store.mode === "demo") {
      inner = "<p class='demo-note'><span class='badge badge-demo'>" + t("demo") + "</span> " + t("demoNote") + "</p><div class='pick'>" +
        (S.data.members || []).map(function (m) {
          return "<button type='button' class='pick-btn' data-act='demo-login' data-id='" + esc(m.id) + "'><span class='av'>" + esc(initials(m.name)) + "</span><span><b>" + esc(m.name) + "</b><small>" + esc(m.title) + " · " + t(m.role) + "</small></span></button>";
        }).join("") + "</div>";
    } else if (S.loginView === "forgot" || S.loginView === "sent") {
      inner = "<h2 class='login-h2'>" + t("forgotH") + "</h2>" + (S.loginView === "sent" ? "<p class='login-msg' role='status'>" + t("linkSent") + "</p>" :
        "<p class='login-p'>" + t("forgotP") + "</p><form class='login-form' data-form='forgot'><label>" + t("email") + "<input type='email' name='email' autocomplete='username' required></label>" +
        "<p class='form-err' id='forgotErr' hidden></p><button class='btn' type='submit'>" + t("sendLink") + "</button></form>") +
        "<p class='login-alt'><button type='button' class='linkish' data-act='login-view' data-v=''>" + t("backLogin") + "</button></p>";
    } else {
      inner = (S.linkBad ? "<p class='form-err' role='alert'>" + t("linkBad") + "</p>" : "") + "<form class='login-form' data-form='login'><label>" + t("email") + "<input type='email' name='email' autocomplete='username' required></label>" +
        "<label>" + t("password") + "<input type='password' name='password' autocomplete='current-password' required></label>" +
        "<p class='form-err' id='loginErr' hidden>" + t("loginFail") + "</p><button class='btn' type='submit'>" + t("signin") + "</button></form>" +
        "<p class='login-alt'><button type='button' class='linkish' data-act='login-view' data-v='forgot'>" + t("forgot") + "</button></p>";
    }
    return "<div class='login'><div class='login-card'>" + logos("login-logo") + "" +
      "<h1>" + t("title") + "</h1>" + inner + "<p class='login-foot'><a href='../index.html'>" + t("backSite") + "</a><button type='button' class='linkish' data-act='lang'>" + t("lang") + "</button>" + themeBtn() + "</p></div></div>";
  }

  function accountView() {
    return head(t("account"), S.recovery ? "<b>" + t("pwRecover") + "</b>" : esc(S.me.email || "")) +
      "<section class='panel pw-panel'><form class='login-form' data-form='password'>" +
      "<input type='email' name='username' autocomplete='username' value='" + esc(S.me.email || "") + "' hidden>" +
      "<label>" + t("newPw") + "<input type='password' name='pw' autocomplete='new-password' minlength='8' required></label>" +
      "<label>" + t("newPw2") + "<input type='password' name='pw2' autocomplete='new-password' minlength='8' required></label>" +
      "<p class='hint'>" + t("pwHint") + "</p><p class='form-err' id='pwErr' hidden></p>" +
      "<div><button class='btn' type='submit'>" + t("save") + "</button></div></form></section>";
  }

  /* ---------------------------------------------------------- shared bits */
  function logos(cls) {
    return "<img class='" + cls + " logo-dark-mode' src='../assets/img/logo-light.png' alt='East Asia Business &amp; Culture Club' width='1708' height='485'>" +
      "<img class='" + cls + " logo-light-mode' src='../assets/img/logo-dark.png' alt='' width='1708' height='485'>";
  }
  function themeBtn() {
    var light = document.documentElement.getAttribute("data-theme") === "light";
    return "<button type='button' class='btn-ghost theme-btn' data-act='theme' aria-label='" + esc(light ? t("themeDark") : t("themeLight")) + "' title='" + esc(light ? t("themeDark") : t("themeLight")) + "'>" +
      "<svg class='i-moon' viewBox='0 0 24 24' aria-hidden='true'><path d='M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z'/></svg>" +
      "<svg class='i-sun' viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='12' r='4'/><path d='M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'/></svg></button>";
  }
  function head(title, sub) { return "<header class='page-head'><h1>" + esc(title) + "</h1>" + (sub ? "<p>" + sub + "</p>" : "") + "</header>"; }
  function tabs(page, list) {
    return "<div class='tabs' role='tablist'>" + list.map(function (k) { var on = S.sub[page] === k; return "<button type='button' role='tab' aria-selected='" + on + "' class='tab" + (on ? " on" : "") + "' data-act='sub' data-page='" + page + "' data-sub='" + k + "'>" + t(k) + "</button>"; }).join("") + "</div>";
  }
  function memberOptions(sel, onlyDept) {
    return "<option value=''>" + t("none") + "</option>" + (S.data.members || []).filter(function (m) { return !onlyDept || m.role === "founder" || (m.departments || []).indexOf(onlyDept) >= 0; })
      .map(function (m) { return "<option value='" + esc(m.id) + "'" + (m.id === sel ? " selected" : "") + ">" + esc(m.name) + "</option>"; }).join("");
  }
  function memberChecks(name, sel) {
    sel = sel || [];
    return "<div class='checks'>" + (S.data.members || []).map(function (m) { return "<label class='chk'><input type='checkbox' name='" + name + "' value='" + esc(m.id) + "'" + (sel.indexOf(m.id) >= 0 ? " checked" : "") + "> " + esc(m.name) + "</label>"; }).join("") + "</div>";
  }
  function eventOptions(sel) {
    return "<option value=''>" + t("none") + "</option>" + sortEvents(S.data.events || []).map(function (e) { return "<option value='" + esc(e.id) + "'" + (e.id === sel ? " selected" : "") + ">" + esc(e.name) + " (" + fshort(e.start_date) + ")</option>"; }).join("");
  }
  function sortEvents(a) { return a.slice().sort(function (x, y) { return (x.start_date || "").localeCompare(y.start_date || ""); }); }
  function upcomingEvents() { var d = today(); return sortEvents((S.data.events || []).filter(function (e) { return (e.end_date || e.start_date) >= d; })); }
  function pastEvents() { var d = today(); return sortEvents((S.data.events || []).filter(function (e) { return (e.end_date || e.start_date) < d; })).reverse(); }
  function kpi(label, value, cls) { return "<div class='kpi " + (cls || "") + "'><span>" + esc(label) + "</span><b>" + value + "</b></div>"; }
  var EDIT = {
    purchases: [["item", "text", "item"], ["price", "money", "price"], ["qty", "int", "qty"]],
    expenses: [["date", "date", "date"], ["item", "text", "item"], ["category", "text", "category"], ["amount", "money", "amount"], ["paid_by", "text", "paidBy"]],
    incomes: [["source", "text", "source"], ["kind", "kind", "kind"], ["amount", "money", "amount"], ["date", "date", "date"], ["note", "text", "note"]],
    tasks: [["title", "text", "task"], ["owner", "member", "owner"], ["due", "date", "due"], ["event_id", "event", "event"]],
    posts: [["title", "text", "addPost"], ["channel", "text", "channel"], ["date", "date", "date"], ["event_id", "event", "event"]]
  };
  function editing(col, id) { return !!S.edit && S.edit.col === col && S.edit.id === id; }
  function editBtn(col, id) { return "<button type='button' class='icon-btn' data-act='edit' data-col='" + col + "' data-id='" + esc(id) + "' aria-label='" + esc(t("edit")) + "' title='" + esc(t("edit")) + "'>✎</button>"; }
  function editForm(col, r) {
    var f = EDIT[col].map(function (d) {
      var n = d[0], ty = d[1], lab = esc(t(d[2])), v = r[n] == null ? "" : r[n], inp;
      if (ty === "member") inp = "<select name='" + n + "'>" + memberOptions(v) + "</select>";
      else if (ty === "event") inp = "<select name='" + n + "'>" + eventOptions(v) + "</select>";
      else if (ty === "kind") inp = "<select name='" + n + "'>" + INCOME_KINDS.map(function (k) { return "<option value='" + k + "'" + (k === v ? " selected" : "") + ">" + t(k) + "</option>"; }).join("") + "</select>";
      else if (ty === "date") inp = "<input type='date' name='" + n + "' value='" + esc(v) + "'>";
      else if (ty === "int") inp = "<input type='number' min='1' name='" + n + "' value='" + esc(v || 1) + "' class='num-in'>";
      else if (ty === "money") inp = "<input name='" + n + "' inputmode='decimal' required value='" + esc(v === "" ? "" : Number(v).toFixed(2).replace(".", lang === "de" ? "," : ".")) + "'>";
      else inp = "<input name='" + n + "' value='" + esc(v) + "'" + (n === "item" || n === "title" || n === "source" ? " required" : "") + ">";
      return "<label>" + lab + inp + "</label>";
    }).join("");
    return "<form class='edit-form' data-form='edit' data-col='" + col + "' data-id='" + esc(r.id) + "'>" + f +
      "<div class='form-actions'><button class='btn btn-sm' type='submit'>" + t("save") + "</button><button class='btn-ghost' type='button' data-act='edit-close'>" + t("cancel") + "</button></div></form>";
  }
  function delBtn(col, id) { return "<button type='button' class='icon-btn' data-act='del' data-col='" + col + "' data-id='" + esc(id) + "' aria-label='" + esc(t("del")) + "' title='" + esc(t("del")) + "'>×</button>"; }

  function tasksBox(dept, titleKey) {
    var list = (S.data.tasks || []).filter(function (x) { return x.dept === dept; });
    var cols = TASK_STATES.map(function (st) {
      var items = list.filter(function (x) { return x.status === st; }).sort(function (a, b) { return (a.due || "9").localeCompare(b.due || "9"); });
      return "<div class='tcol'><h3>" + t(st) + " <span class='cnt'>" + items.length + "</span></h3>" + items.map(function (x) {
        var od = x.due && x.due < today() && st !== "done";
        var ev = x.event_id && byId("events", x.event_id);
        if (editing("tasks", x.id)) return "<div class='tcard'>" + editForm("tasks", x) + "</div>";
        return "<div class='tcard" + (st === "done" ? " is-done" : "") + "'><div class='tcard-top'><b>" + esc(x.title) + "</b><span class='row-btns'>" + editBtn("tasks", x.id) + delBtn("tasks", x.id) + "</span></div>" +
          "<small>" + (x.owner ? esc(memberName(x.owner)) + " · " : "") + (x.due ? "<span class='" + (od ? "late" : "") + "'>" + fshort(x.due) + "</span>" : "") + (ev ? " · " + esc(ev.name) : "") + "</small>" +
          "<div class='tmove'>" + TASK_STATES.filter(function (s2) { return s2 !== st; }).map(function (s2) { return "<button type='button' class='chip-btn' data-act='task-status' data-id='" + esc(x.id) + "' data-status='" + s2 + "'>→ " + t(s2) + "</button>"; }).join("") + "</div></div>";
      }).join("") + "</div>";
    }).join("");
    return "<section class='panel'><div class='panel-head'><h2>" + t(titleKey || "tasks") + "</h2></div>" +
      "<form class='inline-form' data-form='task' data-dept='" + dept + "'><input name='title' required placeholder='" + esc(t("task")) + "' aria-label='" + esc(t("task")) + "'>" +
      "<select name='owner' aria-label='" + esc(t("owner")) + "'>" + memberOptions(S.me.id, dept) + "</select><input type='date' name='due' aria-label='" + esc(t("due")) + "'>" +
      "<select name='event_id' aria-label='" + esc(t("event")) + "'>" + eventOptions("") + "</select><button class='btn btn-sm' type='submit'>+ " + t("addTask") + "</button></form>" +
      "<div class='tboard'>" + cols + "</div></section>";
  }

  /* ------------------------------------------------------------- overview */
  function overview() {
    var d = today();
    var mine = (S.data.tasks || []).filter(function (x) { return x.owner === S.me.id && x.status !== "done"; }).sort(function (a, b) { return (a.due || "9").localeCompare(b.due || "9"); });
    var tasksHtml = mine.length ? "<ul class='list'>" + mine.map(function (x) {
      var od = x.due && x.due < d;
      return "<li><label class='chk'><input type='checkbox' data-act='task-done' data-id='" + esc(x.id) + "'> " + esc(x.title) + "</label><span class='meta'><span class='tag tag-" + x.dept + "'>" + t(x.dept) + "</span> " + (x.due ? "<span class='" + (od ? "late" : "") + "'>" + fshort(x.due) + "</span>" : "") + "</span></li>";
    }).join("") + "</ul>" : "<p class='empty'>" + t("noTasks") + "</p>";
    var fu = "";
    if (canDept("partnerships")) {
      var due = (S.data.companies || []).filter(function (c) { return c.follow_up && c.status !== "partner" && c.follow_up <= addDays(d, 3); }).sort(function (a, b) { return a.follow_up.localeCompare(b.follow_up); });
      fu = "<section class='panel'><div class='panel-head'><h2>" + t("followDue") + "</h2><a href='#partnerships' data-act='goto-sub' data-sub='reminders' class='more'>" + t("reminders") + " →</a></div>" +
        (due.length ? "<ul class='list'>" + due.map(function (c) { return "<li><span><b>" + esc(c.name) + "</b> <small>" + t(c.status) + "</small></span><span class='meta " + (c.follow_up < d ? "late" : "") + "'>" + fshort(c.follow_up) + "</span></li>"; }).join("") + "</ul>" : "<p class='empty'>" + t("nothingDue") + "</p>") + "</section>";
    }
    var up = upcomingEvents().slice(0, 4);
    var evHtml = up.length ? "<ul class='list'>" + up.map(function (e) { return "<li><span><b>" + esc(e.name) + "</b><small>" + esc(e.location || "") + "</small></span><span class='meta'>" + period(e.start_date, e.end_date) + "</span></li>"; }).join("") + "</ul>" : "<p class='empty'>" + t("noEvents") + "</p>";
    return head(t("hello") + ", " + S.me.name, "<span class='badge'>" + t(S.me.role) + "</span> " + myDepts().map(function (x) { return "<span class='tag tag-" + x + "'>" + t(x) + "</span>"; }).join(" ") + " · " + fdate(d)) +
      "<div class='grid grid-ov'>" +
      "<section class='panel'><div class='panel-head'><h2>" + t("myTasks") + "</h2></div>" + tasksHtml + "</section>" + fu +
      "<section class='panel'><div class='panel-head'><h2>" + t("nextEvents") + "</h2></div>" + evHtml + "</section>" +
      "</div><div class='grid grid-cal'>" + calendar() + teamBox() + "</div>";
  }
  function calendar() {
    if (!S.cal) { var n = new Date(); S.cal = { y: n.getFullYear(), m: n.getMonth() }; }
    var y = S.cal.y, m = S.cal.m, first = new Date(y, m, 1), startDow = (first.getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    var items = {};
    function put(day, html) { (items[day] = items[day] || []).push(html); }
    (S.data.events || []).forEach(function (e) {
      var mStart = iso(new Date(y, m, 1)), mEnd = iso(new Date(y, m + 1, 0));
      var a = e.start_date > mStart ? e.start_date : mStart, b0 = e.end_date || e.start_date, b = b0 < mEnd ? b0 : mEnd;
      for (var dd = a; dd <= b; dd = addDays(dd, 1)) put(dd, "<span class='ci ci-events' title='" + esc(e.name) + "'>" + esc(e.name) + "</span>");
    });
    (S.data.tasks || []).forEach(function (x) { if (x.due && x.status !== "done" && (x.owner === S.me.id || canDept(x.dept))) put(x.due, "<span class='ci ci-" + x.dept + "' title='" + esc(x.title) + "'>✓ " + esc(x.title) + "</span>"); });
    if (canDept("partnerships")) (S.data.companies || []).forEach(function (c) { if (c.follow_up && c.status !== "partner") put(c.follow_up, "<span class='ci ci-partnerships' title='" + esc(c.name) + "'>↺ " + esc(c.name) + "</span>"); });
    if (canDept("marketing")) (S.data.posts || []).forEach(function (p) { if (p.date && p.status !== "published") put(p.date, "<span class='ci ci-marketing' title='" + esc(p.title) + "'>✎ " + esc(p.title) + "</span>"); });
    var loc = lang === "de" ? "de-DE" : "en-GB";
    var wd = [], base = new Date(2024, 0, 1); for (var i = 0; i < 7; i++) wd.push(new Date(2024, 0, 1 + i).toLocaleDateString(loc, { weekday: "short" }));
    void base;
    var cells = "", td = today();
    for (var k = 0; k < startDow; k++) cells += "<div class='cd cd-x'></div>";
    for (var dnum = 1; dnum <= days; dnum++) {
      var key = iso(new Date(y, m, dnum)), list = items[key] || [];
      cells += "<div class='cd" + (key === td ? " cd-today" : "") + "'><span class='cdn'>" + dnum + "</span>" + list.slice(0, 3).join("") + (list.length > 3 ? "<span class='ci-more'>+" + (list.length - 3) + "</span>" : "") + "</div>";
    }
    return "<section class='panel panel-cal'><div class='panel-head'><h2>" + t("calendar") + "</h2><div class='cal-nav'>" +
      "<button type='button' class='icon-btn' data-act='cal' data-d='-1' aria-label='" + esc(t("prev")) + "'>‹</button><b>" + first.toLocaleDateString(loc, { month: "long", year: "numeric" }) + "</b>" +
      "<button type='button' class='icon-btn' data-act='cal' data-d='1' aria-label='" + esc(t("next")) + "'>›</button><button type='button' class='chip-btn' data-act='cal' data-d='0'>" + t("today") + "</button></div></div>" +
      "<div class='cal'>" + wd.map(function (w) { return "<div class='cw'>" + esc(w) + "</div>"; }).join("") + cells + "</div></section>";
  }
  function teamBox() {
    var groups = isFounder() ? DEPTS : myDepts();
    var founders = (S.data.members || []).filter(function (m) { return m.role === "founder"; });
    var html = "<h3>" + t("founders") + "</h3><ul class='people'>" + founders.map(person).join("") + "</ul>";
    groups.forEach(function (d) {
      var ms = (S.data.members || []).filter(function (m) { return (m.departments || []).indexOf(d) >= 0; });
      html += "<h3><span class='dot dot-" + d + "'></span>" + t(d) + "</h3><p class='crew'>" + (ms.length ? ms.map(function (m) { return "<span class='crew-p' title='" + esc(m.title || "") + "'><span class='av av-xs'>" + esc(initials(m.name)) + "</span>" + esc(m.name) + "</span>"; }).join("") : "<span class='empty'>" + t("none") + "</span>") + "</p>";
    });
    return "<section class='panel'><div class='panel-head'><h2>" + t("myTeam") + "</h2></div>" + html + "</section>";
  }
  function person(m) { return "<li><span class='av av-sm'>" + esc(initials(m.name)) + "</span><span><b>" + esc(m.name) + "</b><small>" + esc(m.title || "") + "</small></span>" + (m.email ? "<a class='mail' href='mailto:" + esc(m.email) + "'>" + esc(m.email) + "</a>" : "") + "</li>"; }

  /* --------------------------------------------------------- partnerships */
  function partnerships() {
    var sub = S.sub.partnerships || "pipeline", body = "";
    if (sub === "pipeline") body = pipeline();
    else if (sub === "partners") body = partnerList();
    else if (sub === "templates") body = templatesView();
    else if (sub === "reminders") body = remindersView();
    else if (sub === "metrics") body = metricsView();
    else if (sub === "evplan") body = evPlanView();
    return head(t("partnerships")) + tabs("partnerships", ["pipeline", "partners", "templates", "reminders", "metrics", "evplan"]) + body + tasksBox("partnerships");
  }
  function industries() { var s = {}; (S.data.companies || []).forEach(function (c) { if (c.industry) s[c.industry] = 1; }); return Object.keys(s).sort(); }
  function companyForm(c) {
    c = c || { status: "contacted" };
    return "<form class='card-form' data-form='company'" + (c.id ? " data-id='" + esc(c.id) + "'" : "") + "><div class='fgrid'>" +
      "<label>" + t("company") + "<input name='name' required value='" + esc(c.name) + "'></label>" +
      "<label>" + t("industry") + "<input name='industry' list='indlist' value='" + esc(c.industry) + "'></label>" +
      "<label>" + t("contact") + "<input name='contact' value='" + esc(c.contact) + "'></label>" +
      "<label>" + t("email") + "<input type='email' name='email' value='" + esc(c.email) + "'></label>" +
      "<label>" + t("status") + "<select name='status'>" + STAGES.map(function (s) { return "<option value='" + s + "'" + (c.status === s ? " selected" : "") + ">" + t(s) + "</option>"; }).join("") + "</select></label>" +
      "<label>" + t("followUp") + "<input type='date' name='follow_up' value='" + esc(c.follow_up || "") + "'></label>" +
      "<label>" + t("lastContact") + "<input type='date' name='last_contact' value='" + esc(c.last_contact || "") + "'></label>" +
      "<label class='span2'>" + t("notes") + "<textarea name='notes' rows='2'>" + esc(c.notes) + "</textarea></label></div>" +
      "<datalist id='indlist'>" + industries().map(function (i) { return "<option value='" + esc(i) + "'>"; }).join("") + "</datalist>" +
      "<div class='form-actions'><button class='btn' type='submit'>" + t("save") + "</button><button class='btn-ghost' type='button' data-act='form-close'>" + t("cancel") + "</button></div></form>";
  }
  function pipeline() {
    var q = S.q.toLowerCase(), d = today();
    var list = (S.data.companies || []).filter(function (c) {
      return (!S.ind || c.industry === S.ind) && (!q || [c.name, c.contact, c.email, c.industry, c.notes].join(" ").toLowerCase().indexOf(q) >= 0);
    });
    var f = S.form && S.form.type === "company" ? companyForm(S.form.id ? byId("companies", S.form.id) : null) : "";
    return "<div class='toolbar'><input type='search' class='search' data-change='q' value='" + esc(S.q) + "' placeholder='" + esc(t("search")) + "' aria-label='" + esc(t("search")) + "'>" +
      "<select data-change='ind' aria-label='" + esc(t("industry")) + "'><option value=''>" + t("allInd") + "</option>" + industries().map(function (i) { return "<option" + (S.ind === i ? " selected" : "") + ">" + esc(i) + "</option>"; }).join("") + "</select>" +
      "<button type='button' class='btn btn-sm' data-act='form-open' data-type='company'>+ " + t("addCompany") + "</button></div>" + f +
      "<div class='kanban'>" + STAGES.map(function (st, i) {
        var items = list.filter(function (c) { return c.status === st; });
        return "<div class='kcol' data-drop='" + st + "'><h3><span class='stage stage-" + i + "'></span>" + t(st) + " <span class='cnt'>" + items.length + "</span></h3>" + items.map(function (c) {
          var od = c.follow_up && c.follow_up < d && st !== "partner";
          return "<article class='kcard' draggable='true' data-drag='" + esc(c.id) + "'><div class='tcard-top'><b>" + esc(c.name) + "</b>" + delBtn("companies", c.id) + "</div>" +
            "<small>" + esc([c.industry, c.contact].filter(Boolean).join(" · ")) + "</small>" +
            (c.follow_up && st !== "partner" ? "<small class='" + (od ? "late" : "") + "'>↺ " + fshort(c.follow_up) + "</small>" : "") +
            "<div class='kmove'>" + (i > 0 ? "<button type='button' class='chip-btn' data-act='stage' data-id='" + esc(c.id) + "' data-status='" + STAGES[i - 1] + "' aria-label='" + esc(t(STAGES[i - 1])) + "'>←</button>" : "") +
            "<button type='button' class='chip-btn' data-act='form-open' data-type='company' data-id='" + esc(c.id) + "'>" + t("edit") + "</button>" +
            (i < 3 ? "<button type='button' class='chip-btn' data-act='stage' data-id='" + esc(c.id) + "' data-status='" + STAGES[i + 1] + "'>" + t(STAGES[i + 1]) + " →</button>" : "") + "</div></article>";
        }).join("") + "</div>";
      }).join("") + "</div>";
  }
  function partnerList() {
    var ps = (S.data.companies || []).filter(function (c) { return c.status === "partner"; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
    return "<section class='panel'><div class='panel-head'><h2>" + t("partnerList") + " <span class='cnt'>" + ps.length + "</span></h2></div>" +
      "<form class='inline-form' data-form='partner'><input name='name' required placeholder='" + esc(t("company")) + "' aria-label='" + esc(t("company")) + "'><input type='email' name='email' required placeholder='" + esc(t("email")) + "' aria-label='" + esc(t("email")) + "'>" +
      "<input name='industry' placeholder='" + esc(t("industry")) + "' aria-label='" + esc(t("industry")) + "'><button class='btn btn-sm' type='submit'>+ " + t("addPartner") + "</button></form>" +
      (ps.length ? "<div class='table-wrap'><table class='table'><thead><tr><th>" + t("company") + "</th><th>" + t("email") + "</th><th>" + t("industry") + "</th><th>" + t("contact") + "</th><th></th></tr></thead><tbody>" +
        ps.map(function (c) { return "<tr><td><b>" + esc(c.name) + "</b></td><td>" + (c.email ? "<a href='mailto:" + esc(c.email) + "'>" + esc(c.email) + "</a>" : t("none")) + "</td><td>" + esc(c.industry || t("none")) + "</td><td>" + esc(c.contact || t("none")) + "</td><td class='r nowrap'><button type='button' class='chip-btn' data-act='form-open' data-type='company' data-tab='pipeline' data-id='" + esc(c.id) + "'>" + t("edit") + "</button> <button type='button' class='chip-btn' data-act='del' data-col='companies' data-id='" + esc(c.id) + "'>" + t("remove") + "</button></td></tr>"; }).join("") +
        "</tbody></table></div>" : "<p class='empty'>" + t("noPartners") + "</p>") + "</section>";
  }
  function fill(s, c, ev) {
    var m = { company: c ? c.name : "{{company}}", contact: c ? (c.contact || "") : "{{contact}}", event: ev ? ev.name : "{{event}}", sender: S.me.name };
    return String(s || "").replace(/\{\{(company|contact|event|sender)\}\}/g, function (_, k) { return m[k]; });
  }
  function templatesView() {
    var list = S.data.templates || [];
    if (!S.tpl && list.length) S.tpl = list[0].id;
    var cur = S.tpl === "new" ? { name: "", subject: "", body: "" } : byId("templates", S.tpl) || list[0] || { name: "", subject: "", body: "" };
    var co = byId("companies", S.tplCo), ev = byId("events", S.tplEv);
    var subj = fill(cur.subject, co, ev), body = fill(cur.body, co, ev);
    var mailto = "mailto:" + encodeURIComponent(co && co.email ? co.email : "") + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body);
    return "<div class='tpl'><aside class='tpl-list'>" + list.map(function (x) { return "<button type='button' class='tpl-item" + (x.id === cur.id ? " on" : "") + "' data-act='tpl' data-id='" + esc(x.id) + "'>" + esc(x.name) + "</button>"; }).join("") +
      "<button type='button' class='tpl-item tpl-new" + (S.tpl === "new" ? " on" : "") + "' data-act='tpl' data-id='new'>+ " + t("tplNew") + "</button></aside>" +
      "<section class='panel'><form class='card-form flat' data-form='template'" + (cur.id ? " data-id='" + esc(cur.id) + "'" : "") + ">" +
      "<label>" + t("tplName") + "<input name='name' required value='" + esc(cur.name) + "'></label><label>" + t("subject") + "<input name='subject' value='" + esc(cur.subject) + "'></label>" +
      "<label>" + t("body") + "<textarea name='body' rows='9'>" + esc(cur.body) + "</textarea></label>" +
      "<p class='hint'>" + t("placeholders") + ": <code>{{company}}</code> <code>{{contact}}</code> <code>{{event}}</code> <code>{{sender}}</code></p>" +
      "<div class='form-actions'><button class='btn' type='submit'>" + t("save") + "</button>" + (cur.id ? "<button type='button' class='btn-ghost' data-act='del' data-col='templates' data-id='" + esc(cur.id) + "'>" + t("del") + "</button>" : "") + "</div></form></section>" +
      "<section class='panel'><div class='panel-head'><h2>" + t("preview") + "</h2></div><div class='prev-pick'><select data-change='tplCo' aria-label='" + esc(t("chooseCompany")) + "'><option value=''>" + t("chooseCompany") + "</option>" +
      (S.data.companies || []).map(function (c) { return "<option value='" + esc(c.id) + "'" + (c.id === S.tplCo ? " selected" : "") + ">" + esc(c.name) + "</option>"; }).join("") + "</select>" +
      "<select data-change='tplEv' aria-label='" + esc(t("chooseEvent")) + "'>" + eventOptions(S.tplEv).replace("<option value=''>" + t("none") + "</option>", "<option value=''>" + t("chooseEvent") + "</option>") + "</select></div>" +
      "<div class='mail-prev'><p><b>" + t("subject") + ":</b> " + esc(subj) + "</p><pre id='mailBody'>" + esc(body) + "</pre></div>" +
      "<div class='form-actions'><button type='button' class='btn btn-sm' data-act='copy-mail'>" + t("copy") + "</button><a class='btn-ghost' href='" + esc(mailto) + "'>" + t("openMail") + "</a></div></section></div>";
  }
  function remindersView() {
    var d = today(), list = (S.data.companies || []).filter(function (c) { return c.follow_up && c.status !== "partner"; }).sort(function (a, b) { return a.follow_up.localeCompare(b.follow_up); });
    var groups = [["overdue", list.filter(function (c) { return c.follow_up < d; })], ["soon", list.filter(function (c) { return c.follow_up >= d && c.follow_up <= addDays(d, 7); })], ["later", list.filter(function (c) { return c.follow_up > addDays(d, 7); })]];
    return "<div class='grid grid-3'>" + groups.map(function (g) {
      return "<section class='panel'><div class='panel-head'><h2" + (g[0] === "overdue" ? " class='late'" : "") + ">" + t(g[0]) + " <span class='cnt'>" + g[1].length + "</span></h2></div>" + (g[1].length ? "<ul class='list'>" + g[1].map(function (c) {
        return "<li class='rem'><span><b>" + esc(c.name) + "</b><small>" + t(c.status) + " · " + fdate(c.follow_up) + "</small></span><span class='rem-btns'><button type='button' class='chip-btn' data-act='fu-done' data-id='" + esc(c.id) + "'>" + t("doneAgain") + "</button><button type='button' class='chip-btn' data-act='fu-clear' data-id='" + esc(c.id) + "'>" + t("clearFu") + "</button></span></li>";
      }).join("") + "</ul>" : "<p class='empty'>" + t("nothingDue") + "</p>") + "</section>";
    }).join("") + "</div>";
  }
  function metricsView() {
    var cs = S.data.companies || [], n = cs.length;
    var resp = cs.filter(function (c) { return c.status !== "contacted"; }).length, meet = cs.filter(function (c) { return c.status === "meeting" || c.status === "partner"; }).length, part = cs.filter(function (c) { return c.status === "partner"; }).length;
    var pct = function (a, b) { return b ? Math.round(a / b * 100) : 0; };
    var rows = industries().map(function (ind) { var g = cs.filter(function (c) { return c.industry === ind; }); var r = g.filter(function (c) { return c.status !== "contacted"; }).length; return { ind: ind, n: g.length, r: r, p: pct(r, g.length) }; }).sort(function (a, b) { return b.p - a.p || b.n - a.n; });
    var funnel = STAGES.map(function (s, i) { var c = cs.filter(function (x) { return STAGES.indexOf(x.status) >= i; }).length; return "<div class='fun'><span>" + t(s) + "</span><div class='bar'><i style='width:" + pct(c, n) + "%'></i></div><b>" + c + "</b></div>"; }).join("");
    return "<div class='kpis'>" + kpi(t("total"), n) + kpi(t("respRate"), pct(resp, n) + " %") + kpi(t("meetRate"), pct(meet, n) + " %") + kpi(t("partners"), part) + "</div>" +
      "<div class='grid grid-2'><section class='panel'><div class='panel-head'><h2>" + t("pipeline") + "</h2></div>" + funnel + "</section>" +
      "<section class='panel'><div class='panel-head'><h2>" + t("byIndustry") + "</h2></div>" + (rows.length ? rows.map(function (r) { return "<div class='fun'><span>" + esc(r.ind) + "</span><div class='bar'><i style='width:" + r.p + "%'></i></div><b>" + r.p + " %</b><small>" + r.r + "/" + r.n + "</small></div>"; }).join("") : "<p class='empty'>" + t("none") + "</p>") + "</section></div>";
  }
  function evPlanView() {
    var up = upcomingEvents(), cands = (S.data.companies || []).filter(function (c) { return c.status === "partner" || c.status === "meeting"; });
    return "<div class='grid grid-2'>" + (up.length ? up.map(function (e) {
      return "<section class='panel'><div class='panel-head'><h2>" + esc(e.name) + "</h2><span class='meta'>" + period(e.start_date, e.end_date) + "</span></div><p class='muted'>" + esc(e.description || "") + "</p>" +
        "<h3 class='h3s'>" + t("partnersAt") + "</h3><div class='checks'>" + (cands.length ? cands.map(function (c) { return "<label class='chk'><input type='checkbox' data-act='ev-partner' data-ev='" + esc(e.id) + "' value='" + esc(c.id) + "'" + ((e.partners || []).indexOf(c.id) >= 0 ? " checked" : "") + "> " + esc(c.name) + "</label>"; }).join("") : "<p class='empty'>" + t("noPartners") + "</p>") + "</div></section>";
    }).join("") : "<section class='panel'><p class='empty'>" + t("noEvents") + "</p></section>") + "</div>";
  }

  /* ------------------------------------------------------------ marketing */
  function marketing() {
    var posts = S.data.posts || [];
    var board = POST_STATES.map(function (st) {
      var items = posts.filter(function (p) { return p.status === st; }).sort(function (a, b) { return (a.date || "9").localeCompare(b.date || "9"); });
      return "<div class='tcol'><h3>" + t(st) + " <span class='cnt'>" + items.length + "</span></h3>" + items.map(function (p) {
        var ev = p.event_id && byId("events", p.event_id), i = POST_STATES.indexOf(st);
        if (editing("posts", p.id)) return "<div class='tcard'>" + editForm("posts", p) + "</div>";
        return "<div class='tcard'><div class='tcard-top'><b>" + esc(p.title) + "</b><span class='row-btns'>" + editBtn("posts", p.id) + delBtn("posts", p.id) + "</span></div><small>" + esc(p.channel || "") + (p.date ? " · " + fshort(p.date) : "") + (ev ? " · " + esc(ev.name) : "") + "</small>" +
          "<div class='tmove'>" + (i > 0 ? "<button type='button' class='chip-btn' data-act='post-status' data-id='" + esc(p.id) + "' data-status='" + POST_STATES[i - 1] + "'>← " + t(POST_STATES[i - 1]) + "</button>" : "") + (i < 3 ? "<button type='button' class='chip-btn' data-act='post-status' data-id='" + esc(p.id) + "' data-status='" + POST_STATES[i + 1] + "'>" + t(POST_STATES[i + 1]) + " →</button>" : "") + "</div></div>";
      }).join("") + "</div>";
    }).join("");
    var promo = upcomingEvents().map(function (e) { var n = posts.filter(function (p) { return p.event_id === e.id; }).length; return "<li><span><b>" + esc(e.name) + "</b><small>" + period(e.start_date, e.end_date) + "</small></span><span class='meta" + (n ? "" : " late") + "'>" + n + " " + t("posts") + "</span></li>"; }).join("");
    return head(t("marketing")) + "<div class='grid grid-mk'><section class='panel'><div class='panel-head'><h2>" + t("content") + "</h2></div>" +
      "<form class='inline-form' data-form='post'><input name='title' required placeholder='" + esc(t("addPost")) + "' aria-label='" + esc(t("addPost")) + "'><input name='channel' placeholder='" + esc(t("channel")) + "' list='chlist' aria-label='" + esc(t("channel")) + "'>" +
      "<datalist id='chlist'><option value='Instagram'><option value='LinkedIn'><option value='WhatsApp'><option value='Website'></datalist>" +
      "<input type='date' name='date' aria-label='" + esc(t("date")) + "'><select name='event_id' aria-label='" + esc(t("event")) + "'>" + eventOptions("") + "</select><button class='btn btn-sm' type='submit'>+ " + t("addPost") + "</button></form>" +
      "<div class='tboard tboard-4'>" + board + "</div></section>" +
      "<section class='panel'><div class='panel-head'><h2>" + t("promote") + "</h2></div>" + (promo ? "<ul class='list'>" + promo + "</ul>" : "<p class='empty'>" + t("noEvents") + "</p>") + "</section></div>" + tasksBox("marketing");
  }

  /* --------------------------------------------------------------- events */
  function eventForm(e) {
    e = e || {};
    return "<form class='card-form' data-form='event'" + (e.id ? " data-id='" + esc(e.id) + "'" : "") + "><h2>" + (e.id ? esc(e.name) : t("newEvent")) + "</h2><div class='fgrid'>" +
      "<label class='span2'>" + t("evName") + "<input name='name' required value='" + esc(e.name) + "'></label>" +
      "<label>" + t("start") + "<input type='date' name='start_date' required value='" + esc(e.start_date || "") + "'></label><label>" + t("end") + "<input type='date' name='end_date' value='" + esc(e.end_date || "") + "'></label>" +
      "<label>" + t("location") + "<input name='location' value='" + esc(e.location) + "'></label><label>" + t("expected") + "<input type='number' min='0' name='expected' value='" + esc(e.expected == null ? "" : e.expected) + "'></label>" +
      "<label class='span2'>" + t("description") + "<textarea name='description' rows='3'>" + esc(e.description) + "</textarea></label>" +
      "<fieldset class='span2'><legend>" + t("organizers") + "</legend>" + memberChecks("organizers", e.organizers) + "</fieldset>" +
      "<fieldset class='span2'><legend>" + t("staff") + "</legend>" + memberChecks("staff", e.staff) + "</fieldset>" +
      (e.id ? "<label>" + t("participants") + "<input type='number' min='0' name='participants' value='" + esc(e.participants == null ? "" : e.participants) + "'></label>" : "") +
      "</div><div class='form-actions'><button class='btn' type='submit'>" + t("save") + "</button><button class='btn-ghost' type='button' data-act='form-close'>" + t("cancel") + "</button></div></form>";
  }
  function evBox(e) {
    return "<article class='evbox'><div class='tcard-top'><h3>" + esc(e.name) + "</h3>" + delBtn("events", e.id) + "</div><p class='ev-when'>" + period(e.start_date, e.end_date) + (e.location ? " · " + esc(e.location) : "") + "</p>" +
      (e.description ? "<p class='muted'>" + esc(e.description) + "</p>" : "") +
      "<dl><dt>" + t("organizers") + "</dt><dd>" + esc(names(e.organizers)) + "</dd><dt>" + t("staff") + "</dt><dd>" + esc(names(e.staff)) + "</dd><dt>" + t("expected") + "</dt><dd>" + (e.expected == null ? t("none") : esc(e.expected)) + "</dd></dl>" +
      "<button type='button' class='chip-btn' data-act='form-open' data-type='event' data-id='" + esc(e.id) + "'>" + t("edit") + "</button></article>";
  }
  function eventsView() {
    var up = upcomingEvents(), past = pastEvents(), f = S.form && S.form.type === "event" ? eventForm(S.form.id ? byId("events", S.form.id) : null) : "";
    var withP = past.filter(function (e) { return e.participants != null && e.participants !== ""; }), tot = sum(withP, function (e) { return e.participants; });
    return head(t("events")) + f + "<div class='evgrid'>" + up.map(evBox).join("") +
      "<button type='button' class='evadd' data-act='form-open' data-type='event' aria-label='" + esc(t("newEvent")) + "'><span>+</span>" + t("newEvent") + "</button></div>" +
      "<section class='panel'><div class='panel-head'><h2>" + t("pastEvents") + "</h2></div><div class='kpis'>" + kpi(t("count"), past.length) + kpi(t("sumPart"), tot) + kpi(t("avgPart"), withP.length ? Math.round(tot / withP.length) : t("none")) + "</div>" +
      (past.length ? "<div class='table-wrap'><table class='table'><thead><tr><th>" + t("evName") + "</th><th>" + t("period") + "</th><th>" + t("expected") + "</th><th>" + t("participants") + "</th></tr></thead><tbody>" + past.map(function (e) {
        return "<tr><td><b>" + esc(e.name) + "</b></td><td>" + period(e.start_date, e.end_date) + "</td><td>" + (e.expected == null ? t("none") : esc(e.expected)) + "</td><td><input class='num-in' type='number' min='0' data-act='ev-part' data-id='" + esc(e.id) + "' value='" + esc(e.participants == null ? "" : e.participants) + "' aria-label='" + esc(t("participants")) + "'></td></tr>";
      }).join("") + "</tbody></table></div>" : "<p class='empty'>" + t("none") + "</p>") + "</section>" + tasksBox("events");
  }

  /* -------------------------------------------------------------- finance */
  function finance() {
    var ex = (S.data.expenses || []).slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); }), inc = (S.data.incomes || []).slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); }), pu = S.data.purchases || [];
    var tin = sum(inc, function (x) { return x.amount; }), tex = sum(ex, function (x) { return x.amount; }), open = pu.filter(function (p) { return !p.done; }), tpl = sum(open, function (p) { return num(p.price) * (p.qty || 1); });
    var cats = {}; ex.forEach(function (x) { var k = x.category || t("none"); cats[k] = (cats[k] || 0) + (+x.amount || 0); });
    var maxc = Math.max.apply(null, Object.keys(cats).map(function (k) { return cats[k]; }).concat([1]));
    var bal = tin - tex;
    return head(t("finance")) + "<div class='kpis kpis-5'>" + kpi(t("income"), money(tin), "pos") + kpi(t("expenses"), money(tex), "neg") + kpi(t("balance"), money(bal), bal < 0 ? "neg" : "") + kpi(t("planned"), money(tpl)) + kpi(t("available"), money(bal - tpl), bal - tpl < 0 ? "neg" : "pos") + "</div>" +
      "<div class='grid grid-fin'><section class='panel'><div class='panel-head'><h2>" + t("expenses") + "</h2></div>" +
      "<form class='inline-form' data-form='expense'><input type='date' name='date' value='" + today() + "' aria-label='" + esc(t("date")) + "'><input name='item' required placeholder='" + esc(t("item")) + "' aria-label='" + esc(t("item")) + "'><input name='category' list='catlist' placeholder='" + esc(t("category")) + "' aria-label='" + esc(t("category")) + "'>" +
      "<datalist id='catlist'>" + Object.keys(cats).concat(["Events", "Marketing", "Website", "Material"]).filter(function (v, i, a) { return a.indexOf(v) === i; }).map(function (k) { return "<option value='" + esc(k) + "'>"; }).join("") + "</datalist>" +
      "<input name='amount' inputmode='decimal' required placeholder='" + esc(t("amount")) + " (€)' aria-label='" + esc(t("amount")) + "'><input name='paid_by' placeholder='" + esc(t("paidBy")) + "' aria-label='" + esc(t("paidBy")) + "'><button class='btn btn-sm' type='submit'>+ " + t("add") + "</button></form>" +
      (ex.length ? "<div class='table-wrap'><table class='table'><thead><tr><th>" + t("date") + "</th><th>" + t("item") + "</th><th>" + t("category") + "</th><th>" + t("paidBy") + "</th><th class='r'>" + t("amount") + "</th><th></th></tr></thead><tbody>" + ex.map(function (x) {
        if (editing("expenses", x.id)) return "<tr><td colspan='6'>" + editForm("expenses", x) + "</td></tr>";
        return "<tr><td>" + fshort(x.date) + "</td><td>" + esc(x.item) + "</td><td>" + esc(x.category || t("none")) + "</td><td>" + esc(x.paid_by || t("none")) + "</td><td class='r num'>" + money(x.amount) + "</td><td class='r nowrap'>" + editBtn("expenses", x.id) + delBtn("expenses", x.id) + "</td></tr>";
      }).join("") + "</tbody></table></div>" : "<p class='empty'>" + t("none") + "</p>") + "</section>" +
      "<section class='panel'><div class='panel-head'><h2>" + t("byCat") + "</h2></div>" + (ex.length ? "" : "<p class='empty'>" + t("none") + "</p>") + Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; }).map(function (k) { return "<div class='fun'><span>" + esc(k) + "</span><div class='bar'><i style='width:" + Math.round(cats[k] / maxc * 100) + "%'></i></div><b>" + money(cats[k]) + "</b></div>"; }).join("") + "</section></div>" +
      "<div class='grid grid-2'><section class='panel'><div class='panel-head'><h2>" + t("shopping") + "</h2><span class='meta'>" + t("openSum") + ": <b>" + money(tpl) + "</b></span></div>" +
      "<form class='inline-form' data-form='purchase'><input name='item' required placeholder='" + esc(t("item")) + "' aria-label='" + esc(t("item")) + "'><input name='price' inputmode='decimal' required placeholder='" + esc(t("price")) + " (€)' aria-label='" + esc(t("price")) + "'><input type='number' name='qty' min='1' value='1' class='num-in' aria-label='" + esc(t("qty")) + "'><button class='btn btn-sm' type='submit'>+ " + t("add") + "</button></form>" +
      (pu.length ? "<ul class='list'>" + pu.map(function (p) {
        if (editing("purchases", p.id)) return "<li class='editing'>" + editForm("purchases", p) + "</li>";
        return "<li class='" + (p.done ? "is-done" : "") + "'><label class='chk'><input type='checkbox' data-act='buy-done' data-id='" + esc(p.id) + "'" + (p.done ? " checked" : "") + "> " + esc(p.item) + (p.qty > 1 ? " ×" + esc(p.qty) : "") + "</label><span class='meta'><b>" + money(num(p.price) * (p.qty || 1)) + "</b> <button type='button' class='chip-btn' data-act='book' data-id='" + esc(p.id) + "'>" + t("book") + "</button>" + editBtn("purchases", p.id) + delBtn("purchases", p.id) + "</span></li>";
      }).join("") + "</ul>" : "<p class='empty'>" + t("none") + "</p>") + "</section>" +
      "<section class='panel'><div class='panel-head'><h2>" + t("donors") + "</h2></div>" +
      "<form class='inline-form' data-form='income'><input name='source' required placeholder='" + esc(t("source")) + "' aria-label='" + esc(t("source")) + "'><select name='kind' aria-label='" + esc(t("kind")) + "'>" + INCOME_KINDS.map(function (k) { return "<option value='" + k + "'>" + t(k) + "</option>"; }).join("") + "</select>" +
      "<input name='amount' inputmode='decimal' required placeholder='" + esc(t("amount")) + " (€)' aria-label='" + esc(t("amount")) + "'><input type='date' name='date' value='" + today() + "' aria-label='" + esc(t("date")) + "'><input name='note' placeholder='" + esc(t("note")) + "' aria-label='" + esc(t("note")) + "'><button class='btn btn-sm' type='submit'>+ " + t("add") + "</button></form>" +
      (inc.length ? "<ul class='list'>" + inc.map(function (x) { if (editing("incomes", x.id)) return "<li class='editing'>" + editForm("incomes", x) + "</li>"; return "<li><span><b>" + esc(x.source) + "</b><small>" + t(x.kind) + " · " + fshort(x.date) + (x.note ? " · " + esc(x.note) : "") + "</small></span><span class='meta'><b class='pos'>" + money(x.amount) + "</b>" + editBtn("incomes", x.id) + delBtn("incomes", x.id) + "</span></li>"; }).join("") + "</ul>" : "<p class='empty'>" + t("none") + "</p>") + "</section></div>" + tasksBox("finance");
  }

  /* ----------------------------------------------------------- operations */
  function operations() {
    var d = today(), up = upcomingEvents();
    var rows = up.map(function (e) {
      var n = diffDays(d, e.start_date), helpers = (e.staff || []).length + (e.organizers || []).length, openT = (S.data.tasks || []).filter(function (x) { return x.event_id === e.id && x.status !== "done"; }).length;
      var ratio = helpers && e.expected ? Math.round(e.expected / helpers) : null;
      return "<tr><td><b>" + esc(e.name) + "</b><small>" + esc(e.location || "") + "</small></td><td>" + period(e.start_date, e.end_date) + "<small>" + (n <= 0 ? t("todayL") : t("inDays", { n: n })) + "</small></td>" +
        "<td><input class='num-in' type='number' min='0' data-act='ev-expected' data-id='" + esc(e.id) + "' value='" + esc(e.expected == null ? "" : e.expected) + "' aria-label='" + esc(t("expected")) + "'></td><td>" + helpers + "</td><td class='" + (ratio && ratio > 15 ? "late" : "") + "'>" + (ratio == null ? t("none") : ratio) + "</td><td>" + openT + "</td></tr>";
    }).join("");
    return head(t("operations")) + "<section class='panel'><div class='panel-head'><h2>" + t("planEvents") + "</h2></div>" +
      (rows ? "<div class='table-wrap'><table class='table'><thead><tr><th>" + t("event") + "</th><th>" + t("period") + "</th><th>" + t("expected") + "</th><th>" + t("helpers") + "</th><th>" + t("perHelper") + "</th><th>" + t("openTasks") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>" : "<p class='empty'>" + t("noEvents") + "</p>") + "</section>" +
      tasksBox("operations");
  }

  /* -------------------------------------------------------------- team admin */
  function teamAdmin() {
    return head(t("team"), esc(Store.mode === "demo" ? t("demoNote") : t("memberNote"))) + "<section class='panel'><div class='table-wrap'><table class='table'><thead><tr><th>" + t("name") + "</th><th>" + t("title2") + "</th><th>" + t("role") + "</th><th>" + t("depts") + "</th></tr></thead><tbody>" +
      (S.data.members || []).map(function (m) {
        return "<tr><td><b>" + esc(m.name) + "</b><small>" + esc(m.email || "") + "</small></td><td><input class='cell-in' data-act='m-title' data-id='" + esc(m.id) + "' value='" + esc(m.title || "") + "' aria-label='" + esc(t("title2")) + "'></td>" +
          "<td><select data-act='m-role' data-id='" + esc(m.id) + "' aria-label='" + esc(t("role")) + "'" + (m.id === S.me.id ? " disabled" : "") + "><option value='founder'" + (m.role === "founder" ? " selected" : "") + ">" + t("founder") + "</option><option value='member'" + (m.role === "member" ? " selected" : "") + ">" + t("member") + "</option></select></td>" +
          "<td><div class='checks'>" + DEPTS.map(function (d) { return "<label class='chk'><input type='checkbox' data-act='m-dept' data-id='" + esc(m.id) + "' value='" + d + "'" + ((m.departments || []).indexOf(d) >= 0 ? " checked" : "") + "> " + t(d) + "</label>"; }).join("") + "</div></td></tr>";
      }).join("") + "</tbody></table></div>" +
      (Store.mode === "demo" ? "<form class='inline-form' data-form='member'><input name='name' required placeholder='" + esc(t("name")) + "' aria-label='" + esc(t("name")) + "'><input name='title' placeholder='" + esc(t("title2")) + "' aria-label='" + esc(t("title2")) + "'><input type='email' name='email' placeholder='" + esc(t("email")) + "' aria-label='" + esc(t("email")) + "'><button class='btn btn-sm' type='submit'>+ " + t("addMember") + "</button></form>" : "") + "</section>";
  }

  /* --------------------------------------------------------------- events */
  function fd(form) { var o = {}; new FormData(form).forEach(function (v, k) { if (o[k] === undefined) o[k] = v; }); return o; }
  function nil(v) { return v === "" || v == null ? null : v; }
  function onSubmit(ev) {
    var form = ev.target.closest("form[data-form]"); if (!form) return;
    ev.preventDefault();
    var kind = form.getAttribute("data-form"), id = form.getAttribute("data-id"), o = fd(form);
    if (kind === "login") {
      var err = document.getElementById("loginErr"); err.hidden = true;
      Store.signIn(o.email, o.password).then(function (me) { S.me = me; S.linkBad = false; return loadAll(); }).then(render, function (e) {
        var offline = e && (e.name === "AuthRetryableFetchError" || /fetch|network/i.test(e.message || ""));
        err.textContent = offline ? t("offline") : t("loginFail"); err.hidden = false;
      });
      return;
    }
    if (kind === "forgot") {
      var ferr = document.getElementById("forgotErr"), fbtn = form.querySelector("button[type=submit]"); ferr.hidden = true; fbtn.disabled = true;
      Store.resetPassword(o.email.trim(), location.origin + location.pathname).then(function () { S.loginView = "sent"; S.linkBad = false; render(); },
        function (e) { fbtn.disabled = false; ferr.textContent = t("err") + (e && e.message ? ": " + e.message : ""); ferr.hidden = false; });
      return;
    }
    if (kind === "password") {
      var perr = document.getElementById("pwErr"), show = function (m) { perr.textContent = m; perr.hidden = false; };
      perr.hidden = true;
      if ((o.pw || "").length < 8) return show(t("pwShort"));
      if (o.pw !== o.pw2) return show(t("pwMismatch"));
      var pbtn = form.querySelector("button[type=submit]"); pbtn.disabled = true;
      Store.updatePassword(o.pw).then(function () { form.reset(); pbtn.disabled = false; S.recovery = false; toast(t("pwSaved")); if (location.hash !== "#overview") location.hash = "#overview"; else render(); },
        function (e) { pbtn.disabled = false; show(t("pwFail") + (e && e.message ? ": " + e.message : "")); });
      return;
    }
    var amountOk = function (v) { if (num(v) > 0) return true; toast(t("badAmount")); var f = form.querySelector("[name=amount],[name=price]"); if (f) f.focus(); return false; };
    if (kind === "edit") {
      var col = form.getAttribute("data-col"), patch = {};
      for (var i = 0; i < EDIT[col].length; i++) {
        var d = EDIT[col][i], n = d[0], ty = d[1], v = o[n];
        if (ty === "money") { if (!amountOk(v)) return; patch[n] = num(v); }
        else if (ty === "int") patch[n] = Math.max(1, parseInt(v, 10) || 1);
        else if (ty === "date" || ty === "member" || ty === "event") patch[n] = nil(v);
        else patch[n] = v;
      }
      if (col === "expenses" && !patch.date) patch.date = today();
      if (col === "incomes" && !patch.date) patch.date = today();
      S.edit = null;
      act(Store.update(col, id, patch), [col]);
      return;
    }
    if (kind === "company") {
      var c = { name: o.name, industry: o.industry, contact: o.contact, email: o.email, status: o.status, follow_up: nil(o.follow_up), last_contact: nil(o.last_contact), notes: o.notes };
      S.form = null;
      act(id ? Store.update("companies", id, c) : Store.add("companies", Object.assign({ owner: S.me.id }, c)), ["companies"]);
    } else if (kind === "partner") {
      act(Store.add("companies", { name: o.name, email: o.email, industry: o.industry, status: "partner", owner: S.me.id, last_contact: today() }), ["companies"]);
    } else if (kind === "template") {
      var tp = { name: o.name, subject: o.subject, body: o.body };
      act((id ? Store.update("templates", id, tp) : Store.add("templates", tp)).then(function (r) { if (r && r.id) S.tpl = r.id; toast(t("saved")); }), ["templates"]);
    } else if (kind === "task") {
      act(Store.add("tasks", { title: o.title, dept: form.getAttribute("data-dept"), owner: nil(o.owner), due: nil(o.due), status: "open", event_id: nil(o.event_id) }), ["tasks"]);
    } else if (kind === "post") {
      act(Store.add("posts", { title: o.title, channel: o.channel, date: nil(o.date), status: "idea", event_id: nil(o.event_id) }), ["posts"]);
    } else if (kind === "event") {
      if (o.end_date && o.end_date < o.start_date) { toast(t("badDates")); form.querySelector("[name=end_date]").focus(); return; }
      var fdata = new FormData(form);
      var e = { name: o.name, start_date: o.start_date, end_date: nil(o.end_date) || o.start_date, location: o.location, description: o.description,
        expected: o.expected === "" ? null : parseInt(o.expected, 10), organizers: fdata.getAll("organizers"), staff: fdata.getAll("staff") };
      if (id) e.participants = o.participants === "" || o.participants == null ? null : parseInt(o.participants, 10);
      S.form = null;
      act(id ? Store.update("events", id, e) : Store.add("events", Object.assign({ partners: [] }, e)), ["events"]);
    } else if (kind === "expense") {
      if (!amountOk(o.amount)) return;
      act(Store.add("expenses", { date: o.date || today(), item: o.item, category: o.category, amount: num(o.amount), paid_by: o.paid_by }), ["expenses"]);
    } else if (kind === "purchase") {
      if (!amountOk(o.price)) return;
      act(Store.add("purchases", { item: o.item, price: num(o.price), qty: Math.max(1, parseInt(o.qty, 10) || 1), done: false }), ["purchases"]);
    } else if (kind === "income") {
      if (!amountOk(o.amount)) return;
      act(Store.add("incomes", { source: o.source, kind: o.kind, amount: num(o.amount), date: o.date || today(), note: o.note }), ["incomes"]);
    } else if (kind === "member") {
      act(Store.add("members", { name: o.name, title: o.title, email: o.email, role: "member", departments: [] }), ["members"]);
    }
  }
  function onClick(ev) {
    var el = ev.target.closest("[data-act]"); if (!el) return;
    var a = el.getAttribute("data-act"), id = el.getAttribute("data-id");
    if (el.type === "checkbox" || el.tagName === "SELECT" || (el.tagName === "INPUT" && el.type !== "button")) return; /* handled on change */
    if (a === "theme") {
      var nt = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", nt);
      try { localStorage.setItem("eabcc-team-theme", nt); } catch (e) {}
      var mt = document.querySelector("meta[name=theme-color]"); if (mt) mt.setAttribute("content", nt === "light" ? "#f3eee5" : "#0d1024");
      render(); return;
    }
    if (a === "lang") { lang = lang === "de" ? "en" : "de"; try { localStorage.setItem("eabcc-team-lang", lang); } catch (e) {} render(); }
    else if (a === "demo-login") { Store.signInDemo(id).then(function (me) { S.me = me; S.route = routeFromHash(); render(); }); }
    else if (a === "signout") { Store.signOut().then(function () { S.me = null; S.form = null; S.recovery = false; S.loginView = ""; return loadAll(); }).then(render); }
    else if (a === "login-view") { S.loginView = el.getAttribute("data-v"); S.linkBad = false; render(); var li = app.querySelector(".login-form input"); if (li) li.focus(); }
    else if (a === "reset") { Store.resetDemo().then(loadAll).then(function () { S.tpl = null; render(); }); }
    else if (a === "sub") { S.sub[el.getAttribute("data-page")] = el.getAttribute("data-sub"); S.form = null; render(); }
    else if (a === "goto-sub") { S.sub.partnerships = el.getAttribute("data-sub"); }
    else if (a === "cal") { var dd = +el.getAttribute("data-d"); if (!dd) { var n = new Date(); S.cal = { y: n.getFullYear(), m: n.getMonth() }; } else { var x = new Date(S.cal.y, S.cal.m + dd, 1); S.cal = { y: x.getFullYear(), m: x.getMonth() }; } render(); }
    else if (a === "form-open") { if (el.getAttribute("data-tab")) S.sub.partnerships = el.getAttribute("data-tab"); S.form = { type: el.getAttribute("data-type"), id: id }; render(); var f = app.querySelector("form.card-form input"); if (f) { f.focus(); f.scrollIntoView({ block: "center" }); } }
    else if (a === "form-close") { S.form = null; render(); }
    else if (a === "del") {
      var col = el.getAttribute("data-col"), rec = byId(col, id);
      if (col === "templates") S.tpl = null;
      if (S.edit && S.edit.id === id) S.edit = null;
      act(Store.remove(col, id), [col]).then(function () { if (rec) { S.undo = { col: col, rec: rec }; toast(t("deleted") + ": " + (rec.name || rec.item || rec.title || rec.source || ""), true); } });
    }
    else if (a === "undo") {
      var u = S.undo; S.undo = null; S.toastHtml = ""; clearTimeout(toast.t);
      if (u) act(Store.add(u.col, u.rec), [u.col]); else render();
    }
    else if (a === "edit") { S.edit = { col: el.getAttribute("data-col"), id: id }; render(); var fi = app.querySelector("form.edit-form input, form.edit-form select"); if (fi) fi.focus(); }
    else if (a === "edit-close") { S.edit = null; render(); }
    else if (a === "stage") { var st = el.getAttribute("data-status"); act(Store.update("companies", id, { status: st, last_contact: today() }), ["companies"]); }
    else if (a === "task-status") { act(Store.update("tasks", id, { status: el.getAttribute("data-status") }), ["tasks"]); }
    else if (a === "post-status") { act(Store.update("posts", id, { status: el.getAttribute("data-status") }), ["posts"]); }
    else if (a === "tpl") { S.tpl = id; render(); }
    else if (a === "copy-mail") {
      var txt = (app.querySelector(".mail-prev p") || {}).textContent + "\n\n" + (document.getElementById("mailBody") || {}).textContent;
      var done = function () { el.textContent = t("copied"); setTimeout(function () { el.textContent = t("copy"); }, 1500); };
      var fallback = function () {
        var pre = document.getElementById("mailBody"); if (!pre) return;
        var r = document.createRange(); r.selectNodeContents(pre); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
        toast(t("selected"));
      };
      try { navigator.clipboard.writeText(txt).then(done, fallback); } catch (e) { fallback(); }
    }
    else if (a === "fu-done") { act(Store.update("companies", id, { last_contact: today(), follow_up: addDays(today(), 7) }), ["companies"]); }
    else if (a === "fu-clear") { act(Store.update("companies", id, { follow_up: null }), ["companies"]); }
    else if (a === "book") {
      var p = byId("purchases", id); if (!p) return;
      act(Store.add("expenses", { date: today(), item: p.item + (p.qty > 1 ? " ×" + p.qty : ""), category: "Material", amount: num(p.price) * (p.qty || 1), paid_by: S.me.name }).then(function () { return Store.remove("purchases", id); }), ["expenses", "purchases"]);
    }
  }
  function onChange(ev) {
    var el = ev.target, ch = el.getAttribute("data-change"), a = el.getAttribute("data-act"), id = el.getAttribute("data-id");
    if (ch === "q") { S.q = el.value; render(); var s = app.querySelector(".search"); if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); } return; }
    if (ch === "ind") { S.ind = el.value; render(); return; }
    if (ch === "tplCo") { S.tplCo = el.value; render(); return; }
    if (ch === "tplEv") { S.tplEv = el.value; render(); return; }
    if (a === "task-done") act(Store.update("tasks", id, { status: el.checked ? "done" : "open" }), ["tasks"]);
    else if (a === "buy-done") act(Store.update("purchases", id, { done: el.checked }), ["purchases"]);
    else if (a === "ev-part") act(Store.update("events", id, { participants: el.value === "" ? null : parseInt(el.value, 10) }), ["events"]);
    else if (a === "ev-expected") act(Store.update("events", id, { expected: el.value === "" ? null : parseInt(el.value, 10) }), ["events"]);
    else if (a === "ev-partner") {
      var evId = el.getAttribute("data-ev"), e = byId("events", evId), list = (e.partners || []).filter(function (x) { return x !== el.value; });
      if (el.checked) list.push(el.value);
      act(Store.update("events", evId, { partners: list }), ["events"]);
    }
    else if (a === "m-title") act(Store.update("members", id, { title: el.value }), ["members"]);
    else if (a === "m-role") act(Store.update("members", id, { role: el.value }), ["members"]);
    else if (a === "m-dept") {
      var m = byId("members", id), ds = (m.departments || []).filter(function (x) { return x !== el.value; });
      if (el.checked) ds.push(el.value);
      act(Store.update("members", id, { departments: ds }).then(function () { if (id === S.me.id) S.me.departments = ds; }), ["members"]);
    }
  }
  /* search: live filtering while typing */
  function onInput(ev) { if (ev.target.getAttribute("data-change") === "q") onChange(ev); }

  /* drag & drop between pipeline columns */
  var dragId = null;
  app.addEventListener("dragstart", function (e) { var c = e.target.closest && e.target.closest("[data-drag]"); if (!c) return; dragId = c.getAttribute("data-drag"); e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", dragId); } catch (x) {} c.classList.add("dragging"); });
  app.addEventListener("dragend", function (e) { var c = e.target.closest && e.target.closest("[data-drag]"); if (c) c.classList.remove("dragging"); app.querySelectorAll(".kcol.over").forEach(function (k) { k.classList.remove("over"); }); });
  app.addEventListener("dragover", function (e) { var col = e.target.closest && e.target.closest("[data-drop]"); if (!col || !dragId) return; e.preventDefault(); app.querySelectorAll(".kcol.over").forEach(function (k) { if (k !== col) k.classList.remove("over"); }); col.classList.add("over"); });
  app.addEventListener("drop", function (e) {
    var col = e.target.closest && e.target.closest("[data-drop]"); if (!col || !dragId) return; e.preventDefault();
    var st = col.getAttribute("data-drop"), c = byId("companies", dragId), id = dragId; dragId = null;
    if (c && c.status !== st) act(Store.update("companies", id, { status: st, last_contact: today() }), ["companies"]); else render();
  });

  app.addEventListener("submit", onSubmit);
  app.addEventListener("click", onClick);
  app.addEventListener("change", onChange);
  app.addEventListener("input", onInput);
  var ROUTES = ["overview", "team", "account"].concat(DEPTS);
  function routeFromHash() { var r = location.hash.slice(1); return ROUTES.indexOf(r) >= 0 ? r : "overview"; }
  window.addEventListener("hashchange", function () { S.route = routeFromHash(); S.form = null; S.edit = null; render(); window.scrollTo(0, 0); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && (S.form || S.edit)) { S.form = null; S.edit = null; render(); } });

  /* ----------------------------------------------------------------- boot */
  S.route = routeFromHash();
  Store.init().then(function () { return Store.session(); }).then(function (me) {
    S.me = me; var lk = Store.link || {};
    if (me && lk.recovery) { S.recovery = true; S.route = "account"; try { history.replaceState(null, "", location.pathname + "#account"); } catch (e) {} }
    else if (!me && lk.error) { S.linkBad = true; try { history.replaceState(null, "", location.pathname); } catch (e) {} }
    return loadAll();
  }).then(render, function (e) {
    console.error(e); app.innerHTML = "<div class='login'><div class='login-card'><h1>" + t("title") + "</h1><p>" + t("err") + "</p></div></div>";
  });
})();
