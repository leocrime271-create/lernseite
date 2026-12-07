/* Lernseite – Kern: Themen-Verwaltung, Speicher, Navigation, Anzeige */
window.Lernseite = (function () {
  'use strict';

  const themen = [];          // alle Themen (eingebaut + eigene)
  const nachId = {};
  const widgets = {};         // name -> function(el, thema)
  const SPEICHER = 'lernseite-v1';

  /* ---------- Hilfsfunktionen ---------- */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mischen = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Einfache Schreibweise für eigene Themen -> HTML
  function md(text) {
    const zeilen = String(text || '').replace(/\r/g, '').split('\n');
    let html = '', liste = false, absatz = [];
    const inline = (s) => esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/_(\d+)/g, '<sub>$1</sub>')
      .replace(/\^(\d*[+\-−])/g, '<sup>$1</sup>')
      .replace(/!\[(.*?)\]\((.+?)\)/g, '<figure><img src="$2" alt="$1"><figcaption>$1</figcaption></figure>');
    const absatzEnde = () => { if (absatz.length) { html += '<p>' + absatz.join('<br>') + '</p>'; absatz = []; } };
    const listeEnde = () => { if (liste) { html += '</ul>'; liste = false; } };
    for (const roh of zeilen) {
      const z = roh.trim();
      if (!z) { absatzEnde(); listeEnde(); continue; }
      let m;
      if ((m = z.match(/^###\s+(.*)/))) { absatzEnde(); listeEnde(); html += '<h4>' + inline(m[1]) + '</h4>'; }
      else if ((m = z.match(/^##\s+(.*)/))) { absatzEnde(); listeEnde(); html += '<h3>' + inline(m[1]) + '</h3>'; }
      else if ((m = z.match(/^[-•]\s+(.*)/))) { absatzEnde(); if (!liste) { html += '<ul>'; liste = true; } html += '<li>' + inline(m[1]) + '</li>'; }
      else if ((m = z.match(/^!(merke|info|achtung)\s+(.*)/i))) {
        absatzEnde(); listeEnde();
        const art = m[1].toLowerCase();
        const cls = { merke: 'merke', info: 'zusatz', achtung: 'achtung' }[art];
        const titel = { merke: '✅ Merke', info: '💡 Info', achtung: '⚠️ Achtung' }[art];
        html += `<div class="box ${cls}"><span class="titel">${titel}</span>${inline(m[2])}</div>`;
      }
      else { listeEnde(); absatz.push(inline(z)); }
    }
    absatzEnde(); listeEnde();
    return html;
  }

  /* ---------- Speicher (localStorage) ---------- */
  let zustand = { fp: {}, eigene: [], hell: false };
  try { Object.assign(zustand, JSON.parse(localStorage.getItem(SPEICHER) || '{}')); } catch (e) { /* kaputt -> neu */ }
  const speichern = () => { try { localStorage.setItem(SPEICHER, JSON.stringify(zustand)); } catch (e) { toast('Speichern nicht möglich'); } };
  function fp(id) {
    if (!zustand.fp[id]) zustand.fp[id] = {};
    const f = zustand.fp[id];
    f.gelesen ||= {}; f.karten ||= {}; f.check ||= {}; f.quiz ||= { best: 0, runs: 0, last: null }; f.probe ||= { best: null, runs: 0 };
    return f;
  }

  /* ---------- Themen ---------- */
  // Ruft man thema() mehrmals mit derselben id auf, werden die Teile zusammengefügt.
  function thema(t) {
    if (!t || !t.id) { console.warn('Thema ohne id', t); return; }
    let x = nachId[t.id];
    if (!x) {
      x = { kapitel: [], karten: [], fragen: [], checkliste: [] };
      nachId[t.id] = x; themen.push(x);
    }
    for (const [k, v] of Object.entries(t)) {
      if (Array.isArray(v) && Array.isArray(x[k])) x[k].push(...v);
      else x[k] = v;
    }
    x.kapitel.forEach((k, i) => { if (!k.id) k.id = 'k' + (i + 1); if (!k.inhalt && k.text) k.inhalt = md(k.text); });
    return x;
  }
  function eigeneLaden() {
    for (const t of zustand.eigene) thema(Object.assign({}, t, { eigen: true, kapitel: [], karten: [], fragen: [], checkliste: [] }, normalisieren(t)));
  }
  // eigene Themen: Kapitel-Text -> HTML
  function normalisieren(t) {
    return {
      kapitel: (t.kapitel || []).map((k, i) => ({ id: k.id || 'k' + (i + 1), titel: k.titel, inhalt: k.inhalt || md(k.text) })),
      karten: (t.karten || []).slice(),
      fragen: (t.fragen || []).slice(),
      checkliste: (t.checkliste || []).slice(),
    };
  }
  function eigeneNeuLaden(id) {
    // Thema aus Liste entfernen und neu aus Speicher aufbauen
    const i = themen.findIndex((t) => t.id === id);
    if (i >= 0) themen.splice(i, 1);
    delete nachId[id];
    const roh = zustand.eigene.find((t) => t.id === id);
    if (roh) thema(Object.assign({}, roh, { eigen: true, kapitel: [], karten: [], fragen: [], checkliste: [] }, normalisieren(roh)));
  }

  /* ---------- Fortschritt ---------- */
  function fortschritt(t) {
    const f = fp(t.id);
    const gelesen = t.kapitel.length ? t.kapitel.filter((k) => f.gelesen[k.id]).length / t.kapitel.length : 0;
    const karten = t.karten.length ? t.karten.filter((_, i) => (f.karten[i] || 0) >= 2).length / t.karten.length : 0;
    return { gelesen, karten, quiz: (f.quiz.best || 0) / 100 };
  }
  const prozent = (x) => Math.round(x * 100);

  /* ---------- Kleine UI-Helfer ---------- */
  function toast(text) {
    const d = document.createElement('div');
    d.className = 'toast'; d.textContent = text;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 2200);
  }
  function widgetsStarten(root, t) {
    $$('[data-widget]', root).forEach((el) => {
      const fn = widgets[el.dataset.widget];
      if (fn) { try { fn(el, t); } catch (e) { console.error(e); el.textContent = 'Fehler im Bild/Werkzeug: ' + el.dataset.widget; } }
      else el.innerHTML = `<div class="hilfe">Werkzeug „${esc(el.dataset.widget)}“ nicht gefunden.</div>`;
    });
  }

  /* ---------- Seiten ---------- */
  const main = () => $('#app');

  function seiteStart() {
    const kacheln = themen.map((t) => {
      const p = fortschritt(t);
      return `<a class="karte-thema" href="#/t/${encodeURIComponent(t.id)}" style="--farbe:${esc(t.farbe || 'var(--accent)')}" data-suche="${esc((t.titel + ' ' + (t.fach || '') + ' ' + (t.untertitel || '')).toLowerCase())}">
        <div class="row" style="justify-content:space-between"><span class="icon">${esc(t.icon || '📘')}</span>${t.eigen ? '<span class="badge">eigenes Thema</span>' : ''}</div>
        <span class="fach">${esc(t.fach || '')}</span>
        <h3>${esc(t.titel)}</h3>
        <p>${esc(t.untertitel || '')}</p>
        <div class="stat"><span>📖 Gelesen</span><div class="balken"><div style="width:${prozent(p.gelesen)}%"></div></div><span>${prozent(p.gelesen)}%</span></div>
        <div class="stat"><span>🃏 Karten</span><div class="balken"><div style="width:${prozent(p.karten)}%"></div></div><span>${prozent(p.karten)}%</span></div>
        <div class="stat"><span>❓ Quiz-Best</span><div class="balken"><div style="width:${prozent(p.quiz)}%"></div></div><span>${prozent(p.quiz)}%</span></div>
      </a>`;
    }).join('');
    main().innerHTML = `
      <section class="hero">
        <h1>📚 Meine Lernseite</h1>
        <p>Erklärungen mit Bildern, Karteikarten, Quiz und Probe-Training. Eigene Themen kannst du jederzeit hinzufügen.</p>
      </section>
      ${installHinweis()}
      <input class="suche" id="suche" placeholder="🔍 Thema suchen …" autocomplete="off">
      <div class="grid" id="themen-grid">
        ${kacheln}
        <a class="karte-thema neu" href="#/editor/neu"><span class="icon">➕</span><h3>Neues Thema hinzufügen</h3><p>Eigene Erklärung, Karteikarten und Quizfragen erstellen</p></a>
      </div>
      <div class="row" style="margin-top:28px">
        <a class="btn" href="#/editor">✏️ Eigene Themen verwalten</a>
        <button class="btn ghost" id="reset">🗑️ Lernstand zurücksetzen</button>
      </div>`;
    const ih = $('#install-weg');
    if (ih) ih.onclick = () => { zustand.installHinweisWeg = true; speichern(); $('.install').remove(); };
    $('#suche').addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      $$('#themen-grid [data-suche]').forEach((k) => { k.style.display = !q || k.dataset.suche.includes(q) ? '' : 'none'; });
    });
    $('#reset').onclick = () => {
      if (confirm('Wirklich den gesamten Lernstand (gelesen, Karteikarten, Quiz-Ergebnisse) löschen? Deine eigenen Themen bleiben erhalten.')) {
        zustand.fp = {}; speichern(); seiteStart(); toast('Lernstand zurückgesetzt');
      }
    };
  }

  // Hinweis „Zum Home-Bildschirm hinzufügen“ – nur auf dem Handy im Browser (nicht schon als App)
  function installHinweis() {
    const alsApp = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    const handy = /iphone|ipad|ipod|android/i.test(navigator.userAgent);
    if (alsApp || !handy || zustand.installHinweisWeg || location.protocol === 'file:') return '';
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    return `<div class="box zusatz install"><span class="titel">📲 Als App auf den Home-Bildschirm</span>
      ${ios ? 'In <b>Safari</b> unten auf <b>Teilen</b> (□↑) tippen → <b>„Zum Home-Bildschirm“</b>.' : 'Im Browser-Menü (⋮) auf <b>„App installieren“</b> bzw. <b>„Zum Startbildschirm hinzufügen“</b> tippen.'}
      Danach startet die Lernseite wie eine App und funktioniert auch <b>ohne Internet</b> (z. B. im Bus).
      <div style="margin-top:8px"><button class="btn small" id="install-weg">Verstanden, ausblenden</button></div></div>`;
  }

  function themaKopf(t, tab) {
    const tabs = [
      ['lesen', '📖 <span class="lang">Erklärung</span><span class="kurz">Lesen</span>', t.kapitel.length],
      ['karten', '🃏 <span class="lang">Karteikarten</span><span class="kurz">Karten</span>', t.karten.length],
      ['quiz', '❓ Quiz', t.fragen.length],
      ['probe', '📝 <span class="lang">Probe-Check</span><span class="kurz">Probe</span>', t.fragen.length || t.checkliste.length],
    ].filter((x) => x[2]);
    return `<div class="thema-kopf">
        <a class="iconbtn" href="#/" title="Zur Übersicht">←</a>
        <span class="icon">${esc(t.icon || '📘')}</span>
        <div><div class="fach">${esc(t.fach || '')}</div><h1>${esc(t.titel)}</h1></div>
        ${t.eigen ? `<span class="spacer" style="flex:1"></span><a class="btn small" href="#/editor/${encodeURIComponent(t.id)}">✏️ Bearbeiten</a>` : ''}
      </div>
      <nav class="tabs">${tabs.map(([id, name]) => `<a href="#/t/${encodeURIComponent(t.id)}/${id}" class="${tab === id ? 'aktiv' : ''}">${name}</a>`).join('')}</nav>`;
  }

  function seiteLesen(t, kapId) {
    const f = fp(t.id);
    if (!t.kapitel.length) { main().innerHTML = themaKopf(t, 'lesen') + '<div class="leer">Noch keine Erklärung vorhanden.</div>'; return; }
    const alle = kapId === 'alles';
    const idx = alle ? 0 : Math.max(0, t.kapitel.findIndex((k) => k.id === kapId));
    const k = t.kapitel[idx];
    const toc = t.kapitel.map((x, i) => `<a href="#/t/${encodeURIComponent(t.id)}/lesen/${x.id}" class="${!alle && i === idx ? 'aktiv' : ''}"><span class="haken">${f.gelesen[x.id] ? '✔' : ''}</span>${esc(x.titel)}</a>`).join('');
    const kapFragen = t.fragen.filter((q) => q.kapitel === k.id).length;
    const inhalt = alle
      ? t.kapitel.map((x) => `<section class="kapitel-druck"><h2>${esc(x.titel)}</h2>${x.inhalt}</section>`).join('<hr>')
      : `<h2>${esc(k.titel)}</h2>${k.inhalt}
        <div class="kap-nav">
          ${idx > 0 ? `<a class="btn" href="#/t/${encodeURIComponent(t.id)}/lesen/${t.kapitel[idx - 1].id}">← ${esc(t.kapitel[idx - 1].titel)}</a>` : '<span></span>'}
          <span class="row">
            ${kapFragen ? `<a class="btn" href="#/t/${encodeURIComponent(t.id)}/quiz?kapitel=${k.id}">❓ ${kapFragen} Fragen zu diesem Kapitel</a>` : ''}
            ${idx < t.kapitel.length - 1
              ? `<a class="btn primary" id="weiter" href="#/t/${encodeURIComponent(t.id)}/lesen/${t.kapitel[idx + 1].id}">Weiter: ${esc(t.kapitel[idx + 1].titel)} →</a>`
              : `<a class="btn primary" id="weiter" href="#/t/${encodeURIComponent(t.id)}/quiz">Fertig! Zum Quiz →</a>`}
          </span>
        </div>`;
    main().innerHTML = themaKopf(t, 'lesen') + `
      <details class="kap-wahl"><summary>📑 ${alle ? 'Alle Kapitel' : `Kapitel ${idx + 1} von ${t.kapitel.length}`} <span class="hilfe">– antippen für die Übersicht</span></summary><nav>${toc}</nav></details>
      <div class="lesen">
        <nav class="toc">${toc}
          <div class="unten"><a href="#/t/${encodeURIComponent(t.id)}/lesen/alles" class="${alle ? 'aktiv' : ''}"><span class="haken">🖨</span>Alles auf einer Seite (zum Drucken)</a></div>
        </nav>
        <article class="inhalt">${alle ? '<div class="row no-print" style="margin-bottom:14px"><button class="btn primary" onclick="window.print()">🖨️ Drucken / als PDF speichern</button></div>' : ''}${inhalt}</article>
      </div>`;
    widgetsStarten(main(), t);
    if (!alle) {
      const w = $('#weiter');
      if (w) w.addEventListener('click', () => { f.gelesen[k.id] = 1; speichern(); });
      // Kapitel gilt als gelesen, wenn man bis unten scrollt
      const beob = new IntersectionObserver((e) => { if (e[0].isIntersecting) { f.gelesen[k.id] = 1; speichern(); const h = $$('.toc .aktiv .haken')[0]; if (h) h.textContent = '✔'; beob.disconnect(); } });
      beob.observe($('.kap-nav'));
    }
    window.scrollTo(0, 0);
  }

  function seiteProbe(t) {
    const f = fp(t.id);
    const liste = t.checkliste.map((c, i) => `<li><label class="${f.check[i] ? 'ok' : ''}"><input type="checkbox" data-i="${i}" ${f.check[i] ? 'checked' : ''}><span>${c}</span></label></li>`).join('');
    const erledigt = t.checkliste.filter((_, i) => f.check[i]).length;
    main().innerHTML = themaKopf(t, 'probe') + `
      <div class="quiz-box">
        ${t.fragen.length ? `<div class="setup" style="margin-bottom:22px">
          <h2>📝 Probe-Simulation</h2>
          <p>Wie in einer echten Probe: gemischte Fragen aus allen Kapiteln, Zeitlimit, <b>keine Hilfe zwischendurch</b>. Am Ende bekommst du Punkte, eine ungefähre Note und siehst alle Fehler.</p>
          <label>Länge</label>
          <div class="chips" id="probe-laenge">
            <button class="chip" data-n="10" data-min="15">Kurz · 10 Fragen · 15 min</button>
            <button class="chip an" data-n="20" data-min="30">Normal · 20 Fragen · 30 min</button>
            <button class="chip" data-n="30" data-min="45">Lang · 30 Fragen · 45 min</button>
          </div>
          <p class="hilfe">${f.probe.runs ? `Bisher ${f.probe.runs}× geschrieben · beste Note: <b>${esc(f.probe.best)}</b>` : 'Noch keine Probe-Simulation geschrieben.'}</p>
          <button class="btn primary" id="probe-start">Probe starten ⏱️</button>
        </div>` : ''}
        ${t.checkliste.length ? `<div class="setup">
          <h2>✅ Das musst du für die Probe können</h2>
          <p class="hilfe">Hake ab, was du sicher kannst. (${erledigt} von ${t.checkliste.length} erledigt)</p>
          <div class="balken" style="margin-bottom:16px"><div style="width:${prozent(erledigt / t.checkliste.length)}%"></div></div>
          <ul class="check-liste">${liste}</ul>
        </div>` : ''}
      </div>`;
    $$('.check-liste input').forEach((cb) => cb.addEventListener('change', () => {
      f.check[cb.dataset.i] = cb.checked ? 1 : 0; speichern(); seiteProbe(t);
    }));
    $$('#probe-laenge .chip').forEach((c) => c.onclick = () => { $$('#probe-laenge .chip').forEach((x) => x.classList.remove('an')); c.classList.add('an'); });
    const s = $('#probe-start');
    if (s) s.onclick = () => {
      const c = $('#probe-laenge .chip.an');
      Lernseite.quiz.start(main(), t, { modus: 'probe', anzahl: +c.dataset.n, minuten: +c.dataset.min, kopf: themaKopf(t, 'probe') });
    };
  }

  /* ---------- Navigation ---------- */
  function route() {
    const hash = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const [pfad, query] = hash.split('?');
    const teile = pfad.split('/').filter(Boolean);
    const params = new URLSearchParams(query || '');
    document.title = 'Lernseite';
    if (!teile.length) return seiteStart();
    if (teile[0] === 'editor') return Lernseite.editor.seite(main(), teile[1]);
    if (teile[0] === 't') {
      const t = nachId[teile[1]];
      if (!t) { main().innerHTML = '<div class="leer">Thema nicht gefunden. <a href="#/">Zur Übersicht</a></div>'; return; }
      document.title = t.titel + ' – Lernseite';
      const tab = teile[2] || (t.kapitel.length ? 'lesen' : 'quiz');
      if (tab === 'lesen') return seiteLesen(t, teile[3]);
      if (tab === 'karten') return Lernseite.karten.seite(main(), t, themaKopf(t, 'karten'));
      if (tab === 'quiz') return Lernseite.quiz.setup(main(), t, themaKopf(t, 'quiz'), params.get('kapitel'));
      if (tab === 'probe') return seiteProbe(t);
    }
    seiteStart();
  }

  function start() {
    eigeneLaden();
    document.body.classList.toggle('hell', !!zustand.hell);
    $('#hell').onclick = () => { zustand.hell = !zustand.hell; document.body.classList.toggle('hell', zustand.hell); speichern(); };
    window.addEventListener('hashchange', route);
    route();
    // Offline-Modus (Service Worker): online über https, lokal nur zum Testen mit ?sw=1
    const lokalTest = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]sw=1/.test(location.search);
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || lokalTest)) {
      navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Offline-Modus nicht verfügbar', e));
    }
  }
  document.addEventListener('DOMContentLoaded', start);

  return {
    thema, widgets, themen, nachId,
    get zustand() { return zustand; },
    fp, speichern, toast, md, esc, mischen, $, $$, widgetsStarten, eigeneNeuLaden, route, normalisieren,
  };
})();
