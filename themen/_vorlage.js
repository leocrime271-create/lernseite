/*
  VORLAGE für ein neues Thema als Code-Datei
  ------------------------------------------
  1. Diese Datei kopieren und umbenennen, z. B. themen/gpg-weimarer-republik.js
  2. Unten alles ausfüllen (eine eindeutige id ohne Leerzeichen wählen!)
  3. In index.html unter den anderen Themen eine Zeile ergänzen:
       <script src="themen/gpg-weimarer-republik.js"></script>
  4. Seite neu laden – fertig.

  Tipp: Einfacher geht es ohne Code über „➕ Neues Thema“ auf der Startseite.
  Code-Themen können aber mehr: beliebiges HTML, Tabellen, SVG-Bilder und Werkzeuge
  wie <div data-widget="pse"></div> (Periodensystem).
*/
Lernseite.thema({
  id: 'mein-thema',                 // eindeutig, keine Leerzeichen
  fach: 'Fach 10m',
  titel: 'Titel des Themas',
  untertitel: 'Kurze Beschreibung, worum es geht',
  icon: '📘',                       // ein Emoji
  farbe: '#2196f3',

  kapitel: [
    {
      id: 'k1',
      titel: '1. Erstes Kapitel',
      // Entweder einfacher Text (wie im Editor: ## Überschrift, - Liste, **fett**, !merke …) …
      text: `## Überschrift
Hier steht die Erklärung. **Wichtiges fett.**

- Punkt 1
- Punkt 2

!merke Das ist ein grüner Merke-Kasten.`,
    },
    {
      id: 'k2',
      titel: '2. Zweites Kapitel',
      // … oder richtiges HTML für Profis:
      inhalt: `
<p>Text mit <b>HTML</b>.</p>
<div class="box merke"><span class="titel">✅ Merke</span>Wichtiger Satz.</div>
<div class="box zusatz"><span class="titel">💡 Zusatzwissen</span>Für Interessierte.</div>
<div class="box achtung"><span class="titel">⚠️ Typischer Fehler</span>Darauf aufpassen.</div>
<figure><img src="https://example.com/bild.png" alt="Beschreibung"><figcaption>Bildunterschrift</figcaption></figure>`,
    },
  ],

  karten: [
    { v: 'Vorderseite (Frage)', r: 'Rückseite (Antwort)' },
  ],

  // Fragetypen: mc, mehrfach, wf, eingabe, zuordnung, lueckentext
  // "kapitel" verknüpft die Frage mit einem Kapitel (für „Fragen zu diesem Kapitel“).
  fragen: [
    { kapitel: 'k1', typ: 'mc', frage: 'Eine richtige Antwort?', antworten: ['richtig', 'falsch', 'auch falsch'], richtig: 0, erklaerung: 'Wird nach dem Antworten gezeigt.' },
    { kapitel: 'k1', typ: 'mehrfach', frage: 'Mehrere richtige?', antworten: ['A', 'B', 'C'], richtig: [0, 2] },
    { kapitel: 'k1', typ: 'wf', frage: 'Diese Aussage stimmt.', richtig: true },
    { kapitel: 'k2', typ: 'eingabe', frage: 'Antwort eintippen:', loesungen: ['Lösung', 'andere erlaubte Schreibweise'] },
    { kapitel: 'k2', typ: 'zuordnung', frage: 'Ordne zu:', paare: [['links 1', 'rechts 1'], ['links 2', 'rechts 2']] },
    { kapitel: 'k2', typ: 'lueckentext', frage: 'Fülle die Lücken.', text: 'Ein {Satz} mit {Lücken|Luecken}.' },
  ],

  checkliste: [
    'Ich kann …',
  ],
});
