/* NT 10m – Materie, Stoffe und Technik · Teil 1: Atombau, Periodensystem, Bindungsarten */
Lernseite.thema({
  id: 'nt-materie',
  fach: 'NT 10m · Chemie',
  titel: 'Materie, Stoffe und Technik',
  untertitel: 'Periodensystem, chemische Bindung (Metall-, Ionen-, Elektronenpaarbindung) und Salze',
  icon: '⚗️',
  farbe: '#4caf50',
  kapitel: [
    {
      id: 'atombau',
      titel: '1. Atombau: Kern und Hülle',
      inhalt: `
<p>Alle Stoffe um dich herum – Luft, Wasser, Metall, dein Handy, du selbst – bestehen aus winzig kleinen Teilchen: den <b>Atomen</b>. Ein Atom ist so klein, dass etwa <b>10 Millionen</b> nebeneinander auf einen Millimeter passen. Es gibt (Stand heute) 118 verschiedene Atomsorten = <b>118 chemische Elemente</b>.</p>

<h3>Woraus besteht ein Atom?</h3>
<p>Jedes Atom besteht aus zwei Bereichen:</p>
<div data-widget="atom" data-el="Na" data-labels="1" data-text="Schalenmodell eines Natrium-Atoms: 11 Protonen im Kern, 11 Elektronen auf 3 Schalen (2-8-1)"></div>
<div class="tabelle-wrap"><table>
<tr><th>Teilchen</th><th>Wo?</th><th>Ladung</th><th>Masse</th></tr>
<tr><td><b>Proton</b> (p⁺)</td><td>Atomkern</td><td>positiv (+1)</td><td>1 u (sehr schwer)</td></tr>
<tr><td><b>Neutron</b> (n)</td><td>Atomkern</td><td>neutral (0)</td><td>1 u (sehr schwer)</td></tr>
<tr><td><b>Elektron</b> (e⁻)</td><td>Atomhülle</td><td>negativ (−1)</td><td>fast 0 (ca. 1/1836 u)</td></tr>
</table></div>
<ul>
<li>Der <b>Atomkern</b> ist winzig, enthält aber fast die gesamte <b>Masse</b>. Er ist positiv geladen.</li>
<li>Die <b>Atomhülle</b> ist riesig im Vergleich zum Kern (wäre der Kern ein Fußball am Anstoßpunkt, wäre das Atom so groß wie ein ganzes Stadion). In der Hülle bewegen sich die <b>Elektronen</b>.</li>
</ul>

<div class="box merke"><span class="titel">✅ Merke</span>
<b>Ordnungszahl = Anzahl der Protonen = Anzahl der Elektronen</b> (beim ungeladenen Atom).<br>
Ein Atom ist nach außen <b>elektrisch neutral</b>, weil es genauso viele Protonen (+) wie Elektronen (−) hat.</div>

<div class="box beispiel"><span class="titel">Beispiel: Natrium (Na), Ordnungszahl 11</span>
→ 11 Protonen im Kern, 11 Elektronen in der Hülle. Das häufigste Natrium-Atom hat die Massenzahl 23 → 23 − 11 = <b>12 Neutronen</b>.<br>
<span class="formel">Massenzahl = Protonen + Neutronen</span></div>

<h3>Das Schalenmodell (Bohr'sches Atommodell)</h3>
<p>Die Elektronen sind nicht wild durcheinander, sondern auf <b>Schalen</b> (Energiestufen) rund um den Kern verteilt. Die Schalen werden von innen nach außen aufgefüllt:</p>
<div class="tabelle-wrap"><table>
<tr><th>Schale</th><th>1. (K-Schale)</th><th>2. (L-Schale)</th><th>3. (M-Schale)</th><th>4. (N-Schale)</th></tr>
<tr><td>Maximal Elektronen</td><td>2</td><td>8</td><td>18 (für uns erstmal 8)</td><td>32</td></tr>
</table></div>
<p>Die Formel für die maximale Anzahl lautet <span class="formel">2 · n²</span> (n = Nummer der Schale). Für die ersten 20 Elemente reicht die Regel <b>2 – 8 – 8 – 2</b>.</p>
<div class="drei">
  <div data-widget="atom" data-el="H" data-max="160"></div>
  <div data-widget="atom" data-el="C" data-max="200"></div>
  <div data-widget="atom" data-el="Cl" data-max="230"></div>
</div>

<div class="box merke"><span class="titel">✅ Merke: Außenelektronen (Valenzelektronen)</span>
Die Elektronen auf der <b>äußersten Schale</b> heißen <b>Außenelektronen</b> oder <b>Valenzelektronen</b>. Sie sind die wichtigsten Elektronen überhaupt, denn <b>nur sie nehmen an chemischen Reaktionen und Bindungen teil</b>.</div>

<h3>So zeichnest du ein Schalenmodell (Schritt für Schritt)</h3>
<ol>
<li>Ordnungszahl im Periodensystem nachschauen → so viele Protonen und Elektronen.</li>
<li>Kern als Kreis zeichnen, Elementsymbol (und evtl. Protonenzahl) hineinschreiben.</li>
<li>Elektronen auf die Schalen verteilen: 1. Schale max. 2, 2. Schale max. 8, 3. Schale max. 8 (bis Calcium).</li>
<li>Kontrolle: Anzahl der Schalen = Periode, Außenelektronen = Hauptgruppe.</li>
</ol>
<div class="box beispiel"><span class="titel">Beispiel: Chlor (Cl), Ordnungszahl 17</span>
17 Elektronen: 1. Schale 2 · 2. Schale 8 · 3. Schale 7 → <b>2-8-7</b>. Chlor hat also <b>7 Außenelektronen</b> und steht in der <b>VII. Hauptgruppe</b>, <b>3. Periode</b>.</div>

<div class="box zusatz"><span class="titel">💡 Zusatzwissen: Isotope</span>
Atome desselben Elements haben immer gleich viele Protonen, aber manchmal unterschiedlich viele Neutronen. Solche „Geschwister“ heißen <b>Isotope</b>. Beispiel: Kohlenstoff-12 (6 Neutronen) und Kohlenstoff-14 (8 Neutronen, radioaktiv – damit bestimmt man das Alter von Fossilien).</div>
`,
    },
    {
      id: 'pse',
      titel: '2. Das Periodensystem (PSE)',
      inhalt: `
<p>Das <b>Periodensystem der Elemente (PSE)</b> ist die wichtigste Tabelle der Chemie. Der russische Chemiker <b>Dmitri Mendelejew</b> und der Deutsche <b>Lothar Meyer</b> haben es 1869 unabhängig voneinander entwickelt. Mendelejew ließ sogar Lücken für Elemente, die man noch gar nicht kannte – und sagte ihre Eigenschaften richtig voraus!</p>

<div data-widget="pse" data-start="Na"></div>

<h3>Wie ist das PSE aufgebaut?</h3>
<p>Die Elemente sind nach steigender <b>Ordnungszahl</b> (= Protonenzahl) angeordnet – von links nach rechts und von oben nach unten.</p>
<div class="drei">
  <div><h4>↔ Perioden (Zeilen)</h4>Es gibt <b>7 Perioden</b>. Die Nummer der Periode sagt dir, <b>wie viele Elektronenschalen</b> ein Atom hat.<br><i>Beispiel: Natrium steht in der 3. Periode → 3 Schalen.</i></div>
  <div><h4>↕ Hauptgruppen (Spalten)</h4>Es gibt <b>8 Hauptgruppen</b> (I bis VIII). Die Nummer der Hauptgruppe sagt dir, <b>wie viele Außenelektronen</b> ein Atom hat.<br><i>Beispiel: Chlor steht in der VII. Hauptgruppe → 7 Außenelektronen.</i></div>
  <div><h4>🧱 Nebengruppen</h4>In der Mitte stehen die <b>Nebengruppen</b> (z. B. Eisen, Kupfer, Zink, Silber, Gold). Das sind alles Metalle. Für unsere Probe sind vor allem die Hauptgruppen wichtig.</div>
</div>

<div class="box merke"><span class="titel">✅ Merke: Das PSE verrät dir den Atombau!</span>
<b>Ordnungszahl</b> → Anzahl Protonen und Elektronen<br>
<b>Periode</b> → Anzahl der Elektronenschalen<br>
<b>Hauptgruppe</b> → Anzahl der Außenelektronen (Valenzelektronen)<br>
Ausnahme: Helium steht in der VIII. Hauptgruppe, hat aber nur 2 Außenelektronen (seine einzige Schale ist mit 2 schon voll).</div>

<h3>Die Hauptgruppen und ihre Namen</h3>
<p>Elemente in derselben Hauptgruppe haben gleich viele Außenelektronen und deshalb <b>ähnliche chemische Eigenschaften</b>. Man nennt sie eine <b>Elementfamilie</b>.</p>
<div class="tabelle-wrap"><table>
<tr><th>Gruppe</th><th>Name</th><th>Beispiele</th><th>Typisch</th></tr>
<tr><td>I</td><td><b>Alkalimetalle</b></td><td>Li, Na, K</td><td>weiche, sehr reaktive Metalle; reagieren heftig mit Wasser (Lauge entsteht). Wasserstoff steht auch hier, ist aber ein Nichtmetall!</td></tr>
<tr><td>II</td><td><b>Erdalkalimetalle</b></td><td>Mg, Ca, Ba</td><td>reaktive Leichtmetalle, z. B. Magnesium verbrennt grellweiß</td></tr>
<tr><td>III</td><td>Borgruppe (Erdmetalle)</td><td>B, Al</td><td>Aluminium: wichtiges Leichtmetall</td></tr>
<tr><td>IV</td><td>Kohlenstoffgruppe</td><td>C, Si, Sn, Pb</td><td>von Nichtmetall (C) über Halbmetall (Si) bis Metall (Pb)</td></tr>
<tr><td>V</td><td>Stickstoffgruppe</td><td>N, P</td><td>Stickstoff ist Hauptbestandteil der Luft</td></tr>
<tr><td>VI</td><td>Sauerstoffgruppe (Chalkogene)</td><td>O, S</td><td>„Erzbildner“</td></tr>
<tr><td>VII</td><td><b>Halogene</b></td><td>F, Cl, Br, I</td><td>„Salzbildner“ – sehr reaktive, giftige Nichtmetalle; bilden mit Metallen Salze</td></tr>
<tr><td>VIII</td><td><b>Edelgase</b></td><td>He, Ne, Ar</td><td>reagieren (fast) nie, weil ihre Außenschale voll ist</td></tr>
</table></div>

<h3>Metalle, Nichtmetalle und Halbmetalle</h3>
<p>Im PSE gibt es eine Art <b>Treppe</b> (von Bor B bis Astat At). <b>Links unten</b> davon stehen die <b>Metalle</b> (das sind über 80 % aller Elemente!), <b>rechts oben</b> die <b>Nichtmetalle</b>. Direkt an der Treppe liegen die <b>Halbmetalle</b> wie Silicium (Si) – sie haben Eigenschaften von beiden.</p>
<div class="tabelle-wrap"><table>
<tr><th>Eigenschaft</th><th>Metalle</th><th>Nichtmetalle</th></tr>
<tr><td>Aussehen</td><td>metallisch glänzend</td><td>kein Glanz, oft farbig oder farblos</td></tr>
<tr><td>elektrische Leitfähigkeit</td><td>✔ sehr gut</td><td>✘ nein (Ausnahme: Graphit)</td></tr>
<tr><td>Wärmeleitfähigkeit</td><td>✔ gut</td><td>✘ schlecht</td></tr>
<tr><td>Verformbarkeit</td><td>✔ verformbar (biegen, hämmern)</td><td>✘ spröde (Feststoffe)</td></tr>
<tr><td>Aggregatzustand bei 20 °C</td><td>fest (Ausnahme: Quecksilber flüssig)</td><td>oft gasförmig (O₂, N₂, Cl₂), manche fest (C, S, P) oder flüssig (Brom)</td></tr>
<tr><td>Außenelektronen</td><td>wenige (1–3)</td><td>viele (4–7)</td></tr>
<tr><td>bei Reaktionen</td><td><b>geben Elektronen ab</b> → positive Ionen</td><td><b>nehmen Elektronen auf</b> → negative Ionen (oder teilen sie)</td></tr>
</table></div>

<h3>Die Elektronenschreibweise (Lewis-Schreibweise)</h3>
<p>Weil für Reaktionen nur die Außenelektronen wichtig sind, zeichnet man oft nur diese – als <b>Punkte und Striche</b> rund um das Elementsymbol:</p>
<div data-widget="lewispunkte" data-perioden="2,3"></div>

<div class="box achtung"><span class="titel">⚠️ Typischer Fehler</span>
Periode und Hauptgruppe nicht verwechseln! <b>Periode = Zeile = Schalen</b>, <b>Hauptgruppe = Spalte = Außenelektronen</b>. Eselsbrücke: Die <b>P</b>eriode liegt <b>p</b>latt (waagerecht).</div>

<div class="box zusatz"><span class="titel">💡 Zusatzwissen: Trends im PSE</span>
<b>Atomradius:</b> wird in einer Gruppe nach unten größer (mehr Schalen) und in einer Periode nach rechts kleiner (mehr Protonen ziehen die Hülle stärker an).<br>
<b>Reaktivität:</b> Bei den Alkalimetallen nimmt sie nach unten zu (Kalium reagiert heftiger als Natrium), bei den Halogenen nimmt sie nach unten ab (Fluor ist das reaktivste).</div>
`,
    },
    {
      id: 'bindung',
      titel: '3. Chemische Bindung: Die Edelgasregel',
      inhalt: `
<p>Atome bleiben selten allein. Fast alle Stoffe bestehen aus Atomen, die miteinander <b>verbunden</b> sind. Aber warum gehen Atome überhaupt Bindungen ein? Die Antwort liefern die <b>Edelgase</b>.</p>

<h3>Das Vorbild: die Edelgase</h3>
<p>Edelgase wie Neon oder Argon reagieren praktisch nie. Der Grund: Ihre <b>äußerste Schale ist voll besetzt</b> – mit <b>8 Elektronen</b> (Helium: 2). Dieser Zustand ist energetisch besonders günstig und stabil.</p>
<div class="drei">
  <div data-widget="atom" data-el="He" data-max="150"></div>
  <div data-widget="atom" data-el="Ne" data-max="200"></div>
  <div data-widget="atom" data-el="Ar" data-max="240"></div>
</div>

<div class="box merke"><span class="titel">✅ Merke: Edelgasregel (Oktettregel)</span>
Atome gehen Bindungen ein, um – wie die Edelgase – eine <b>voll besetzte Außenschale</b> zu bekommen. Meistens sind das <b>8 Außenelektronen (Oktett)</b>, bei Wasserstoff, Lithium und Beryllium 2 (wie Helium = „Duett“).<br>
Diesen Zustand nennt man <b>Edelgaskonfiguration</b>.</div>

<h3>Drei Wege zur vollen Außenschale</h3>
<p>Je nachdem, welche Atome aufeinandertreffen, gibt es <b>drei Arten der chemischen Bindung</b>:</p>
<div class="drei">
  <div style="border-top:4px solid var(--metall)"><h4>🔩 Metallbindung</h4><b>Metall + Metall</b><br>Alle Atome geben ihre Außenelektronen ab. Diese bilden ein gemeinsames „Elektronengas“.<br><i>Beispiel: Kupfer, Eisen, Messing</i></div>
  <div style="border-top:4px solid var(--kation)"><h4>⚡ Ionenbindung</h4><b>Metall + Nichtmetall</b><br>Das Metall <b>gibt</b> Elektronen <b>ab</b>, das Nichtmetall <b>nimmt</b> sie <b>auf</b>. Es entstehen Ionen → ein <b>Salz</b>.<br><i>Beispiel: Kochsalz NaCl</i></div>
  <div style="border-top:4px solid var(--nichtmetall)"><h4>🤝 Elektronenpaarbindung</h4><b>Nichtmetall + Nichtmetall</b><br>Die Atome <b>teilen</b> sich Elektronen in gemeinsamen Elektronenpaaren. Es entstehen <b>Moleküle</b>.<br><i>Beispiel: Wasser H₂O</i></div>
</div>

<div data-widget="bindungsfinder"></div>

<div class="box merke"><span class="titel">✅ Merke: So erkennst du die Bindungsart</span>
1. Schau im PSE nach: Ist jedes Element ein <b>Metall</b> oder ein <b>Nichtmetall</b>?<br>
2. Metall + Metall → <b>Metallbindung</b><br>
3. Metall + Nichtmetall → <b>Ionenbindung</b> (Salz)<br>
4. Nichtmetall + Nichtmetall → <b>Elektronenpaarbindung</b> (Atombindung, Molekül)</div>

<div class="box zusatz"><span class="titel">💡 Zusatzwissen: Elektronegativität (EN)</span>
Die Elektronegativität gibt an, wie stark ein Atom in einer Bindung Elektronen zu sich zieht. Fluor hat den höchsten Wert (4,0), Alkalimetalle sehr niedrige (ca. 0,8–1,0).<br>
Ist der Unterschied (ΔEN) <b>größer als 1,7</b>, „reißt“ ein Atom die Elektronen ganz an sich → Ionenbindung. Ist er kleiner, werden die Elektronen geteilt → Elektronenpaarbindung (bei ΔEN &gt; 0 <b>polar</b>).</div>
`,
    },
  ],
});
