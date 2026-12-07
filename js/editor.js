/* Lernseite – Editor für eigene Themen (gespeichert im Browser, Export/Import als Datei) */
(function (L) {
  'use strict';
  const { esc, $, $$ } = L;

  const TYPEN = {
    mc: ['Multiple Choice (eine richtige)', 'Eine Antwort pro Zeile. Die richtige mit * am Anfang markieren.\nBeispiel:\n*Paris\nBerlin\nRom'],
    mehrfach: ['Multiple Choice (mehrere richtige)', 'Eine Antwort pro Zeile. Alle richtigen mit * am Anfang markieren.'],
    wf: ['Richtig / Falsch', 'Schreibe „richtig“ oder „falsch“.'],
    eingabe: ['Antwort eintippen', 'Jede erlaubte Lösung in eine eigene Zeile (z. B. NaCl und Natriumchlorid).'],
    zuordnung: ['Zuordnen', 'Ein Paar pro Zeile: links = rechts\nBeispiel:\nNa⁺ = Kation\nCl⁻ = Anion'],
    lueckentext: ['Lückentext', 'Schreibe den Text oben in „Frage“ und setze Lücken in geschweifte Klammern: Metalle geben {Elektronen} ab. Mehrere erlaubte Lösungen mit | trennen: {Kation|Kationen}. Dieses Feld bleibt leer.'],
  };

  function frageZuForm(q) {
    switch (q.typ) {
      case 'mc': return { typ: 'mc', frage: q.frage, antw: q.antworten.map((a, i) => (i === q.richtig ? '*' : '') + a).join('\n'), erkl: q.erklaerung || '' };
      case 'mehrfach': return { typ: 'mehrfach', frage: q.frage, antw: q.antworten.map((a, i) => (q.richtig.includes(i) ? '*' : '') + a).join('\n'), erkl: q.erklaerung || '' };
      case 'wf': return { typ: 'wf', frage: q.frage, antw: q.richtig ? 'richtig' : 'falsch', erkl: q.erklaerung || '' };
      case 'eingabe': return { typ: 'eingabe', frage: q.frage, antw: q.loesungen.join('\n'), erkl: q.erklaerung || '' };
      case 'zuordnung': return { typ: 'zuordnung', frage: q.frage, antw: q.paare.map((p) => p[0] + ' = ' + p[1]).join('\n'), erkl: q.erklaerung || '' };
      case 'lueckentext': return { typ: 'lueckentext', frage: q.text, antw: '', erkl: q.erklaerung || '' };
      default: return { typ: 'mc', frage: '', antw: '', erkl: '' };
    }
  }
  function formZuFrage(f) {
    const zeilen = f.antw.split('\n').map((z) => z.trim()).filter(Boolean);
    const basis = { typ: f.typ, frage: f.frage.trim() };
    if (f.erkl.trim()) basis.erklaerung = f.erkl.trim();
    if (!basis.frage) return null;
    switch (f.typ) {
      case 'mc': {
        const r = zeilen.findIndex((z) => z.startsWith('*'));
        if (zeilen.length < 2 || r < 0) throw new Error(`Frage „${basis.frage}“: mindestens 2 Antworten und eine mit * markieren.`);
        return { ...basis, antworten: zeilen.map((z) => z.replace(/^\*\s*/, '')), richtig: r };
      }
      case 'mehrfach': {
        const r = zeilen.map((z, i) => (z.startsWith('*') ? i : -1)).filter((i) => i >= 0);
        if (zeilen.length < 2 || !r.length) throw new Error(`Frage „${basis.frage}“: mindestens 2 Antworten und richtige mit * markieren.`);
        return { ...basis, antworten: zeilen.map((z) => z.replace(/^\*\s*/, '')), richtig: r };
      }
      case 'wf': return { ...basis, richtig: !/^f/i.test(zeilen[0] || 'richtig') };
      case 'eingabe':
        if (!zeilen.length) throw new Error(`Frage „${basis.frage}“: mindestens eine Lösung angeben.`);
        return { ...basis, loesungen: zeilen };
      case 'zuordnung': {
        const paare = zeilen.map((z) => z.split('=').map((s) => s.trim())).filter((p) => p.length === 2 && p[0] && p[1]);
        if (paare.length < 2) throw new Error(`Frage „${basis.frage}“: mindestens 2 Paare im Format links = rechts.`);
        return { ...basis, paare };
      }
      case 'lueckentext':
        if (!/\{.+?\}/.test(basis.frage)) throw new Error(`Lückentext „${basis.frage.slice(0, 30)}…“: Lücken in {geschweifte Klammern} setzen.`);
        return { typ: 'lueckentext', text: basis.frage, erklaerung: basis.erklaerung };
    }
    return null;
  }

  function herunterladen(name, inhalt, typ) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([inhalt], { type: typ }));
    a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  const dateiname = (t) => (t.titel || 'thema').toLowerCase().replace(/[äöüß]/g, (c) => ({ ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' }[c])).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  function importieren(datei) {
    const r = new FileReader();
    r.onload = () => {
      try {
        let daten = JSON.parse(r.result);
        if (!Array.isArray(daten)) daten = [daten];
        let n = 0;
        for (const t of daten) {
          if (!t || !t.titel) continue;
          if (!t.id || L.nachId[t.id] && !L.nachId[t.id].eigen) t.id = 'eigen-' + Date.now().toString(36) + n;
          const alt = L.zustand.eigene.findIndex((x) => x.id === t.id);
          if (alt >= 0) L.zustand.eigene[alt] = t; else L.zustand.eigene.push(t);
          L.eigeneNeuLaden(t.id); n++;
        }
        L.speichern(); L.toast(`${n} Thema/Themen importiert`); seite($('#app'));
      } catch (e) { alert('Die Datei konnte nicht gelesen werden: ' + e.message); }
    };
    r.readAsText(datei);
  }

  function liste(el) {
    const eigene = L.zustand.eigene;
    el.innerHTML = `
      <div class="thema-kopf"><a class="iconbtn" href="#/">←</a><div><div class="fach">Verwaltung</div><h1>✏️ Eigene Themen</h1></div></div>
      <div class="row" style="margin-bottom:18px">
        <a class="btn primary" href="#/editor/neu">➕ Neues Thema</a>
        <label class="btn">📂 Thema importieren (.json)<input type="file" accept=".json,application/json" id="imp" hidden></label>
        ${eigene.length ? '<button class="btn" id="exp-alle">💾 Backup aller eigenen Themen</button>' : ''}
      </div>
      ${eigene.length ? `<div class="grid">${eigene.map((t) => `
        <div class="karte-thema" style="--farbe:${esc(t.farbe || 'var(--accent)')};cursor:default">
          <span class="icon">${esc(t.icon || '📘')}</span><span class="fach">${esc(t.fach || '')}</span><h3>${esc(t.titel)}</h3>
          <p>${(t.kapitel || []).length} Kapitel · ${(t.karten || []).length} Karteikarten · ${(t.fragen || []).length} Fragen</p>
          <div class="row"><a class="btn small" href="#/t/${encodeURIComponent(t.id)}">Öffnen</a><a class="btn small" href="#/editor/${encodeURIComponent(t.id)}">Bearbeiten</a>
          <button class="btn small" data-exp="${esc(t.id)}">Export</button><button class="btn small ghost" data-del="${esc(t.id)}">🗑️</button></div>
        </div>`).join('')}</div>` : '<div class="leer">Du hast noch keine eigenen Themen. Klicke auf „Neues Thema“!</div>'}
      <div class="ed-block" style="margin-top:28px">
        <h3>ℹ️ So funktioniert's</h3>
        <ul class="hilfe" style="font-size:.95rem">
          <li>Eigene Themen werden <b>in diesem Browser</b> gespeichert. Mach ab und zu ein <b>Backup</b> (Datei), damit nichts verloren geht.</li>
          <li>Mit <b>Export</b> bekommst du eine Datei, die du z. B. an Freunde schicken kannst. Die importieren sie mit „Thema importieren“.</li>
          <li>Für Profis: Themen können auch als Code-Datei im Ordner <code>themen/</code> liegen (siehe <code>themen/_vorlage.js</code> und README). Dort gehen auch Bilder, Tabellen und interaktive Werkzeuge.</li>
        </ul>
      </div>`;
    $('#imp', el).onchange = (e) => e.target.files[0] && importieren(e.target.files[0]);
    const ea = $('#exp-alle', el);
    if (ea) ea.onclick = () => herunterladen('lernseite-backup.json', JSON.stringify(eigene, null, 2), 'application/json');
    $$('[data-exp]', el).forEach((b) => b.onclick = () => { const t = eigene.find((x) => x.id === b.dataset.exp); herunterladen(dateiname(t) + '.json', JSON.stringify(t, null, 2), 'application/json'); });
    $$('[data-del]', el).forEach((b) => b.onclick = () => {
      const t = eigene.find((x) => x.id === b.dataset.del);
      if (!confirm(`Thema „${t.titel}“ wirklich löschen? Das kann man nicht rückgängig machen (außer du hast ein Backup).`)) return;
      L.zustand.eigene = eigene.filter((x) => x !== t);
      delete L.zustand.fp[t.id];
      L.eigeneNeuLaden(t.id); L.speichern(); L.toast('Gelöscht'); liste(el);
    });
  }

  function formular(el, id) {
    const alt = id !== 'neu' ? L.zustand.eigene.find((t) => t.id === id) : null;
    if (id !== 'neu' && !alt) { el.innerHTML = '<div class="leer">Dieses Thema gibt es nicht (oder es ist ein eingebautes Thema, das nur im Code geändert werden kann). <a href="#/editor">Zurück</a></div>'; return; }
    const t = alt ? JSON.parse(JSON.stringify(alt)) : { titel: '', fach: '', untertitel: '', icon: '📘', farbe: '#4caf50', kapitel: [{ titel: 'Einführung', text: '' }], karten: [], fragen: [], checkliste: [] };
    el.innerHTML = `
      <div class="thema-kopf"><a class="iconbtn" href="#/editor">←</a><div><div class="fach">${alt ? 'Thema bearbeiten' : 'Neues Thema'}</div><h1>${alt ? esc(t.titel) : '➕ Neues Thema erstellen'}</h1></div></div>
      <div class="editor">
        <div class="ed-block"><h3>1. Grunddaten</h3>
          <div class="ed-zwei">
            <label class="ed-feld"><span>Titel *</span><input id="f-titel" value="${esc(t.titel)}" placeholder="z. B. Die Weimarer Republik"></label>
            <label class="ed-feld"><span>Fach / Kurs</span><input id="f-fach" value="${esc(t.fach)}" placeholder="z. B. GPG 10m"></label>
          </div>
          <label class="ed-feld"><span>Kurzbeschreibung</span><input id="f-unter" value="${esc(t.untertitel)}" placeholder="Worum geht es?"></label>
          <div class="ed-zwei">
            <label class="ed-feld"><span>Symbol (Emoji)</span><input id="f-icon" value="${esc(t.icon)}" maxlength="4"></label>
            <label class="ed-feld"><span>Farbe</span><input id="f-farbe" type="color" value="${esc(t.farbe || '#4caf50')}" style="height:42px"></label>
          </div>
        </div>
        <div class="ed-block"><h3>2. Erklärung (Kapitel)</h3>
          <p class="hilfe">Schreibweise: <code>## Überschrift</code> · <code>- Aufzählung</code> · <code>**fett**</code> · <code>!merke Text</code> (grüner Kasten) · <code>!info Text</code> · <code>!achtung Text</code> · Bild: <code>![Beschreibung](https://…/bild.png)</code> · Formeln: <code>H_2O</code> → H₂O, <code>Na^+</code> → Na⁺. Leere Zeile = neuer Absatz.</p>
          <div id="f-kapitel"></div><button class="btn small" id="add-kap">➕ Kapitel hinzufügen</button>
        </div>
        <div class="ed-block"><h3>3. Karteikarten</h3>
          <label class="ed-feld"><span>Eine Karte pro Zeile: Vorderseite | Rückseite</span>
          <textarea id="f-karten" placeholder="Was ist ein Ion? | Ein elektrisch geladenes Teilchen">${esc(t.karten.map((k) => k.v + ' | ' + k.r).join('\n'))}</textarea></label>
        </div>
        <div class="ed-block"><h3>4. Quizfragen</h3><div id="f-fragen"></div><button class="btn small" id="add-frage">➕ Frage hinzufügen</button></div>
        <div class="ed-block"><h3>5. Checkliste für die Probe</h3>
          <label class="ed-feld"><span>Ein Punkt pro Zeile („Ich kann …“)</span><textarea id="f-check">${esc(t.checkliste.join('\n'))}</textarea></label>
        </div>
        <div class="row"><button class="btn primary" id="speichern">💾 Speichern</button><a class="btn ghost" href="#/editor">Abbrechen</a></div>
      </div>`;
    const kapBox = $('#f-kapitel', el), frBox = $('#f-fragen', el);
    const kapItem = (k = { titel: '', text: '' }) => {
      const d = document.createElement('div'); d.className = 'ed-item kap';
      d.innerHTML = `<div class="ed-item-kopf"><span>Kapitel</span><button class="btn small ghost weg">✕ entfernen</button></div>
        <label class="ed-feld"><span>Kapitel-Titel</span><input class="k-titel" value="${esc(k.titel)}"></label>
        <label class="ed-feld"><span>Text</span><textarea class="k-text" style="min-height:180px">${esc(k.text || '')}</textarea></label>`;
      $('.weg', d).onclick = () => d.remove();
      kapBox.appendChild(d);
    };
    const frItem = (q) => {
      const f = q ? frageZuForm(q) : { typ: 'mc', frage: '', antw: '', erkl: '' };
      const d = document.createElement('div'); d.className = 'ed-item fr';
      d.innerHTML = `<div class="ed-item-kopf"><span>Frage</span><button class="btn small ghost weg">✕ entfernen</button></div>
        <label class="ed-feld"><span>Fragetyp</span><select class="q-typ">${Object.entries(TYPEN).map(([k, v]) => `<option value="${k}" ${k === f.typ ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label>
        <label class="ed-feld"><span>Frage</span><input class="q-frage" value="${esc(f.frage)}"></label>
        <label class="ed-feld"><span>Antworten</span><textarea class="q-antw">${esc(f.antw)}</textarea><small class="q-hilfe"></small></label>
        <label class="ed-feld"><span>Erklärung (wird nach dem Antworten gezeigt, optional)</span><input class="q-erkl" value="${esc(f.erkl)}"></label>`;
      const hilfe = () => { $('.q-hilfe', d).textContent = TYPEN[$('.q-typ', d).value][1]; };
      $('.q-typ', d).onchange = hilfe; hilfe();
      $('.weg', d).onclick = () => d.remove();
      frBox.appendChild(d);
    };
    t.kapitel.forEach(kapItem); t.fragen.forEach(frItem);
    if (!t.fragen.length) frItem();
    $('#add-kap', el).onclick = () => kapItem();
    $('#add-frage', el).onclick = () => frItem();
    $('#speichern', el).onclick = () => {
      try {
        const neu = {
          id: alt ? alt.id : 'eigen-' + Date.now().toString(36),
          titel: $('#f-titel', el).value.trim(),
          fach: $('#f-fach', el).value.trim(),
          untertitel: $('#f-unter', el).value.trim(),
          icon: $('#f-icon', el).value.trim() || '📘',
          farbe: $('#f-farbe', el).value,
          kapitel: $$('.kap', el).map((d, i) => ({ id: 'k' + (i + 1), titel: $('.k-titel', d).value.trim() || 'Kapitel ' + (i + 1), text: $('.k-text', d).value })).filter((k) => k.text.trim()),
          karten: $('#f-karten', el).value.split('\n').map((z) => z.split('|')).filter((p) => p.length >= 2 && p[0].trim()).map((p) => ({ v: p[0].trim(), r: p.slice(1).join('|').trim() })),
          fragen: $$('.fr', el).map((d) => formZuFrage({ typ: $('.q-typ', d).value, frage: $('.q-frage', d).value, antw: $('.q-antw', d).value, erkl: $('.q-erkl', d).value })).filter(Boolean),
          checkliste: $('#f-check', el).value.split('\n').map((z) => z.trim()).filter(Boolean),
        };
        if (!neu.titel) throw new Error('Bitte einen Titel eingeben.');
        if (!neu.kapitel.length && !neu.karten.length && !neu.fragen.length) throw new Error('Das Thema ist noch leer – schreib mindestens ein Kapitel, eine Karteikarte oder eine Frage.');
        const i = L.zustand.eigene.findIndex((x) => x.id === neu.id);
        if (i >= 0) L.zustand.eigene[i] = neu; else L.zustand.eigene.push(neu);
        L.speichern(); L.eigeneNeuLaden(neu.id); L.toast('Gespeichert ✔');
        location.hash = '#/t/' + encodeURIComponent(neu.id);
      } catch (e) { alert(e.message); }
    };
  }

  function seite(el, id) {
    document.onkeydown = null;
    if (!id) liste(el); else formular(el, id);
    window.scrollTo(0, 0);
  }
  L.editor = { seite };
})(window.Lernseite);
