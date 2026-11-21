# East Asia Business & Culture Club – Website (Version 13)

Neue Fassung auf Basis der Original-Website (Version 12). Aufbau und Bewegungen orientieren sich an der „Krung Travel“-Vorlage, angepasst auf den Club. Texte, Übersetzungen, Formular und Rechtstexte stammen aus dem Original. Japan kommt nirgends vor; Taiwan ist auf dem Globus in derselben Farbe wie China markiert.

## Starten

Die 3D-Szenen laden als JavaScript-Module. Diese funktionieren nicht beim Öffnen per Doppelklick (`file://`). Deshalb die Seite über einen kleinen lokalen Server starten:

    python -m http.server 8000

Dann http://localhost:8000 öffnen. Die Website liegt direkt im Hauptordner dieses Repositorys und wird über GitHub Pages (Branch `main`, Ordner `/`) ausgeliefert. Jede Änderung auf `main` ist nach ein bis zwei Minuten online.

## Was auf der Seite passiert

- **Hero:** drei Stadtfotos (Shanghai, Peking, Chongqing) mit riesigen Titeln und einem Nebel-Wisch-Übergang von rechts nach links. Dazu runde Vorschaubilder auf Ringen und eine Wolkendecke, die beim Scrollen aufsteigt. Die Wolkentextur ist selbst berechnet, es ist kein fremdes Bild.
- **Infoleiste:** Ort, Termin des Neujahrsabends (öffnet den Fahrplan), „Offen für alle“ und die Sprachwahl.
- **Was wir machen:** acht Programmkarten mit Filter Kultur/Business. Ein Klick lässt das Foto in die Detailansicht fliegen.
- **3D (Three.js, lokal eingebunden):**
  - Globus mit Bögen von Heilbronn nach Peking, Shanghai, Guangzhou, Taipei, Seoul, Hanoi, Kuala Lumpur und Singapur; lässt sich drehen. Golden markiert sind die Herkunftsländer der Gründer: China (mit Taiwan) und Vietnam. Deutschland ist rot, die übrigen Ziele haben nur Bögen. Ziele ändern: Liste `CITIES` oben in `assets/js/scenes.js`.
  - Zwei Seidenlaternen an einer Goldschnur über dem Fahrplan; sie pendeln beim Scrollen und bei Mausbewegung.
  - Jade-Siegel auf dem Bewerbungsblatt; es stempelt „东亚“ beim Anklicken und nach erfolgreichem Absenden.
- **Sprachen:** EN steht in `index.html`, DE und 中文 in `assets/js/i18n.js` (Originaltexte) und im Block `TX` in `assets/js/main.js` (neue Texte).

## Dateien

- `index.html` – Inhalt und Aufbau, englische Texte
- `assets/css/style.css` – Gestaltung und alle Bildschirmbreiten
- `assets/js/main.js` – Hero, Infoleiste, Karten, Detailansicht, Sprachen, Formular
- `assets/js/i18n.js` – deutsche und chinesische Texte der bisherigen Seite
- `assets/js/scenes.js` – die drei 3D-Szenen
- `assets/js/vendor/` – Three.js 0.170.0 (lokal, keine externen Server)
- `assets/data/land.json` – Landpunkte für den Globus (aus Natural Earth / world-atlas)
- `assets/img/` – Fotos, Wolken, Logos. Die Fotos sind per KI (ESRGAN) auf doppelte Auflösung hochgerechnet und liegen als WebP vor: `-2x` (Hero auf Retina), `-2000` (Hero), `-1600` (Detailansicht, Vorschaubilder, große Karten), `-900` (Karten). Für Shanghai, Peking und Chongqing liegen zusätzlich JPEGs als Rückfall für alte Browser bei.

## Hinweise

- **Formular:** sendet weiterhin an den Formspree-Endpunkt `xbggjwey`. Echte Einsendungen kommen dort an.
- **Foto „Heilbronn at night“** (Karte „Firmenbesuche“): Hagen + Tine Graf, CC BY 2.0, Wikimedia Commons. Der Nachweis steht im Footer.
- **Termine** auf den Karten sind aus dem Fahrplan abgeleitet und als „geplant“ gekennzeichnet. Die Angaben „Jeden Herbst“ (Mittherbstfest) und „Monatlich ab April 2027“ (Kulturabende) bitte prüfen.
- **Schriften** sind lokal eingebunden, es gibt keine Google-Fonts-Abfragen (Datenschutz).

## Team-Bereich (`team/`)

Login für Teammitglieder mit persönlichem Terminal (eigene Aufgaben, Kalender, eigenes Team) und fünf Department-Seiten:

- **Partnerships:** Akquise-CRM mit Pipeline (Angeschrieben → Geantwortet → Termin → Partner, per Ziehen oder Knopf), Suche und Branchenfilter, Partnerliste (hinzufügen/entfernen, Firma + E-Mail), Mail-Vorlagen mit Platzhaltern `{{company}}` `{{contact}}` `{{event}}` `{{sender}}`, Erinnerungen zum Nachfassen, Kennzahlen (Antwortquote je Branche), Event-Planung mit beteiligten Partnern.
- **Marketing:** Content-Plan (Idee → Entwurf → Geplant → Veröffentlicht) und welche Events noch beworben werden müssen.
- **Events:** Event-Boxen über das Plus-Feld (Name, Zeitraum, Ort, Beschreibung, Organisatoren, Mitarbeitende, erwartete Teilnehmer), Rückblick auf absolvierte Events mit Teilnehmerzahlen.
- **Finance:** Einnahmen, Ausgaben, Kontostand, Kosten nach Kategorie, Einkaufsliste mit Preisen (lässt sich als Ausgabe buchen), Investoren und Spenden mit Person bzw. Unternehmen.
- **Operations:** geplante Events mit Zeitraum, erwarteten Teilnehmern, Helfern und offenen Aufgaben, dazu eine Aufgabentafel.

Jedes Department hat zusätzlich eine eigene Aufgabentafel. Über den Knopf mit Sonne bzw. Mond wechselt man zwischen hellem Modus (Beige, Marineblau, Serifen-Überschriften) und dunklem Modus; ohne eigene Wahl folgt die Seite der Systemeinstellung. Gründer sehen alles und verwalten unter „Team verwalten“ Rollen und Departments.

### Demo-Modus (Standard)

Ist `team/config.js` leer, läuft der Bereich im Demo-Modus: Die Daten liegen nur im eigenen Browser, vorbelegt sind nur die fünf Gründer und drei Mail-Vorlagen. Man wählt beim Login eine Person aus. **Es gibt keinen echten Zugriffsschutz** – nur zum Ausprobieren.

### Live schalten mit Supabase (kostenloser Tarif)

GitHub Pages liefert nur statische Dateien aus. Login und gemeinsame Daten laufen deshalb über Supabase. Die Rechte prüft dort die Datenbank selbst (Row Level Security), nicht die Website.

1. Auf supabase.com ein Projekt anlegen, Region am besten in der EU (Frankfurt).
2. Im SQL-Editor den Inhalt von `team/supabase-setup.sql` einfügen und ausführen.
3. Unter Authentication die Selbstregistrierung ausschalten, damit nur eingeladene Personen Konten bekommen.
4. Unter Authentication → Users für jedes Teammitglied ein Konto anlegen (E-Mail + Passwort oder Einladung).
5. Die fünf Gründer einträgt `supabase/founders.sql` (E-Mail-Adressen ersetzen, ausführen; die Tabelle am Ende muss alle fünf zeigen). Spätere Mitglieder einzeln eintragen, zum Beispiel:

       insert into public.members (id, name, email, title, role, departments)
       select id, 'Flynn', email, 'Head of Finance', 'founder', '{finance}'
       from auth.users where email = 'flynn@…';

   Gründer bekommen `role = 'founder'`, alle anderen `'member'` und ihre Departments, z. B. `'{events}'` oder `'{marketing,events}'`.
6. In den Projekteinstellungen unter API die Projekt-URL und den öffentlichen „anon“-Schlüssel kopieren und in `team/config.js` eintragen. Der anon-Schlüssel darf öffentlich sein; geschützt werden die Daten durch die Regeln aus Schritt 2.
7. Website wie gewohnt hochladen und `…/team/` aufrufen.
8. Sobald die Website ihre feste Adresse hat: Authentication → URL Configuration → Site URL auf diese Adresse setzen und `…/team/` unter Redirect URLs eintragen. Erst dann führen die Links aus „Passwort vergessen“ zurück zur Seite.

**Stand:** Projekt `oarbxpbdpdvkterxsnbe` (Frankfurt) ist angelegt, Setup-SQL ausgeführt, Selbstregistrierung aus, Schlüssel in `config.js` eingetragen. Der Team-Bereich läuft damit live, nicht mehr im Demo-Modus.

**Passwörter:** Jedes Mitglied ändert sein Startpasswort im Team-Bereich unter „Passwort ändern“. „Passwort vergessen“ schickt einen Link per Mail. Der eingebaute Mailversand von Supabase stellt aber nur an Mitglieder des Supabase-Teams zu und nur wenige Mails pro Stunde. Für alle anderen unter Project Settings → Authentication → SMTP einen eigenen Mailserver eintragen (z. B. das Club-Postfach) oder das Passwort als Gründer im SQL-Editor neu setzen:

       update auth.users set encrypted_password = crypt('NEUES-PASSWORT', gen_salt('bf'))
       where email = 'person@…';

**Kostenloser Tarif:** Ohne Login über 7 Tage pausiert Supabase das Projekt. Die Daten bleiben erhalten; im Dashboard mit „Restore“ wieder starten. Automatische Backups gibt es im kostenlosen Tarif nicht.

**Datenschutz:** Die Datenschutzerklärung nennt Supabase jetzt als Auftragsverarbeiter (Abschnitt 5). Den Auftragsverarbeitungsvertrag (DPA) von Supabase müsst ihr noch abschließen (Dashboard → Organization → Legal Documents). Die Texte sind keine Rechtsberatung.

Geprüft: Die Zugriffsregeln wurden auf PostgreSQL 16 mit 53 Fällen getestet (u. a. kein Zugriff auf fremde Departments, keine Selbstbeförderung zum Gründer, nichts sichtbar ohne Teamzuordnung oder ohne Login). Die Claude-Vorschau sperrt Verbindungen zu Supabase (Content Security Policy); der Login funktioniert nur auf der echten Website. Gegen das echte Projekt geprüft: Tabellen vorhanden, anonymer Zugriff abgewiesen, Selbstregistrierung aus, falsche Anmeldung wird gemeldet. Anmelden, Passwort ändern und der Link aus „Passwort vergessen“ wurden mit nachgestellten Server-Antworten getestet; eine echte Anmeldung steht noch aus. `supabase/founders.sql` wurde auf PostgreSQL 16 getestet (`tools/founders-test.js`).
