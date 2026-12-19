/* Physicstos · Chapter 24 · Capacitors and Dielectrics. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[24]={
intro:R`A camera flash charges up with a whine, then dumps its energy in a thousandth of a second. A heart defibrillator does the same to restart a heart. Your phone holds billions of tiny charge stores in its memory. All of these use capacitors: two conductors that store energy in the electric field between them.`,
topics:[

{title:"Capacitors and capacitance",
notes:R`<p>A <b>capacitor</b> is any two conductors separated by an insulator (or empty space). When it is connected to a battery, charge \(+Q\) collects on one conductor and \(-Q\) on the other, with a potential difference \(V\) between them.</p>
<p>The charge stored is proportional to the voltage. The constant of proportionality is the <b>capacitance</b>:</p>
\[C = \frac{Q}{V}\]
<ul><li>Unit: the <b>farad</b> (F) = 1 C/V. One farad is huge; real capacitors are usually measured in μF (10⁻⁶ F), nF or pF (10⁻¹² F).</li><li>C depends only on the <b>shape, size and spacing</b> of the conductors and the material between them, not on Q or V.</li><li>For a <b>parallel-plate capacitor</b> (area \(A\), gap \(d\), vacuum between): \(C = \epsilon_0A/d\). Bigger plates, closer together, store more.</li></ul>`,
keys:[{t:"Definition",f:R`C = \frac{Q}{V_{ab}}`},{t:"Parallel-plate capacitor",f:R`C = \epsilon_0\frac{A}{d}`}],
deriv:[{h:"Deriving C = ε₀A/d for parallel plates",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Two parallel plates of area A separated by distance d, one with charge plus Q and the other minus Q, with a uniform field between them">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<rect x="120" y="40" width="280" height="14" fill="#ff5a36"/><rect x="120" y="160" width="280" height="14" fill="#2448d8"/>
${[150,200,250,300,350].map(x=>`<g stroke="#7b2ff2" stroke-width="2.5" fill="#7b2ff2"><line x1="${x}" y1="58" x2="${x}" y2="148"/><path d="M${x-5} 144 L${x} 154 L${x+5} 144z"/></g>`).join('')}
<g font-family="Inter,sans-serif" font-size="15" font-weight="700"><text x="410" y="52" fill="#ff5a36">+Q</text><text x="410" y="172" fill="#2448d8">−Q</text><text x="60" y="112" fill="currentColor">d</text><text x="230" y="206" fill="currentColor">area A</text><text x="364" y="110" fill="#7b2ff2">E</text></g>
<line x1="80" y1="54" x2="80" y2="160" stroke="currentColor" stroke-width="2"/></svg>`,
cap:"Between closely spaced plates the field is uniform; outside it is almost zero.",
given:[R`Charge density on each plate: \(\sigma = Q/A\).`,R`Field between two oppositely charged sheets: \(E = \sigma/\epsilon_0\) (Chapter 22).`,R`Uniform field: \(V = Ed\) (Chapter 23).`],
s:[R`<b>Field between the plates.</b>\[E = \frac{\sigma}{\epsilon_0} = \frac{Q}{\epsilon_0A}\]`,R`<b>Potential difference.</b>\[V = Ed = \frac{Qd}{\epsilon_0A}\]`,R`<b>Capacitance.</b>\[C = \frac{Q}{V} = \frac{Q}{Qd/\epsilon_0A} = \frac{\epsilon_0A}{d}\]`],
result:R`C = \frac{\epsilon_0 A}{d}`,rnote:"Q cancelled: capacitance depends only on geometry. This also shows ε₀ can be measured in F/m."}],
anim:"capacitor",
hist:R`<b>Ewald Georg von Kleist</b> (<b>1745</b>) and <b>Pieter van Musschenbroek</b> in Leiden (<b>1746</b>) independently invented the <b>Leyden jar</b>, a glass jar coated inside and out with metal foil: the first capacitor. The farad honours <b>Michael Faraday</b>.`,
worked:[{q:"Two square plates 1.0 m on a side are 1.0 mm apart. Find the capacitance.",s:[R`\(C = \dfrac{\epsilon_0A}{d} = \dfrac{(8.854\times10^{-12})(1.0)}{1.0\times10^{-3}} = 8.85\times10^{-9}\ \text{F} = 8.85\ \text{nF}\).`]},
{q:"How big must the plates be for C = 1.0 F with a 1.0 mm gap?",s:[R`\(A = \dfrac{Cd}{\epsilon_0} = \dfrac{(1.0)(1.0\times10^{-3})}{8.854\times10^{-12}} = 1.1\times10^8\ \text{m}^2\).`,R`A square about 10.6 km on a side! Real 1 F "supercapacitors" use porous carbon with an enormous inner surface and a gap of molecular size.`]},
{q:"A 4.7 μF capacitor is connected to a 9.0 V battery. How much charge does it store?",s:[R`\(Q = CV = (4.7\times10^{-6})(9.0) = 4.2\times10^{-5}\ \text{C}\).`]}],
short:[{q:"Does doubling the voltage across a capacitor change its capacitance?",a:"No. It doubles the stored charge; C = Q/V stays the same."},{q:"How can you increase the capacitance of a parallel-plate capacitor?",a:"Use bigger plates, move them closer, or fill the gap with a dielectric."},{q:"What is the net charge on a charged capacitor?",a:"Zero: +Q on one plate and −Q on the other."}],
mcq:[{q:"Halving the plate gap makes C…",o:["half","double","four times","unchanged"],a:1,s:"C ∝ 1/d."},{q:"1 farad equals…",o:["1 C·V","1 C/V","1 V/C","1 J/C"],a:1,s:"Charge per volt."},{q:"A capacitor stores 20 μC at 10 V. C = …",o:["0.5 μF","2 μF","200 μF","20 μF"],a:1,s:"C = Q/V."}]},

{title:"Capacitors in series and parallel",
notes:R`<p>Capacitors are often combined. Two arrangements cover most cases:</p>
<ul><li><b>Series</b> (end to end): each capacitor carries the <b>same charge</b> Q, and the voltages add. The total capacitance is <b>smaller</b> than the smallest one: \(\dfrac1{C_{\text{eq}}} = \dfrac1{C_1} + \dfrac1{C_2} + \cdots\)</li><li><b>Parallel</b> (side by side): each has the <b>same voltage</b> V, and the charges add. The total capacitance is the <b>sum</b>: \(C_{\text{eq}} = C_1 + C_2 + \cdots\)</li></ul>
<div class="note">This is the opposite of resistors (Chapter 26): resistors in series simply add, capacitors in parallel simply add.</div>`,
keys:[{t:"Series",f:R`\frac{1}{C_{\text{eq}}} = \frac{1}{C_1} + \frac{1}{C_2} + \cdots`},{t:"Parallel",f:R`C_{\text{eq}} = C_1 + C_2 + \cdots`}],
deriv:[{h:"Deriving the series and parallel rules",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Left: two capacitors in series between a and b, each with charge Q. Right: two capacitors in parallel, each with voltage V">
<rect width="520" height="230" rx="14" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="3" fill="none"><path d="M30 110 H90 M100 80 V140 M90 80 V140 M100 110 H160 M170 80 V140 M160 80 V140 M170 110 H230"/></g>
<g stroke="currentColor" stroke-width="3" fill="none"><path d="M290 115 H330 V60 H370 M380 35 V85 M370 35 V85 M380 60 H420 V115 H480 M330 115 V170 H370 M380 145 V195 M370 145 V195 M380 170 H420 V115"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="78" y="166" fill="#2448d8">C₁</text><text x="150" y="166" fill="#2448d8">C₂</text><text x="20" y="100" fill="currentColor">a</text><text x="222" y="100" fill="currentColor">b</text><text x="60" y="200" fill="#ff5a36">same Q, V₁ + V₂ = V</text><text x="390" y="40" fill="#2448d8">C₁</text><text x="390" y="150" fill="#2448d8">C₂</text><text x="300" y="220" fill="#ff5a36">same V, Q₁ + Q₂ = Q</text></g></svg>`,
cap:"Series: one path, same charge on each. Parallel: each capacitor sits across the same two points, so the same voltage.",
given:[R`For each capacitor \(V = Q/C\).`,R`Series: the inner plates are joined and isolated, so they hold equal and opposite charges: every capacitor has the same \(Q\).`,R`Parallel: every capacitor is connected across the same two points: same \(V\).`],
s:[R`<b>Series voltages add.</b> \(V = V_1 + V_2 = \dfrac{Q}{C_1} + \dfrac{Q}{C_2}\).`,R`<b>Divide by Q.</b> \(\dfrac{V}{Q} = \dfrac1{C_1} + \dfrac1{C_2}\). But \(V/Q = 1/C_{\text{eq}}\), so\[\frac1{C_{\text{eq}}} = \frac1{C_1} + \frac1{C_2}\]`,R`<b>Parallel charges add.</b> \(Q = Q_1 + Q_2 = C_1V + C_2V\).`,R`<b>Divide by V.</b> \(\dfrac QV = C_1 + C_2\), so\[C_{\text{eq}} = C_1 + C_2\]`],
result:R`\text{series: }\frac1{C_{\text{eq}}} = \sum\frac1{C_i} \qquad \text{parallel: } C_{\text{eq}} = \sum C_i`,rnote:"Parallel is like making the plates bigger; series is like making the gap wider."}],
hist:R`<b>Benjamin Franklin</b> connected several Leyden jars together in <b>1749</b> and called the arrangement a "battery", borrowing a military term for a group of cannons. The word was later used for chemical cells.`,
worked:[{q:"A 6.0 μF and a 3.0 μF capacitor are connected in series to an 18 V battery. Find C_eq, the charge, and the voltage across each.",s:[R`\(\dfrac1{C_{\text{eq}}} = \dfrac16 + \dfrac13 = \dfrac12\), so \(C_{\text{eq}} = 2.0\ \mu\text{F}\).`,R`\(Q = C_{\text{eq}}V = (2.0\ \mu\text{F})(18\ \text{V}) = 36\ \mu\text{C}\) on each.`,R`\(V_1 = Q/C_1 = 36/6.0 = 6.0\ \text{V}\); \(V_2 = 36/3.0 = 12\ \text{V}\). Check: 6 + 12 = 18 V ✓. The smaller capacitor takes the bigger voltage.`]},
{q:"The same two capacitors are connected in parallel to 18 V. Find C_eq and the charge on each.",s:[R`\(C_{\text{eq}} = 6.0 + 3.0 = 9.0\ \mu\text{F}\).`,R`\(Q_1 = (6.0)(18) = 108\ \mu\text{C}\); \(Q_2 = (3.0)(18) = 54\ \mu\text{C}\).`]}],
short:[{q:"Why do capacitors in series all carry the same charge?",a:"The connected inner plates form an isolated conductor whose total charge stays zero, so each +Q is matched by −Q next to it."},{q:"Is C_eq for capacitors in series larger or smaller than each one?",a:"Smaller than the smallest."}],
mcq:[{q:"Two 4 μF capacitors in series give…",o:["8 μF","4 μF","2 μF","1 μF"],a:2,s:"1/C = 1/4 + 1/4."},{q:"Two 4 μF capacitors in parallel give…",o:["8 μF","4 μF","2 μF","16 μF"],a:0,s:"They add."},{q:"In parallel, each capacitor has the same…",o:["charge","voltage","energy","capacitance"],a:1,s:"Same two end points."}]},

{title:"Energy stored in a capacitor",
notes:R`<p>Charging a capacitor takes work: each new bit of charge must be pushed onto a plate that already repels it. That work is stored as <b>electric potential energy</b>:</p>
\[U = \frac{Q^2}{2C} = \tfrac12CV^2 = \tfrac12QV\]
<p>Where is the energy? It lives in the <b>electric field</b> between the plates. The <b>energy density</b> (energy per cubic metre) of any electric field in vacuum is</p>
\[u = \tfrac12\epsilon_0E^2\]
<p>This is true for every electric field, not just in capacitors.</p>
<div class="note">Large capacitors can hold a dangerous charge long after the device is unplugged. Never open a camera flash or a microwave oven.</div>`,
keys:[{t:"Stored energy",f:R`U = \frac{Q^2}{2C} = \tfrac12CV^2 = \tfrac12QV`},{t:"Energy density of an electric field",f:R`u = \tfrac12\epsilon_0E^2`}],
deriv:[{h:"Deriving U = Q²/2C and u = ½ε₀E²",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Graph of voltage against charge for a capacitor: a straight line from the origin. The work to charge it is the triangular area under the line, one half Q V">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="60" y1="190" x2="480" y2="190"/><line x1="60" y1="190" x2="60" y2="20"/></g>
<path d="M60 190 L400 40 L400 190 Z" fill="#0f9d8a" fill-opacity=".25"/>
<line x1="60" y1="190" x2="400" y2="40" stroke="#2448d8" stroke-width="4"/>
<rect x="250" y="107" width="14" height="83" fill="#ff5a36" opacity=".6"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="40" y="30" fill="currentColor">v</text><text x="470" y="210" fill="currentColor">q</text><text x="390" y="210" fill="currentColor">Q</text><text x="410" y="44" fill="currentColor">V</text><text x="270" y="100" fill="#ff5a36">strip: v dq</text><text x="300" y="170" fill="#0f9d8a">area = ½QV</text><text x="120" y="80" fill="#2448d8">v = q/C</text></g></svg>`,
cap:"As charge builds up, the voltage rises in a straight line. The work is the area under it: a triangle.",
given:[R`At an intermediate stage the capacitor holds \(q\) and has voltage \(v = q/C\).`,R`Moving a further \(dq\) across voltage \(v\) takes work \(dW = v\,dq\).`],
s:[R`<b>Work for one small step.</b> \(dW = v\,dq = \dfrac{q}{C}\,dq\).`,R`<b>Add up from 0 to Q.</b>\[W = \int_0^Q\frac{q}{C}\,dq = \frac{1}{C}\cdot\frac{Q^2}{2} = \frac{Q^2}{2C}\]`,R`<b>Other forms.</b> Using \(Q = CV\): \(U = \tfrac12CV^2 = \tfrac12QV\).`,R`<b>Energy per volume.</b> For parallel plates the field fills volume \(Ad\). Use \(C = \epsilon_0A/d\) and \(V = Ed\):\[u = \frac{U}{Ad} = \frac{\tfrac12(\epsilon_0A/d)(Ed)^2}{Ad} = \tfrac12\epsilon_0E^2\]`],
result:R`U = \frac{Q^2}{2C} = \tfrac12CV^2, \qquad u = \tfrac12\epsilon_0E^2`,rnote:"Why the ½? The first charge moved through almost zero voltage and the last through the full V, so on average each charge moved through ½V."}],
hist:R`The idea that energy is stored in the field itself, not in the charges, was developed by <b>James Clerk Maxwell</b> (<b>1873</b>) and made precise by <b>John Henry Poynting</b> in <b>1884</b>.`,
worked:[{q:"A camera flash capacitor of 150 μF is charged to 300 V. How much energy does it store?",s:[R`\(U = \tfrac12CV^2 = \tfrac12(150\times10^{-6})(300)^2 = 6.75\ \text{J}\).`,R`Released in about 1 ms, that is a power of nearly 7 kW.`]},
{q:"Air breaks down at about 3.0 × 10⁶ V/m. What is the largest energy density an electric field in air can have?",s:[R`\(u = \tfrac12\epsilon_0E^2 = \tfrac12(8.854\times10^{-12})(3.0\times10^6)^2 = 40\ \text{J/m}^3\).`]}],
short:[{q:"Where is the energy of a charged capacitor actually stored?",a:"In the electric field between its plates."},{q:"Why is the energy ½QV and not QV?",a:"The voltage grew from 0 to V as charge was added, so on average each bit of charge moved through ½V."},{q:"If V across a capacitor is tripled, how does its energy change?",a:"It becomes 9 times larger, since U ∝ V²."}],
mcq:[{q:"A 2 μF capacitor at 10 V stores…",o:["10 μJ","20 μJ","100 μJ","200 μJ"],a:2,s:"½ × 2×10⁻⁶ × 100 = 10⁻⁴ J."},{q:"Energy density of an electric field is…",o:["ε₀E","½ε₀E²","E²/ε₀","½ε₀E"],a:1,s:"u = ½ε₀E²."},{q:"Doubling Q on a fixed capacitor multiplies U by…",o:["2","4","½","1"],a:1,s:"U ∝ Q²."}]},

{title:"Dielectrics",
notes:R`<p>Most real capacitors have an insulating material, a <b>dielectric</b>, between the plates (plastic, ceramic, paper, glass). It does three useful things:</p>
<ul><li>It keeps the plates apart mechanically, allowing a very small gap.</li><li>It can withstand a stronger field than air before sparking through (higher <b>dielectric strength</b>).</li><li>It <b>multiplies the capacitance</b> by a factor \(K\), the <b>dielectric constant</b>: \(C = KC_0\).</li></ul>
<p>Why? The field <b>polarises</b> the dielectric: its molecules stretch or rotate so their ends line up against the field. This leaves a thin layer of opposite <b>induced charge</b> on each face, which partly cancels the field inside. Weaker field means lower voltage for the same charge, so higher capacitance.</p>
<div class="scroll"><table><tr><th>Material</th><th>K</th></tr><tr><td>Vacuum</td><td>1 (exactly)</td></tr><tr><td>Air</td><td>1.0006</td></tr><tr><td>Paper</td><td>3.7</td></tr><tr><td>Glass</td><td>5–10</td></tr><tr><td>Water</td><td>80</td></tr><tr><td>Strontium titanate</td><td>about 300</td></tr></table></div>
<p>We write \(\epsilon = K\epsilon_0\), the <b>permittivity</b> of the material. Then \(C = \epsilon A/d\) and \(u = \tfrac12\epsilon E^2\).</p>`,
keys:[{t:"Effect of a dielectric",f:R`C = KC_0, \qquad E = \frac{E_0}{K}, \qquad \epsilon = K\epsilon_0`},{t:"Induced surface charge",f:R`\sigma_i = \sigma\left(1 - \frac1K\right)`}],
deriv:[{h:"Deriving the induced charge on a dielectric",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="A dielectric slab between capacitor plates. Its molecules are polarised, leaving a thin layer of negative induced charge next to the positive plate and positive induced charge next to the negative plate. The field inside is weaker">
<rect width="520" height="230" rx="14" fill="var(--soft)"/>
<rect x="100" y="30" width="320" height="12" fill="#ff5a36"/><rect x="100" y="188" width="320" height="12" fill="#2448d8"/>
<rect x="110" y="52" width="300" height="126" rx="6" fill="#0f9d8a" fill-opacity=".18" stroke="#0f9d8a" stroke-width="2"/>
${[140,190,240,290,340,390].map(x=>`<g><ellipse cx="${x}" cy="115" rx="9" ry="18" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".6"/><text x="${x}" y="105" font-size="11" text-anchor="middle" fill="#2448d8" font-weight="700">−</text><text x="${x}" y="131" font-size="11" text-anchor="middle" fill="#ff5a36" font-weight="700">+</text></g><text x="${x}" y="64" font-size="13" text-anchor="middle" fill="#2448d8" font-weight="700">−</text><text x="${x}" y="175" font-size="13" text-anchor="middle" fill="#ff5a36" font-weight="700">+</text>`).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="430" y="40" fill="#ff5a36">+σ (free)</text><text x="430" y="198" fill="#2448d8">−σ (free)</text><text x="430" y="68" fill="#2448d8">−σᵢ (induced)</text><text x="430" y="176" fill="#ff5a36">+σᵢ (induced)</text><text x="10" y="120" fill="currentColor">E = E₀/K</text></g></svg>`,
cap:"Polarised molecules leave induced charge on the dielectric's faces. It partly cancels the plates' charge, weakening the field.",
given:[R`Without the dielectric: \(E_0 = \sigma/\epsilon_0\).`,R`Measured fact: with the dielectric (charge kept fixed), the field drops to \(E = E_0/K\).`,R`The field inside comes from the <b>net</b> charge per area on each side: \(E = (\sigma - \sigma_i)/\epsilon_0\).`],
s:[R`<b>Field from the net charge.</b> \(E = \dfrac{\sigma - \sigma_i}{\epsilon_0}\).`,R`<b>Set equal to the measured value.</b> \(\dfrac{\sigma - \sigma_i}{\epsilon_0} = \dfrac{\sigma}{K\epsilon_0}\).`,R`<b>Solve for σᵢ.</b> \(\sigma - \sigma_i = \sigma/K\), so\[\sigma_i = \sigma\left(1 - \frac1K\right)\]`,R`<b>Capacitance.</b> Same Q, voltage \(V = Ed = V_0/K\), so \(C = Q/V = KC_0\).`],
result:R`\sigma_i = \sigma\left(1 - \frac{1}{K}\right), \qquad C = KC_0`,rnote:"For large K (like water), σᵢ is nearly as large as σ, and the field inside is almost cancelled."}],
hist:R`<b>Michael Faraday</b> discovered in <b>1837</b> that filling the space between conductors with different insulators changes how much charge they hold. He called the number the "specific inductive capacity", today's dielectric constant.`,
worked:[{q:"A capacitor of 8.85 nF is charged to 12 V, then disconnected from the battery. A slab with K = 3.0 is slid in. Find the new C, V and stored energy.",s:[R`Charge stays fixed (isolated): \(Q = (8.85\times10^{-9})(12) = 1.06\times10^{-7}\ \text{C}\).`,R`\(C = KC_0 = 26.6\ \text{nF}\); \(V = Q/C = 4.0\ \text{V}\).`,R`Energy before: \(\tfrac12QV_0 = 6.4\times10^{-7}\ \text{J}\). After: \(\tfrac12QV = 2.1\times10^{-7}\ \text{J}\). The lost energy went into pulling the slab in (the field attracts the dielectric).`]},
{q:"If instead the battery stays connected while the slab goes in, what happens?",s:[R`V stays at 12 V; C triples to 26.6 nF; Q triples to \(3.2\times10^{-7}\) C.`,R`Energy \(\tfrac12CV^2\) also triples, to \(1.9\times10^{-6}\) J: the battery supplies the extra.`]}],
short:[{q:"Why does a dielectric increase capacitance?",a:"Its polarised molecules create induced charge that weakens the field, so the voltage is lower for the same charge."},{q:"Give two practical benefits of a dielectric.",a:"It keeps the plates apart at a tiny gap and it can withstand a stronger field without breaking down."},{q:"What is dielectric breakdown?",a:"When the field is so strong that the insulator suddenly conducts, often with a spark that can ruin the capacitor."}],
mcq:[{q:"Filling a capacitor with K = 4 material makes C…",o:["¼","unchanged","4×","16×"],a:2,s:"C = KC₀."},{q:"With the battery disconnected, inserting a dielectric makes V…",o:["increase","decrease","stay the same","reverse"],a:1,s:"V = V₀/K."},{q:"The dielectric constant of vacuum is…",o:["0","1","8.85 × 10⁻¹²","∞"],a:1,s:"By definition."}]}
]};
})();
