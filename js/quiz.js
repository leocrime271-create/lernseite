/* Lernseite – Quiz, Probe-Simulation und Karteikarten */
(function (L) {
  'use strict';
  const { esc, mischen, $, $$ } = L;

  const TYPNAME = { mc: 'Eine Antwort ist richtig', mehrfach: 'Mehrere Antworten können richtig sein', wf: 'Richtig oder falsch?', eingabe: 'Antwort eintippen', zuordnung: 'Ordne richtig zu', lueckentext: 'Fülle die Lücken' };

  // Eingaben vergleichbar machen (Groß/klein, tiefgestellte Zahlen, Leerzeichen …)
  const TIEF = '₀₁₂₃₄₅₆₇₈₉', HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function norm(s) {
    return String(s ?? '').replace(/<[^>]+>/g, '').toLowerCase()
      .replace(/[₀-₉]/g, (c) => TIEF.indexOf(c)).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => HOCH.indexOf(c))
      .replace(/⁺/g, '+').replace(/[⁻−–]/g, '-').replace(/ß/g, 'ss')
      .replace(/[\s.,;:!?"'()\[\]]/g, '');
  }
  const passt = (eingabe, loesungen) => loesungen.some((l) => norm(l) === norm(eingabe)) && norm(eingabe) !== '';

  function note(p) {
    if (p >= 90) return { n: '1', text: 'sehr gut' };
    if (p >= 78) return { n: '2', text: 'gut' };
    if (p >= 65) return { n: '3', text: 'befriedigend' };
    if (p >= 50) return { n: '4', text: 'ausreichend' };
    if (p >= 30) return { n: '5', text: 'mangelhaft' };
    return { n: '6', text: 'ungenügend' };
  }

  /* ---------- Fragetypen: jede liefert {fertig, auswerten, sperren} ---------- */
  const typen = {
    mc(box, q, sofort) {
      const opts = mischen(q.antworten.map((a, i) => ({ a, i })));
      box.innerHTML = `<div class="antworten">${opts.map((o, k) => `<button class="antwort" data-i="${o.i}"><span class="buchst">${'ABCDEFGH'[k]}</span><span>${o.a}</span></button>`).join('')}</div>`;
      let wahl = null;
      const api = {
        fertig: () => wahl !== null,
        auswerten: () => ({ punkte: wahl === q.richtig ? 1 : 0, gegeben: wahl === null ? '–' : q.antworten[wahl], loesung: q.antworten[q.richtig] }),
        sperren() {
          $$('.antwort', box).forEach((b) => {
            b.disabled = true; const i = +b.dataset.i;
            if (i === q.richtig) b.classList.add('richtig'); else if (i === wahl) b.classList.add('falsch');
          });
        },
      };
      $$('.antwort', box).forEach((b) => b.onclick = () => {
        wahl = +b.dataset.i;
        $$('.antwort', box).forEach((x) => x.classList.toggle('gewaehlt', x === b));
        if (sofort) sofort();
      });
      return api;
    },
    wf(box, q, sofort) {
      return typen.mc(box, { ...q, antworten: ['✔ Richtig', '✘ Falsch'], richtig: q.richtig ? 0 : 1 }, sofort);
    },
    mehrfach(box, q) {
      const opts = mischen(q.antworten.map((a, i) => ({ a, i })));
      box.innerHTML = `<div class="antworten">${opts.map((o, k) => `<button class="antwort" data-i="${o.i}"><span class="buchst">${'ABCDEFGH'[k]}</span><span>${o.a}</span></button>`).join('')}</div>`;
      const wahl = new Set();
      $$('.antwort', box).forEach((b) => b.onclick = () => { const i = +b.dataset.i; wahl.has(i) ? wahl.delete(i) : wahl.add(i); b.classList.toggle('gewaehlt'); });
      return {
        fertig: () => wahl.size > 0,
        auswerten() {
          const r = new Set(q.richtig);
          let p = 0; wahl.forEach((i) => { p += r.has(i) ? 1 : -1; });
          return { punkte: Math.max(0, p / r.size), gegeben: [...wahl].map((i) => q.antworten[i]).join(' · ') || '–', loesung: q.richtig.map((i) => q.antworten[i]).join(' · ') };
        },
        sperren() {
          $$('.antwort', box).forEach((b) => {
            b.disabled = true; const i = +b.dataset.i;
            if (q.richtig.includes(i)) b.classList.add('richtig'); else if (wahl.has(i)) b.classList.add('falsch');
          });
        },
      };
    },
    eingabe(box, q, sofort) {
      box.innerHTML = `<input class="eingabe-feld" placeholder="Deine Antwort …" autocomplete="off" spellcheck="false">
        ${q.hinweis ? `<p class="hilfe">💡 ${q.hinweis}</p>` : ''}`;
      const inp = $('input', box);
      setTimeout(() => inp.focus(), 50);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && sofort) sofort(true); });
      return {
        fertig: () => inp.value.trim() !== '',
        auswerten: () => ({ punkte: passt(inp.value, q.loesungen) ? 1 : 0, gegeben: esc(inp.value) || '–', loesung: q.loesungen[0] }),
        sperren() { inp.disabled = true; inp.classList.add(passt(inp.value, q.loesungen) ? 'richtig' : 'falsch'); },
      };
    },
    zuordnung(box, q) {
      const rechts = mischen([...new Set(q.paare.map((p) => p[1]))]);
      box.innerHTML = `<div class="zuordnung">${q.paare.map((p, i) => `
        <div class="links">${p[0]}</div><div class="pfeil">→</div>
        <select data-i="${i}"><option value="">– wählen –</option>${rechts.map((r) => `<option>${esc(r.replace(/<[^>]+>/g, ''))}</option>`).join('')}</select>`).join('')}</div>`;
      const sel = $$('select', box);
      const ok = (s) => s.value === q.paare[+s.dataset.i][1].replace(/<[^>]+>/g, '');
      return {
        fertig: () => sel.every((s) => s.value),
        auswerten: () => ({
          punkte: sel.filter(ok).length / sel.length,
          gegeben: sel.map((s) => `${q.paare[+s.dataset.i][0]} → ${esc(s.value || '–')}`).join('<br>'),
          loesung: q.paare.map((p) => `${p[0]} → ${p[1]}`).join('<br>'),
        }),
        sperren() { sel.forEach((s) => { s.disabled = true; s.classList.add(ok(s) ? 'richtig' : 'falsch'); }); },
      };
    },
    lueckentext(box, q) {
      const luecken = [];
      const html = esc(q.text).replace(/\{(.+?)\}/g, (_, l) => { luecken.push(l.split('|')); return `<input data-i="${luecken.length - 1}" autocomplete="off" spellcheck="false">`; });
      box.innerHTML = `<div class="lueckentext">${html.replace(/\n/g, '<br>')}</div>`;
      const inps = $$('input', box);
      const ok = (inp) => passt(inp.value, luecken[+inp.dataset.i]);
      return {
        fertig: () => inps.some((i) => i.value.trim()),
        auswerten: () => ({
          punkte: inps.filter(ok).length / inps.length,
          gegeben: inps.map((i) => esc(i.value) || '–').join(' · '),
          loesung: luecken.map((l) => l[0]).join(' · '),
        }),
        sperren() {
          inps.forEach((i) => {
            i.disabled = true; const r = ok(i); i.classList.add(r ? 'richtig' : 'falsch');
            if (!r) i.insertAdjacentHTML('afterend', `<span class="korrektur">${esc(luecken[+i.dataset.i][0])}</span>`);
          });
        },
      };
    },
  };

  /* ---------- Quiz-Einstellungen ---------- */
  function setup(el, t, kopf, kapitelVorwahl) {
    const f = L.fp(t.id);
    const falsch = Object.keys(f.falsch || {}).length;
    const kapMitFragen = t.kapitel.filter((k) => t.fragen.some((q) => q.kapitel === k.id));
    el.innerHTML = kopf + `
      <div class="setup">
        <h2>❓ Quiz</h2>
        <p>Du bekommst nach jeder Frage sofort Rückmeldung mit Erklärung. ${t.fragen.length} Fragen gibt es insgesamt.</p>
        ${kapMitFragen.length ? `<label>Kapitel</label>
        <select id="q-kap"><option value="">Alle Kapitel</option>${kapMitFragen.map((k) => `<option value="${k.id}" ${k.id === kapitelVorwahl ? 'selected' : ''}>${esc(k.titel)} (${t.fragen.filter((q) => q.kapitel === k.id).length})</option>`).join('')}</select>` : ''}
        <label>Anzahl Fragen</label>
        <div class="chips" id="q-anz">
          <button class="chip" data-n="5">5</button><button class="chip an" data-n="10">10</button>
          <button class="chip" data-n="20">20</button><button class="chip" data-n="9999">Alle</button>
        </div>
        <div class="row" style="margin-top:22px">
          <button class="btn primary" id="q-start">Quiz starten ▶</button>
          ${falsch ? `<button class="btn" id="q-falsch">🔁 Meine Fehler üben (${falsch})</button>` : ''}
        </div>
        <p class="hilfe" style="margin-top:16px">${f.quiz.runs ? `Bisher ${f.quiz.runs} Quiz-Runden · bestes Ergebnis ${f.quiz.best}%` : 'Noch kein Quiz gemacht – los geht’s!'}</p>
      </div>`;
    $$('#q-anz .chip', el).forEach((c) => c.onclick = () => { $$('#q-anz .chip', el).forEach((x) => x.classList.remove('an')); c.classList.add('an'); });
    $('#q-start', el).onclick = () => start(el, t, { modus: 'ueben', anzahl: +$('#q-anz .chip.an', el).dataset.n, kapitel: $('#q-kap', el)?.value || '', kopf });
    const fb = $('#q-falsch', el);
    if (fb) fb.onclick = () => start(el, t, { modus: 'ueben', anzahl: 9999, liste: Object.keys(f.falsch).map(Number), kopf });
  }

  /* ---------- Quiz-Ablauf ---------- */
  function start(el, t, o) {
    let pool = t.fragen.map((q, i) => ({ q, i }));
    if (o.kapitel) pool = pool.filter((x) => x.q.kapitel === o.kapitel);
    if (o.liste) pool = pool.filter((x) => o.liste.includes(x.i));
    pool = mischen(pool).slice(0, o.anzahl || 10);
    if (!pool.length) { L.toast('Keine passenden Fragen gefunden'); return; }
    const probe = o.modus === 'probe';
    const runde = { pos: 0, erg: [] };
    let ende = probe ? Date.now() + o.minuten * 60000 : 0, uhr = null;

    function zeige() {
      window.scrollTo(0, 0);
      const { q } = pool[runde.pos];
      el.innerHTML = o.kopf + `
        <div class="quiz-box">
          <div class="quiz-kopf"><span>Frage ${runde.pos + 1} von ${pool.length}</span>
            ${probe ? '<span class="timer" id="uhr"></span>' : `<span>✔ ${runde.erg.filter((e) => e.punkte === 1).length} richtig</span>`}
            <button class="btn small ghost" id="abbruch">✕ Beenden</button></div>
          <div class="balken" style="margin-bottom:16px"><div style="width:${(runde.pos / pool.length) * 100}%"></div></div>
          <div class="frage-karte">
            <div class="typ">${TYPNAME[q.typ] || ''}</div>
            <p class="frage">${q.typ === 'lueckentext' ? (q.frage || 'Fülle die Lücken aus.') : q.frage}</p>
            <div id="antwortbox"></div>
            <div id="fb"></div>
          </div>
          <div class="quiz-fuss"><span></span><button class="btn primary" id="weiter">${probe ? (runde.pos === pool.length - 1 ? 'Abgeben ✔' : 'Weiter →') : 'Prüfen'}</button></div>
        </div>`;
      const box = $('#antwortbox', el), btn = $('#weiter', el);
      let geprueft = false;
      const pruefen = () => {
        if (geprueft) return weiter();
        if (!api.fertig()) { L.toast('Bitte zuerst antworten'); return; }
        geprueft = true;
        const e = api.auswerten(); runde.erg.push({ ...e, i: pool[runde.pos].i });
        api.sperren();
        const gut = e.punkte >= 0.999;
        $('#fb', el).innerHTML = `<div class="feedback ${gut ? 'ok' : 'nok'}"><b>${gut ? '🎉 Richtig!' : e.punkte > 0 ? '🟡 Teilweise richtig' : '❌ Leider falsch'}</b>
          ${!gut ? `<div>Richtig wäre: <b style="display:inline">${e.loesung}</b></div>` : ''}${q.erklaerung ? `<div style="margin-top:6px">${q.erklaerung}</div>` : ''}</div>`;
        btn.textContent = runde.pos === pool.length - 1 ? 'Ergebnis anzeigen' : 'Nächste Frage →';
        btn.focus({ preventScroll: true });
        $('#fb .feedback', el).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
      const weiter = () => {
        if (probe) { runde.erg.push({ ...api.auswerten(), i: pool[runde.pos].i }); }
        runde.pos++;
        runde.pos < pool.length ? zeige() : ergebnis();
      };
      const sofortMc = probe ? null : () => pruefen();
      const api = typen[q.typ](box, q, q.typ === 'eingabe' ? (probe ? () => weiter() : () => pruefen()) : sofortMc);
      btn.onclick = probe ? () => { if (!api.fertig() && !confirm('Du hast noch nicht geantwortet. Trotzdem weiter?')) return; weiter(); } : pruefen;
      $('#abbruch', el).onclick = () => { if (confirm('Quiz wirklich beenden? Der Fortschritt dieser Runde geht verloren.')) { clearInterval(uhr); L.route(); } };
      document.onkeydown = (e) => {
        if (e.key === 'Enter' && geprueft && !['INPUT', 'BUTTON', 'SELECT', 'A'].includes(document.activeElement?.tagName)) { e.preventDefault(); weiter(); }
      };
    }

    function tick() {
      const rest = Math.max(0, ende - Date.now());
      const u = $('#uhr', el);
      if (!u) { clearInterval(uhr); return; } // Seite verlassen -> Probe abgebrochen
      u.textContent = `⏱️ ${Math.floor(rest / 60000)}:${String(Math.floor(rest / 1000) % 60).padStart(2, '0')}`;
      if (rest <= 0) {
        clearInterval(uhr); L.toast('⏰ Zeit ist um!');
        while (runde.erg.length < pool.length) runde.erg.push({ punkte: 0, gegeben: 'nicht bearbeitet', loesung: '', i: pool[runde.erg.length].i });
        ergebnis();
      }
    }
    if (probe) { uhr = setInterval(tick, 500); }

    function ergebnis() {
      clearInterval(uhr); document.onkeydown = null;
      const punkte = runde.erg.reduce((s, e) => s + e.punkte, 0);
      const p = Math.round((punkte / pool.length) * 100);
      const n = note(p);
      const f = L.fp(t.id);
      f.falsch ||= {};
      runde.erg.forEach((e) => { if (e.punkte >= 0.999) delete f.falsch[e.i]; else f.falsch[e.i] = 1; });
      if (probe) { f.probe.runs++; if (!f.probe.best || +n.n < +f.probe.best) f.probe.best = n.n; }
      else { f.quiz.runs++; f.quiz.best = Math.max(f.quiz.best || 0, p); f.quiz.last = p; }
      L.speichern();
      const farbe = p >= 78 ? 'var(--good)' : p >= 50 ? 'var(--warn)' : 'var(--bad)';
      const spruch = p >= 90 ? 'Hervorragend! Du bist bereit für die Probe. 🏆' : p >= 65 ? 'Gut gemacht! Schau dir die Fehler noch einmal an. 💪' : p >= 50 ? 'Bestanden – aber da geht noch mehr. Lies die Kapitel mit Fehlern nochmal. 📖' : 'Nicht aufgeben! Lies die Erklärung nochmal und übe die Fehler. 🔁';
      const liste = runde.erg.map((e, k) => {
        const q = t.fragen[e.i]; const gut = e.punkte >= 0.999;
        if (!probe && gut) return '';
        const kap = t.kapitel.find((x) => x.id === q.kapitel);
        return `<div class="eintrag ${gut ? '' : 'f'}"><b>${k + 1}. ${q.typ === 'lueckentext' ? esc(q.text).replace(/\{(.+?)\}/g, '___') : q.frage}</b>
          <small>Deine Antwort: ${e.gegeben}</small>${!gut ? `<small>Richtig: <b>${e.loesung}</b></small>` : ''}
          ${q.erklaerung && !gut ? `<small>💡 ${q.erklaerung}</small>` : ''}
          ${kap && !gut ? `<small><a href="#/t/${encodeURIComponent(t.id)}/lesen/${kap.id}">→ Nachlesen: ${esc(kap.titel)}</a></small>` : ''}</div>`;
      }).join('');
      el.innerHTML = o.kopf + `
        <div class="quiz-box">
          <div class="setup" style="text-align:center">
            <h2>${probe ? '📝 Probe-Ergebnis' : '🏁 Quiz geschafft!'}</h2>
            <div class="ergebnis-kreis" style="background:conic-gradient(${farbe} ${p * 3.6}deg, var(--panel2) 0)"><div style="background:var(--panel);width:118px;height:118px;border-radius:50%;display:grid;place-items:center">${p}%</div></div>
            <p>${Math.round(punkte * 10) / 10} von ${pool.length} Punkten</p>
            <p class="note">Note (ungefähr): ${n.n} – ${n.text}</p>
            <p>${spruch}</p>
            <div class="row" style="justify-content:center">
              <button class="btn primary" id="nochmal">🔁 Nochmal</button>
              ${runde.erg.some((e) => e.punkte < 0.999) ? '<button class="btn" id="fehler">Nur die Fehler üben</button>' : ''}
              <a class="btn ghost" href="#/t/${encodeURIComponent(t.id)}">📖 Zur Erklärung</a>
            </div>
          </div>
          ${liste ? `<h3>${probe ? 'Alle Aufgaben' : 'Das solltest du nochmal anschauen'}</h3><div class="auswertung">${liste}</div>` : ''}
        </div>`;
      $('#nochmal', el).onclick = () => start(el, t, o);
      const fe = $('#fehler', el);
      if (fe) fe.onclick = () => start(el, t, { ...o, modus: 'ueben', liste: runde.erg.filter((e) => e.punkte < 0.999).map((e) => e.i), anzahl: 9999, kapitel: '' });
      window.scrollTo(0, 0);
    }
    zeige();
    if (probe) tick();
  }

  /* ---------- Karteikarten (Lernkartei mit 4 Fächern) ---------- */
  function seite(el, t, kopf) {
    const f = L.fp(t.id);
    let nurUnsicher = false, umgedreht = false, stapel = [], pos = 0;
    const fach = (i) => f.karten[i] || 0;
    function mischenNeu() {
      stapel = t.karten.map((_, i) => i).filter((i) => !nurUnsicher || fach(i) < 2);
      stapel = mischen(stapel).sort((a, b) => fach(a) - fach(b));
      pos = 0;
    }
    function zeichnen() {
      const zaehl = [0, 1, 2, 3].map((b) => t.karten.filter((_, i) => fach(i) === b).length);
      const i = stapel[pos];
      const k = t.karten[i];
      const vorne = k && (umgedreht ? k.r : k.v), hinten = k && (umgedreht ? k.v : k.r);
      el.innerHTML = kopf + `
        <div class="karten-buehne">
          <div class="boxen"><span>🆕 Neu: ${zaehl[0]}</span><span>🔴 Unsicher: ${zaehl[1]}</span><span>🟡 Fast: ${zaehl[2]}</span><span>🟢 Sicher: ${zaehl[3]}</span></div>
          <div class="row" style="justify-content:center;margin-bottom:14px">
            <button class="chip ${nurUnsicher ? 'an' : ''}" id="k-unsicher">Nur unsichere Karten</button>
            <button class="chip ${umgedreht ? 'an' : ''}" id="k-um">Rückseite zuerst</button>
            <button class="chip" id="k-misch">🔀 Neu mischen</button>
          </div>
          ${k ? `
          <p class="hilfe" style="text-align:center">Karte ${pos + 1} von ${stapel.length} · ${'ontouchstart' in window ? 'Antippen = umdrehen · danach wischen: → gewusst, ← nicht gewusst' : 'Klicke auf die Karte (oder Leertaste) zum Umdrehen'}</p>
          <div class="flipkarte" id="karte">
            <div class="seite"><small>Frage</small>${vorne}</div>
            <div class="seite hinten"><small>Antwort</small>${hinten}</div>
          </div>
          <div class="row" style="justify-content:center;margin-top:18px">
            <button class="btn bad" id="k-nein">✘ Wusste ich nicht <small>(1)</small></button>
            <button class="btn good" id="k-ja">✔ Gewusst <small>(2)</small></button>
          </div>` : `<div class="setup" style="text-align:center"><h2>🎉 Stapel durch!</h2><p>${nurUnsicher ? 'Keine unsicheren Karten mehr übrig.' : 'Du hast alle Karten einmal gesehen.'}</p><button class="btn primary" id="k-neu">Nochmal von vorn</button></div>`}
        </div>`;
      $('#k-unsicher', el).onclick = () => { nurUnsicher = !nurUnsicher; mischenNeu(); zeichnen(); };
      $('#k-um', el).onclick = () => { umgedreht = !umgedreht; zeichnen(); };
      $('#k-misch', el).onclick = () => { mischenNeu(); zeichnen(); };
      const neu = $('#k-neu', el); if (neu) neu.onclick = () => { mischenNeu(); zeichnen(); };
      if (!k) { document.onkeydown = null; return; }
      const karte = $('#karte', el);
      const drehen = () => karte.classList.toggle('um');
      karte.onclick = drehen;
      // Wischen auf dem Handy (erst nach dem Umdrehen): rechts = gewusst, links = nicht gewusst
      let startX = null;
      karte.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
      karte.addEventListener('touchend', (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX; startX = null;
        if (Math.abs(dx) > 70 && karte.classList.contains('um')) { e.preventDefault(); bewerten(dx > 0); }
      });
      const bewerten = (gewusst) => {
        f.karten[i] = gewusst ? (fach(i) === 0 ? 2 : Math.min(3, fach(i) + 1)) : 1; L.speichern();
        pos++; zeichnen();
      };
      $('#k-ja', el).onclick = () => bewerten(true);
      $('#k-nein', el).onclick = () => bewerten(false);
      document.onkeydown = (e) => {
        if (!document.body.contains(karte)) { document.onkeydown = null; return; }
        if (e.code === 'Space') { e.preventDefault(); drehen(); }
        if (e.key === '1') bewerten(false);
        if (e.key === '2') bewerten(true);
      };
      L.widgetsStarten(el, t);
    }
    if (!t.karten.length) { el.innerHTML = kopf + '<div class="leer">Keine Karteikarten vorhanden.</div>'; return; }
    mischenNeu(); zeichnen();
  }

  L.quiz = { setup, start, typen, norm, note };
  L.karten = { seite };
  window.addEventListener('hashchange', () => { document.onkeydown = null; });
})(window.Lernseite);
