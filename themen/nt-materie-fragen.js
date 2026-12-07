/* NT 10m – Quizfragen. Typen: mc, mehrfach, wf, eingabe, zuordnung, lueckentext */
Lernseite.thema({
  id: 'nt-materie',
  fragen: [
    /* ---- 1. Atombau ---- */
    { kapitel: 'atombau', typ: 'mc', frage: 'Welche Teilchen befinden sich im Atomkern?', antworten: ['Protonen und Neutronen', 'Protonen und Elektronen', 'Nur Elektronen', 'Neutronen und Elektronen'], richtig: 0, erklaerung: 'Im Kern: Protonen (+) und Neutronen (neutral). Die Elektronen (−) sind in der Hülle.' },
    { kapitel: 'atombau', typ: 'mc', frage: 'Welche Ladung hat ein Elektron?', antworten: ['negativ', 'positiv', 'neutral', 'mal positiv, mal negativ'], richtig: 0 },
    { kapitel: 'atombau', typ: 'eingabe', frage: 'Ein Atom hat die Ordnungszahl 8. Wie viele Elektronen hat das neutrale Atom?', loesungen: ['8', 'acht'], erklaerung: 'Ordnungszahl = Protonenzahl = Elektronenzahl (im neutralen Atom). Das ist Sauerstoff.' },
    { kapitel: 'atombau', typ: 'eingabe', frage: 'Ein Aluminium-Atom hat 13 Protonen und die Massenzahl 27. Wie viele Neutronen hat es?', loesungen: ['14', 'vierzehn'], erklaerung: 'Neutronen = Massenzahl − Protonen = 27 − 13 = 14.' },
    { kapitel: 'atombau', typ: 'mc', frage: 'Wie viele Elektronen passen höchstens auf die 2. Schale?', antworten: ['8', '2', '18', '32'], richtig: 0, erklaerung: '2·n² = 2·2² = 8.' },
    { kapitel: 'atombau', typ: 'mc', frage: 'Welche Elektronenverteilung hat Magnesium (Ordnungszahl 12)?', antworten: ['2-8-2', '2-8-8-2', '2-10', '8-4'], richtig: 0, erklaerung: '12 Elektronen: 2 auf der 1., 8 auf der 2., 2 auf der 3. Schale.' },
    { kapitel: 'atombau', typ: 'wf', frage: 'Fast die gesamte Masse eines Atoms steckt in der Atomhülle.', richtig: false, erklaerung: 'Falsch – die Masse steckt fast vollständig im winzigen Atomkern. Elektronen sind sehr leicht.' },
    { kapitel: 'atombau', typ: 'wf', frage: 'Ein Atom ist nach außen elektrisch neutral, weil es gleich viele Protonen und Elektronen hat.', richtig: true },
    { kapitel: 'atombau', typ: 'lueckentext', frage: 'Fülle die Lücken.', text: 'Die Elektronen auf der äußersten Schale heißen {Außenelektronen|Valenzelektronen|Aussenelektronen}. Nur sie nehmen an chemischen {Bindungen|Reaktionen} teil.' },
    { kapitel: 'atombau', typ: 'zuordnung', frage: 'Ordne die Ladung richtig zu.', paare: [['Proton', 'positiv'], ['Elektron', 'negativ'], ['Neutron', 'neutral']] },

    /* ---- 2. PSE ---- */
    { kapitel: 'pse', typ: 'mc', frage: 'Was gibt die Nummer der Periode an?', antworten: ['die Anzahl der Elektronenschalen', 'die Anzahl der Außenelektronen', 'die Anzahl der Neutronen', 'die Masse des Atoms'], richtig: 0 },
    { kapitel: 'pse', typ: 'mc', frage: 'Was gibt die Nummer der Hauptgruppe an?', antworten: ['die Anzahl der Außenelektronen', 'die Anzahl der Schalen', 'die Ordnungszahl', 'die Anzahl der Protonen'], richtig: 0 },
    { kapitel: 'pse', typ: 'mc', frage: 'Schwefel steht in der 3. Periode und der VI. Hauptgruppe. Was folgt daraus?', antworten: ['3 Schalen, 6 Außenelektronen', '6 Schalen, 3 Außenelektronen', '3 Protonen, 6 Neutronen', '9 Elektronen'], richtig: 0 },
    { kapitel: 'pse', typ: 'zuordnung', frage: 'Ordne die Hauptgruppen ihren Namen zu.', paare: [['I. Hauptgruppe', 'Alkalimetalle'], ['II. Hauptgruppe', 'Erdalkalimetalle'], ['VII. Hauptgruppe', 'Halogene'], ['VIII. Hauptgruppe', 'Edelgase']] },
    { kapitel: 'pse', typ: 'mehrfach', frage: 'Welche dieser Elemente sind Metalle?', antworten: ['Natrium', 'Eisen', 'Chlor', 'Magnesium', 'Schwefel', 'Sauerstoff'], richtig: [0, 1, 3], erklaerung: 'Na, Fe und Mg stehen links von der „Treppe“ → Metalle. Cl, S, O sind Nichtmetalle.' },
    { kapitel: 'pse', typ: 'mc', frage: 'Welches Element ist ein Halbmetall?', antworten: ['Silicium (Si)', 'Natrium (Na)', 'Neon (Ne)', 'Kupfer (Cu)'], richtig: 0 },
    { kapitel: 'pse', typ: 'wf', frage: 'Wasserstoff steht in der I. Hauptgruppe und ist deshalb ein Alkalimetall.', richtig: false, erklaerung: 'Wasserstoff steht zwar in Gruppe I, ist aber ein Nichtmetall (Gas) – ein Sonderfall.' },
    { kapitel: 'pse', typ: 'mc', frage: 'Warum haben Elemente einer Hauptgruppe ähnliche Eigenschaften?', antworten: ['Sie haben gleich viele Außenelektronen.', 'Sie haben gleich viele Schalen.', 'Sie haben die gleiche Masse.', 'Sie haben gleich viele Neutronen.'], richtig: 0 },
    { kapitel: 'pse', typ: 'eingabe', frage: 'Wie viele Außenelektronen hat ein Stickstoff-Atom (V. Hauptgruppe)?', loesungen: ['5', 'fünf', 'fuenf'] },
    { kapitel: 'pse', typ: 'eingabe', frage: 'Wie lautet das Elementsymbol von Kalium?', loesungen: ['K'], hinweis: 'Achtung: nicht Ka!' },
    { kapitel: 'pse', typ: 'mehrfach', frage: 'Welche Eigenschaften haben typische Metalle?', antworten: ['leiten elektrischen Strom', 'metallischer Glanz', 'sind verformbar', 'sind spröde', 'leiten keine Wärme'], richtig: [0, 1, 2] },
    { kapitel: 'pse', typ: 'mc', frage: 'Wer hat (zusammen mit Lothar Meyer) das Periodensystem entwickelt?', antworten: ['Dmitri Mendelejew', 'Albert Einstein', 'Niels Bohr', 'Isaac Newton'], richtig: 0 },

    /* ---- 3. Edelgasregel / Bindungsarten ---- */
    { kapitel: 'bindung', typ: 'mc', frage: 'Warum reagieren Edelgase fast nie?', antworten: ['Ihre Außenschale ist voll besetzt.', 'Sie haben keine Elektronen.', 'Sie sind zu schwer.', 'Sie haben keine Protonen.'], richtig: 0 },
    { kapitel: 'bindung', typ: 'lueckentext', frage: 'Ergänze die Edelgasregel.', text: 'Atome streben eine voll besetzte Außenschale mit {8|acht} Elektronen an. Diesen Zustand nennt man {Edelgaskonfiguration|Oktett|Edelgaszustand}.' },
    { kapitel: 'bindung', typ: 'zuordnung', frage: 'Welche Bindung entsteht?', paare: [['Kupfer + Zink', 'Metallbindung'], ['Natrium + Chlor', 'Ionenbindung'], ['Wasserstoff + Sauerstoff', 'Elektronenpaarbindung']] },
    { kapitel: 'bindung', typ: 'mc', frage: 'Welche Bindungsart liegt in Calciumoxid (CaO) vor?', antworten: ['Ionenbindung', 'Elektronenpaarbindung', 'Metallbindung', 'gar keine'], richtig: 0, erklaerung: 'Calcium = Metall, Sauerstoff = Nichtmetall → Ionenbindung.' },
    { kapitel: 'bindung', typ: 'mc', frage: 'Welche Bindungsart liegt in Methan (CH₄) vor?', antworten: ['Elektronenpaarbindung', 'Ionenbindung', 'Metallbindung'], richtig: 0, erklaerung: 'C und H sind beide Nichtmetalle.' },
    { kapitel: 'bindung', typ: 'wf', frage: 'Wasserstoff-Atome erreichen schon mit 2 Außenelektronen Edelgaskonfiguration (wie Helium).', richtig: true },

    /* ---- 4. Metallbindung ---- */
    { kapitel: 'metallbindung', typ: 'mc', frage: 'Was versteht man unter dem „Elektronengas“?', antworten: ['die frei beweglichen Außenelektronen im Metall', 'ein giftiges Gas aus Metallen', 'die Elektronen im Atomkern', 'die Ionen im Salzkristall'], richtig: 0 },
    { kapitel: 'metallbindung', typ: 'mc', frage: 'Woraus besteht ein Metallgitter?', antworten: ['positiv geladenen Atomrümpfen und frei beweglichen Elektronen', 'Kationen und Anionen', 'Molekülen', 'nur aus Neutronen'], richtig: 0 },
    { kapitel: 'metallbindung', typ: 'mc', frage: 'Warum leiten Metalle den elektrischen Strom?', antworten: ['wegen der frei beweglichen Elektronen', 'weil sie schwer sind', 'weil sie Ionen enthalten, die wandern', 'weil sie glänzen'], richtig: 0 },
    { kapitel: 'metallbindung', typ: 'mc', frage: 'Warum kann man Metalle verformen, ohne dass sie brechen?', antworten: ['Die Schichten der Atomrümpfe gleiten aneinander vorbei, das Elektronengas hält sie zusammen.', 'Gleiche Ladungen stoßen sich ab.', 'Metalle bestehen aus weichen Molekülen.', 'Metalle haben keine Bindungen.'], richtig: 0 },
    { kapitel: 'metallbindung', typ: 'zuordnung', frage: 'Welche Legierung besteht woraus?', paare: [['Messing', 'Kupfer + Zink'], ['Bronze', 'Kupfer + Zinn'], ['Stahl', 'Eisen + Kohlenstoff']] },
    { kapitel: 'metallbindung', typ: 'wf', frage: 'Bei der Metallbindung nehmen die Metallatome Elektronen auf.', richtig: false, erklaerung: 'Falsch – Metallatome geben ihre Außenelektronen ab (ans Elektronengas).' },
    { kapitel: 'metallbindung', typ: 'lueckentext', frage: 'Fülle die Lücken.', text: 'Bei der Metallbindung ziehen sich die {positiv} geladenen Atomrümpfe und die {negativ} geladenen Elektronen gegenseitig an.' },

    /* ---- 5. Ionenbindung ---- */
    { kapitel: 'ionenbindung', typ: 'mc', frage: 'Was ist ein Ion?', antworten: ['ein elektrisch geladenes Teilchen', 'ein ungeladenes Atom', 'ein Molekül aus zwei Atomen', 'ein Neutron'], richtig: 0 },
    { kapitel: 'ionenbindung', typ: 'mc', frage: 'Wie entsteht ein Kation?', antworten: ['Ein Atom gibt Elektronen ab.', 'Ein Atom nimmt Elektronen auf.', 'Ein Atom gibt Protonen ab.', 'Zwei Atome teilen Elektronen.'], richtig: 0 },
    { kapitel: 'ionenbindung', typ: 'zuordnung', frage: 'Ordne zu.', paare: [['Na⁺', 'Kation'], ['Cl⁻', 'Anion'], ['Mg²⁺', 'Kation'], ['O²⁻', 'Anion']] },
    { kapitel: 'ionenbindung', typ: 'mc', frage: 'Welche Ladung hat ein Aluminium-Ion (III. Hauptgruppe)?', antworten: ['3+', '3−', '+1', '5−'], richtig: 0, erklaerung: 'Aluminium gibt seine 3 Außenelektronen ab → Al³⁺.' },
    { kapitel: 'ionenbindung', typ: 'mc', frage: 'Welche Ladung hat ein Sulfid-Ion (Schwefel, VI. Hauptgruppe)?', antworten: ['2−', '6+', '2+', '6−'], richtig: 0, erklaerung: 'Schwefel nimmt 2 Elektronen auf (6 + 2 = 8) → S²⁻.' },
    { kapitel: 'ionenbindung', typ: 'mc', frage: 'Welchem Edelgas gleicht die Elektronenhülle eines Na⁺-Ions?', antworten: ['Neon', 'Argon', 'Helium', 'Krypton'], richtig: 0, erklaerung: 'Na⁺ hat 10 Elektronen (2-8) – genau wie Neon.' },
    { kapitel: 'ionenbindung', typ: 'eingabe', frage: 'Gib die Verhältnisformel von Magnesiumchlorid an.', loesungen: ['MgCl2', 'MgCl₂'], hinweis: 'Zahlen einfach normal tippen, z. B. MgCl2' },
    { kapitel: 'ionenbindung', typ: 'eingabe', frage: 'Gib die Verhältnisformel von Aluminiumoxid an.', loesungen: ['Al2O3', 'Al₂O₃'], erklaerung: 'Al³⁺ und O²⁻: 2 × (+3) = +6 und 3 × (−2) = −6.' },
    { kapitel: 'ionenbindung', typ: 'eingabe', frage: 'Gib die Verhältnisformel von Kaliumoxid an (K⁺ und O²⁻).', loesungen: ['K2O', 'K₂O'] },
    { kapitel: 'ionenbindung', typ: 'eingabe', frage: 'Wie heißt das Salz mit der Formel CaCl₂?', loesungen: ['Calciumchlorid', 'Kalziumchlorid'] },
    { kapitel: 'ionenbindung', typ: 'eingabe', frage: 'Wie heißt das Salz mit der Formel Na₂S?', loesungen: ['Natriumsulfid'] },
    { kapitel: 'ionenbindung', typ: 'mc', frage: 'Welche Formel hat Magnesiumoxid?', antworten: ['MgO', 'Mg₂O', 'MgO₂', 'Mg₂O₂'], richtig: 0, erklaerung: 'Mg²⁺ und O²⁻ gleichen sich 1:1 aus (Mg₂O₂ wird gekürzt).' },
    { kapitel: 'ionenbindung', typ: 'wf', frage: 'In der Verhältnisformel NaCl schreibt man die Ladungen dazu: Na⁺Cl⁻.', richtig: false, erklaerung: 'In Verhältnisformeln stehen keine Ladungen.' },
    { kapitel: 'ionenbindung', typ: 'lueckentext', frage: 'Ergänze die Reaktionsgleichungen.', text: 'Na → Na⁺ + {e⁻|e-|e|Elektron}     Cl + e⁻ → {Cl⁻|Cl-}' },
    { kapitel: 'ionenbindung', typ: 'mc', frage: 'Wie viele Cl⁻-Ionen umgeben im Kochsalzgitter ein Na⁺-Ion direkt?', antworten: ['6', '4', '8', '2'], richtig: 0 },
    { kapitel: 'ionenbindung', typ: 'mc', frage: 'Was hält die Ionen im Ionengitter zusammen?', antworten: ['die Anziehung zwischen positiv und negativ geladenen Ionen', 'gemeinsame Elektronenpaare', 'das Elektronengas', 'die Schwerkraft'], richtig: 0 },

    /* ---- 6. Salze ---- */
    { kapitel: 'salze', typ: 'mehrfach', frage: 'Welche Eigenschaften haben Salze?', antworten: ['hohe Schmelztemperatur', 'hart, aber spröde', 'bilden Kristalle', 'leiten im festen Zustand Strom', 'sind gut verformbar'], richtig: [0, 1, 2], erklaerung: 'Festes Salz leitet nicht (Ionen fest im Gitter), und Salze sind spröde, nicht verformbar.' },
    { kapitel: 'salze', typ: 'mc', frage: 'Warum leitet eine Kochsalzlösung den elektrischen Strom?', antworten: ['Die Ionen sind frei beweglich.', 'Sie enthält freie Elektronen wie ein Metall.', 'Wasser leitet immer Strom.', 'Das Salz ist geschmolzen.'], richtig: 0 },
    { kapitel: 'salze', typ: 'mehrfach', frage: 'Welche Stoffe leiten den elektrischen Strom?', antworten: ['Kochsalzlösung', 'Salzschmelze', 'Kupferdraht', 'festes Kochsalz', 'destilliertes Wasser', 'Zuckerlösung'], richtig: [0, 1, 2] },
    { kapitel: 'salze', typ: 'mc', frage: 'Wohin wandern die Na⁺-Ionen, wenn Strom durch Salzwasser fließt?', antworten: ['zum Minuspol', 'zum Pluspol', 'nach oben', 'sie bleiben stehen'], richtig: 0, erklaerung: 'Positive Ionen werden vom Minuspol (Kathode) angezogen.' },
    { kapitel: 'salze', typ: 'mc', frage: 'Warum zerbricht ein Salzkristall, wenn man darauf schlägt?', antworten: ['Gleich geladene Ionen kommen übereinander und stoßen sich ab.', 'Das Elektronengas entweicht.', 'Die Moleküle verdampfen.', 'Salz enthält Wasser.'], richtig: 0 },
    { kapitel: 'salze', typ: 'eingabe', frage: 'Bei welcher Temperatur (in °C) schmilzt Kochsalz?', loesungen: ['801', '801°C', '801 °C', '800'], erklaerung: 'Natriumchlorid schmilzt bei 801 °C.' },
    { kapitel: 'salze', typ: 'zuordnung', frage: 'Ordne die Salze ihrer Verwendung zu.', paare: [['Natriumchlorid', 'Speisesalz und Streusalz'], ['Calciumsulfat', 'Gips'], ['Calciumcarbonat', 'Kalk und Marmor'], ['Natriumfluorid', 'Zahnpasta']] },
    { kapitel: 'salze', typ: 'zuordnung', frage: 'Wie heißen diese Ionen?', paare: [['SO₄²⁻', 'Sulfat'], ['CO₃²⁻', 'Carbonat'], ['NO₃⁻', 'Nitrat'], ['OH⁻', 'Hydroxid']] },
    { kapitel: 'salze', typ: 'wf', frage: 'Festes Kochsalz leitet den elektrischen Strom nicht.', richtig: true, erklaerung: 'Richtig – im festen Salz sind die Ionen im Gitter festgehalten.' },
    { kapitel: 'salze', typ: 'mc', frage: 'Wie gewinnt man Siedesalz (z. B. in Bad Reichenhall)?', antworten: ['Salzhaltige Sole wird eingedampft.', 'Meerwasser verdunstet in der Sonne.', 'Salz wird mit Sprengstoff abgebaut.', 'Salz wird aus Chlor hergestellt.'], richtig: 0 },
    { kapitel: 'salze', typ: 'lueckentext', frage: 'Fülle die Lücken.', text: 'Salze bestehen aus positiv geladenen {Kationen|Metall-Ionen|Metallionen} und negativ geladenen {Anionen|Nichtmetall-Ionen|Nichtmetallionen}. Sie bilden ein {Ionengitter|Kristallgitter}.' },

    /* ---- 7. Elektronenpaarbindung ---- */
    { kapitel: 'epb', typ: 'mc', frage: 'Was passiert bei der Elektronenpaarbindung?', antworten: ['Zwei Atome teilen sich gemeinsame Elektronenpaare.', 'Ein Atom gibt Elektronen an ein anderes ab.', 'Alle Elektronen bilden ein Elektronengas.', 'Protonen werden ausgetauscht.'], richtig: 0 },
    { kapitel: 'epb', typ: 'mc', frage: 'Zwischen welchen Atomen entsteht eine Elektronenpaarbindung?', antworten: ['Nichtmetall und Nichtmetall', 'Metall und Nichtmetall', 'Metall und Metall', 'Edelgas und Metall'], richtig: 0 },
    { kapitel: 'epb', typ: 'mc', frage: 'Wie viele freie Elektronenpaare hat das Sauerstoff-Atom im Wassermolekül?', antworten: ['2', '1', '0', '4'], richtig: 0 },
    { kapitel: 'epb', typ: 'mc', frage: 'Wie viele Bindungen bildet ein Kohlenstoff-Atom normalerweise?', antworten: ['4', '2', '3', '1'], richtig: 0, erklaerung: 'C hat 4 Außenelektronen, ihm fehlen 4 → 4 Bindungen (z. B. CH₄).' },
    { kapitel: 'epb', typ: 'zuordnung', frage: 'Welche Bindung liegt im Molekül vor?', paare: [['H₂', 'Einfachbindung'], ['O₂', 'Doppelbindung'], ['N₂', 'Dreifachbindung']] },
    { kapitel: 'epb', typ: 'mc', frage: 'Welche Form hat das Wassermolekül?', antworten: ['gewinkelt', 'linear (gestreckt)', 'ringförmig', 'würfelförmig'], richtig: 0 },
    { kapitel: 'epb', typ: 'mc', frage: 'Welche Valenzstrichformel ist für Kohlenstoffdioxid richtig?', antworten: ['O=C=O', 'O–C–O', 'C=O=O', 'O≡C≡O'], richtig: 0 },
    { kapitel: 'epb', typ: 'wf', frage: 'Ein Strich in der Valenzstrichformel steht für ein einzelnes Elektron.', richtig: false, erklaerung: 'Ein Strich steht für ein Elektronenpaar = 2 Elektronen.' },
    { kapitel: 'epb', typ: 'wf', frage: 'Wasser ist ein Dipol: Das O-Atom ist leicht negativ, die H-Atome sind leicht positiv.', richtig: true },
    { kapitel: 'epb', typ: 'mc', frage: 'Warum sind viele Stoffe aus Molekülen (O₂, CO₂) bei Raumtemperatur gasförmig?', antworten: ['Die Kräfte zwischen den Molekülen sind schwach.', 'Die Bindung im Molekül ist schwach.', 'Sie bestehen aus Ionen.', 'Sie haben ein Elektronengas.'], richtig: 0 },
    { kapitel: 'epb', typ: 'eingabe', frage: 'Wie viele bindende Elektronenpaare hat ein Ammoniak-Molekül (NH₃)?', loesungen: ['3', 'drei'] },
    { kapitel: 'epb', typ: 'lueckentext', frage: 'Fülle die Lücken.', text: 'Ein Elektronenpaar zwischen zwei Atomen heißt {bindendes} Elektronenpaar. Ein Elektronenpaar, das nur zu einem Atom gehört, heißt {freies|nichtbindendes} Elektronenpaar.' },

    /* ---- 8. Vergleich ---- */
    { kapitel: 'vergleich', typ: 'zuordnung', frage: 'Welche Teilchen gehören zu welcher Bindung?', paare: [['Atomrümpfe und Elektronengas', 'Metallbindung'], ['Kationen und Anionen', 'Ionenbindung'], ['Moleküle', 'Elektronenpaarbindung']] },
    { kapitel: 'vergleich', typ: 'mc', frage: 'Welcher Stoff leitet im festen Zustand den Strom?', antworten: ['Eisen', 'Kochsalz', 'Eis (Wasser)', 'Zucker'], richtig: 0 },
    { kapitel: 'vergleich', typ: 'mc', frage: 'Welcher Stoff besteht aus Molekülen?', antworten: ['Kohlenstoffdioxid CO₂', 'Natriumchlorid NaCl', 'Kupfer Cu', 'Magnesiumoxid MgO'], richtig: 0 },
    { kapitel: 'vergleich', typ: 'mehrfach', frage: 'Welche Stoffe enthalten Ionenbindungen?', antworten: ['NaCl', 'CaO', 'KBr', 'H₂O', 'Cl₂', 'Messing'], richtig: [0, 1, 2] },
  ],
});
