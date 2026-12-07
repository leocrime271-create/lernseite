/* Chemie-Werkzeuge: Elementdaten, Atommodell, Periodensystem, Elektronenschreibweise, Bindungsfinder, Salz-Rechner */
(function (L) {
  'use strict';
  const { esc, $, $$ } = L;

  /* ---------- Elemente ---------- */
  const NAMEN = 'H Wasserstoff,He Helium,Li Lithium,Be Beryllium,B Bor,C Kohlenstoff,N Stickstoff,O Sauerstoff,F Fluor,Ne Neon,Na Natrium,Mg Magnesium,Al Aluminium,Si Silicium,P Phosphor,S Schwefel,Cl Chlor,Ar Argon,K Kalium,Ca Calcium,Sc Scandium,Ti Titan,V Vanadium,Cr Chrom,Mn Mangan,Fe Eisen,Co Cobalt,Ni Nickel,Cu Kupfer,Zn Zink,Ga Gallium,Ge Germanium,As Arsen,Se Selen,Br Brom,Kr Krypton,Rb Rubidium,Sr Strontium,Y Yttrium,Zr Zirconium,Nb Niob,Mo Molybdän,Tc Technetium,Ru Ruthenium,Rh Rhodium,Pd Palladium,Ag Silber,Cd Cadmium,In Indium,Sn Zinn,Sb Antimon,Te Tellur,I Iod,Xe Xenon,Cs Caesium,Ba Barium,La Lanthan,Ce Cer,Pr Praseodym,Nd Neodym,Pm Promethium,Sm Samarium,Eu Europium,Gd Gadolinium,Tb Terbium,Dy Dysprosium,Ho Holmium,Er Erbium,Tm Thulium,Yb Ytterbium,Lu Lutetium,Hf Hafnium,Ta Tantal,W Wolfram,Re Rhenium,Os Osmium,Ir Iridium,Pt Platin,Au Gold,Hg Quecksilber,Tl Thallium,Pb Blei,Bi Bismut,Po Polonium,At Astat,Rn Radon,Fr Francium,Ra Radium,Ac Actinium,Th Thorium,Pa Protactinium,U Uran,Np Neptunium,Pu Plutonium,Am Americium,Cm Curium,Bk Berkelium,Cf Californium,Es Einsteinium,Fm Fermium,Md Mendelevium,No Nobelium,Lr Lawrencium,Rf Rutherfordium,Db Dubnium,Sg Seaborgium,Bh Bohrium,Hs Hassium,Mt Meitnerium,Ds Darmstadtium,Rg Roentgenium,Cn Copernicium,Nh Nihonium,Fl Flerovium,Mc Moscovium,Lv Livermorium,Ts Tenness,Og Oganesson';
  const MASSE = [0, 1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35, 40, 39, 40]; // häufigstes Isotop (Z 1–20)
  const EN = { H: 2.2, Li: 1.0, Be: 1.6, B: 2.0, C: 2.6, N: 3.0, O: 3.4, F: 4.0, Na: 0.9, Mg: 1.3, Al: 1.6, Si: 1.9, P: 2.2, S: 2.6, Cl: 3.2, K: 0.8, Ca: 1.0, Fe: 1.8, Cu: 1.9, Zn: 1.7, Ag: 1.9, Au: 2.4, Br: 3.0, I: 2.7, Pb: 2.3, Sn: 2.0, Ba: 0.9 };
  const INFO = {
    H: 'Leichtestes Element. Wasserstoff + Sauerstoff → Wasser. Treibstoff für Brennstoffzellen.',
    He: 'Edelgas, leichter als Luft – füllt Ballons. Reagiert mit nichts.',
    Li: 'Leichtestes Metall. In Akkus von Handys und E-Autos (Lithium-Ionen-Akku).',
    C: 'Grundlage allen Lebens. Kommt als Diamant, Graphit (Bleistift) und in CO₂ vor.',
    N: '78 % der Luft sind Stickstoff (N₂). Wichtig für Dünger.',
    O: '21 % der Luft. Nötig für Atmung und Verbrennung.',
    F: 'Reaktionsfreudigstes Element. Als Fluorid in Zahnpasta.',
    Ne: 'Edelgas, leuchtet rot-orange in Leuchtreklamen.',
    Na: 'Weiches, sehr reaktives Metall (mit dem Messer schneidbar). Reagiert heftig mit Wasser. In Kochsalz (NaCl).',
    Mg: 'Leichtmetall, verbrennt mit grellweißer Flamme (Wunderkerzen, Feuerwerk).',
    Al: 'Leichtmetall für Alufolie, Dosen, Flugzeuge, Fahrradrahmen.',
    Si: 'Halbmetall, Grundstoff für Computerchips und Solarzellen. Sand = Siliciumdioxid.',
    P: 'In Knochen, Zähnen und der DNA. Roter Phosphor ist auf Streichholzschachteln.',
    S: 'Gelber Feststoff, riecht verbrannt stechend (Schwefeldioxid).',
    Cl: 'Giftiges, gelbgrünes Gas. Desinfiziert Schwimmbadwasser. In Kochsalz (NaCl) ungiftig gebunden.',
    Ar: 'Edelgas, ca. 1 % der Luft. Schutzgas beim Schweißen.',
    K: 'Sehr reaktives Metall. Kaliumsalze sind wichtige Dünger.',
    Ca: 'In Knochen, Zähnen, Kalk und Marmor (Calciumcarbonat).',
    Fe: 'Wichtigstes Gebrauchsmetall (Stahl). Rostet an feuchter Luft. Im Blut (Hämoglobin).',
    Cu: 'Leitet Strom sehr gut – darum sind Kabel aus Kupfer.',
    Zn: 'Schützt Eisen vor Rost (verzinkt). Zink + Kupfer = Messing.',
    Ag: 'Leitet Strom am allerbesten. Schmuck, Besteck.',
    Au: 'Edelmetall, rostet nie. Schmuck, Elektronik-Kontakte.',
    Hg: 'Einziges Metall, das bei Raumtemperatur flüssig ist. Giftig!',
    Pb: 'Schweres, giftiges Metall. Früher in Wasserrohren, heute in Autobatterien.',
    Sn: 'Zinn + Kupfer = Bronze. Lötzinn.',
    I: 'Wird dem Speisesalz zugesetzt (Iodsalz) – wichtig für die Schilddrüse.',
    Br: 'Eines von nur zwei Elementen, die bei Raumtemperatur flüssig sind (rotbraun).',
    U: 'Radioaktiv, Brennstoff in Kernkraftwerken.',
    Ti: 'Leicht und sehr fest: Hüftgelenke, Brillengestelle, Flugzeuge.',
    Pt: 'Edelmetall im Autokatalysator.',
    W: 'Höchster Schmelzpunkt aller Metalle (3422 °C) – Glühdraht in alten Glühbirnen.',
  };
  const EDELGAS = [2, 10, 18, 36, 54, 86, 118];
  const NICHTMETALL = [1, 6, 7, 8, 9, 15, 16, 17, 34, 35, 53];
  const HALBMETALL = [5, 14, 32, 33, 51, 52, 84, 85, 117];
  const GRUPPEN = { 1: 'Alkalimetalle', 2: 'Erdalkalimetalle', 3: 'Borgruppe (Erdmetalle)', 4: 'Kohlenstoffgruppe', 5: 'Stickstoffgruppe', 6: 'Sauerstoffgruppe (Chalkogene)', 7: 'Halogene (Salzbildner)', 8: 'Edelgase' };
  const ROEM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  const NEBEN_IONEN = { Fe: 'Fe²⁺ oder Fe³⁺', Cu: 'Cu⁺ oder Cu²⁺', Zn: 'Zn²⁺', Ag: 'Ag⁺', Ni: 'Ni²⁺', Cr: 'Cr³⁺', Mn: 'Mn²⁺', Au: 'Au⁺ oder Au³⁺', Hg: 'Hg²⁺', Co: 'Co²⁺' };

  function lage(z) {
    if (z === 1) return [1, 1]; if (z === 2) return [1, 18];
    if (z <= 10) return [2, z <= 4 ? z - 2 : z + 8];
    if (z <= 18) return [3, z <= 12 ? z - 10 : z];
    if (z <= 36) return [4, z - 18];
    if (z <= 54) return [5, z - 36];
    if (z <= 86) return [6, z <= 56 ? z - 54 : z <= 71 ? 3 : z - 68];
    return [7, z <= 88 ? z - 86 : z <= 103 ? 3 : z - 100];
  }
  const EL = [null];
  NAMEN.split(',').forEach((s, i) => {
    const z = i + 1; const [sym, name] = s.split(' ');
    const [periode, gruppe] = lage(z);
    const hg = gruppe <= 2 ? gruppe : gruppe >= 13 ? gruppe - 10 : 0;
    const art = EDELGAS.includes(z) ? 'edelgas' : NICHTMETALL.includes(z) ? 'nichtmetall' : HALBMETALL.includes(z) ? 'halbmetall' : 'metall';
    EL.push({ z, sym, name, periode, gruppe, hg, art });
  });
  const SYM = {}; EL.forEach((e) => { if (e) SYM[e.sym] = e; });
  const ART_NAME = { metall: 'Metall', nichtmetall: 'Nichtmetall', halbmetall: 'Halbmetall', edelgas: 'Edelgas (Nichtmetall)' };

  function schalen(z) {
    const e = EL[z]; if (!e || !e.hg) return null;
    const aussen = z === 2 ? 2 : e.hg;
    const k = e.hg <= 2;
    const innen = { 1: [], 2: [2], 3: [2, 8], 4: k ? [2, 8, 8] : [2, 8, 18], 5: k ? [2, 8, 18, 8] : [2, 8, 18, 18], 6: k ? [2, 8, 18, 18, 8] : [2, 8, 18, 32, 18], 7: k ? [2, 8, 18, 32, 18, 8] : [2, 8, 18, 32, 32, 18] }[e.periode];
    return [...innen, aussen];
  }
  const HOCH = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻' };
  const hoch = (s) => String(s).split('').map((c) => HOCH[c] || c).join('');
  function ion(e) {
    if (!e.hg) return NEBEN_IONEN[e.sym] ? NEBEN_IONEN[e.sym] + ' (Nebengruppe: mehrere Ladungen möglich)' : 'meist mehrere Ladungen möglich (Nebengruppe)';
    if (e.art === 'edelgas') return 'keines – hat schon Edelgaskonfiguration';
    if (e.z === 1) return 'H⁺ (gibt 1 Elektron ab)';
    if (e.art === 'metall' && e.hg <= 3) return `${e.sym}${hoch((e.hg > 1 ? e.hg : '') + '+')} (gibt ${e.hg} Elektron${e.hg > 1 ? 'en' : ''} ab)`;
    if (e.art === 'nichtmetall' && e.hg >= 5) { const n = 8 - e.hg; return `${e.sym}${hoch((n > 1 ? n : '') + '-')} (nimmt ${n} Elektron${n > 1 ? 'en' : ''} auf)`; }
    return 'bildet kaum Ionen – meist Elektronenpaarbindungen';
  }

  /* ---------- Atommodell (Schalenmodell) als SVG ---------- */
  const SLOT8 = [0, 4, 2, 6, 1, 5, 3, 7];
  function elektronenPositionen(anzahl, r, cx, cy) {
    const pos = [];
    if (anzahl <= 8) { for (let i = 0; i < anzahl; i++) { const a = (-90 + SLOT8[i] * 45) * Math.PI / 180; pos.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } }
    else { for (let i = 0; i < anzahl; i++) { const a = (-90 + i * 360 / anzahl) * Math.PI / 180; pos.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } }
    return pos;
  }
  // o: {schalen, sym, ladung, labels, geist (leere Schale), fremd (Anzahl aufgenommener e⁻), kern, cx, cy, nurGruppe}
  function atomTeile(z, o = {}) {
    const e = EL[z] || {}; const sch = o.schalen || schalen(z) || [];
    const cx = o.cx ?? 0, cy = o.cy ?? 0;
    let s = '';
    const alle = o.geist ? sch.length + 1 : sch.length;
    for (let k = 0; k < alle; k++) {
      const r = 34 + k * 22;
      const geist = k >= sch.length;
      s += `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:var(--muted);stroke-width:${geist ? 1.2 : 1.5};opacity:${geist ? .35 : .7}" ${geist ? 'stroke-dasharray="5 5"' : ''}/>`;
    }
    sch.forEach((n, k) => {
      const r = 34 + k * 22; const aussen = k === sch.length - 1;
      elektronenPositionen(n, r, cx, cy).forEach(([x, y], i) => {
        const fremd = aussen && o.fremd && i >= n - o.fremd;
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${aussen ? 6 : 5}" style="fill:${fremd ? 'var(--info)' : 'var(--elektron)'};stroke:#000;stroke-opacity:.35;opacity:${aussen || o.alleHell ? 1 : .75}"/>`;
      });
    });
    s += `<circle cx="${cx}" cy="${cy}" r="22" style="fill:url(#kernverlauf)"/>
      <text x="${cx}" y="${cy + 1}" text-anchor="middle" dominant-baseline="middle" style="fill:#fff;font-weight:800;font-size:${(o.sym || e.sym || '').length > 2 ? 13 : 17}px">${o.sym || e.sym || ''}</text>`;
    if (o.ladung) s += `<text x="${cx + 34 + sch.length * 22 - 10}" y="${cy - 34 - sch.length * 22 + 18}" style="fill:${o.ladung.includes('+') ? 'var(--kation)' : 'var(--anion)'};font-weight:800;font-size:26px">${o.ladung}</text>`;
    return s;
  }
  const DEFS = `<defs><radialGradient id="kernverlauf" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#ff8a80"/><stop offset="1" stop-color="#c62828"/></radialGradient></defs>`;
  function atomSVG(z, o = {}) {
    const sch = o.schalen || schalen(z) || [];
    const R = 34 + (sch.length + (o.geist ? 1 : 0)) * 22 + 6;
    const breite = 2 * R + (o.labels ? 230 : 0);
    let s = atomTeile(z, { ...o, cx: R, cy: R });
    if (o.labels) {
      const rA = 34 + (sch.length - 1) * 22;
      s += `<line x1="${R + 22}" y1="${R}" x2="${2 * R + 20}" y2="${R}" style="stroke:var(--muted)"/><text x="${2 * R + 26}" y="${R - 4}" style="fill:var(--text);font-size:14px;font-weight:700">Atomkern</text><text x="${2 * R + 26}" y="${R + 14}" style="fill:var(--muted);font-size:12px">Protonen (+) und Neutronen</text>
        <line x1="${R + rA * .7}" y1="${R - rA * .7}" x2="${2 * R + 20}" y2="${R - rA * .7 - 10}" style="stroke:var(--muted)"/><text x="${2 * R + 26}" y="${R - rA * .7 - 14}" style="fill:var(--text);font-size:14px;font-weight:700">Atomhülle</text><text x="${2 * R + 26}" y="${R - rA * .7 + 4}" style="fill:var(--muted);font-size:12px">Elektronen (−) auf Schalen</text>
        <line x1="${R + rA}" y1="${R + 10}" x2="${2 * R + 20}" y2="${R + 48}" style="stroke:var(--muted)"/><text x="${2 * R + 26}" y="${R + 52}" style="fill:var(--elektron);font-size:14px;font-weight:700">Außenelektronen</text><text x="${2 * R + 26}" y="${R + 70}" style="fill:var(--muted);font-size:12px">(Valenzelektronen)</text>`;
    }
    return `<svg viewBox="0 0 ${breite} ${2 * R}" width="${Math.min(breite, o.max || 420)}" role="img" aria-label="Schalenmodell ${EL[z]?.name || ''}">${DEFS}${s}</svg>`;
  }

  /* ---------- Elektronenschreibweise (Punkte/Striche) ---------- */
  function lewisAtomSVG(sym, valenz, groesse = 70) {
    const c = groesse / 2, d = 17;
    const seiten = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const anz = [0, 0, 0, 0];
    for (let i = 0; i < valenz; i++) anz[i % 4]++;
    if (sym === 'He') { anz[0] = 2; anz[1] = anz[2] = anz[3] = 0; }
    let s = `<text x="${c}" y="${c + 1}" text-anchor="middle" dominant-baseline="middle" style="fill:var(--text);font-weight:800;font-size:24px">${sym}</text>`;
    seiten.forEach(([dx, dy], i) => {
      const x = c + dx * d, y = c + dy * d;
      if (anz[i] === 1) s += `<circle cx="${x}" cy="${y}" r="3.2" style="fill:var(--elektron)"/>`;
      if (anz[i] === 2) s += dx ? `<line x1="${x}" y1="${y - 8}" x2="${x}" y2="${y + 8}" style="stroke:var(--elektron);stroke-width:3;stroke-linecap:round"/>` : `<line x1="${x - 8}" y1="${y}" x2="${x + 8}" y2="${y}" style="stroke:var(--elektron);stroke-width:3;stroke-linecap:round"/>`;
    });
    return `<svg viewBox="0 0 ${groesse} ${groesse}" width="${groesse}" height="${groesse}">${s}</svg>`;
  }

  /* ---------- Widgets ---------- */
  L.widgets.atom = (el) => {
    const e = SYM[el.dataset.el] || EL[+el.dataset.z || 11];
    el.innerHTML = `<figure>${atomSVG(e.z, { labels: el.dataset.labels === '1', max: +el.dataset.max || 460 })}<figcaption>${el.dataset.text || `Schalenmodell: ${e.name} (${e.sym}) – ${schalen(e.z)?.join('-')} Elektronen`}</figcaption></figure>`;
  };

  L.widgets.pse = (el) => {
    let auswahl = SYM[el.dataset.start || 'Na'], modus = 'alle';
    const zellen = [];
    for (let g = 1; g <= 18; g++) {
      const hg = g <= 2 ? g : g >= 13 ? g - 10 : 0;
      zellen.push(`<div class="gruppe-kopf" style="grid-row:1;grid-column:${g + 1}">${hg ? ROEM[hg] : g}</div>`);
    }
    for (let p = 1; p <= 7; p++) zellen.push(`<div class="perioden-nr" style="grid-row:${p + 1};grid-column:1;align-self:center">${p}</div>`);
    EL.forEach((e) => {
      if (!e || (e.z > 57 && e.z <= 71) || (e.z > 89 && e.z <= 103)) return;
      const lanth = e.z === 57 || e.z === 89;
      zellen.push(`<div class="el k-${e.art}" data-z="${e.z}" style="grid-row:${e.periode + 1};grid-column:${e.gruppe + 1}" title="${e.name}"><span class="z">${e.z}</span><span class="s">${e.sym}</span>${lanth ? '<span class="z">+14</span>' : ''}</div>`);
    });
    el.innerHTML = `<div class="w-titel">🧪 Interaktives Periodensystem <span class="hilfe">– klicke auf ein Element</span></div>
      <div class="row" style="margin-bottom:8px">
        <button class="chip an" data-m="alle">Alle Elemente</button>
        <button class="chip" data-m="haupt">Nur Hauptgruppen</button>
        <button class="chip" data-m="20">Nur die ersten 20</button>
      </div>
      <div class="pse-wrap"><div class="pse" style="grid-template-columns:18px repeat(18,minmax(26px,1fr))">${zellen.join('')}</div></div>
      <div class="legende"><span><i class="k-metall"></i>Metalle</span><span><i class="k-halbmetall"></i>Halbmetalle</span><span><i class="k-nichtmetall"></i>Nichtmetalle</span><span><i class="k-edelgas"></i>Edelgase</span><span>Römische Zahl = Hauptgruppe · links = Periode</span></div>
      <div class="pse-detail" id="pse-detail"></div>`;
    const detail = $('#pse-detail', el);
    function zeigen() {
      $$('.el', el).forEach((d) => {
        const e = EL[+d.dataset.z];
        d.classList.toggle('sel', e === auswahl);
        d.classList.toggle('dim', (modus === 'haupt' && !e.hg) || (modus === '20' && e.z > 20));
      });
      const e = auswahl, sch = schalen(e.z);
      const n = e.z <= 20 ? MASSE[e.z] - e.z : null;
      detail.innerHTML = `
        <div style="text-align:center">${sch ? atomSVG(e.z, { max: 220 }) : lewisAtomSVG(e.sym, 2, 120)}</div>
        <div>
          <h3 style="margin:0 0 8px">${e.name} <span class="badge">${e.sym}</span></h3>
          <dl>
            <dt>Ordnungszahl</dt><dd>${e.z} → ${e.z} Protonen und ${e.z} Elektronen</dd>
            ${n !== null ? `<dt>Neutronen</dt><dd>${n} (häufigstes Atom: Massenzahl ${MASSE[e.z]})</dd>` : ''}
            <dt>Periode</dt><dd>${e.periode} → ${e.periode} Elektronenschale${e.periode > 1 ? 'n' : ''}</dd>
            <dt>Gruppe</dt><dd>${e.hg ? `${ROEM[e.hg]}. Hauptgruppe – ${e.z === 1 ? 'Wasserstoff (Sonderfall)' : GRUPPEN[e.hg]}` : `Nebengruppe (Gruppe ${e.gruppe})`}</dd>
            ${sch ? `<dt>Außenelektronen</dt><dd>${sch[sch.length - 1]} (Verteilung: ${sch.join(' – ')})</dd>` : ''}
            <dt>Elementart</dt><dd>${ART_NAME[e.art]}</dd>
            <dt>Typisches Ion</dt><dd>${ion(e)}</dd>
            ${INFO[e.sym] ? `<dt>Gut zu wissen</dt><dd style="font-weight:400">${INFO[e.sym]}</dd>` : ''}
          </dl>
        </div>`;
    }
    $$('.el', el).forEach((d) => d.onclick = () => { auswahl = EL[+d.dataset.z]; zeigen(); });
    $$('.chip', el).forEach((c) => c.onclick = () => { modus = c.dataset.m; $$('.chip', el).forEach((x) => x.classList.toggle('an', x === c)); zeigen(); });
    el.classList.add('widget');
    zeigen();
  };

  L.widgets.lewispunkte = (el) => {
    const reihen = (el.dataset.perioden || '2,3').split(',').map(Number);
    const kopf = ROEM.slice(1).map((r) => `<th style="text-align:center">${r}</th>`).join('');
    const zeilen = reihen.map((p) => {
      const els = EL.filter((e) => e && e.periode === p && e.hg).sort((a, b) => a.hg - b.hg);
      return `<tr><th>${p}. Periode</th>${els.map((e) => `<td style="text-align:center">${lewisAtomSVG(e.sym, e.z === 2 ? 2 : e.hg, 64)}</td>`).join('')}</tr>`;
    }).join('');
    el.classList.add('widget');
    el.innerHTML = `<div class="w-titel">✏️ Elektronenschreibweise (Lewis-Schreibweise)</div>
      <div class="tabelle-wrap"><table><tr><th>Hauptgruppe</th>${kopf}</tr>${zeilen}
      <tr><th>Außenelektronen</th>${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<td style="text-align:center"><b>${n}</b></td>`).join('')}</tr></table></div>
      <p class="hilfe">Ein Punkt = ein einzelnes Elektron · ein Strich = ein Elektronenpaar (2 Elektronen). Rund um das Symbol gibt es 4 Plätze – erst bekommt jede Seite 1 Elektron, dann werden Paare gebildet.</p>`;
  };

  /* ---------- Bindungsfinder ---------- */
  const MOLEKUELE = { 'H+H': 'H₂ (Wasserstoff)', 'Cl+Cl': 'Cl₂ (Chlor)', 'O+O': 'O₂ (Sauerstoff, Doppelbindung)', 'N+N': 'N₂ (Stickstoff, Dreifachbindung)', 'F+F': 'F₂ (Fluor)', 'Br+Br': 'Br₂ (Brom)', 'I+I': 'I₂ (Iod)', 'Cl+H': 'HCl (Chlorwasserstoff)', 'H+O': 'H₂O (Wasser)', 'H+N': 'NH₃ (Ammoniak)', 'C+H': 'CH₄ (Methan)', 'C+O': 'CO₂ (Kohlenstoffdioxid)', 'F+H': 'HF (Fluorwasserstoff)', 'H+S': 'H₂S (Schwefelwasserstoff, riecht nach faulen Eiern)', 'C+Cl': 'CCl₄ (Tetrachlormethan)', 'H+P': 'PH₃ (Phosphan)', 'O+S': 'SO₂ (Schwefeldioxid)', 'C+S': 'CS₂ (Schwefelkohlenstoff)', 'N+O': 'NO₂ (Stickstoffdioxid)', 'O+Si': 'SiO₂ (Quarz/Sand)', 'C+C': 'Diamant oder Graphit (riesiges Atomgitter)', 'Br+H': 'HBr (Bromwasserstoff)', 'H+I': 'HI (Iodwasserstoff)' };
  L.widgets.bindungsfinder = (el) => {
    const liste = ['H', 'Li', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Fe', 'Cu', 'Zn', 'Br', 'Ag', 'I', 'Au', 'Pb'];
    const opt = (v) => liste.map((s) => `<option value="${s}" ${s === v ? 'selected' : ''}>${s} – ${SYM[s].name}</option>`).join('');
    el.classList.add('widget');
    el.innerHTML = `<div class="w-titel">🔎 Bindungsfinder – welche Bindung entsteht?</div>
      <div class="row" style="justify-content:center"><select id="bf1">${opt('Na')}</select><b>+</b><select id="bf2">${opt('Cl')}</select></div>
      <div id="bf-erg" style="margin-top:14px"></div>`;
    const rechne = () => {
      const a = SYM[$('#bf1', el).value], b = SYM[$('#bf2', el).value];
      const arten = [a.art, b.art];
      let titel, text, farbe;
      if (arten.includes('edelgas')) { titel = 'Keine Bindung'; farbe = 'var(--edelgas)'; text = 'Edelgase haben schon eine volle Außenschale (Edelgaskonfiguration). Sie gehen praktisch keine Bindungen ein.'; }
      else if (a.art === 'metall' && b.art === 'metall') { titel = 'Metallbindung'; farbe = 'var(--metall)'; text = `Metall + Metall: Die Atome geben ihre Außenelektronen ab. Es entstehen positive Atomrümpfe in einem „Elektronengas“. ${a !== b ? 'Eine Mischung aus Metallen nennt man <b>Legierung</b> (z. B. Kupfer + Zink = Messing).' : ''}`; }
      else if ((a.art === 'metall' && b.art === 'nichtmetall') || (b.art === 'metall' && a.art === 'nichtmetall')) {
        const m = a.art === 'metall' ? a : b, n = a.art === 'metall' ? b : a;
        const salz = salzAus(m.sym, n.sym);
        titel = 'Ionenbindung → ein Salz'; farbe = 'var(--kation)';
        text = `Metall + Nichtmetall: ${m.name} gibt Elektronen ab und wird zum positiven Ion, ${n.name} nimmt Elektronen auf und wird zum negativen Ion. Die entgegengesetzt geladenen Ionen ziehen sich an.${salz ? `<div class="ergebnis-formel" style="margin-top:10px">${salz.formel}</div><div class="ergebnis-name">${salz.name}</div>` : ''}`;
      } else {
        titel = 'Elektronenpaarbindung (Atombindung)'; farbe = 'var(--nichtmetall)';
        const key = [a.sym, b.sym].sort().join('+');
        const d = EN[a.sym] != null && EN[b.sym] != null ? Math.abs(EN[a.sym] - EN[b.sym]).toFixed(1) : null;
        text = `Nichtmetall + Nichtmetall: Die Atome teilen sich gemeinsame Elektronenpaare, damit jedes eine volle Außenschale bekommt. Es entstehen <b>Moleküle</b>.${MOLEKUELE[key] ? `<div class="ergebnis-formel" style="margin-top:10px">${MOLEKUELE[key]}</div>` : ''}
          ${d !== null ? `<p class="hilfe">Zusatz: Elektronegativitäts-Unterschied ΔEN = ${d} → ${+d === 0 ? 'unpolare' : 'polare'} Elektronenpaarbindung.</p>` : ''}`;
        if (arten.includes('halbmetall')) text += '<p class="hilfe">Halbmetalle (z. B. Silicium) bilden meistens Elektronenpaarbindungen.</p>';
      }
      $('#bf-erg', el).innerHTML = `<div class="box" style="border-color:${farbe}"><span class="titel" style="color:${farbe}">${titel}</span>${text}</div>`;
    };
    $('#bf1', el).onchange = $('#bf2', el).onchange = rechne;
    rechne();
  };

  /* ---------- Salz-Rechner ---------- */
  const KAT = [
    ['Li', 'Li', 1, 'Lithium'], ['Na', 'Na', 1, 'Natrium'], ['K', 'K', 1, 'Kalium'], ['Ag', 'Ag', 1, 'Silber'], ['NH4', 'NH<sub>4</sub>', 1, 'Ammonium', true],
    ['Mg', 'Mg', 2, 'Magnesium'], ['Ca', 'Ca', 2, 'Calcium'], ['Ba', 'Ba', 2, 'Barium'], ['Zn', 'Zn', 2, 'Zink'], ['Fe2', 'Fe', 2, 'Eisen(II)'], ['Cu2', 'Cu', 2, 'Kupfer(II)'],
    ['Al', 'Al', 3, 'Aluminium'], ['Fe3', 'Fe', 3, 'Eisen(III)'],
  ];
  const AN = [
    ['F', 'F', 1, 'fluorid'], ['Cl', 'Cl', 1, 'chlorid'], ['Br', 'Br', 1, 'bromid'], ['I', 'I', 1, 'iodid'], ['OH', 'OH', 1, 'hydroxid', true], ['NO3', 'NO<sub>3</sub>', 1, 'nitrat', true],
    ['O', 'O', 2, 'oxid'], ['S', 'S', 2, 'sulfid'], ['SO4', 'SO<sub>4</sub>', 2, 'sulfat', true], ['CO3', 'CO<sub>3</sub>', 2, 'carbonat', true],
    ['N', 'N', 3, 'nitrid'], ['PO4', 'PO<sub>4</sub>', 3, 'phosphat', true],
  ];
  const VERWENDUNG = {
    'Na+Cl': 'Kochsalz: Speisesalz, Streusalz im Winter, Konservieren von Lebensmitteln.', 'K+Cl': 'Dünger („Kalisalz“), Salzersatz.', 'Ca+CO3': 'Kalk, Marmor, Kreide, Eierschalen, Kesselstein.', 'Ca+SO4': 'Gips (Baustoff, Gipsverband).',
    'Mg+SO4': 'Bittersalz (Abführmittel, Dünger).', 'Ag+Br': 'Lichtempfindlich – früher für Fotofilme.', 'Na+F': 'In Zahnpasta gegen Karies.', 'Ca+F': 'Flussspat (Mineral).', 'Al+O': 'Korund – sehr hart; als Rubin oder Saphir ein Edelstein.',
    'Fe3+O': 'Rost (rotbraun).', 'Cu2+SO4': 'Blaue Kristalle, Pflanzenschutz.', 'K+NO3': 'Salpeter – Dünger, früher Schwarzpulver.', 'NH4+NO3': 'Wichtiger Stickstoffdünger.', 'Ca+PO4': 'Hauptbestandteil von Knochen und Zähnen.',
    'Na+CO3': 'Soda – Waschmittel, Glasherstellung.', 'Ca+O': 'Branntkalk – Baustoff (Mörtel).', 'Zn+O': 'Zinksalbe, weißes Farbpigment.', 'K+I': 'Iodsalz (Speisesalz mit Kaliumiodid).', 'Ba+SO4': 'Röntgen-Kontrastmittel.', 'Na+NO3': 'Chilesalpeter – Dünger.', 'K+CO3': 'Pottasche – Lebkuchen-Backtriebmittel.', 'Mg+O': 'Magnesia – Kletterer und Turner nutzen ähnliches Magnesiumcarbonat für trockene Hände.', 'Mg+Cl': 'Zum Streuen und in Nahrungsergänzungsmitteln.', 'Ca+Cl': 'Streusalz bei sehr großer Kälte, Trockenmittel.',
  };
  const ggT = (a, b) => (b ? ggT(b, a % b) : a);
  function salz(k, a) {
    const kgv = (k[2] * a[2]) / ggT(k[2], a[2]);
    const nk = kgv / k[2], na = kgv / a[2];
    const teil = (x, n) => (n === 1 ? x[1] : x[4] ? `(${x[1]})<sub>${n}</sub>` : `${x[1]}<sub>${n}</sub>`);
    const name = k[3].includes('(') ? `${k[3]}-${a[3]}` : k[3] + a[3];
    return { formel: teil(k, nk) + teil(a, na), name, nk, na, kgv };
  }
  function salzAus(mSym, nSym) {
    const k = KAT.find((x) => x[0] === mSym || x[0] === mSym + '2'), a = AN.find((x) => x[0] === nSym);
    return k && a ? salz(k, a) : null;
  }
  const ladungText = (n, plus) => (n > 1 ? n : '') + (plus ? '+' : '−');
  L.widgets.salzrechner = (el) => {
    el.classList.add('widget');
    el.innerHTML = `<div class="w-titel">🧂 Salz-Baukasten – Formel und Name berechnen</div>
      <div class="row" style="justify-content:center">
        <select id="sr-k">${KAT.map((k) => `<option value="${k[0]}">${k[3]} – ${k[1].replace(/<\/?sub>/g, '')}${hoch(ladungText(k[2], true).replace('−', '-'))}</option>`).join('')}</select>
        <b>+</b>
        <select id="sr-a">${AN.map((a) => `<option value="${a[0]}" ${a[0] === 'Cl' ? 'selected' : ''}>${a[3][0].toUpperCase() + a[3].slice(1)} – ${a[1].replace(/<\/?sub>/g, '')}${hoch(ladungText(a[2], false).replace('−', '-'))}</option>`).join('')}</select>
      </div>
      <div class="ionen-reihe" id="sr-ionen"></div>
      <div class="ergebnis-formel" id="sr-formel"></div>
      <div class="ergebnis-name" id="sr-name"></div>
      <p class="rechenweg" id="sr-weg"></p>
      <p class="hilfe" id="sr-verw" style="text-align:center"></p>`;
    const rechne = () => {
      const k = KAT.find((x) => x[0] === $('#sr-k', el).value), a = AN.find((x) => x[0] === $('#sr-a', el).value);
      const s = salz(k, a);
      const kl = ladungText(k[2], true), al = ladungText(a[2], false);
      $('#sr-ionen', el).innerHTML = Array(s.nk).fill(`<div class="ion kat">${k[1]}<sup>${kl}</sup></div>`).join('') + Array(s.na).fill(`<div class="ion an">${a[1]}<sup>${al}</sup></div>`).join('');
      $('#sr-formel', el).innerHTML = s.formel;
      $('#sr-name', el).textContent = s.name;
      $('#sr-weg', el).innerHTML = `Ladungen: ${k[1]}<sup>${kl}</sup> und ${a[1]}<sup>${al}</sup> · kleinstes gemeinsames Vielfaches: <b>${s.kgv}</b><br>
        → ${s.nk} × (+${k[2]}) = +${s.kgv} &nbsp;und&nbsp; ${s.na} × (−${a[2]}) = −${s.kgv} &nbsp;→&nbsp; Summe = 0 ✔ (Salze sind nach außen elektrisch neutral)`;
      const v = VERWENDUNG[k[0] + '+' + a[0]];
      $('#sr-verw', el).innerHTML = v ? '💡 ' + v : (a[0] === 'OH' ? '💡 Hydroxide wie NaOH zählt man meist zu den Laugen (Basen).' : '');
    };
    $('#sr-k', el).onchange = $('#sr-a', el).onchange = rechne;
    rechne();
  };

  L.chemie = { EL, SYM, schalen, atomSVG, atomTeile, DEFS, lewisAtomSVG, elektronenPositionen, hoch };
})(window.Lernseite);
