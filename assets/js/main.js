/* East Asia Business & Culture Club — interactions (v13)
   Hero wipe, rail, info bar, programme cards with shared-element detail view,
   language switch (EN in the markup, DE/ZH in i18n.js + TX below), counters, form. */
(function () {
  "use strict";

  /* ---- Form endpoint (unchanged from the previous version) ---- */
  var FORM_ENDPOINT = "https://formspree.io/f/xbggjwey";
  var CLUB_EMAIL = "eastasiabusinessclub@gmail.com";

  var I18N = window.EABCC_I18N || { de: {}, zh: {} };
  var EN_MSG = window.EABCC_EN_MSG || {};

  /* New texts of this version, in all three languages */
  var TX = {
    en: {
      "hero.s1": "East Asia Club", "hero.s2": "Culture is the heart", "hero.s3": "Business is|the bridge",
      "what.ck": "The heart", "what.bk": "The bridge",
      "cap.2h": "Culture", "cap.2p": "Chinese New Year, Mid-Autumn evenings, culture nights and Mandarin tandems.",
      "cap.3h": "Business", "cap.3p": "Speakers, company visits in Heilbronn-Franken and a first contact for your internship.",
      "loc.campus": "TUM Campus Heilbronn", "loc.region": "Heilbronn-Franken",
      "lang.en": "English", "lang.enzh": "English & Mandarin",
      "ev.1t": "Chinese New Year night", "ev.2t": "Mid-Autumn evening", "ev.3t": "Culture nights", "ev.4t": "Mandarin tandems",
      "ev.5t": "Speaker series", "ev.6t": "Company visits", "ev.7t": "Career & internship network", "ev.8t": "East Asia Forum",
      "ev.2w": "Every autumn", "ev.3w": "Monthly from Apr 2027", "ev.4w": "Weekly", "ev.5w": "From Apr 2027", "ev.7w": "All year",
      "ev.1a": "Our first real evening: dumplings, red envelopes and lanterns, with a room full of people who share the same calendar — and everyone who wants to find out what that feels like.",
      "ev.2a": "Mooncakes, tea and the full moon — the quieter of the two big festivals, and the best excuse to meet the new semester.",
      "ev.3a": "Food, film, music — one region, one evening, no lecture required. Somebody cooks, somebody picks the film, everyone stays for the conversation.",
      "ev.4a": "Weekly, informal, free. One Mandarin speaker and one learner per pair, from absolute beginner to business conversation.",
      "ev.5a": "Managers and founders who actually work with China and East Asia: 20 to 30 minutes, then questions — and the conversation afterwards.",
      "ev.6a": "Heilbronn-Franken is full of mid-sized firms doing business with East Asia. Small groups, real premises, real questions.",
      "ev.7a": "CVs, applications, interviews — and the first contact that gets you there, through the companies and speakers we bring to campus.",
      "ev.8a": "Our flagship: companies, keynotes and networking in one room — the evening the whole first year builds towards.",
      "d.back": "Back"
    },
    de: {
      "hero.h1": "East Asia Business &amp; Culture Club – eine studentische Initiative in Gründung am TUM Campus Heilbronn",
      "hero.s1": "East Asia Club", "hero.s2": "Kultur ist das Herz", "hero.s3": "Business ist|die Brücke",
      "cap.1h": "Business &amp; Kultur", "cap.1p": "Eine studentische Initiative in Gründung am TUM Campus Heilbronn – sie verbindet Studierende mit China und Ostasien.",
      "cap.2h": "Kultur", "cap.2p": "Chinesisches Neujahr, Mittherbstabende, Kulturabende und Mandarin-Tandems.",
      "cap.3h": "Business", "cap.3p": "Vorträge, Firmenbesuche in Heilbronn-Franken und der erste Kontakt für dein Praktikum.",
      "bar.f1": "TUM Campus Heilbronn", "bar.f1s": "Hier treffen wir uns", "bar.f2s": "Abend zum chinesischen Neujahr",
      "bar.f3s": "Mitgliedschaft kostenlos", "bar.f4s": "Sprache der Website", "bar.rm": "Zum Fahrplan",
      "f.all": "Alle", "globe.hint": "Ziehen, um den Globus zu drehen",
      "f.head": "Bewerbung", "f.headp": "Mitglieder · 2026/27", "seal.hint": "Drück auf das Siegel",
      "cover.k": "Campus Heilbronn", "cover.down": "Weiter zur Club-Seite", "ft.team": "Team-Login",
      "menu.pages": "Auf dieser Seite", "menu.members": "Mitglieder", "menu.contact": "Kontakt", "menu.imp": "Impressum", "menu.priv": "Datenschutz",
      "tm.h": "Fünf Gründungsmitglieder, ein Team",
      "tm.lede": "Daniel, Linzhe Wu, Flynn, Zihao und Amelie bauen den Club gemeinsam auf. Das Gründungsteam ist komplett – neue Mitglieder und neue Ideen sind jederzeit willkommen.",
      "tm.n7": "Head of Operations", "tm.p7": "Neue Mitglieder einbinden, Räume buchen, Anmeldungen verwalten und Helfer koordinieren – für reibungslose Abläufe im Club.",
      "loc.campus": "TUM Campus Heilbronn", "loc.region": "Heilbronn-Franken",
      "lang.en": "Englisch", "lang.enzh": "Englisch &amp; Mandarin",
      "ev.1t": "Abend zum chinesischen Neujahr", "ev.2t": "Mittherbstabend", "ev.3t": "Kulturabende", "ev.4t": "Mandarin-Tandems",
      "ev.5t": "Vortragsreihe", "ev.6t": "Firmenbesuche", "ev.7t": "Karriere- &amp; Praktikums-Netzwerk", "ev.8t": "East Asia Forum",
      "ev.2w": "Jeden Herbst", "ev.3w": "Monatlich ab April 2027", "ev.4w": "Wöchentlich", "ev.5w": "Ab April 2027", "ev.7w": "Das ganze Jahr",
      "ev.1a": "Unser erster richtiger Abend: Jiaozi, rote Umschläge und Laternen, ein Raum voller Menschen mit demselben Kalender – und alle, die wissen wollen, wie sich das anfühlt.",
      "ev.2a": "Mondkuchen, Tee und Vollmond – das ruhigere der beiden großen Feste und der beste Anlass, das neue Semester kennenzulernen.",
      "ev.3a": "Essen, Film, Musik – eine Region, ein Abend, keine Vorlesung. Jemand kocht, jemand wählt den Film, und alle bleiben fürs Gespräch.",
      "ev.4a": "Wöchentlich, locker, kostenlos. Immer eine Person, die Mandarin spricht, und eine, die es lernt – vom absoluten Anfang bis zum Business-Gespräch.",
      "ev.5a": "Manager und Gründer, die wirklich mit China und Ostasien arbeiten: 20 bis 30 Minuten, dann Fragen – und das Gespräch danach.",
      "ev.6a": "Heilbronn-Franken ist voller Mittelständler mit Geschäft in Ostasien. Kleine Gruppen, echte Räume, echte Fragen.",
      "ev.7a": "Lebenslauf, Bewerbung, Vorstellungsgespräch – und der erste Kontakt, der dich dorthin bringt, über die Unternehmen und Gäste, die wir an den Campus holen.",
      "ev.8a": "Unser Flagship: Unternehmen, Keynotes und Networking in einem Raum – der Abend, auf den das ganze erste Jahr hinarbeitet.",
      "d.home": "Start", "d.when": "Wann", "d.where": "Wo", "d.lang": "Sprache", "d.by": "Organisiert von", "d.about": "Worum es geht",
      "d.free": "Kostenlos", "d.freep": "für alle am Campus", "d.cta": "Ich bin dabei",
      "d.note": "Termine sind geplant und werden nach der Gründung bestätigt.", "d.more": "Mehr vom Club", "d.back": "Zurück"
    },
    zh: {
      "hero.h1": "East Asia Business &amp; Culture Club——慕尼黑工业大学海尔布隆校区筹备中的学生社团",
      "hero.s1": "East Asia Club", "hero.s2": "文化是核心", "hero.s3": "商业是桥梁",
      "cap.1h": "商业与文化", "cap.1p": "慕尼黑工业大学海尔布隆校区筹备中的学生社团，把学生和中国及东亚连接起来。",
      "cap.2h": "文化", "cap.2p": "春节、中秋之夜、文化之夜和中文语伴。",
      "cap.3h": "商业", "cap.3p": "讲座、海尔布隆-弗兰肯地区企业参观，以及通往实习的第一个联系人。",
      "bar.f1": "TUM 海尔布隆校区", "bar.f1s": "我们在这里见面", "bar.f2s": "春节之夜",
      "bar.f3s": "会员免费", "bar.f4s": "网站语言", "bar.rm": "查看路线图",
      "f.all": "全部", "globe.hint": "拖动旋转地球",
      "f.head": "申请", "f.headp": "成员 · 2026/27", "seal.hint": "按下印章",
      "cover.k": "海尔布隆校区", "cover.down": "继续浏览社团页面", "ft.team": "团队登录",
      "menu.pages": "本页内容", "menu.members": "成员", "menu.contact": "联系我们", "menu.imp": "版本说明", "menu.priv": "隐私政策",
      "tm.h": "五位创始成员，<br>一个团队",
      "tm.lede": "Daniel、Linzhe Wu、Flynn、Zihao 和 Amelie 正在共同创办社团。创始团队已经组建完成——随时欢迎新成员和新想法。",
      "tm.n7": "运营负责人", "tm.p7": "欢迎新成员，预订场地，管理报名并协调志愿者，让社团运转顺畅。",
      "loc.campus": "TUM 海尔布隆校区", "loc.region": "海尔布隆-弗兰肯地区",
      "lang.en": "英语", "lang.enzh": "英语和中文",
      "ev.1t": "春节之夜", "ev.2t": "中秋之夜", "ev.3t": "文化之夜", "ev.4t": "中文语伴",
      "ev.5t": "讲座系列", "ev.6t": "企业参观", "ev.7t": "职业与实习交流", "ev.8t": "东亚论坛",
      "ev.2w": "每年秋天", "ev.3w": "2027年4月起每月一次", "ev.4w": "每周一次", "ev.5w": "2027年4月起", "ev.7w": "全年",
      "ev.1a": "我们第一个真正的晚会：饺子、红包和灯笼，满屋子过同一个节日的人——也欢迎所有想体验一下的人。",
      "ev.2a": "月饼、茶和满月——两大节日中更安静的一个，也是认识新学期同学的最好机会。",
      "ev.3a": "美食、电影、音乐——一个地区，一个晚上，不用上课。有人做饭，有人选电影，大家留下来聊天。",
      "ev.4a": "每周一次，轻松、免费。一位母语者搭配一位学习者，从零基础到商务对话。",
      "ev.5a": "真正与中国和东亚打交道的管理者和创业者：20到30分钟演讲，然后提问——以及之后的交流。",
      "ev.6a": "海尔布隆-弗兰肯地区有很多与东亚有业务往来的中型企业。小团体、真实场地、真实问题。",
      "ev.7a": "简历、申请、面试——以及通过我们请到校园的企业和讲者，帮你迈出第一步的人脉。",
      "ev.8a": "我们的旗舰活动：企业、主题演讲和交流汇聚一堂——整个第一年都在为这个晚上做准备。",
      "d.home": "首页", "d.when": "时间", "d.where": "地点", "d.lang": "语言", "d.by": "负责人", "d.about": "活动介绍",
      "d.free": "免费", "d.freep": "面向校区所有人", "d.cta": "我要报名",
      "d.note": "日期为计划时间，将在社团成立后确认。", "d.more": "更多活动", "d.back": "返回"
    }
  };
  ["de", "zh"].forEach(function (l) { I18N[l] = I18N[l] || {}; for (var k in TX[l]) I18N[l][k] = TX[l][k]; });

  /* Programme: each card opens the detail view */
  var EVENTS = [
    { id: "cny", pillar: "culture", img: "qingdao", pos: "72% 30%", t: "ev.1t", w: "rm.3w", l: "loc.campus", a: "ev.1a", by: "Zihao", role: "tm.n4", lang: "lang.en", flag: "rm.3f" },
    { id: "moon", pillar: "culture", img: "suzhou", pos: "62% 40%", t: "ev.2t", w: "ev.2w", l: "loc.campus", a: "ev.2a", by: "Zihao", role: "tm.n4", lang: "lang.en" },
    { id: "nights", pillar: "culture", img: "guilin", pos: "60% 50%", t: "ev.3t", w: "ev.3w", l: "loc.campus", a: "ev.3a", by: "Zihao", role: "tm.n4", lang: "lang.en" },
    { id: "tandem", pillar: "culture", img: "hangzhou", pos: "88% 50%", t: "ev.4t", w: "ev.4w", l: "loc.campus", a: "ev.4a", by: "Zihao", role: "tm.n4", lang: "lang.enzh" },
    { id: "speakers", pillar: "business", img: "guangzhou", pos: "80% 50%", t: "ev.5t", w: "ev.5w", l: "loc.campus", a: "ev.5a", by: "Daniel", role: "tm.n1", lang: "lang.en" },
    { id: "visits", pillar: "business", img: "heilbronn", pos: "55% 50%", t: "ev.6t", w: "rm.4w", l: "loc.region", a: "ev.6a", by: "Daniel", role: "tm.n1", lang: "lang.en" },
    { id: "career", pillar: "business", img: "shanghai", pos: "70% 40%", t: "ev.7t", w: "ev.7w", l: "loc.campus", a: "ev.7a", by: "Daniel", role: "tm.n1", lang: "lang.en" },
    { id: "forum", pillar: "business", img: "greatwall", pos: "70% 50%", t: "ev.8t", w: "rm.5w", l: "loc.campus", a: "ev.8a", by: "Daniel", role: "tm.n1", lang: "lang.en", flag: "rm.5f" }
  ];

  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = "en";
  var EN = {}, ENPH = {}, ENARIA = {};

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function easeIO(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function t(key) {
    if (lang !== "en" && I18N[lang] && I18N[lang][key] != null) return I18N[lang][key];
    if (TX.en[key] != null) return TX.en[key];
    if (EN_MSG[key] != null) return EN_MSG[key];
    return EN[key] != null ? EN[key] : key;
  }
  function plain(html) { var d = document.createElement("div"); d.innerHTML = html; return d.textContent; }

  /* =========================================================
     Language
     ========================================================= */
  var LANG_NAME = { en: "English", de: "Deutsch", zh: "中文" };
  function applyLang(next, silent) {
    lang = I18N[next] ? next : "en";
    root.lang = lang;
    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      el.innerHTML = lang === "en" ? (EN[k] != null ? EN[k] : t(k)) : t(k);
    });
    $$("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      el.placeholder = lang === "en" ? ENPH[k] : plain(t(k));
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", lang === "en" ? ENARIA[k] : plain(t(k)));
    });
    $$("[data-lang]").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("on", on);
      if (b.closest(".langs")) b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var ll = $("#langLabel"); if (ll) ll.textContent = LANG_NAME[lang];
    $$(".err").forEach(function (e) { e.textContent = ""; });
    var fm = $("#formMsg"); if (fm) fm.hidden = true;
    renderTitles();
    setCaption(cur, true);
    var thumbs = $$(".thumb");
    thumbs.forEach(function (b) { b.setAttribute("aria-label", plain(t(["hero.s1", "what.ch", "what.bh"][+b.getAttribute("data-slide")]))); });
    if (openEv) fillDetail(openEv);
    try { localStorage.setItem("eabcc-lang", lang); } catch (e) {}
    if (!silent) document.dispatchEvent(new CustomEvent("eabcc:lang", { detail: lang }));
  }
  function initI18n() {
    $$("[data-i18n]").forEach(function (el) { var k = el.getAttribute("data-i18n"); if (EN[k] == null) EN[k] = el.innerHTML; });
    $$("[data-i18n-ph]").forEach(function (el) { ENPH[el.getAttribute("data-i18n-ph")] = el.placeholder; });
    $$("[data-i18n-aria]").forEach(function (el) { ENARIA[el.getAttribute("data-i18n-aria")] = el.getAttribute("aria-label"); });
    for (var k in TX.en) if (EN[k] == null) EN[k] = TX.en[k];
    $$("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); closeMenu(); closePops(); });
    });
    var saved = null;
    try { saved = localStorage.getItem("eabcc-lang"); } catch (e) {}
    var q = /[?&]lang=(de|zh|en)\b/.exec(location.search);
    if (q) saved = q[1];
    applyLang(saved && I18N[saved] ? saved : "en", true);
  }

  /* =========================================================
     Cursor
     ========================================================= */
  function initCursor() {
    var c = $("#cursor");
    if (!c || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var HOV = "a, button, select, label, .card, .thumb, .fld, input[type=checkbox], [data-hover]";
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      root.classList.add("cur");
      c.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
      var el = e.target.closest ? e.target.closest(HOV) : null;
      c.classList.toggle("hov", !!el);
      c.classList.toggle("off", !!(e.target.closest && e.target.closest("input[type=text], input[type=email], textarea")));
    }, { passive: true });
    document.addEventListener("pointerdown", function () { c.classList.add("down"); });
    document.addEventListener("pointerup", function () { c.classList.remove("down"); });
    document.documentElement.addEventListener("mouseleave", function () { root.classList.remove("cur"); });
  }

  /* =========================================================
     Navigation + menu
     ========================================================= */
  var nav = $("#nav"), burger = $("#burger"), menu = $("#menu"), wideMenu = window.matchMedia("(min-width: 1121px)");
  function closeMenu() {
    if (!menu || menu.hidden) return;
    menu.hidden = true; burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("lock");
  }
  function initNav() {
    burger.addEventListener("click", function () {
      var open = menu.hidden;
      menu.hidden = !open; burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("lock", open && !wideMenu.matches);
      updateNav();
    });
    $$("#menu a").forEach(function (a) { a.addEventListener("click", closeMenu); });
    /* wide screens: a small panel that closes on Escape or on a click elsewhere */
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { closeMenu(); updateNav(); burger.focus(); } });
    document.addEventListener("click", function (e) {
      if (menu.hidden || !wideMenu.matches || menu.contains(e.target) || burger.contains(e.target)) return;
      closeMenu(); updateNav();
    });
    if (wideMenu.addEventListener) wideMenu.addEventListener("change", function () { if (!menu.hidden) document.body.classList.toggle("lock", !wideMenu.matches); });
    if ("IntersectionObserver" in window) {
      var map = {};
      $$("#navLinks a").forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
      var io = new IntersectionObserver(function (ens) {
        ens.forEach(function (en) {
          if (en.isIntersecting && map[en.target.id]) for (var k in map) map[k].classList.toggle("active", k === en.target.id);
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      $$("main section[id]").forEach(function (s) { io.observe(s); });
    }
    $("#homeLink").addEventListener("click", function (e) {
      if (openEv) { e.preventDefault(); closeDetail(); }
    });
  }
  function updateNav() {
    var solid = window.scrollY > window.innerHeight * .3 || !!openEv || (menu && !menu.hidden);
    nav.classList.toggle("solid", solid);
  }

  /* =========================================================
     Hero: slides, misty wipe, rail
     ========================================================= */
  var hero = $(".hero"), stack = $("#stack"), slides = $$(".slide"), mist = $("#mist");
  var bank = $("#cloudBank"), cloudTop = $("#cloudTop"), rail = $("#rail");
  var thumbs = $$(".thumb"), rings = $$(".ring"), conn = $(".conn"), cap = $(".cap");
  var cur = 0, busy = false, liveSince = performance.now(), auto = null, heroVisible = true;
  var ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  var AUTO_MS = 5200, WIPE_MS = 1250;

  function renderTitles() {
    $$(".gt").forEach(function (el) {
      var txt = plain(t(el.getAttribute("data-title"))), k = 0;
      el.classList.toggle("is-cjk", /[\u4e00-\u9fff]/.test(txt));
      el.innerHTML = txt.split("|").map(function (line) {
        var words = /[一-鿿]/.test(line) ? [line] : line.trim().split(/\s+/);
        return '<span class="ln">' + words.map(function (w) { return '<span class="w"><span style="--k:' + (k++) + '">' + w.replace(/&/g, "&amp;") + "</span></span>"; }).join(" ") + "</span>";
      }).join("");
    });
  }
  function photoOf(s) { return s.querySelector(".photo"); }

  function setCaption(n, instant) {
    if (!cap) return;
    var h = cap.querySelector(".cap-h"), p = cap.querySelector(".cap-p");
    h.setAttribute("data-i18n", "cap." + (n + 1) + "h");
    p.setAttribute("data-i18n", "cap." + (n + 1) + "p");
    h.innerHTML = t(h.getAttribute("data-i18n"));
    p.innerHTML = t(p.getAttribute("data-i18n"));
  }

  function layoutRail(n) {
    var W = window.innerWidth, H = hero.offsetHeight;
    var A = clamp(.113 * W, 96, 190), I = clamp(.054 * W, 46, 92), G = Math.max(8, .009 * W);
    var cx = .855 * W, y = 74 + .085 * H;
    if (W <= 640) { A = clamp(.25 * W, 84, 110); I = clamp(.12 * W, 42, 54); cx = W - 20 - A / 2; y = H * .2 + 40; }
    var order = [2, 1, 0], acx = cx, acy = 0;
    order.forEach(function (idx) {
      var b = thumbs.filter(function (el) { return +el.getAttribute("data-slide") === idx; })[0];
      var s = idx === n ? A : I;
      b.style.left = (cx - s / 2) + "px"; b.style.top = y + "px"; b.style.width = s + "px"; b.style.height = s + "px";
      b.classList.toggle("on", idx === n);
      b.setAttribute("aria-current", idx === n ? "true" : "false");
      if (idx === n) acy = y + s / 2;
      y += s + G;
    });
    var r1 = A / 2 + .05 * W, r2 = A / 2 + .108 * W;
    [r1, r2].forEach(function (r, i) {
      var el = rings[i];
      el.style.left = (acx - r) + "px"; el.style.top = (acy - r) + "px"; el.style.width = (2 * r) + "px"; el.style.height = (2 * r) + "px";
    });
    var cw = Math.max(40, .047 * W), cRight = acx - A / 2 - .008 * W;
    conn.style.width = cw + "px"; conn.style.left = (cRight - cw) + "px"; conn.style.top = (acy - 1.5) + "px";
    cap.style.left = (cRight - cw - 16) + "px"; cap.style.top = acy + "px";
  }

  function goTo(n, manual) {
    if (busy || n === cur) return;
    busy = true;
    var out = slides[cur], inc = slides[n];
    var outP = photoOf(out), incP = photoOf(inc);
    var outStart = getComputedStyle(outP).transform;
    inc.classList.add("in"); out.classList.remove("live"); out.classList.add("outgoing");
    layoutRail(n);
    conn.classList.remove("on"); cap.classList.remove("on");
    setTimeout(function () { setCaption(n); conn.classList.add("on"); cap.classList.add("on"); }, 650);
    if (manual) restartAuto();

    if (reduce) { finish(); return; }
    var W = window.innerWidth, mw = mist.offsetWidth, t0 = performance.now();
    function frame(now) {
      var tt = Math.min(1, (now - t0) / WIPE_MS), p = easeIO(tt);
      var a = p * 135 - 35, b = p * 135, m = (a + b) / 2;
      var mask = "linear-gradient(to left, #000 " + a + "%, rgba(0,0,0,.6) " + m + "%, transparent " + b + "%)";
      inc.style.webkitMaskImage = mask; inc.style.maskImage = mask;
      incP.style.transform = "translateX(" + ((1 - p) * 2) + "%) scale(" + (1.12 - .08 * p) + ")";
      outP.style.transform = "translateX(" + (-2 * p) + "%) scale(" + (1.04 + .05 * p) + ")";
      var edgeX = W * (1 - (b - 17.5) / 100);
      mist.style.transform = "translateX(" + (edgeX - mw / 2) + "px)";
      mist.style.opacity = (.95 * Math.sin(Math.PI * tt)).toFixed(3);
      if (tt < 1) requestAnimationFrame(frame); else finish();
    }
    requestAnimationFrame(frame);

    function finish() {
      inc.style.webkitMaskImage = ""; inc.style.maskImage = "";
      inc.classList.remove("in"); inc.classList.add("live");
      out.classList.remove("outgoing");
      outP.style.transform = ""; incP.style.transform = "translateX(0) scale(1.04)";
      mist.style.opacity = 0;
      cur = n; liveSince = performance.now(); busy = false; ptr.dirty = true;
      if (reduce) setCaption(n);
    }
    void outStart;
  }
  function restartAuto() {
    clearTimeout(auto);
    if (reduce) return;
    auto = setTimeout(function tick() {
      if (heroVisible && !openEv && !document.hidden && !busy) goTo((cur + 1) % slides.length);
      auto = setTimeout(tick, AUTO_MS + WIPE_MS);
    }, AUTO_MS);
  }

  function heroLoop(now) {
    var vh = window.innerHeight, sy = Math.max(0, -hero.getBoundingClientRect().top);
    if (sy < vh * 1.4) {
      stack.style.transform = "translate3d(0," + (.42 * sy) + "px,0)";
      bank.style.transform = "translate3d(0," + (-.38 * sy) + "px,0) scale(" + (1 + .35 * sy / vh) + ")";
      cloudTop.style.opacity = Math.min(1, sy / (.45 * vh)).toFixed(3);
      cloudTop.style.transform = "translate3d(0," + (-.25 * sy) + "px,0) scaleY(-1)";
      rail.style.transform = "translate3d(0," + (.2 * sy) + "px,0)";
      rail.style.opacity = Math.max(0, 1 - sy / (.5 * vh)).toFixed(3);
      if (!busy && !reduce) {
        // gentle pointer parallax that comes to rest, so the browser can repaint the photo sharp
        var dx = ptr.x - ptr.sx, dy = ptr.y - ptr.sy;
        if (Math.abs(dx) > .002 || Math.abs(dy) > .002 || ptr.dirty) {
          ptr.sx += dx * .06; ptr.sy += dy * .06; ptr.dirty = false;
          var ph = photoOf(slides[cur]), W = window.innerWidth, H = hero.offsetHeight;
          ph.style.transform = "translate(" + Math.round(ptr.sx * .006 * W) + "px," + Math.round(ptr.sy * .005 * H) + "px) scale(1.04)";
        }
      }
    }
    requestAnimationFrame(heroLoop);
  }

  function initHero() {
    renderTitles();
    slides[0].classList.add("live");
    layoutRail(0);
    setCaption(0);
    thumbs.forEach(function (b) {
      b.addEventListener("click", function () { goTo(+b.getAttribute("data-slide"), true); });
    });
    window.addEventListener("pointermove", function (e) {
      ptr.x = (e.clientX / window.innerWidth - .5) * 2; ptr.y = (e.clientY / window.innerHeight - .5) * 2;
    }, { passive: true });
    var rT;
    window.addEventListener("resize", function () { clearTimeout(rT); rT = setTimeout(function () { layoutRail(cur); }, 80); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; }, { threshold: .15 }).observe(hero);
    }

    /* Intro: once, when the hero first comes into view */
    var titles = $$(".gt"), introDone = false;
    var intro = function () {
    if (introDone) return; introDone = true;
    if (reduce) {
      titles.forEach(function (g) { g.classList.add("instant"); });
      thumbs.forEach(function (b) { b.classList.add("shown"); });
      rail.classList.add("ready"); $("#bar").classList.add("shown");
      conn.classList.add("on"); cap.classList.add("on");
    } else {
      setTimeout(function () { titles.forEach(function (g) { g.classList.add("up"); }); }, 250);
      [0, 1, 2].forEach(function (i) {
        var b = thumbs[2 - i];
        setTimeout(function () { b.classList.add("intro", "shown"); setTimeout(function () { b.classList.remove("intro"); }, 950); }, 350 + i * 140);
      });
      setTimeout(function () { rail.classList.add("ready"); }, 380);
      setTimeout(function () { $("#bar").classList.add("shown"); }, 450);
      setTimeout(function () { conn.classList.add("on"); cap.classList.add("on"); }, 900);
      restartAuto();
    }
    };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); intro(); } }, { threshold: .3 });
      io.observe(hero);
    } else intro();
    requestAnimationFrame(heroLoop);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) liveSince = performance.now() - 4000; });
  }

  /* =========================================================
     Info bar (popovers, scroll links)
     ========================================================= */
  var bar = $("#bar");
  function closePops() {
    $$(".pop", bar).forEach(function (p) { p.hidden = true; });
    $$("[data-pop]", bar).forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
  }
  function scrollToSel(sel) {
    var el = $(sel); if (!el) return;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  function initBar() {
    var flds = $$(".fld", bar);
    flds.forEach(function (f) {
      f.addEventListener("click", function (e) {
        e.stopPropagation();
        flds.forEach(function (o) { o.classList.toggle("is-on", o === f); });
        var pop = f.getAttribute("data-pop");
        if (pop) {
          var p = document.getElementById(pop), open = p.hidden;
          closePops();
          if (open) {
            p.hidden = false; f.setAttribute("aria-expanded", "true");
            if (pop === "popLang") { var fr = f.getBoundingClientRect(), br = bar.getBoundingClientRect(); p.style.right = Math.max(0, br.right - fr.right) + "px"; }
            else { var fr2 = f.getBoundingClientRect(), br2 = bar.getBoundingClientRect(); if (window.innerWidth > 640) p.style.left = (fr2.left - br2.left) + "px"; }
          }
        } else {
          closePops();
          scrollToSel(f.getAttribute("data-go"));
        }
      });
    });
    $$(".pop", bar).forEach(function (p) { p.addEventListener("click", function (e) { e.stopPropagation(); }); });
    $$(".pop-link", bar).forEach(function (a) { a.addEventListener("click", function () { closePops(); }); });
    document.addEventListener("click", closePops);
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      closePops(); closeMenu();
      if (openEv) closeDetail();
    });
  }

  /* =========================================================
     Programme cards + filter + reveal
     ========================================================= */
  var PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/></svg>';
  function cardHTML(ev, d) {
    return '<button type="button" class="card rv" data-id="' + ev.id + '" data-pillar="' + ev.pillar + '" style="--d:' + (d || 0) + 'ms">' +
      '<img class="cimg" src="assets/img/' + ev.img + '-900.webp" srcset="assets/img/' + ev.img + '-900.webp 900w, assets/img/' + ev.img + '-1600.webp 1600w" sizes="(max-width: 1000px) 50vw, 25vw" alt="" loading="lazy" decoding="async" style="object-position:' + ev.pos + '">' +
      '<span class="price" data-i18n="' + ev.w + '">' + t(ev.w) + "</span>" +
      '<span class="pz-chip cjk" aria-hidden="true">' + (ev.pillar === "culture" ? "文" : "商") + "</span>" +
      '<span class="cbody"><span class="cname" data-i18n="' + ev.t + '">' + t(ev.t) + "</span>" +
      '<span class="cmeta">' + PIN + '<span data-i18n="' + ev.l + '">' + t(ev.l) + "</span></span>" +
      (ev.flag ? '<span class="flag-mini" data-i18n="' + ev.flag + '">' + t(ev.flag) + "</span>" : "") +
      "</span></button>";
  }
  function byId(id) { return EVENTS.filter(function (e) { return e.id === id; })[0]; }
  var revealIO = null;
  function observeReveal(scope) {
    var els = $$(".rv:not(.seen)", scope);
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("seen"); }); return; }
    if (!revealIO) revealIO = new IntersectionObserver(function (ens) {
      ens.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("seen"); revealIO.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    els.forEach(function (e) { revealIO.observe(e); });
  }
  function initCards() {
    var box = $("#cards");
    box.innerHTML = EVENTS.map(function (ev, i) { return cardHTML(ev, (i % 4) * 90); }).join("");
    box.addEventListener("click", function (e) {
      var c = e.target.closest(".card"); if (c) openDetail(byId(c.getAttribute("data-id")), c);
    });
    $$(".filters .chip").forEach(function (ch) {
      ch.addEventListener("click", function () {
        var f = ch.getAttribute("data-filter");
        $$(".filters .chip").forEach(function (o) { var on = o === ch; o.classList.toggle("on", on); o.setAttribute("aria-pressed", on ? "true" : "false"); });
        var cards = $$(".card", box);
        cards.forEach(function (c) { c.style.opacity = "0"; c.style.transform = "translateY(10px) scale(.98)"; });
        setTimeout(function () {
          var k = 0;
          cards.forEach(function (c) {
            var show = f === "all" || c.getAttribute("data-pillar") === f;
            c.classList.toggle("hide", !show);
            c.classList.add("seen");
            if (show) {
              var d = (k++ % 4) * 60;
              setTimeout(function () { c.style.opacity = ""; c.style.transform = ""; }, 30 + d);
            }
          });
        }, reduce ? 0 : 200);
      });
    });
    /* team "apply" buttons preselect the role */
    $$("[data-role]").forEach(function (a) {
      a.addEventListener("click", function () { var s = $("#f-role"); if (s) s.value = a.getAttribute("data-role").replace(/&amp;/g, "&"); });
    });
  }

  /* =========================================================
     Detail view with shared-element flight
     ========================================================= */
  var detail = $("#detail"), openEv = null, lastCard = null;
  function fillDetail(ev) {
    $("#dTitle").innerHTML = t(ev.t);
    $("#dCrumb").innerHTML = t(ev.t);
    $("#dPillar").innerHTML = t(ev.pillar === "culture" ? "what.ch" : "what.bh");
    $("#dKicker").innerHTML = t(ev.pillar === "culture" ? "what.ck" : "what.bk") + " · " + t(ev.pillar === "culture" ? "what.ch" : "what.bh");
    $("#dWhen").innerHTML = t(ev.w);
    $("#dWhere").innerHTML = t(ev.l);
    $("#dLang").innerHTML = t(ev.lang);
    $("#dBy").textContent = ev.by;
    $("#dIni").textContent = ev.by.charAt(0);
    $("#dRole").innerHTML = t(ev.role);
    $("#dAbout").innerHTML = t(ev.a);
    var more = EVENTS.filter(function (e) { return e.id !== ev.id && e.pillar === ev.pillar; }).slice(0, 3);
    $("#dMore").innerHTML = more.map(function (e) { return cardHTML(e, 0); }).join("");
    $$("#dMore .card").forEach(function (c) { c.classList.add("seen"); });
    var hd = $("#dHead"); $("#dBand").style.height = (hd.offsetTop + hd.offsetHeight + 120) + "px";
  }
  function openDetail(ev, fromEl) {
    if (!ev) return;
    var from = fromEl.getBoundingClientRect();
    var already = !!openEv;
    openEv = ev; lastCard = already ? lastCard : fromEl;
    fillDetail(ev);
    var main = $("#dMain"), img = $("#dImg");
    main.classList.remove("landed");
    main.style.background = "url(assets/img/" + ev.img + "-900.webp) " + ev.pos + " / cover no-repeat";
    img.style.objectPosition = ev.pos;
    img.onload = null; img.removeAttribute("src");
    detail.hidden = false;
    detail.scrollTop = 0;
    fillDetail(ev);
    document.body.classList.add("lock");
    $$(".d-rv", detail).forEach(function (el, i) { el.style.setProperty("--k", i); });
    if (!already) { detail.classList.remove("open"); void detail.offsetWidth; }
    requestAnimationFrame(function () { detail.classList.add("open"); });
    updateNav();
    closePops();

    var land = function () {
      main.classList.add("landed");
      img.src = "assets/img/" + ev.img + "-1600.webp";
    };
    if (reduce) { land(); $("#dClose").focus({ preventScroll: true }); return; }
    var to = main.getBoundingClientRect();
    var fl = document.createElement("div");
    fl.className = "flight";
    var cimg = fromEl.querySelector(".cimg"), flySrc = (cimg && cimg.currentSrc) || ("assets/img/" + ev.img + "-900.webp");
    fl.innerHTML = '<img src="' + flySrc + '" alt="" style="object-position:' + ev.pos + '">';
    document.body.appendChild(fl);
    var anim = fl.animate([
      { left: from.left + "px", top: from.top + "px", width: from.width + "px", height: from.height + "px", borderRadius: "12px" },
      { left: to.left + "px", top: to.top + "px", width: to.width + "px", height: to.height + "px", borderRadius: "10px" }
    ], { duration: 900, easing: "cubic-bezier(.65,0,.35,1)", fill: "forwards" });
    anim.onfinish = function () { land(); requestAnimationFrame(function () { fl.remove(); }); };
    $("#dClose").focus({ preventScroll: true });
  }
  function closeDetail(after) {
    if (!openEv) return;
    openEv = null;
    detail.classList.remove("open");
    setTimeout(function () {
      detail.hidden = true;
      document.body.classList.remove("lock");
      updateNav();
      if (typeof after === "function") after();
      else if (lastCard) lastCard.focus({ preventScroll: true });
    }, reduce ? 0 : 550);
  }
  function initDetail() {
    $("#dClose").addEventListener("click", function () { closeDetail(); });
    $("#dHome").addEventListener("click", function () { closeDetail(); });
    $("#dMore").addEventListener("click", function (e) {
      var c = e.target.closest(".card"); if (c) openDetail(byId(c.getAttribute("data-id")), c);
    });
    $("#dJoin").addEventListener("click", function () {
      closeDetail(function () {
        var s = $("#f-role"); if (s && !s.value) s.value = "Member";
        scrollToSel("#join");
        setTimeout(function () { var n = $("#f-name"); if (n) n.focus({ preventScroll: true }); }, reduce ? 0 : 700);
      });
    });
    detail.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var f = $$("button, a[href], input, select, textarea", detail).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
  }

  /* =========================================================
     Counters, timeline, scroll
     ========================================================= */
  function initCounters() {
    if (!("IntersectionObserver" in window) || reduce) return;
    var io = new IntersectionObserver(function (ens) {
      ens.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, to = parseInt(el.getAttribute("data-count"), 10) || 0;
        if (to < 2) return;
        var pre = el.getAttribute("data-prefix") || "", suf = el.getAttribute("data-suffix") || "", s = null;
        var step = function (ts) {
          if (s === null) s = ts;
          var p = Math.min(1, (ts - s) / 1400), e = 1 - Math.pow(1 - p, 3);
          el.textContent = pre + Math.round(to * e) + suf;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: .6 });
    $$("[data-count]").forEach(function (el) { io.observe(el); });
  }
  function initTimeline() {
    var tl = $("#timeline");
    $$(".tl-item", tl).forEach(function (li, i) { li.style.setProperty("--k", i); });
    if (reduce || !("IntersectionObserver" in window)) { tl.classList.add("seen"); return; }
    var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { tl.classList.add("seen"); io.disconnect(); } }, { threshold: .25 });
    io.observe(tl);
  }

  /* =========================================================
     Join form (logic kept from the previous version)
     ========================================================= */
  function initForm() {
    var form = $("#joinForm");
    if (!form) return;
    var fields = [
      { id: "f-name", err: "e-name", type: "text" }, { id: "f-email", err: "e-email", type: "email" },
      { id: "f-program", err: "e-program", type: "text" }, { id: "f-semester", err: "e-semester", type: "select" },
      { id: "f-role", err: "e-role", type: "select" }, { id: "f-consent", err: "e-consent", type: "check" }
    ];
    var msg = $("#formMsg"), msgText = $("#formMsgText"), summary = $("#formSummary"), copyBtn = $("#copyBtn"), mailBtn = $("#mailBtn"), submit = $("#f-submit");
    function check(f) {
      var el = document.getElementById(f.id), e = "";
      if (f.type === "check") { if (!el.checked) e = t("err.consent"); }
      else if (f.type === "select") { if (!el.value) e = t("err.choose"); }
      else if (!el.value.trim()) e = t("err.required");
      else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())) e = t("err.email");
      document.getElementById(f.err).textContent = e;
      el.classList.toggle("invalid", !!e);
      el.setAttribute("aria-invalid", e ? "true" : "false");
      return !e;
    }
    fields.forEach(function (f) {
      var el = document.getElementById(f.id);
      el.setAttribute("aria-describedby", f.err);
      el.addEventListener(f.type === "text" || f.type === "email" ? "input" : "change", function () {
        document.getElementById(f.err).textContent = ""; el.classList.remove("invalid"); el.removeAttribute("aria-invalid");
      });
    });
    function textOf(sel) { var o = sel.options[sel.selectedIndex]; return o ? o.textContent : ""; }
    function buildSummary() {
      return ["Application — East Asia Business & Culture Club",
        "Name: " + $("#f-name").value.trim(), "Email: " + $("#f-email").value.trim(),
        "Study programme: " + $("#f-program").value.trim(), "Semester: " + textOf($("#f-semester")),
        "Role: " + textOf($("#f-role")), "Message: " + ($("#f-message").value.trim() || "—")].join("\n");
    }
    function show(key, withSummary) {
      msg.hidden = false; msg.classList.toggle("ok", key === "msg.sent");
      msgText.textContent = plain(t(key));
      summary.hidden = !withSummary; copyBtn.hidden = !withSummary; mailBtn.hidden = !withSummary;
      if (withSummary) {
        var body = buildSummary();
        summary.textContent = body;
        copyBtn.textContent = plain(t("f.copy")); mailBtn.textContent = plain(t("f.mail"));
        mailBtn.href = "mailto:" + CLUB_EMAIL + "?subject=" + encodeURIComponent("Application – East Asia Business & Culture Club") + "&body=" + encodeURIComponent(body);
      }
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var ok = true, first = null;
      fields.forEach(function (f) { if (!check(f)) { ok = false; if (!first) first = document.getElementById(f.id); } });
      if (!ok) { first.focus(); return; }
      if (!FORM_ENDPOINT) { show("msg.preview", true); return; }
      if ($("#f-gotcha").value) return;
      $("#f-lang").value = lang;
      var label = submit.innerHTML;
      submit.disabled = true; submit.textContent = plain(t("f.sending")); msg.hidden = true;
      fetch(FORM_ENDPOINT, { method: "POST", body: new FormData(form), headers: { "Accept": "application/json" } })
        .then(function (r) {
          if (r.ok) {
            show("msg.sent", false); form.reset();
            document.dispatchEvent(new CustomEvent("eabcc:stamp"));
            return;
          }
          return r.json().catch(function () { return {}; }).then(function (body) {
            var errs = (body && body.errors) || [];
            if (errs.some(function (e) { return e.field === "email"; })) {
              $("#e-email").textContent = t("err.email"); $("#f-email").classList.add("invalid"); $("#f-email").focus();
            } else show("msg.fail", true);
          });
        })
        .catch(function () { show("msg.fail", true); })
        .then(function () { submit.disabled = false; submit.innerHTML = label; });
    });
    copyBtn.addEventListener("click", function () {
      var txt = summary.textContent;
      var done = function () { copyBtn.textContent = plain(t("f.copied")); setTimeout(function () { copyBtn.textContent = plain(t("f.copy")); }, 1800); };
      var fallback = function () { var r = document.createRange(); r.selectNodeContents(summary); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); };
      try { navigator.clipboard.writeText(txt).then(done, fallback); } catch (e) { fallback(); }
    });
  }

  /* ---- Boot ---- */
  $$("[data-i18n]").forEach(function (el) { var k = el.getAttribute("data-i18n"); if (EN[k] == null) EN[k] = el.innerHTML; });
  initCards();
  initI18n();
  initCursor();
  initNav();
  initHero();
  initBar();
  initDetail();
  initCounters();
  initTimeline();
  initForm();
  observeReveal(document);
  $$(".counters .counter, .who-grid .who, .seats .seat, .offers .offer").forEach(function (el, i, arr) {
    var col = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty("--d", (col % 3) * 90 + "ms");
  });
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();
})();
