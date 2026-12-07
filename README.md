# 📚 Lernseite

Eigene Lern-Website mit Erklärungen, interaktiven Bildern, Karteikarten, Quiz und Probe-Simulation.

## Starten

- **Online / Handy:** https://leocrime271-create.github.io/lernseite/
  iPhone: Link in **Safari** öffnen → **Teilen** (□↑) → **„Zum Home-Bildschirm“**. Danach startet sie wie eine App und funktioniert auch **offline**.
- **Am PC:** `index.html` doppelklicken – läuft direkt im Browser, ohne Internet und ohne Installation.
- **Updates:** Änderungen mit `git commit` + `git push` hochladen (vorher in `index.html` die `?v=`-Nummer und in `sw.js` die `CACHE`-Nummer erhöhen). Das Handy holt die neue Version beim übernächsten Öffnen.
- Der Lernstand (gelesene Kapitel, Karteikarten, Quiz-Ergebnisse) und eigene Themen werden **im Browser** gespeichert.

## Was drin ist

| Bereich | Funktion |
|---|---|
| 📖 Erklärung | Kapitel mit Bildern, Merke-Kästen, interaktiven Werkzeugen. „Alles auf einer Seite“ zum Drucken / als PDF |
| 🃏 Karteikarten | Lernkartei mit 4 Fächern (neu → unsicher → fast → sicher), Tasten: Leertaste = umdrehen, 1 = nicht gewusst, 2 = gewusst |
| ❓ Quiz | 6 Fragetypen, sofortige Rückmeldung mit Erklärung, „Meine Fehler üben“ |
| 📝 Probe-Check | Probe-Simulation mit Zeitlimit und ungefährer Note + Checkliste „Das muss ich können“ |

## Neue Themen hinzufügen

**Weg 1 – ohne Code:** Auf der Startseite „➕ Neues Thema hinzufügen“. Kapitel, Karteikarten, Fragen und Checkliste eintragen, speichern. Mit „Export“ als Datei sichern oder weitergeben, mit „Importieren“ wieder laden.

**Weg 2 – als Code-Datei** (mehr Möglichkeiten: HTML, Tabellen, SVG-Bilder, Werkzeuge):
1. `themen/_vorlage.js` kopieren, z. B. nach `themen/mein-thema.js`
2. Ausfüllen
3. In `index.html` eine Zeile ergänzen: `<script src="themen/mein-thema.js"></script>`

**Weg 3 – Claude fragen:** „Mach mir für die Lernseite ein Thema über …“ – Claude legt die Datei an.

## Ordner

```
index.html            Startseite
css/style.css         Aussehen (Hell/Dunkel)
js/app.js             Kern: Themen, Speicher, Seiten
js/quiz.js            Quiz, Probe-Simulation, Karteikarten
js/editor.js          Editor für eigene Themen
js/chemie-daten.js    Periodensystem, Atommodell, Salz-Baukasten, Bindungsfinder
js/chemie-bilder.js   Animationen: Elektronenübergang, Metallgitter, Ionengitter, Leitfähigkeit, Moleküle
themen/               Ein Thema = eine oder mehrere .js-Dateien
```

## Interaktive Werkzeuge für Code-Themen

In ein Kapitel einfach einfügen:

| Code | Zeigt |
|---|---|
| `<div data-widget="pse"></div>` | Interaktives Periodensystem |
| `<div data-widget="atom" data-el="Na" data-labels="1"></div>` | Schalenmodell eines Elements |
| `<div data-widget="lewispunkte"></div>` | Elektronenschreibweise 2. und 3. Periode |
| `<div data-widget="bindungsfinder"></div>` | Welche Bindung entsteht? |
| `<div data-widget="transfer" data-paar="Mg,O"></div>` | Animation Elektronenübergang |
| `<div data-widget="metallgitter"></div>` | Metallbindung mit Strom und Hammer |
| `<div data-widget="ionengitter"></div>` | NaCl-Gitter in 3D |
| `<div data-widget="sproede"></div>` | Warum Salze zerbrechen |
| `<div data-widget="leitfaehigkeit"></div>` | Leitfähigkeits-Versuch |
| `<div data-widget="salzrechner"></div>` | Salz-Baukasten (Formel + Name) |
| `<div data-widget="molekuele" data-start="H2O"></div>` | Valenzstrichformeln |
| `<div data-widget="h2bildung"></div>` | Animation H₂-Bildung |
