/* NT 10m – Teil 3: Elektronenpaarbindung, Vergleich, Karteikarten, Checkliste */
Lernseite.thema({
  id: 'nt-materie',
  kapitel: [
    {
      id: 'epb',
      titel: '7. Die Elektronenpaarbindung (Atombindung)',
      inhalt: `
<p>Was passiert, wenn zwei <b>Nichtmetalle</b> aufeinandertreffen? Beide möchten Elektronen <b>aufnehmen</b> – keiner will welche abgeben. Die Lösung ist ein Kompromiss: Sie <b>teilen</b> sich Elektronen.</p>

<div data-widget="h2bildung"></div>

<div class="box merke"><span class="titel">✅ Merke: Elektronenpaarbindung</span>
Bei der <b>Elektronenpaarbindung</b> (auch <b>Atombindung</b> oder kovalente Bindung) teilen sich zwei <b>Nichtmetall-Atome</b> ein oder mehrere <b>gemeinsame Elektronenpaare</b>. Jedes Atom zählt die gemeinsamen Elektronen zu seiner Außenschale mit – so erreichen beide die <b>Edelgaskonfiguration</b>.<br>
Dabei entstehen <b>Moleküle</b> (z. B. H₂, Cl₂, H₂O, CO₂).</div>

<h3>Bindende und freie Elektronenpaare</h3>
<ul>
<li><b>Bindendes Elektronenpaar:</b> gehört zu beiden Atomen und verbindet sie. Man zeichnet es als <b>Strich zwischen den Atomen</b>: H–H.</li>
<li><b>Freies (nichtbindendes) Elektronenpaar:</b> gehört nur zu einem Atom. Man zeichnet es als <b>Strich am Atom</b>.</li>
<li>Jeder Strich steht für <b>2 Elektronen</b>. Diese Darstellung heißt <b>Valenzstrichformel</b> (Lewis-Formel).</li>
</ul>

<div data-widget="molekuele" data-start="H2O"></div>

<h3>Wie viele Bindungen bildet ein Atom?</h3>
<p>Ein Atom bildet genau so viele Elektronenpaarbindungen, wie ihm <b>Elektronen zum Oktett fehlen</b>: <span class="formel">Anzahl Bindungen = 8 − Hauptgruppe</span> (bei H: 2 − 1 = 1).</p>
<div class="tabelle-wrap"><table>
<tr><th>Atom</th><th>H</th><th>C</th><th>N</th><th>O</th><th>F, Cl, Br, I</th></tr>
<tr><td>Hauptgruppe</td><td>I</td><td>IV</td><td>V</td><td>VI</td><td>VII</td></tr>
<tr><td>Außenelektronen</td><td>1</td><td>4</td><td>5</td><td>6</td><td>7</td></tr>
<tr><td><b>Anzahl Bindungen</b></td><td><b>1</b></td><td><b>4</b></td><td><b>3</b></td><td><b>2</b></td><td><b>1</b></td></tr>
<tr><td>freie Elektronenpaare</td><td>0</td><td>0</td><td>1</td><td>2</td><td>3</td></tr>
</table></div>

<h3>Einfach-, Doppel- und Dreifachbindung</h3>
<div class="drei">
  <div><h4>Einfachbindung</h4>1 gemeinsames Elektronenpaar<br><span class="formel gross">H–H, H–Cl</span></div>
  <div><h4>Doppelbindung</h4>2 gemeinsame Elektronenpaare<br><span class="formel gross">O=O, O=C=O</span></div>
  <div><h4>Dreifachbindung</h4>3 gemeinsame Elektronenpaare<br><span class="formel gross">N≡N</span><br><small>sehr stabil – darum reagiert der Stickstoff der Luft kaum</small></div>
</div>

<h3>Valenzstrichformel zeichnen – Schritt für Schritt</h3>
<div class="box beispiel"><span class="titel">Beispiel: Ammoniak NH₃</span>
1. Außenelektronen zählen: N hat 5, jedes H hat 1.<br>
2. Wie viele fehlen? N fehlen 3 (zum Oktett), jedem H fehlt 1 (zum Duett).<br>
3. N bildet also 3 Bindungen – zu jedem H eine.<br>
4. Übrige Elektronen von N: 5 − 3 = 2 → <b>1 freies Elektronenpaar</b>.<br>
5. Kontrolle: N hat 3 bindende + 1 freies Paar = 4 Paare = <b>8 Elektronen ✔</b>, jedes H hat 1 Paar = <b>2 Elektronen ✔</b></div>

<h3>Polare Elektronenpaarbindung und Wasser als Dipol</h3>
<p>Sind die beiden Atome <b>gleich</b> (H₂, Cl₂, O₂), liegt das Elektronenpaar genau in der Mitte → <b>unpolare</b> Bindung.<br>
Sind die Atome <b>verschieden</b>, zieht eines die Elektronen stärker zu sich (höhere <b>Elektronegativität</b>). Es wird leicht negativ (<b>δ−</b>), das andere leicht positiv (<b>δ+</b>) → <b>polare</b> Elektronenpaarbindung.</p>
<figure>
<svg viewBox="0 0 360 200" width="320" role="img" aria-label="Wassermolekül als Dipol">
  <circle cx="180" cy="80" r="46" style="fill:#e03131;opacity:.85"/><text x="180" y="86" text-anchor="middle" style="fill:#fff;font-size:26px;font-weight:800">O</text>
  <circle cx="110" cy="140" r="30" style="fill:#f1f3f5"/><text x="110" y="147" text-anchor="middle" style="fill:#222;font-size:22px;font-weight:800">H</text>
  <circle cx="250" cy="140" r="30" style="fill:#f1f3f5"/><text x="250" y="147" text-anchor="middle" style="fill:#222;font-size:22px;font-weight:800">H</text>
  <text x="180" y="22" text-anchor="middle" style="fill:var(--info);font-size:22px;font-weight:800">δ−</text>
  <text x="70" y="190" text-anchor="middle" style="fill:var(--bad);font-size:22px;font-weight:800">δ+</text>
  <text x="290" y="190" text-anchor="middle" style="fill:var(--bad);font-size:22px;font-weight:800">δ+</text>
  <path d="M120 105 A80 80 0 0 1 240 105" style="fill:none;stroke:var(--muted);stroke-dasharray:4 4"/><text x="180" y="190" text-anchor="middle" style="fill:var(--muted);font-size:13px">gewinkelt, ca. 105°</text>
</svg>
<figcaption>Das Wassermolekül ist ein <b>Dipol</b>: Sauerstoff zieht die Elektronen an (δ−), die H-Atome sind leicht positiv (δ+).</figcaption>
</figure>
<p>Weil das Wassermolekül <b>gewinkelt</b> ist, hat es eine negative und eine positive Seite – es ist ein <b>Dipol</b>. Genau deshalb kann Wasser Salze lösen (siehe Kapitel 6).</p>

<h3>Eigenschaften von Stoffen aus Molekülen</h3>
<ul>
<li><b>Niedrige Schmelz- und Siedetemperaturen</b> – viele sind bei Raumtemperatur <b>Gase</b> (O₂, N₂, CO₂, Cl₂) oder <b>Flüssigkeiten</b> (Wasser). Die Bindung <i>im</i> Molekül ist stark, aber die Kräfte <i>zwischen</i> den Molekülen sind schwach.</li>
<li><b>Leiten keinen Strom</b> – es gibt keine Ionen und keine freien Elektronen.</li>
<li>Ausnahme: Stoffe mit riesigen <b>Atomgittern</b> wie <b>Diamant</b> (Kohlenstoff) oder <b>Quarz</b> (SiO₂) sind extrem hart und schmelzen erst bei sehr hohen Temperaturen.</li>
</ul>

<div class="box achtung"><span class="titel">⚠️ Typische Fehler</span>
• <b>Molekül</b> (Elektronenpaarbindung, z. B. H₂O) ≠ <b>Ionengitter</b> (Ionenbindung, z. B. NaCl). Bei Salzen gibt es keine Moleküle!<br>
• Freie Elektronenpaare beim Zeichnen nicht vergessen – zähle am Ende immer nach: 8 Elektronen um jedes Atom (bei H: 2).<br>
• Die Formel „H₂“ bedeutet: <b>ein Molekül</b> aus <b>zwei</b> H-Atomen. „2 H“ wären zwei einzelne Atome.</div>
`,
    },
    {
      id: 'vergleich',
      titel: '8. Alles im Vergleich – Zusammenfassung für die Probe',
      inhalt: `
<p>Hier ist das Wichtigste auf einen Blick. Wenn du diese Tabelle erklären kannst, bist du gut vorbereitet!</p>
<div class="tabelle-wrap"><table>
<tr><th></th><th style="color:var(--metall)">Metallbindung</th><th style="color:var(--kation)">Ionenbindung</th><th style="color:var(--nichtmetall)">Elektronenpaarbindung</th></tr>
<tr><td><b>Zwischen …</b></td><td>Metall + Metall</td><td>Metall + Nichtmetall</td><td>Nichtmetall + Nichtmetall</td></tr>
<tr><td><b>Was passiert mit den Elektronen?</b></td><td>werden abgegeben → gemeinsames Elektronengas</td><td>werden vom Metall zum Nichtmetall <b>übertragen</b></td><td>werden in gemeinsamen Elektronenpaaren <b>geteilt</b></td></tr>
<tr><td><b>Teilchen</b></td><td>positive Atomrümpfe + freie Elektronen</td><td>Kationen (+) und Anionen (−)</td><td>Moleküle (ungeladen)</td></tr>
<tr><td><b>Was hält zusammen?</b></td><td>Anziehung Atomrümpfe ↔ Elektronengas</td><td>Anziehung + ↔ − (elektrostatisch)</td><td>gemeinsame Elektronenpaare</td></tr>
<tr><td><b>Aufbau</b></td><td>Metallgitter</td><td>Ionengitter</td><td>einzelne Moleküle</td></tr>
<tr><td><b>Schmelztemperatur</b></td><td>meist hoch</td><td>sehr hoch</td><td>niedrig (oft Gase/Flüssigkeiten)</td></tr>
<tr><td><b>Leitet Strom?</b></td><td>✔ ja, auch fest</td><td>✘ fest nein · ✔ gelöst/geschmolzen ja</td><td>✘ nein</td></tr>
<tr><td><b>Verformbar?</b></td><td>✔ verformbar</td><td>✘ hart und spröde</td><td>–</td></tr>
<tr><td><b>Beispiele</b></td><td>Eisen, Kupfer, Gold, Messing</td><td>NaCl, MgO, CaCl₂, Al₂O₃</td><td>H₂, O₂, N₂, H₂O, CO₂, CH₄, NH₃</td></tr>
</table></div>

<h3>Die 10 wichtigsten Sätze</h3>
<ol>
<li>Ein Atom besteht aus dem <b>Kern</b> (Protonen +, Neutronen) und der <b>Hülle</b> (Elektronen −).</li>
<li><b>Ordnungszahl</b> = Protonenzahl = Elektronenzahl.</li>
<li><b>Periode</b> = Anzahl der Schalen, <b>Hauptgruppe</b> = Anzahl der Außenelektronen.</li>
<li>Atome streben die <b>Edelgaskonfiguration</b> an (8 Außenelektronen, bei H 2).</li>
<li>Metalle <b>geben</b> Elektronen <b>ab</b> → Kationen (+). Nichtmetalle <b>nehmen</b> Elektronen <b>auf</b> → Anionen (−).</li>
<li><b>Ionen</b> sind elektrisch geladene Teilchen.</li>
<li><b>Salze</b> bestehen aus Ionen, die im <b>Ionengitter</b> durch die <b>Ionenbindung</b> zusammengehalten werden.</li>
<li>Salze sind hart, spröde, haben hohe Schmelztemperaturen und leiten nur <b>gelöst oder geschmolzen</b> den Strom.</li>
<li>Bei der <b>Elektronenpaarbindung</b> teilen sich Nichtmetall-Atome <b>gemeinsame Elektronenpaare</b> → Moleküle.</li>
<li>In der <b>Metallbindung</b> halten positive Atomrümpfe und das <b>Elektronengas</b> zusammen → Metalle leiten Strom und sind verformbar.</li>
</ol>

<div class="box merke"><span class="titel">✅ Lerntipp</span>
1. Lies die Kapitel durch und spiele mit den interaktiven Bildern.<br>
2. Lerne mit den <b>Karteikarten</b>, bis alle im grünen Fach sind.<br>
3. Mach das <b>Quiz</b> so oft, bis du über 90 % hast.<br>
4. Schreib zum Schluss die <b>Probe-Simulation</b> mit Zeitlimit und hake die Checkliste ab.</div>
`,
    },
  ],

  karten: [
    { v: 'Aus welchen Teilchen besteht ein Atom?', r: 'Atomkern: <b>Protonen</b> (+) und <b>Neutronen</b> (neutral)<br>Atomhülle: <b>Elektronen</b> (−)' },
    { v: 'Was gibt die Ordnungszahl an?', r: 'Die Anzahl der <b>Protonen</b> im Kern (= Anzahl der Elektronen im neutralen Atom)' },
    { v: 'Was gibt die Periode im PSE an?', r: 'Die Anzahl der <b>Elektronenschalen</b>' },
    { v: 'Was gibt die Hauptgruppe im PSE an?', r: 'Die Anzahl der <b>Außenelektronen</b> (Valenzelektronen)' },
    { v: 'Wie viele Elektronen passen maximal auf die 1. und 2. Schale?', r: '1. Schale: <b>2</b><br>2. Schale: <b>8</b><br>(Formel 2·n²)' },
    { v: 'Was sind Valenzelektronen?', r: 'Die Elektronen auf der <b>äußersten Schale</b>. Nur sie nehmen an Bindungen teil.' },
    { v: 'Elektronenverteilung von Natrium (Z = 11)?', r: '<b>2 – 8 – 1</b><br>3 Schalen, 1 Außenelektron' },
    { v: 'Elektronenverteilung von Chlor (Z = 17)?', r: '<b>2 – 8 – 7</b><br>3 Schalen, 7 Außenelektronen' },
    { v: 'Wie heißen die Elemente der I. Hauptgruppe?', r: '<b>Alkalimetalle</b> (Li, Na, K, …)' },
    { v: 'Wie heißen die Elemente der II. Hauptgruppe?', r: '<b>Erdalkalimetalle</b> (Be, Mg, Ca, …)' },
    { v: 'Wie heißen die Elemente der VII. Hauptgruppe?', r: '<b>Halogene</b> („Salzbildner“: F, Cl, Br, I)' },
    { v: 'Wie heißen die Elemente der VIII. Hauptgruppe?', r: '<b>Edelgase</b> (He, Ne, Ar, Kr, Xe, Rn)' },
    { v: 'Warum reagieren Edelgase (fast) nicht?', r: 'Ihre <b>Außenschale ist voll besetzt</b> (8 Elektronen, Helium 2) – sehr stabil.' },
    { v: 'Was besagt die Edelgasregel (Oktettregel)?', r: 'Atome gehen Bindungen ein, um eine <b>voll besetzte Außenschale</b> (meist 8 Elektronen) wie die Edelgase zu erreichen.' },
    { v: 'Welche Bindung entsteht zwischen Metall + Nichtmetall?', r: '<b>Ionenbindung</b> → ein Salz' },
    { v: 'Welche Bindung entsteht zwischen Nichtmetall + Nichtmetall?', r: '<b>Elektronenpaarbindung</b> (Atombindung) → Moleküle' },
    { v: 'Welche Bindung entsteht zwischen Metall + Metall?', r: '<b>Metallbindung</b>' },
    { v: 'Erkläre die Metallbindung.', r: 'Metallatome geben Außenelektronen ab → <b>positive Atomrümpfe</b> im Metallgitter + frei bewegliche Elektronen (<b>Elektronengas</b>). Beide ziehen sich an.' },
    { v: 'Warum leiten Metalle elektrischen Strom?', r: 'Wegen der <b>frei beweglichen Elektronen</b> (Elektronengas).' },
    { v: 'Warum sind Metalle verformbar?', r: 'Die Schichten der Atomrümpfe können aneinander <b>vorbeigleiten</b>; das Elektronengas hält sie weiter zusammen.' },
    { v: 'Was ist eine Legierung? Beispiel?', r: 'Ein Gemisch aus Metallen. z. B. <b>Messing</b> = Kupfer + Zink, <b>Bronze</b> = Kupfer + Zinn' },
    { v: 'Was ist ein Ion?', r: 'Ein <b>elektrisch geladenes Teilchen</b>, entsteht durch Abgabe oder Aufnahme von Elektronen.' },
    { v: 'Was ist ein Kation?', r: 'Ein <b>positiv</b> geladenes Ion. Entsteht, wenn ein Atom Elektronen <b>abgibt</b> (Metalle). z. B. Na⁺' },
    { v: 'Was ist ein Anion?', r: 'Ein <b>negativ</b> geladenes Ion. Entsteht, wenn ein Atom Elektronen <b>aufnimmt</b> (Nichtmetalle). z. B. Cl⁻' },
    { v: 'Was ist die Ionenbindung?', r: 'Die <b>elektrostatische Anziehung</b> zwischen entgegengesetzt geladenen Ionen (Kationen und Anionen).' },
    { v: 'Welche Ladung hat ein Ion aus der II. Hauptgruppe? Aus der VI.?', r: 'II. HG: <b>2+</b> (z. B. Mg²⁺)<br>VI. HG: <b>2−</b> (z. B. O²⁻)' },
    { v: 'Wie entsteht ein Na⁺-Ion?', r: 'Na gibt sein <b>1 Außenelektron ab</b>: Na → Na⁺ + e⁻. Danach hat es die Elektronenhülle von Neon.' },
    { v: 'Wie entsteht ein Cl⁻-Ion?', r: 'Cl <b>nimmt 1 Elektron auf</b>: Cl + e⁻ → Cl⁻. Danach hat es die Elektronenhülle von Argon.' },
    { v: 'Was ist ein Ionengitter?', r: 'Die regelmäßige, abwechselnde Anordnung von Kationen und Anionen in einem Salzkristall.' },
    { v: 'Formel von Magnesiumchlorid?', r: '<b>MgCl₂</b> (Mg²⁺ + 2 Cl⁻)' },
    { v: 'Formel von Aluminiumoxid?', r: '<b>Al₂O₃</b> (2 Al³⁺ = +6, 3 O²⁻ = −6)' },
    { v: 'Name von Na₂S?', r: '<b>Natriumsulfid</b>' },
    { v: 'Endungen: Cl⁻, O²⁻, S²⁻, F⁻ heißen …', r: 'Chlor<b>id</b>, Ox<b>id</b>, Sulf<b>id</b>, Fluor<b>id</b>' },
    { v: 'Nenne 4 Eigenschaften von Salzen.', r: 'Kristalle · sehr hohe Schmelztemperatur · hart, aber spröde · leiten Strom nur gelöst oder geschmolzen (oft wasserlöslich)' },
    { v: 'Warum leitet festes Salz keinen Strom, Salzwasser aber schon?', r: 'Im festen Salz sitzen die Ionen <b>fest im Gitter</b>. In der Lösung sind sie <b>frei beweglich</b> und transportieren die Ladung.' },
    { v: 'Warum sind Salze spröde?', r: 'Beim Verschieben liegen <b>gleich geladene Ionen</b> übereinander und <b>stoßen sich ab</b> → der Kristall bricht.' },
    { v: 'Wohin wandern Kationen und Anionen beim Stromfluss?', r: 'Kationen (+) → zum <b>Minuspol</b> (Kathode)<br>Anionen (−) → zum <b>Pluspol</b> (Anode)' },
    { v: 'Schmelztemperatur von Kochsalz?', r: '<b>801 °C</b>' },
    { v: 'Was ist die Elektronenpaarbindung?', r: 'Zwei Nichtmetall-Atome teilen sich <b>gemeinsame Elektronenpaare</b>, damit jedes Edelgaskonfiguration erreicht.' },
    { v: 'Bindendes vs. freies Elektronenpaar?', r: '<b>Bindend:</b> gehört zu beiden Atomen (Strich zwischen Atomen)<br><b>Frei:</b> gehört nur zu einem Atom (Strich am Atom)' },
    { v: 'Wie viele Bindungen bilden H, O, N und C?', r: 'H: <b>1</b> · O: <b>2</b> · N: <b>3</b> · C: <b>4</b>' },
    { v: 'Valenzstrichformel von Wasser: wie viele bindende und freie Elektronenpaare?', r: '<b>2 bindende</b> (O–H) und <b>2 freie</b> Elektronenpaare am Sauerstoff. Gewinkelt.' },
    { v: 'Welche Bindung hat das Stickstoffmolekül N₂?', r: 'Eine <b>Dreifachbindung</b> (N≡N) – sehr stabil.' },
    { v: 'Welche Bindungen hat CO₂?', r: 'Zwei <b>Doppelbindungen</b>: O=C=O (linear)' },
    { v: 'Was ist ein Dipol? Beispiel?', r: 'Ein Molekül mit einer leicht negativen (δ−) und einer leicht positiven (δ+) Seite. Beispiel: <b>Wasser</b>.' },
    { v: 'Warum haben Molekül-Stoffe niedrige Siedetemperaturen?', r: 'Die Kräfte <b>zwischen</b> den Molekülen sind schwach (nur die Bindung im Molekül ist stark).' },
  ],

  checkliste: [
    'Ich kann den Aufbau eines Atoms (Kern, Hülle, Protonen, Neutronen, Elektronen) beschreiben.',
    'Ich kann aus der Ordnungszahl die Anzahl der Protonen und Elektronen ablesen.',
    'Ich kann für die ersten 20 Elemente ein Schalenmodell zeichnen.',
    'Ich weiß, was Periode und Hauptgruppe über den Atombau aussagen.',
    'Ich kenne die Namen der Hauptgruppen I, II, VII und VIII.',
    'Ich kann Metalle, Nichtmetalle und Halbmetalle im PSE finden und ihre Eigenschaften vergleichen.',
    'Ich kann Außenelektronen in der Elektronenschreibweise (Punkte/Striche) darstellen.',
    'Ich kann die Edelgasregel (Oktettregel) erklären.',
    'Ich kann entscheiden, welche Bindungsart zwischen zwei Elementen entsteht.',
    'Ich kann die Metallbindung mit dem Elektronengas-Modell erklären.',
    'Ich kann Leitfähigkeit und Verformbarkeit von Metallen begründen.',
    'Ich kann erklären, wie Kationen und Anionen entstehen (z. B. Na⁺ und Cl⁻).',
    'Ich kann die Ionenladung aus der Hauptgruppe ableiten.',
    'Ich kann die Ionenbindung und das Ionengitter beschreiben.',
    'Ich kann Verhältnisformeln von Salzen aufstellen (z. B. MgCl₂, Al₂O₃).',
    'Ich kann Salze richtig benennen (-chlorid, -oxid, -sulfid …).',
    'Ich kann die Eigenschaften von Salzen nennen und erklären (spröde, hohe Schmelztemperatur, Leitfähigkeit).',
    'Ich kann den Leitfähigkeitsversuch mit festem Salz, Salzlösung und destilliertem Wasser erklären.',
    'Ich kann wichtige Salze und ihre Verwendung nennen.',
    'Ich kann die Elektronenpaarbindung erklären (bindende und freie Elektronenpaare).',
    'Ich kann Valenzstrichformeln für H₂, Cl₂, HCl, H₂O, NH₃, CH₄, O₂, N₂ und CO₂ zeichnen.',
    'Ich kenne Einfach-, Doppel- und Dreifachbindung.',
    'Ich kann erklären, warum Wasser ein Dipol ist.',
    'Ich kann die drei Bindungsarten in einer Tabelle vergleichen.',
  ],
});
