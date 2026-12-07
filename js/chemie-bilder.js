/* Chemie-Bilder: animierte und interaktive Abbildungen */
(function (L) {
  'use strict';
  const { $, $$ } = L;
  const C = L.chemie;
  const ease = (t) => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  function animiere(ms, schritt, fertig) {
    const t0 = performance.now();
    const f = (now) => { const t = Math.min(1, (now - t0) / ms); schritt(ease(t)); if (t < 1) requestAnimationFrame(f); else if (fertig) fertig(); };
    requestAnimationFrame(f);
  }
  const zufall = (a, b) => a + Math.random() * (b - a);

  /* ---------- Ionenbildung: Elektronenübergang ---------- */
  const PAARE = { 'Na,Cl': 'Natrium + Chlor', 'Li,F': 'Lithium + Fluor', 'K,Cl': 'Kalium + Chlor', 'Mg,O': 'Magnesium + Sauerstoff', 'Ca,O': 'Calcium + Sauerstoff', 'Mg,S': 'Magnesium + Schwefel' };
  L.widgets.transfer = (el) => {
    let paar = el.dataset.paar || 'Na,Cl';
    el.classList.add('widget');
    function bauen() {
      const [mS, nS] = paar.split(','); const m = C.SYM[mS], n = C.SYM[nS];
      const sm = C.schalen(m.z), sn = C.schalen(n.z);
      const anz = m.hg; // abgegebene Elektronen
      const rM = 34 + (sm.length - 1) * 22, rN = 34 + (sn.length - 1) * 22;
      const mx = 40 + rM + 10, nx = 640 - 40 - rN - 10, cy = 150;
      const edelM = C.EL[m.z - m.hg], edelN = C.EL[n.z + (8 - n.hg)];
      const lad = (k, p) => (k > 1 ? k : '') + (p ? '+' : '−');
      const start = C.elektronenPositionen(anz, rM, mx, cy);
      const ziel = C.elektronenPositionen(8, rN, nx, cy).slice(n.hg, n.hg + anz);
      el.innerHTML = `<div class="w-titel">⚡ So entstehen Ionen: Elektronenübergang</div>
        <div class="row" style="justify-content:center;margin-bottom:6px">
          <select id="tr-paar">${Object.entries(PAARE).map(([k, v]) => `<option value="${k}" ${k === paar ? 'selected' : ''}>${v}</option>`).join('')}</select>
          <button class="btn primary small" id="tr-los">▶ Elektronenübergang zeigen</button>
          <button class="btn small" id="tr-reset">↺ Zurück</button>
        </div>
        <svg viewBox="0 0 640 320" style="width:100%;max-width:640px;display:block;margin:auto">${C.DEFS}
          <g id="tr-m">${C.atomTeile(m.z, { schalen: sm.slice(0, -1), geist: true, cx: mx, cy, sym: m.sym })}</g>
          <g>${C.atomTeile(n.z, { cx: nx, cy, sym: n.sym })}</g>
          <g id="tr-e">${start.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" style="fill:var(--elektron);stroke:#000;stroke-opacity:.4"/>`).join('')}</g>
          <text id="tr-lm" x="${mx}" y="300" text-anchor="middle" style="fill:var(--text);font-weight:700;font-size:17px">${m.sym}-Atom (${sm.join('-')})</text>
          <text id="tr-ln" x="${nx}" y="300" text-anchor="middle" style="fill:var(--text);font-weight:700;font-size:17px">${n.sym}-Atom (${sn.join('-')})</text>
          <text id="tr-qm" x="${mx + rM - 6}" y="${cy - rM + 4}" style="fill:var(--kation);font-weight:800;font-size:30px;opacity:0">${lad(anz, true)}</text>
          <text id="tr-qn" x="${nx + rN - 6}" y="${cy - rN + 4}" style="fill:var(--anion);font-weight:800;font-size:30px;opacity:0">${lad(anz, false)}</text>
        </svg>
        <div id="tr-text" class="rechenweg"><b>${m.name}</b> hat ${anz} Außenelektron${anz > 1 ? 'en' : ''}, <b>${n.name}</b> hat ${n.hg}. Beide wollen eine volle Außenschale (8 Elektronen). Drücke ▶!</div>`;
      $('#tr-paar', el).onchange = (e) => { paar = e.target.value; bauen(); };
      $('#tr-reset', el).onclick = bauen;
      $('#tr-los', el).onclick = (e) => {
        e.target.disabled = true;
        const kreise = $$('#tr-e circle', el);
        animiere(1800, (t) => {
          kreise.forEach((c, i) => {
            const [x0, y0] = start[i], [x1, y1] = ziel[i];
            c.setAttribute('cx', x0 + (x1 - x0) * t);
            c.setAttribute('cy', y0 + (y1 - y0) * t - Math.sin(Math.PI * t) * 70);
          });
        }, () => {
          kreise.forEach((c) => { c.style.fill = 'var(--info)'; });
          $('#tr-m circle[stroke-dasharray]', el)?.setAttribute('opacity', '0');
          $$('#tr-m circle', el).forEach((c) => { if (c.getAttribute('stroke-dasharray')) c.style.opacity = 0; });
          $('#tr-qm', el).style.opacity = 1; $('#tr-qn', el).style.opacity = 1;
          $('#tr-lm', el).textContent = `${m.sym}${C.hoch(lad(anz, true).replace('−', '-'))}-Ion (${sm.slice(0, -1).join('-')})`;
          $('#tr-ln', el).textContent = `${n.sym}${C.hoch(lad(anz, false).replace('−', '-'))}-Ion (${[...sn.slice(0, -1), 8].join('-')})`;
          $('#tr-text', el).innerHTML = `<span class="formel">${m.sym} → ${m.sym}<sup>${lad(anz, true)}</sup> + ${anz > 1 ? anz + ' ' : ''}e<sup>−</sup></span> &nbsp;&nbsp;|&nbsp;&nbsp; <span class="formel">${n.sym} + ${anz > 1 ? anz + ' ' : ''}e<sup>−</sup> → ${n.sym}<sup>${lad(anz, false)}</sup></span><br>
            Das <b>${m.sym}<sup>${lad(anz, true)}</sup>-Ion</b> hat jetzt die Elektronenhülle von <b>${edelM.name}</b>, das <b>${n.sym}<sup>${lad(anz, false)}</sup>-Ion</b> die von <b>${edelN.name}</b> → beide haben <b>Edelgaskonfiguration</b>. Die entgegengesetzt geladenen Ionen ziehen sich an: <b>Ionenbindung</b>!`;
        });
      };
    }
    bauen();
  };

  /* ---------- Metallbindung: Atomrümpfe im Elektronengas ---------- */
  L.widgets.metallgitter = (el) => {
    el.classList.add('widget');
    const W = 520, H = 300, sp = 70;
    let ruempfe = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
      ruempfe += `<g class="${r < 2 ? 'mg-oben' : ''}"><circle cx="${45 + c * sp}" cy="${45 + r * sp}" r="25" style="fill:var(--metall);stroke:#000;stroke-opacity:.25"/><text x="${45 + c * sp}" y="${47 + r * sp}" text-anchor="middle" dominant-baseline="middle" style="fill:#fff;font-weight:800;font-size:22px">+</text></g>`;
    }
    const pkt = [];
    while (pkt.length < 46) {
      const x = zufall(5, W - 5), y = zufall(12, H - 12);
      const dx = ((x - 45) % sp + sp) % sp, dy = ((y - 45) % sp + sp) % sp;
      const nah = Math.hypot(Math.min(dx, sp - dx), Math.min(dy, sp - dy)) < 31;
      if (!nah) pkt.push([x, y]);
    }
    const elek = (off) => pkt.map(([x, y]) => `<circle class="wackel" cx="${x + off}" cy="${y}" r="5" style="fill:var(--elektron);animation-delay:${(-Math.random() * 1.6).toFixed(2)}s"/>`).join('');
    el.innerHTML = `<div class="w-titel">🔩 Metallbindung: Atomrümpfe und Elektronengas</div>
      <style>@keyframes mgDrift { to { transform: translateX(${W}px); } } .mg-strom { animation: mgDrift 5s linear infinite; } .mg-oben { transition: transform 1s ease; }</style>
      <div class="row" style="justify-content:center;margin-bottom:8px">
        <button class="btn small" id="mg-strom">⚡ Spannung anlegen</button>
        <button class="btn small" id="mg-hammer">🔨 Verformen (Hammerschlag)</button>
      </div>
      <svg viewBox="-30 0 ${W + 60} ${H}" style="width:100%;max-width:600px;display:block;margin:auto">
        <defs><clipPath id="mg-clip"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs>
        <rect x="0" y="0" width="${W}" height="${H}" rx="14" style="fill:var(--panel);stroke:var(--line)"/>
        <g clip-path="url(#mg-clip)">${ruempfe}<g id="mg-e">${elek(0)}${elek(-W)}</g></g>
        <g id="mg-pole" style="opacity:0"><text x="-16" y="${H / 2 + 8}" text-anchor="middle" style="fill:var(--info);font-size:28px;font-weight:800">−</text><text x="${W + 16}" y="${H / 2 + 8}" text-anchor="middle" style="fill:var(--bad);font-size:28px;font-weight:800">+</text></g>
      </svg>
      <p class="rechenweg" id="mg-text"><b style="color:var(--metall)">Blaue Kreise</b> = positiv geladene Atomrümpfe (Atomkern + innere Schalen) · <b style="color:var(--elektron)">gelbe Punkte</b> = frei bewegliche Außenelektronen („Elektronengas“)</p>`;
    let strom = false, hammer = false;
    $('#mg-strom', el).onclick = () => {
      strom = !strom;
      $('#mg-e', el).classList.toggle('mg-strom', strom);
      $('#mg-pole', el).style.opacity = strom ? 1 : 0;
      $('#mg-strom', el).textContent = strom ? '⏹ Spannung aus' : '⚡ Spannung anlegen';
      $('#mg-text', el).innerHTML = strom ? '⚡ Die freien Elektronen wandern vom Minuspol zum Pluspol → <b>Metalle leiten elektrischen Strom</b>. Genauso transportieren sie Wärme → Metalle leiten auch Wärme gut.' : '<b style="color:var(--metall)">Blaue Kreise</b> = positiv geladene Atomrümpfe · <b style="color:var(--elektron)">gelbe Punkte</b> = frei bewegliche Außenelektronen („Elektronengas“)';
    };
    $('#mg-hammer', el).onclick = () => {
      hammer = !hammer;
      $$('.mg-oben', el).forEach((g) => { g.style.transform = hammer ? `translateX(${sp}px)` : ''; });
      $('#mg-text', el).innerHTML = hammer ? '🔨 Die Schichten der Atomrümpfe gleiten aneinander vorbei. Das Elektronengas hält sie trotzdem zusammen → <b>Metalle sind verformbar</b> (man kann sie biegen, hämmern, zu Draht ziehen), sie zerbrechen nicht.' : 'Die Atomrümpfe sind wieder an ihrem Platz.';
    };
  };

  /* ---------- Ionengitter (Kochsalz, 3D) ---------- */
  L.widgets.ionengitter = (el) => {
    el.classList.add('widget');
    const pos = (i, j, k) => [80 + i * 95 + k * 48, 300 - j * 95 - k * 36];
    const ionen = [];
    for (let k = 2; k >= 0; k--) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) ionen.push({ i, j, k, cl: (i + j + k) % 2 === 0 });
    let linien = '';
    ionen.forEach((a) => {
      const [x, y] = pos(a.i, a.j, a.k);
      if (a.i < 2) { const [x2, y2] = pos(a.i + 1, a.j, a.k); linien += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}"/>`; }
      if (a.j < 2) { const [x2, y2] = pos(a.i, a.j + 1, a.k); linien += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}"/>`; }
      if (a.k < 2) { const [x2, y2] = pos(a.i, a.j, a.k + 1); linien += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}"/>`; }
    });
    const kugeln = ionen.map((a) => {
      const [x, y] = pos(a.i, a.j, a.k);
      const nachbar = Math.abs(a.i - 1) + Math.abs(a.j - 1) + Math.abs(a.k - 1);
      return `<g class="ig-ion" data-n="${nachbar}"><circle cx="${x}" cy="${y}" r="${a.cl ? 27 : 16}" fill="url(#${a.cl ? 'ig-cl' : 'ig-na'})"/><text x="${x}" y="${y + 1}" text-anchor="middle" dominant-baseline="middle" style="fill:#10151a;font-weight:800;font-size:${a.cl ? 13 : 10}px">${a.cl ? 'Cl⁻' : 'Na⁺'}</text></g>`;
    }).join('');
    el.innerHTML = `<div class="w-titel">🧊 Ionengitter von Kochsalz (NaCl)</div>
      <div class="row" style="justify-content:center;margin-bottom:6px"><button class="btn small" id="ig-n">🔍 Nachbarn eines Na⁺-Ions zeigen</button></div>
      <svg viewBox="20 0 440 350" style="width:100%;max-width:460px;display:block;margin:auto">
        <defs>
          <radialGradient id="ig-cl" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#b2f2bb"/><stop offset="1" stop-color="#2f9e44"/></radialGradient>
          <radialGradient id="ig-na" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#e5dbff"/><stop offset="1" stop-color="#7048e8"/></radialGradient>
        </defs>
        <g style="stroke:var(--muted);stroke-width:2;opacity:.6">${linien}</g>${kugeln}
      </svg>
      <div class="legende" style="justify-content:center"><span><i style="background:#7048e8;border-radius:50%"></i>Natrium-Ion Na⁺ (klein, positiv)</span><span><i style="background:#2f9e44;border-radius:50%"></i>Chlorid-Ion Cl⁻ (groß, negativ)</span></div>
      <p class="rechenweg" id="ig-text">Die Ionen sind ganz regelmäßig abwechselnd angeordnet. Darum haben Kochsalzkristalle die Form von <b>Würfeln</b>.</p>`;
    let an = false;
    $('#ig-n', el).onclick = () => {
      an = !an;
      $$('.ig-ion', el).forEach((g) => { g.style.opacity = !an || +g.dataset.n <= 1 ? 1 : .15; });
      $('#ig-text', el).innerHTML = an ? 'Das Na⁺-Ion in der Mitte ist von <b>6 Cl⁻-Ionen</b> umgeben (oben, unten, links, rechts, vorne, hinten). Umgekehrt ist jedes Cl⁻ von 6 Na⁺ umgeben. Man sagt: <b>Koordinationszahl 6</b>.' : 'Die Ionen sind ganz regelmäßig abwechselnd angeordnet. Darum haben Kochsalzkristalle die Form von <b>Würfeln</b>.';
    };
  };

  /* ---------- Salze sind spröde ---------- */
  L.widgets.sproede = (el) => {
    el.classList.add('widget');
    const reihe = (y, startPlus, cls) => `<g class="${cls}" style="transition:transform 1s ease">${Array.from({ length: 8 }, (_, i) => {
      const plus = (i % 2 === 0) === startPlus; const x = 50 + i * 60;
      return `<circle cx="${x}" cy="${y}" r="${plus ? 20 : 27}" style="fill:${plus ? 'var(--kation)' : 'var(--anion)'}"/><text x="${x}" y="${y + 1}" text-anchor="middle" dominant-baseline="middle" style="fill:#10151a;font-weight:800;font-size:22px">${plus ? '+' : '−'}</text>`;
    }).join('')}</g>`;
    el.innerHTML = `<div class="w-titel">💥 Warum Salzkristalle zerbrechen (spröde sind)</div>
      <div class="row" style="justify-content:center;margin-bottom:6px"><button class="btn small primary" id="sp-los">👊 Kraft von der Seite</button><button class="btn small" id="sp-reset">↺ Zurück</button></div>
      <svg viewBox="0 0 540 260" style="width:100%;max-width:560px;display:block;margin:auto">
        ${reihe(70, true, 'sp-o')}${reihe(130, false, '')}${reihe(190, true, '')}
        <g id="sp-blitz" style="opacity:0;transition:opacity .4s">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<text x="${110 + i * 60}" y="104" text-anchor="middle" style="fill:var(--bad);font-size:20px;font-weight:800">⇅</text>`).join('')}</g>
      </svg>
      <p class="rechenweg" id="sp-text">Im Ionengitter ist jedes Ion von entgegengesetzt geladenen Ionen umgeben – sie ziehen sich an.</p>`;
    $('#sp-los', el).onclick = () => {
      const o = $('.sp-o', el);
      o.style.transform = 'translateX(60px)';
      setTimeout(() => { $('#sp-blitz', el).style.opacity = 1; $('#sp-text', el).innerHTML = '⚠️ Die obere Schicht verrutscht um eine Ionenposition. Jetzt liegen <b>gleich geladene Ionen</b> übereinander (+ über +, − über −). Sie <b>stoßen sich ab</b> …'; }, 1000);
      setTimeout(() => { o.style.transform = 'translate(80px,-40px) rotate(-6deg)'; $('#sp-text', el).innerHTML = '💥 … und der Kristall <b>bricht auseinander</b>. Darum sind Salze <b>hart, aber spröde</b>. (Metalle dagegen sind verformbar – dort hält das Elektronengas alles zusammen.)'; }, 2100);
    };
    $('#sp-reset', el).onclick = () => L.widgets.sproede(el);
  };

  /* ---------- Leitfähigkeits-Versuch ---------- */
  const STOFFE = {
    dest: ['Destilliertes Wasser', false, 'Reines Wasser enthält (fast) keine Ionen → <b>kein Strom</b>, die Lampe bleibt aus.'],
    zucker: ['Zuckerwasser', false, 'Zucker besteht aus Molekülen (Elektronenpaarbindungen), nicht aus Ionen. Die Moleküle sind ungeladen → <b>kein Strom</b>.'],
    fest: ['Festes Kochsalz', false, 'Im festen Salz sind die Ionen im Ionengitter <b>fest an ihrem Platz</b>. Sie können nicht wandern → <b>kein Strom</b>.'],
    loesung: ['Kochsalzlösung (Salzwasser)', true, 'Beim Lösen zerfällt das Ionengitter. Die Ionen werden <b>frei beweglich</b>: Na⁺ wandert zum Minuspol, Cl⁻ zum Pluspol → <b>Strom fließt</b>, die Lampe leuchtet!'],
    schmelze: ['Salzschmelze (über 801 °C)', true, 'Auch beim Schmelzen bricht das Gitter auf. Die Ionen sind frei beweglich → <b>Strom fließt</b>.'],
  };
  L.widgets.leitfaehigkeit = (el) => {
    el.classList.add('widget');
    let stoff = 'loesung';
    const X0 = 168, BR = 184; // Bereich zwischen den Elektroden
    function teilchen() {
      const s = STOFFE[stoff];
      if (stoff === 'fest') {
        let g = '';
        for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const kat = (r + c) % 2; g += `<circle cx="${205 + c * 22}" cy="${225 + r * 20}" r="${kat ? 7 : 10}" style="fill:${kat ? 'var(--kation)' : 'var(--anion)'}"/>`; }
        return g;
      }
      if (!s[1]) {
        let g = '';
        for (let i = 0; i < 12; i++) {
          const x = zufall(X0 + 10, X0 + BR - 10), y = zufall(170, 295);
          g += stoff === 'zucker' && i % 2 ? `<g class="wackel" style="animation-delay:-${i / 5}s"><polygon points="${[0, 60, 120, 180, 240, 300].map((a) => `${x + 9 * Math.cos(a * Math.PI / 180)},${y + 9 * Math.sin(a * Math.PI / 180)}`).join(' ')}" style="fill:#fff;opacity:.8"/></g>`
            : `<g class="wackel" style="animation-delay:-${i / 5}s"><circle cx="${x}" cy="${y}" r="6" style="fill:#e03131"/><circle cx="${x - 6}" cy="${y + 5}" r="3.5" style="fill:#fff"/><circle cx="${x + 6}" cy="${y + 5}" r="3.5" style="fill:#fff"/></g>`;
        }
        return g;
      }
      const punkte = Array.from({ length: 7 }, () => [zufall(0, BR), zufall(170, 295)]);
      const punkte2 = Array.from({ length: 7 }, () => [zufall(0, BR), zufall(170, 295)]);
      const kat = (off) => punkte.map(([x, y]) => `<g><circle cx="${X0 + x + off}" cy="${y}" r="9" style="fill:var(--kation)"/><text x="${X0 + x + off}" y="${y + 1}" text-anchor="middle" dominant-baseline="middle" style="font-size:9px;font-weight:800;fill:#10151a">Na⁺</text></g>`).join('');
      const an = (off) => punkte2.map(([x, y]) => `<g><circle cx="${X0 + x + off}" cy="${y}" r="11" style="fill:var(--anion)"/><text x="${X0 + x + off}" y="${y + 1}" text-anchor="middle" dominant-baseline="middle" style="font-size:9px;font-weight:800;fill:#10151a">Cl⁻</text></g>`).join('');
      return `<g clip-path="url(#lf-clip)"><g class="lf-links">${kat(0)}${kat(BR)}</g><g class="lf-rechts">${an(0)}${an(-BR)}</g></g>`;
    }
    function bauen() {
      const s = STOFFE[stoff], an = s[1];
      const fluessig = stoff !== 'fest';
      el.innerHTML = `<div class="w-titel">💡 Versuch: Welche Stoffe leiten elektrischen Strom?</div>
        <style>@keyframes lfL { to { transform: translateX(-${BR}px); } } @keyframes lfR { to { transform: translateX(${BR}px); } } .lf-links { animation: lfL 7s linear infinite; } .lf-rechts { animation: lfR 7s linear infinite; }</style>
        <div class="chips" style="justify-content:center;margin-bottom:8px">${Object.entries(STOFFE).map(([k, v]) => `<button class="chip ${k === stoff ? 'an' : ''}" data-s="${k}">${v[0]}</button>`).join('')}</div>
        <svg viewBox="60 0 400 330" style="width:100%;max-width:470px;display:block;margin:auto">
          <defs><clipPath id="lf-clip"><rect x="${X0}" y="150" width="${BR}" height="160"/></clipPath>
            <radialGradient id="lf-glow"><stop offset="0" stop-color="#fff59d"/><stop offset=".5" stop-color="#ffd43b" stop-opacity=".7"/><stop offset="1" stop-color="#ffd43b" stop-opacity="0"/></radialGradient></defs>
          <path d="M150 110 V40 H370 V110" style="fill:none;stroke:var(--muted);stroke-width:3"/>
          <rect x="290" y="30" width="7" height="20" style="fill:var(--text)"/><rect x="306" y="24" width="3" height="32" style="fill:var(--text)"/>
          <text x="282" y="22" style="fill:var(--info);font-weight:800;font-size:18px">−</text><text x="314" y="22" style="fill:var(--bad);font-weight:800;font-size:18px">+</text>
          ${an ? '<circle cx="215" cy="40" r="40" fill="url(#lf-glow)"/>' : ''}
          <circle cx="215" cy="40" r="15" style="fill:${an ? '#ffe066' : 'var(--panel2)'};stroke:var(--muted);stroke-width:2"/>
          <path d="M207 40 l4 -6 l4 12 l4 -12 l4 6" style="fill:none;stroke:${an ? '#e67700' : 'var(--muted)'};stroke-width:1.5"/>
          <path d="M110 100 V300 Q110 315 125 315 H395 Q410 315 410 300 V100" style="fill:none;stroke:var(--muted);stroke-width:3"/>
          ${fluessig ? `<rect x="112" y="150" width="296" height="163" rx="4" style="fill:${stoff === 'schmelze' ? 'rgba(255,146,43,.35)' : 'rgba(77,171,247,.22)'}"/>` : ''}
          <rect x="142" y="110" width="16" height="185" style="fill:#868e96"/><rect x="362" y="110" width="16" height="185" style="fill:#868e96"/>
          <text x="150" y="102" text-anchor="middle" style="fill:var(--info);font-weight:800;font-size:13px">Minuspol</text>
          <text x="370" y="102" text-anchor="middle" style="fill:var(--bad);font-weight:800;font-size:13px">Pluspol</text>
          ${teilchen()}
          <text x="260" y="300" text-anchor="middle" style="fill:var(--muted);font-size:12px"></text>
        </svg>
        <div class="box ${an ? 'merke' : 'achtung'}"><span class="titel">${s[0]}: ${an ? '💡 Lampe leuchtet' : '⚫ Lampe bleibt aus'}</span>${s[2]}</div>`;
      $$('.chip', el).forEach((c) => c.onclick = () => { stoff = c.dataset.s; bauen(); });
    }
    bauen();
  };

  /* ---------- Valenzstrichformeln (Moleküle) ---------- */
  const MOL = {
    H2: { name: 'Wasserstoff H₂', a: [['H', 0, 0], ['H', 1, 0]], b: [[0, 1, 1]], form: 'linear (gestreckt)', text: 'Jedes H-Atom hat 1 Elektron. Gemeinsam bilden sie ein Elektronenpaar → jedes H hat 2 Elektronen wie Helium.' },
    Cl2: { name: 'Chlor Cl₂', a: [['Cl', 0, 0, [90, 180, 270]], ['Cl', 1, 0, [90, 0, 270]]], b: [[0, 1, 1]], form: 'linear', text: 'Jedes Cl-Atom hat 7 Außenelektronen. Mit einem gemeinsamen Paar hat jedes 8 (Oktett).' },
    HCl: { name: 'Chlorwasserstoff HCl', a: [['H', 0, 0], ['Cl', 1, 0, [270, 0, 90]]], b: [[0, 1, 1]], form: 'linear', text: 'Gelöst in Wasser entsteht Salzsäure. Die Bindung ist polar: Cl zieht die Elektronen stärker an.' },
    H2O: { name: 'Wasser H₂O', a: [['O', 0, 0, [225, 315]], ['H', -0.8, 0.72], ['H', 0.8, 0.72]], b: [[0, 1, 1], [0, 2, 1]], form: 'gewinkelt (ca. 105°)', text: 'Sauerstoff hat 6 Außenelektronen und braucht 2 mehr → 2 Bindungen zu H. Dazu 2 freie Elektronenpaare.' },
    NH3: { name: 'Ammoniak NH₃', a: [['N', 0, 0, [270]], ['H', -0.95, 0.4], ['H', 0.95, 0.4], ['H', 0, 1]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], form: 'pyramidenförmig', text: 'Stickstoff hat 5 Außenelektronen und braucht 3 mehr → 3 Bindungen zu H und 1 freies Elektronenpaar.' },
    CH4: { name: 'Methan CH₄', a: [['C', 0, 0], ['H', 0, -1], ['H', 1, 0], ['H', 0, 1], ['H', -1, 0]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], form: 'tetraedrisch (Pyramide mit 3-eckiger Grundfläche, 109,5°)', text: 'Kohlenstoff hat 4 Außenelektronen → 4 Bindungen. Methan ist Hauptbestandteil von Erdgas.' },
    O2: { name: 'Sauerstoff O₂', a: [['O', 0, 0, [135, 225]], ['O', 1, 0, [45, 315]]], b: [[0, 1, 2]], form: 'linear', text: 'Jedes O braucht 2 Elektronen → die Atome teilen sich 2 Elektronenpaare: eine Doppelbindung.' },
    N2: { name: 'Stickstoff N₂', a: [['N', 0, 0, [180]], ['N', 1, 0, [0]]], b: [[0, 1, 3]], form: 'linear', text: 'Jedes N braucht 3 Elektronen → Dreifachbindung. Sie ist extrem stabil, darum reagiert Stickstoff kaum.' },
    CO2: { name: 'Kohlenstoffdioxid CO₂', a: [['O', -1, 0, [135, 225]], ['C', 0, 0], ['O', 1, 0, [45, 315]]], b: [[0, 1, 2], [1, 2, 2]], form: 'linear (gestreckt)', text: 'C bildet zu jedem O eine Doppelbindung. Alle drei Atome haben ein Oktett.' },
  };
  function molSVG(m, oktett) {
    const S = 78, xs = m.a.map((a) => a[1]), ys = m.a.map((a) => a[2]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const P = (a) => [(a[1] - minX) * S + 50, (a[2] - minY) * S + 50];
    let s = '';
    if (oktett) m.a.forEach((a) => { const [x, y] = P(a); s += `<circle cx="${x}" cy="${y}" r="${a[0] === 'H' ? 30 : 38}" style="fill:none;stroke:${a[0] === 'H' ? 'var(--info)' : 'var(--good)'};stroke-width:2;stroke-dasharray:5 4"/>`; });
    m.b.forEach(([i, j, n]) => {
      const [x1, y1] = P(m.a[i]), [x2, y2] = P(m.a[j]);
      const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, nx = -uy, ny = ux;
      const offs = n === 1 ? [0] : n === 2 ? [-4.5, 4.5] : [-7, 0, 7];
      offs.forEach((o) => { s += `<line x1="${x1 + ux * 17 + nx * o}" y1="${y1 + uy * 17 + ny * o}" x2="${x2 - ux * 17 + nx * o}" y2="${y2 - uy * 17 + ny * o}" style="stroke:var(--text);stroke-width:3;stroke-linecap:round"/>`; });
    });
    m.a.forEach((a) => {
      const [x, y] = P(a);
      (a[3] || []).forEach((w) => {
        const r = w * Math.PI / 180, cx = x + Math.cos(r) * 19, cy = y + Math.sin(r) * 19, px = -Math.sin(r) * 8, py = Math.cos(r) * 8;
        s += `<line x1="${cx - px}" y1="${cy - py}" x2="${cx + px}" y2="${cy + py}" style="stroke:var(--elektron);stroke-width:3;stroke-linecap:round"/>`;
      });
      s += `<text x="${x}" y="${y + 1}" text-anchor="middle" dominant-baseline="middle" style="fill:var(--text);font-weight:800;font-size:26px">${a[0]}</text>`;
    });
    return `<svg viewBox="0 0 ${(maxX - minX) * S + 100} ${(maxY - minY) * S + 100}" style="width:${((maxX - minX) * S + 100) * 1.5}px;max-width:100%">${s}</svg>`;
  }
  L.widgets.molekuele = (el) => {
    el.classList.add('widget');
    let wahl = el.dataset.start || 'H2O', oktett = false;
    const bauen = () => {
      const m = MOL[wahl];
      const bp = m.b.reduce((s, b) => s + b[2], 0), fp = m.a.reduce((s, a) => s + (a[3] || []).length, 0);
      el.innerHTML = `<div class="w-titel">🔗 Valenzstrichformeln wichtiger Moleküle</div>
        <div class="chips" style="justify-content:center">${Object.keys(MOL).map((k) => `<button class="chip ${k === wahl ? 'an' : ''}" data-m="${k}">${MOL[k].name.split(' ').pop()}</button>`).join('')}</div>
        <div style="text-align:center;margin:12px 0;min-height:150px">${molSVG(m, oktett)}</div>
        <div class="row" style="justify-content:center"><button class="btn small" id="mo-ok">${oktett ? '✔ Oktett-Kreise an' : '○ Elektronen zählen (Oktett zeigen)'}</button></div>
        <div class="box beispiel"><span class="titel">${m.name}</span>
          <b>Bindende Elektronenpaare:</b> ${bp} (weiße Striche zwischen den Atomen) · <b>Freie Elektronenpaare:</b> ${fp} (gelbe Striche)<br>
          <b>Form des Moleküls:</b> ${m.form}<br>${m.text}
          ${oktett ? '<br><span class="hilfe">Gestrichelte Kreise: Zähle alle Striche, die den Kreis berühren – jeder Strich = 2 Elektronen. Grün = 8 Elektronen (Oktett), blau = 2 Elektronen (bei H, wie Helium).</span>' : ''}</div>`;
      $$('.chip', el).forEach((c) => c.onclick = () => { wahl = c.dataset.m; bauen(); });
      $('#mo-ok', el).onclick = () => { oktett = !oktett; bauen(); };
    };
    bauen();
  };

  /* ---------- Bildung von H₂: Schalen überlappen ---------- */
  L.widgets.h2bildung = (el) => {
    el.classList.add('widget');
    const bauen = () => {
      el.innerHTML = `<div class="w-titel">🤝 So entsteht ein gemeinsames Elektronenpaar (H₂)</div>
        <div class="row" style="justify-content:center"><button class="btn small primary" id="h2-los">▶ Atome annähern</button><button class="btn small" id="h2-reset">↺ Zurück</button></div>
        <svg viewBox="0 0 520 200" style="width:100%;max-width:520px;display:block;margin:auto">${C.DEFS}
          <ellipse id="h2-ov" cx="260" cy="100" rx="20" ry="34" style="fill:var(--elektron);opacity:0"/>
          <g id="h2-a"><circle cx="0" cy="0" r="40" style="fill:none;stroke:var(--muted);stroke-width:1.5"/><circle cx="0" cy="0" r="18" style="fill:url(#kernverlauf)"/><text x="0" y="1" text-anchor="middle" dominant-baseline="middle" style="fill:#fff;font-weight:800">H</text></g>
          <g id="h2-b"><circle cx="0" cy="0" r="40" style="fill:none;stroke:var(--muted);stroke-width:1.5"/><circle cx="0" cy="0" r="18" style="fill:url(#kernverlauf)"/><text x="0" y="1" text-anchor="middle" dominant-baseline="middle" style="fill:#fff;font-weight:800">H</text></g>
          <circle id="h2-e1" r="6.5" style="fill:var(--elektron);stroke:#000;stroke-opacity:.4"/><circle id="h2-e2" r="6.5" style="fill:var(--elektron);stroke:#000;stroke-opacity:.4"/>
        </svg>
        <p class="rechenweg" id="h2-text">Zwei Wasserstoff-Atome mit je <b>1 Elektron</b>. Jedes „möchte“ 2 Elektronen haben wie das Edelgas Helium.</p>`;
      const setze = (t) => {
        const ax = 110 + 115 * t, bx = 410 - 115 * t;
        $('#h2-a', el).setAttribute('transform', `translate(${ax},100)`);
        $('#h2-b', el).setAttribute('transform', `translate(${bx},100)`);
        const e1 = [ax + 40 * (1 - t) + 0 * t, 100 - 8 * t], e2 = [bx - 40 * (1 - t), 100 + 8 * t];
        e1[0] = (ax + 40) * (1 - t) + 260 * t; e2[0] = (bx - 40) * (1 - t) + 260 * t;
        $('#h2-e1', el).setAttribute('cx', e1[0]); $('#h2-e1', el).setAttribute('cy', e1[1]);
        $('#h2-e2', el).setAttribute('cx', e2[0]); $('#h2-e2', el).setAttribute('cy', e2[1]);
        $('#h2-ov', el).style.opacity = t * .25;
      };
      setze(0);
      $('#h2-reset', el).onclick = bauen;
      $('#h2-los', el).onclick = (e) => {
        e.target.disabled = true;
        animiere(1600, setze, () => {
          $('#h2-text', el).innerHTML = 'Die Elektronenhüllen <b>überlappen</b>. Die beiden Elektronen bilden ein <b>gemeinsames (bindendes) Elektronenpaar</b>, das zu beiden Atomen gehört. Jedes H-Atom hat jetzt 2 Elektronen → Edelgaskonfiguration wie Helium.<br><span class="formel gross">H· + ·H → H–H</span>';
        });
      };
    };
    bauen();
  };
})(window.Lernseite);
