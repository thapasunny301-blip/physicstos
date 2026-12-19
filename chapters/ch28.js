/* Physicstos · Chapter 28 · Where Magnetic Fields Come From. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[28]={
intro:R`Chapter 27 asked what a magnetic field does. This chapter asks where it comes from. The answer is simple and deep: moving charges make magnetic fields. From a single moving electron to the coils of an MRI machine, every magnetic field can be traced back to charges in motion.`,
topics:[

{title:"Field of a moving charge",
notes:R`<p>A charge \(q\) moving with velocity \(\vec v\) creates a magnetic field around it:</p>
\[\vec B = \frac{\mu_0}{4\pi}\frac{q\vec v\times\hat r}{r^2}, \qquad B = \frac{\mu_0}{4\pi}\frac{|q|v\sin\phi}{r^2}\]
<ul><li>\(\mu_0 = 4\pi\times10^{-7}\) T·m/A (very nearly) is the <b>permeability of free space</b>.</li><li>Like the electric field, it falls as \(1/r^2\). Unlike it, the field is zero straight ahead and behind the charge (\(\phi = 0\)) and largest at the sides.</li><li>The field lines are <b>circles</b> around the line of motion. Point your right thumb along \(\vec v\) (for a positive charge); your fingers curl the way \(\vec B\) goes.</li></ul>
<div class="note">\(\epsilon_0\) and \(\mu_0\) are linked: \(1/\sqrt{\epsilon_0\mu_0}\) = 3.00 × 10⁸ m/s, the speed of light. This was the first clue that light is electromagnetic (Chapter 32).</div>`,
keys:[{t:"Magnetic field of a moving point charge",f:R`\vec B = \frac{\mu_0}{4\pi}\frac{q\vec v\times\hat r}{r^2}`},{t:"Permeability of free space",f:R`\mu_0 = 4\pi\times10^{-7}\ \text{T\,m/A}`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A positive charge moving to the right; circular magnetic field lines wrap around its line of motion. The field is strongest to the sides and zero straight ahead">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<line x1="30" y1="110" x2="490" y2="110" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 5" opacity=".5"/>
${[[200,20,60],[260,30,90],[320,20,60]].map(([x,rx,ry])=>`<ellipse cx="${x}" cy="110" rx="${rx}" ry="${ry}" fill="none" stroke="#7b2ff2" stroke-width="2.5"/><path d="M${x+rx*.05-6} ${110-ry} l8 -4 l-2 8" fill="none" stroke="#7b2ff2" stroke-width="2"/>`).join('')}
<circle cx="260" cy="110" r="12" fill="#ff5a36"/><text x="260" y="115" font-size="14" font-weight="700" fill="#fff" text-anchor="middle" font-family="Inter,sans-serif">+</text>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="274" y1="110" x2="420" y2="110"/><path d="M416 104 L426 110 L416 116z"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="430" y="104" fill="#0f9d8a">v</text><text x="300" y="30" fill="#7b2ff2">B circles the path</text><text x="380" y="150" fill="currentColor" font-size="12">B = 0 straight ahead</text></g></svg>`,
cap:"The field lines are circles around the direction of motion, given by the right-hand rule.",
hist:R`<b>Jean-Baptiste Biot</b> and <b>Félix Savart</b> measured the field around currents in <b>1820</b>. The field of a single moving charge was worked out later, by <b>Oliver Heaviside</b> (<b>1888</b>) and <b>J. J. Thomson</b>.`,
worked:[{q:"In the Bohr model of hydrogen, the electron (v = 2.19 × 10⁶ m/s) circles at r = 5.29 × 10⁻¹¹ m. Find the magnetic field it makes at the proton.",s:[R`\(\phi = 90°\): \(B = \dfrac{\mu_0}{4\pi}\dfrac{ev}{r^2} = (10^{-7})\dfrac{(1.602\times10^{-19})(2.19\times10^6)}{(5.29\times10^{-11})^2}\).`,R`\(B = 12.5\ \text{T}\): stronger than most laboratory magnets, though only over atomic distances.`]}],
short:[{q:"Where is the magnetic field of a moving charge zero?",a:"Along the line of motion, straight ahead and straight behind (φ = 0 or 180°)."},{q:"Does a charge at rest make a magnetic field?",a:"No. Only moving charges do."}],
mcq:[{q:"μ₀ is about…",o:["8.85 × 10⁻¹²","4π × 10⁻⁷ T·m/A","9 × 10⁹","1.6 × 10⁻¹⁹"],a:1,s:"Permeability of free space."},{q:"The field of a moving charge falls off as…",o:["1/r","1/r²","1/r³","r"],a:1,s:"Inverse square."},{q:"1/√(ε₀μ₀) equals…",o:["the speed of sound","the speed of light","1","e"],a:1,s:"3.00 × 10⁸ m/s."}]},

{title:"The Biot–Savart law",
notes:R`<p>A current is many moving charges. Adding up their fields, each tiny piece of wire \(d\vec l\) carrying current \(I\) contributes</p>
\[d\vec B = \frac{\mu_0}{4\pi}\frac{I\,d\vec l\times\hat r}{r^2}\]
<p>This is the <b>Biot–Savart law</b>. To find the field of any wire shape, add (integrate) the contributions from every piece. It plays the same role for magnetism that Coulomb's law plays for electricity.</p>`,
keys:[{t:"Biot–Savart law",f:R`d\vec B = \frac{\mu_0}{4\pi}\frac{I\,d\vec l\times\hat r}{r^2}, \qquad \vec B = \frac{\mu_0}{4\pi}\int\frac{I\,d\vec l\times\hat r}{r^2}`}],
deriv:[{h:"From a moving charge to a current element",
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="A small piece of wire dl carrying current I, containing many drifting charges. Its field dB at point P, distance r away, is perpendicular to both dl and r">
<rect width="520" height="210" rx="14" fill="var(--soft)"/>
<rect x="90" y="96" width="160" height="22" rx="6" fill="#e8590c" opacity=".7"/>
${[110,140,170,200,230].map(x=>`<circle cx="${x}" cy="107" r="4" fill="#ff5a36"/>`).join('')}
<line x1="170" y1="107" x2="380" y2="40" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/>
<circle cx="380" cy="40" r="6" fill="currentColor"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="120" y1="140" x2="220" y2="140"/><path d="M216 134 L226 140 L216 146z"/></g>
<circle cx="380" cy="80" r="10" fill="none" stroke="#7b2ff2" stroke-width="2.5"/><circle cx="380" cy="80" r="3" fill="#7b2ff2"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="140" y="164" fill="#0f9d8a">I dl</text><text x="268" y="62" fill="currentColor">r</text><text x="392" y="38" fill="currentColor">P</text><text x="396" y="86" fill="#7b2ff2">dB (out of page)</text><text x="90" y="88" fill="#ff5a36" font-size="12">n A dl charges</text></g></svg>`,
cap:"A short piece of current-carrying wire contains nA dl moving charges; their fields add.",
given:[R`Field of one moving charge: \(\vec B = \dfrac{\mu_0}{4\pi}\dfrac{q\vec v_d\times\hat r}{r^2}\).`,R`Piece of wire of length \(dl\) and area \(A\) holds \(nA\,dl\) charges, all drifting at \(\vec v_d\).`,R`\(I = nqv_dA\).`],
s:[R`<b>Add the fields of all the charges in the piece.</b>\[d\vec B = (nA\,dl)\frac{\mu_0}{4\pi}\frac{q\vec v_d\times\hat r}{r^2}\]`,R`<b>Regroup.</b> \((nqv_dA)\,dl = I\,dl\), and the direction of \(\vec v_d\) is along the wire (for positive carriers), i.e. along \(d\vec l\).`,R`<b>So</b>\[d\vec B = \frac{\mu_0}{4\pi}\frac{I\,d\vec l\times\hat r}{r^2}\]`],
result:R`d\vec B = \frac{\mu_0}{4\pi}\frac{I\,d\vec l\times\hat r}{r^2}`,rnote:"Integrating this over a whole wire gives its field. The next topics do this for a straight wire and a circular loop."}],
hist:R`<b>Jean-Baptiste Biot</b> (1774–1862) and <b>Félix Savart</b> (1791–1841) found the law in <b>1820</b> by timing the swings of a magnetised needle at different distances from a wire.`,
short:[{q:"What is the magnetic counterpart of Coulomb's law?",a:"The Biot–Savart law, giving the field of a small current element."},{q:"Which direction is dB from a current element?",a:"Perpendicular to both dl and r̂, as given by the cross product dl × r̂."}],
mcq:[{q:"dB from a current element is zero at points…",o:["perpendicular to the wire","along the line of the element","everywhere","at large r"],a:1,s:"dl × r̂ = 0 when parallel."},{q:"The Biot–Savart law contains…",o:["1/r","1/r²","1/r³","r"],a:1,s:"Inverse square."},{q:"The Biot–Savart law was found in…",o:["1785","1820","1865","1905"],a:1,s:"Same year as Ørsted's discovery."}]},

{title:"Field of a straight wire",
notes:R`<p>The magnetic field around a long straight wire carrying current \(I\):</p>
\[B = \frac{\mu_0I}{2\pi r}\]
<ul><li>The field lines are <b>circles</b> centred on the wire.</li><li>Direction: <b>right-hand grip rule</b>. Grip the wire with your right thumb along the current; your fingers curl the way \(\vec B\) points.</li><li>The field weakens as \(1/r\), like the electric field of a long line of charge.</li></ul>`,
keys:[{t:"Long straight wire",f:R`B = \frac{\mu_0 I}{2\pi r}`}],
deriv:[{h:"Deriving B = μ₀I/2πr from Biot–Savart",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="A long straight wire along the y axis. A piece dy at height y is a distance r = root of x squared plus y squared from point P at distance x; the angle between dl and r is phi">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<line x1="120" y1="10" x2="120" y2="230" stroke="#e8590c" stroke-width="6"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="140" y1="200" x2="140" y2="150"/><path d="M134 154 L140 144 L146 154z"/></g>
<rect x="114" y="60" width="12" height="20" fill="#ff5a36"/>
<line x1="120" y1="70" x2="380" y2="160" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/>
<line x1="120" y1="160" x2="380" y2="160" stroke="currentColor" stroke-width="2"/>
<circle cx="380" cy="160" r="6" fill="currentColor"/>
<path d="M120 100 A30 30 0 0 0 146 80" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="150" y="190" fill="#0f9d8a">I</text><text x="80" y="74" fill="#ff5a36">dy</text><text x="240" y="180" fill="currentColor">x</text><text x="240" y="100" fill="currentColor">r</text><text x="390" y="156" fill="currentColor">P</text><text x="134" y="114" fill="currentColor">φ</text><text x="88" y="166" fill="currentColor" font-size="12">y = 0</text><text x="250" y="222" fill="#7b2ff2">every dB at P points into the page</text></g></svg>`,
cap:"Every piece of the wire gives a field at P in the same direction (into the page), so the magnitudes simply add.",
given:[R`Wire along the y-axis, point P at distance \(x\). Piece \(dl = dy\) at height \(y\).`,R`Biot–Savart: \(dB = \dfrac{\mu_0I}{4\pi}\dfrac{dy\sin\phi}{r^2}\), with \(r = \sqrt{x^2+y^2}\) and \(\sin\phi = x/r\).`,R`Standard integral: \(\displaystyle\int_{-\infty}^{\infty}\frac{dy}{(x^2+y^2)^{3/2}} = \frac{2}{x^2}\).`],
s:[R`<b>Field from one piece.</b>\[dB = \frac{\mu_0I}{4\pi}\frac{dy}{x^2+y^2}\cdot\frac{x}{\sqrt{x^2+y^2}} = \frac{\mu_0I}{4\pi}\frac{x\,dy}{(x^2+y^2)^{3/2}}\]`,R`<b>All pieces point the same way</b> (into the page at P), so just add magnitudes:\[B = \frac{\mu_0Ix}{4\pi}\int_{-\infty}^{\infty}\frac{dy}{(x^2+y^2)^{3/2}}\]`,R`<b>Use the integral.</b>\[B = \frac{\mu_0Ix}{4\pi}\cdot\frac{2}{x^2} = \frac{\mu_0I}{2\pi x}\]`,R`<b>Rename x as r</b>, the perpendicular distance from the wire: \(B = \dfrac{\mu_0I}{2\pi r}\).`],
result:R`B = \frac{\mu_0 I}{2\pi r}`,rnote:"Ampère's law (topic 28.6) gets the same answer in two lines."}],
anim:"bwires",
hist:R`<b>Hans Christian Ørsted</b> noticed in <b>April 1820</b>, during a lecture, that a compass needle jumped when he switched on a nearby current. Within months <b>Biot</b> and <b>Savart</b> had measured the 1/r law for a straight wire.`,
worked:[{q:"Find the field 5.0 cm from a long wire carrying 10 A.",s:[R`\(B = \dfrac{\mu_0I}{2\pi r} = \dfrac{(4\pi\times10^{-7})(10)}{2\pi(0.050)} = 4.0\times10^{-5}\ \text{T}\).`,R`That is about the same as Earth's field, enough to swing a nearby compass.`]}],
short:[{q:"Describe the shape of the magnetic field lines around a straight wire.",a:"Circles centred on the wire, in planes perpendicular to it."},{q:"How does B change if you move three times farther from a wire?",a:"It drops to one third (B ∝ 1/r)."}],
mcq:[{q:"Doubling the current in a wire makes B at a point…",o:["half","double","four times","unchanged"],a:1,s:"B ∝ I."},{q:"B near a long wire varies as…",o:["1/r²","1/r","r","constant"],a:1,s:"μ₀I/2πr."},{q:"Current flows north in a horizontal wire. Directly above the wire, B points…",o:["north","east","west","up"],a:1,s:"Grip rule: thumb north, fingers curl over the top of the wire towards the east (dl × r̂ = north × up = east)."}]},

{title:"Force between parallel wires",
notes:R`<p>Two parallel wires carrying currents each sit in the other's magnetic field, so each feels a force (Chapter 27):</p>
\[\frac{F}{L} = \frac{\mu_0I_1I_2}{2\pi r}\]
<ul><li>Currents in the <b>same</b> direction <b>attract</b>.</li><li>Currents in <b>opposite</b> directions <b>repel</b>.</li></ul>
<p>(Notice this is the reverse of electric charges, where "like" repels.) The forces obey Newton's third law: equal and opposite on the two wires.</p>
<div class="note">Until 2019 the ampere was defined with this force: 1 A was the current that gives 2 × 10⁻⁷ N per metre between two wires 1 m apart.</div>`,
keys:[{t:"Force per length between parallel wires",f:R`\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi r}`}],
deriv:[{h:"Deriving the force between two wires",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Two parallel vertical wires carrying current upward. The field of wire 1 at wire 2 points into the page, and the force on wire 2 points toward wire 1: they attract">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<line x1="160" y1="20" x2="160" y2="200" stroke="#e8590c" stroke-width="6"/><line x1="360" y1="20" x2="360" y2="200" stroke="#e8590c" stroke-width="6"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="140" y1="180" x2="140" y2="130"/><path d="M134 134 L140 124 L146 134z"/><line x1="380" y1="180" x2="380" y2="130"/><path d="M374 134 L380 124 L386 134z"/></g>
${[60,110].map(y=>`<path d="M${355} ${y-5} l10 10 M${365} ${y-5} l-10 10" stroke="#7b2ff2" stroke-width="2"/>`).join('')}
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="350" y1="85" x2="290" y2="85"/><path d="M294 79 L284 85 L294 91z"/><line x1="170" y1="85" x2="230" y2="85"/><path d="M226 79 L236 85 L226 91z"/></g>
<line x1="160" y1="210" x2="360" y2="210" stroke="currentColor" stroke-width="1.5"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="110" y="160" fill="#0f9d8a">I₁</text><text x="390" y="160" fill="#0f9d8a">I₂</text><text x="378" y="76" fill="#7b2ff2">B₁ (into page)</text><text x="230" y="76" fill="#ff5a36">F</text><text x="250" y="206" fill="currentColor">r</text></g></svg>`,
cap:"Wire 1's field at wire 2 points into the page; the force I₂L × B₁ then points towards wire 1.",
given:[R`Field of wire 1 at wire 2: \(B_1 = \dfrac{\mu_0I_1}{2\pi r}\), perpendicular to wire 2.`,R`Force on a length \(L\) of wire 2: \(F = I_2LB_1\).`],
s:[R`<b>Field from wire 1 at wire 2.</b> \(B_1 = \dfrac{\mu_0I_1}{2\pi r}\).`,R`<b>Force on length L of wire 2.</b> Wire 2 is perpendicular to \(B_1\):\[F = I_2LB_1 = \frac{\mu_0I_1I_2L}{2\pi r}\]`,R`<b>Per unit length.</b>\[\frac FL = \frac{\mu_0I_1I_2}{2\pi r}\]`,R`<b>Direction.</b> With both currents up, \(\vec B_1\) at wire 2 points into the page; \(I_2\vec L\times\vec B_1\) points left, towards wire 1: attraction.`],
result:R`\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi r}`,rnote:"Parallel currents attract, antiparallel currents repel."}],
hist:R`<b>André-Marie Ampère</b> showed in <b>September 1820</b> that two parallel currents attract or repel, proving that magnetism could arise entirely from electricity, without any magnets.`,
worked:[{q:"Two power cables 0.50 m apart each carry 100 A in the same direction. Find the force per metre.",s:[R`\(\dfrac FL = \dfrac{(4\pi\times10^{-7})(100)(100)}{2\pi(0.50)} = 4.0\times10^{-3}\ \text{N/m}\), attractive.`]},
{q:"Two wires 1.0 m apart carry 1.0 A each. Find F/L.",s:[R`\(\dfrac FL = \dfrac{(4\pi\times10^{-7})(1)(1)}{2\pi(1.0)} = 2.0\times10^{-7}\ \text{N/m}\): the old definition of the ampere.`]}],
short:[{q:"Do parallel currents attract or repel?",a:"They attract (if in the same direction)."},{q:"Why do the coils of a solenoid squeeze together when current flows?",a:"Neighbouring turns carry parallel currents, which attract."}],
mcq:[{q:"Antiparallel currents…",o:["attract","repel","do nothing","twist"],a:1,s:"Opposite currents repel."},{q:"Doubling the distance between two wires makes F/L…",o:["half","quarter","double","the same"],a:0,s:"F/L ∝ 1/r."},{q:"Doubling both currents multiplies F/L by…",o:["2","4","½","1"],a:1,s:"F/L ∝ I₁I₂."}]},

{title:"Field of a current loop",
notes:R`<p>Bending a wire into a circle concentrates its field. At a point on the axis of a loop of radius \(a\), distance \(x\) from the centre:</p>
\[B_x = \frac{\mu_0Ia^2}{2(x^2+a^2)^{3/2}}\]
<ul><li>At the centre (\(x = 0\)): \(B = \dfrac{\mu_0I}{2a}\). For a flat coil of \(N\) turns, multiply by \(N\).</li><li>Far away, \(B \approx \dfrac{\mu_0}{2\pi}\dfrac{\mu}{x^3}\), with \(\mu = I\pi a^2\): a loop behaves as a <b>magnetic dipole</b>, with a north face and a south face, just like a small bar magnet.</li></ul>`,
keys:[{t:"On the axis of a circular loop",f:R`B_x = \frac{\mu_0 N I a^2}{2(x^2+a^2)^{3/2}}`},{t:"At the centre",f:R`B = \frac{\mu_0 N I}{2a}`}],
deriv:[{h:"Deriving the field on the axis of a loop",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="A circular loop of radius a carrying current I. A piece dl at the top gives field dB at point P on the axis; its sideways part cancels with the piece opposite, leaving only the part along the axis">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<ellipse cx="130" cy="120" rx="26" ry="90" fill="none" stroke="#e8590c" stroke-width="4"/>
<line x1="30" y1="120" x2="500" y2="120" stroke="currentColor" stroke-width="1.5" opacity=".4"/>
<circle cx="130" cy="30" r="6" fill="#ff5a36"/><circle cx="360" cy="120" r="6" fill="currentColor"/>
<line x1="130" y1="30" x2="360" y2="120" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/>
<g stroke="#7b2ff2" stroke-width="3" fill="#7b2ff2"><line x1="360" y1="120" x2="400" y2="18"/><path d="M394 22 L403 10 L405 26z"/></g>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="360" y1="120" x2="440" y2="120"/><path d="M436 114 L446 120 L436 126z"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="100" y="20" fill="#ff5a36">I dl (out of page)</text><text x="136" y="80" fill="currentColor">a</text><text x="240" y="140" fill="currentColor">x</text><text x="230" y="64" fill="currentColor">r</text><text x="410" y="40" fill="#7b2ff2">dB ⟂ r</text><text x="420" y="108" fill="#0f9d8a">dB_x</text><text x="350" y="146" fill="currentColor">P</text></g><line x1="130" y1="120" x2="130" y2="30" stroke="currentColor" stroke-width="1.5"/></svg>`,
cap:"Each piece gives a dB perpendicular to r. Around the loop, the sideways parts cancel and the axial parts add.",
given:[R`Every piece \(dl\) is perpendicular to \(\hat r\), and at distance \(r = \sqrt{x^2+a^2}\).`,R`Biot–Savart: \(dB = \dfrac{\mu_0I}{4\pi}\dfrac{dl}{x^2+a^2}\).`,R`The axial part is \(dB_x = dB\cos\theta\) with \(\cos\theta = a/r\) (θ = angle between dB and the axis).`],
s:[R`<b>Axial part of one piece.</b>\[dB_x = \frac{\mu_0I}{4\pi}\frac{dl}{x^2+a^2}\cdot\frac{a}{\sqrt{x^2+a^2}}\]`,R`<b>Sideways parts cancel</b> by symmetry, piece against opposite piece.`,R`<b>Add round the loop.</b> Everything is constant except \(dl\), and \(\oint dl = 2\pi a\):\[B_x = \frac{\mu_0Ia}{4\pi(x^2+a^2)^{3/2}}\cdot2\pi a = \frac{\mu_0Ia^2}{2(x^2+a^2)^{3/2}}\]`,R`<b>At the centre</b>, \(x = 0\): \(B = \dfrac{\mu_0Ia^2}{2a^3} = \dfrac{\mu_0I}{2a}\).`],
result:R`B_x = \frac{\mu_0 I a^2}{2(x^2+a^2)^{3/2}}`,rnote:"Compare with the electric field on a ring's axis (Chapter 21): similar symmetry, but here B is largest at the centre."}],
hist:R`<b>Ampère</b> suggested in <b>1820–1821</b> that permanent magnets contain countless tiny current loops, an idea confirmed a century later when electron spin and orbits were understood.`,
worked:[{q:"A flat coil of 100 turns, radius 6.0 cm, carries 5.0 A. Find B at its centre.",s:[R`\(B = \dfrac{\mu_0NI}{2a} = \dfrac{(4\pi\times10^{-7})(100)(5.0)}{2(0.060)} = 5.2\times10^{-3}\ \text{T}\).`]},
{q:"How far along the axis does B fall to one-eighth of its centre value? (Take x ≫ a not assumed.)",s:[R`\(\dfrac{B_x}{B_0} = \dfrac{a^3}{(x^2+a^2)^{3/2}} = \dfrac18\), so \((x^2+a^2)^{1/2} = 2a\).`,R`\(x^2 = 3a^2\), \(x = \sqrt3\,a\). For a = 6.0 cm, x = 10.4 cm.`]}],
short:[{q:"Why does a current loop act like a bar magnet?",a:"Its field far away has the same dipole pattern, with field lines leaving one face (north) and entering the other (south)."},{q:"Where on its axis is a loop's field strongest?",a:"At the centre."}],
mcq:[{q:"At the centre of a loop, B = …",o:["μ₀I/2πa","μ₀I/2a","μ₀Ia","0"],a:1,s:"x = 0 in the axis formula."},{q:"Far from a loop on its axis, B falls as…",o:["1/x","1/x²","1/x³","constant"],a:2,s:"Dipole field."},{q:"Doubling the number of turns makes B at the centre…",o:["half","double","four times","the same"],a:1,s:"B ∝ N."}]},

{title:"Ampère's law",
notes:R`<p><b>Ampère's law</b> does for magnetism what Gauss's law does for electricity: with enough symmetry, it gives the field in a few lines. Instead of a closed surface, use a closed <b>path</b> (an "Ampèrian loop"):</p>
\[\oint\vec B\cdot d\vec l = \mu_0I_{\text{encl}}\]
<ul><li>The line integral adds up the part of \(\vec B\) along the path, all the way round.</li><li>\(I_{\text{encl}}\) is the net current passing through the loop (right-hand rule: curl your fingers along the path; currents along your thumb count positive).</li><li><b>Solenoid</b> (long coil, \(n\) turns per metre): uniform field inside, \(B = \mu_0nI\), and nearly zero outside.</li><li><b>Toroid</b> (doughnut coil, \(N\) turns): \(B = \dfrac{\mu_0NI}{2\pi r}\) inside the windings, zero outside.</li><li>Inside a solid wire of radius \(R\): \(B = \dfrac{\mu_0Ir}{2\pi R^2}\), growing from zero at the centre.</li></ul>`,
keys:[{t:"Ampère's law",f:R`\oint\vec B\cdot d\vec l = \mu_0 I_{\text{encl}}`},{t:"Long solenoid",f:R`B = \mu_0 n I`},{t:"Toroid",f:R`B = \frac{\mu_0 N I}{2\pi r}`}],
deriv:[{h:"Field inside a long solenoid",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Cross-section of a long solenoid: dots on top and crosses on the bottom for the windings, uniform field inside pointing right, and a rectangular Ampère loop with one side inside of length l">
<rect width="520" height="230" rx="14" fill="var(--soft)"/>
${Array.from({length:12},(_,i)=>{const x=50+i*36;return `<circle cx="${x}" cy="60" r="9" fill="none" stroke="#e8590c" stroke-width="2.5"/><circle cx="${x}" cy="60" r="2.5" fill="#e8590c"/><circle cx="${x}" cy="170" r="9" fill="none" stroke="#e8590c" stroke-width="2.5"/><path d="M${x-5} 165 l10 10 M${x+5} 165 l-10 10" stroke="#e8590c" stroke-width="2"/>`}).join('')}
${[90,115,140].map(y=>`<line x1="40" y1="${y}" x2="470" y2="${y}" stroke="#7b2ff2" stroke-width="2"/><path d="M462 ${y-5} L472 ${y} L462 ${y+5}" fill="none" stroke="#7b2ff2" stroke-width="2"/>`).join('')}
<rect x="170" y="128" width="160" height="88" fill="none" stroke="#0f9d8a" stroke-width="3" stroke-dasharray="7 5"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="196" y="166" fill="#0f9d8a">inside side: length l</text><text x="200" y="210" fill="#0f9d8a">outside: B ≈ 0</text><text x="400" y="84" fill="#7b2ff2">B inside</text><text x="40" y="30" fill="#e8590c">n turns per metre, current I</text></g></svg>`,
cap:"A rectangular path with one side inside the solenoid. Only that side contributes to ∮B·dl.",
given:[R`Long solenoid, \(n\) turns per metre, current \(I\). By symmetry B inside is uniform and along the axis; outside it is nearly zero.`,R`Ampère's law.`],
s:[R`<b>Choose the path</b>: a rectangle with one side of length \(l\) inside, parallel to the axis, and one side outside.`,R`<b>Line integral, side by side.</b> Inside side: \(Bl\). Outside side: 0 (no field). The two short sides: B is perpendicular to them inside and zero outside, so 0.`,R`<b>So</b> \(\oint\vec B\cdot d\vec l = Bl\).`,R`<b>Enclosed current.</b> The rectangle is crossed by \(nl\) turns, each carrying \(I\): \(I_{\text{encl}} = nlI\).`,R`<b>Apply Ampère's law.</b>\[Bl = \mu_0nlI \;\Rightarrow\; B = \mu_0nI\]`],
result:R`B = \mu_0 n I`,rnote:"The answer doesn't depend on where inside the solenoid you are: the field is uniform. That's why solenoids are used to make steady, even fields (MRI)."},
{h:"Straight wire with Ampère's law",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="A wire carrying current out of the page, surrounded by a circular Ampère loop of radius r. B is tangent to the loop everywhere">
<rect width="520" height="200" rx="14" fill="var(--soft)"/>
<circle cx="200" cy="100" r="70" fill="none" stroke="#0f9d8a" stroke-width="3" stroke-dasharray="7 5"/>
<circle cx="200" cy="100" r="12" fill="#e8590c"/><circle cx="200" cy="100" r="3.5" fill="#fff"/>
${[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3,x=200+70*Math.cos(a),y=100+70*Math.sin(a),tx=Math.sin(a),ty=-Math.cos(a);return `<g stroke="#7b2ff2" stroke-width="3" fill="#7b2ff2"><line x1="${x}" y1="${y}" x2="${x+tx*30}" y2="${y+ty*30}"/></g>`}).join('')}
<line x1="200" y1="100" x2="270" y2="100" stroke="currentColor" stroke-width="1.5"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="230" y="94" fill="currentColor">r</text><text x="300" y="60" fill="#7b2ff2">B along the circle</text><text x="300" y="90" fill="#e8590c">I out of page</text><text x="300" y="120" fill="#0f9d8a">path length 2πr</text></g></svg>`,
cap:"By symmetry B has the same size all round the circle and points along it.",
given:[R`B is tangent to circles around the wire and has the same size at the same r.`],
s:[R`<b>Line integral round a circle.</b> \(\oint\vec B\cdot d\vec l = B(2\pi r)\).`,R`<b>Enclosed current</b>: all of \(I\).`,R`<b>Ampère's law.</b> \(B(2\pi r) = \mu_0I\), so \(B = \dfrac{\mu_0I}{2\pi r}\): the same as the Biot–Savart result, in two lines.`],
result:R`B = \frac{\mu_0 I}{2\pi r}`,rnote:"Like Gauss's law, Ampère's law is always true but only easy to use when symmetry lets B come out of the integral."}],
hist:R`<b>André-Marie Ampère</b> published his circuital law in <b>1826</b>. <b>James Clerk Maxwell</b> found in <b>1861</b> that it was incomplete for changing currents and added the "displacement current" (Chapter 29).`,
worked:[{q:"A solenoid 0.50 m long has 1000 turns and carries 2.0 A. Find the field inside.",s:[R`\(n = 1000/0.50 = 2000\ \text{turns/m}\).`,R`\(B = \mu_0nI = (4\pi\times10^{-7})(2000)(2.0) = 5.0\times10^{-3}\ \text{T}\).`]},
{q:"A copper wire of radius 1.0 mm carries 10 A spread evenly. Find B at 0.50 mm from the centre.",s:[R`Enclosed current: \(I(r^2/R^2) = 10(0.25) = 2.5\ \text{A}\).`,R`\(B = \dfrac{\mu_0I_{\text{encl}}}{2\pi r} = \dfrac{(4\pi\times10^{-7})(2.5)}{2\pi(5.0\times10^{-4})} = 1.0\times10^{-3}\ \text{T}\).`]},
{q:"A toroid has 500 turns carrying 2.0 A. Find B at r = 0.10 m inside the windings.",s:[R`\(B = \dfrac{\mu_0NI}{2\pi r} = \dfrac{(4\pi\times10^{-7})(500)(2.0)}{2\pi(0.10)} = 2.0\times10^{-3}\ \text{T}\).`]}],
short:[{q:"What is the difference between Gauss's law and Ampère's law?",a:"Gauss's law uses a closed surface and enclosed charge (for E); Ampère's law uses a closed path and enclosed current (for B)."},{q:"Why is the field outside a long solenoid nearly zero?",a:"The fields of the turns on opposite sides cancel outside; also, an Ampère loop wholly outside encloses no net current."},{q:"How does the field vary inside a solid wire carrying uniform current?",a:"It grows linearly from zero at the centre to its maximum at the surface."}],
mcq:[{q:"B inside a long solenoid is…",o:["μ₀I/2πr","μ₀nI","μ₀NI/2a","zero"],a:1,s:"Uniform, μ₀nI."},{q:"Ampère's law relates B to…",o:["enclosed charge","enclosed current","flux","voltage"],a:1,s:"∮B·dl = μ₀I_encl."},{q:"Doubling turns per metre in a solenoid makes B…",o:["half","double","four times","unchanged"],a:1,s:"B ∝ n."}]},

{title:"Magnetic materials",
notes:R`<p>Every atom contains tiny current loops (orbiting and spinning electrons), each with a magnetic moment. How these respond to an applied field divides materials into three classes:</p>
<ul><li><b>Paramagnetic</b> (aluminium, oxygen): atoms have moments that partly line up <b>with</b> the field, strengthening it slightly. Weakly attracted to magnets.</li><li><b>Diamagnetic</b> (water, copper, bismuth, you): the field induces moments <b>opposing</b> it, weakening it slightly. Weakly repelled. A strong enough magnet can levitate a frog!</li><li><b>Ferromagnetic</b> (iron, nickel, cobalt): neighbouring moments lock together in regions called <b>domains</b>. An applied field grows the aligned domains, multiplying the field by hundreds or thousands. Above the <b>Curie temperature</b> (770 °C for iron) this order is lost.</li></ul>
<p>We write \(\mu = K_m\mu_0\), with \(K_m\) the <b>relative permeability</b>: slightly above 1 for paramagnets, slightly below 1 for diamagnets, huge for ferromagnets. Ferromagnets also show <b>hysteresis</b>: their magnetisation depends on their history, which is how permanent magnets and magnetic data storage work.</p>`,
keys:[{t:"Inside a material",f:R`\mu = K_m\mu_0, \qquad B = K_mB_0`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Ferromagnet domains: left, without a field, domains point in random directions. Right, in an applied field, domains aligned with the field have grown">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<rect x="40" y="40" width="180" height="140" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M40 110 L130 40 M130 40 L220 120 M40 110 L130 180 M130 110 L130 180 M130 110 L220 120 M130 110 L40 110 M130 110 L130 40" stroke="currentColor" stroke-width="1.5" opacity=".6"/>
${[[80,70,0.6],[170,70,2.2],[80,150,-1.6],[175,150,3.4],[110,110,4.2]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a*57.3})"><line x1="-16" y1="0" x2="16" y2="0" stroke="#2448d8" stroke-width="3"/><path d="M10 -6 L20 0 L10 6z" fill="#2448d8"/></g>`).join('')}
<rect x="300" y="40" width="180" height="140" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M300 150 L430 40 M430 40 L480 80" stroke="currentColor" stroke-width="1.5" opacity=".6"/>
${[[350,90],[400,120],[350,140],[440,150],[400,70]].map(([x,y])=>`<g transform="translate(${x} ${y})"><line x1="-16" y1="0" x2="16" y2="0" stroke="#ff5a36" stroke-width="3"/><path d="M10 -6 L20 0 L10 6z" fill="#ff5a36"/></g>`).join('')}
<g transform="translate(455 55) rotate(135)"><line x1="-10" y1="0" x2="10" y2="0" stroke="#2448d8" stroke-width="3"/><path d="M5 -5 L13 0 L5 5z" fill="#2448d8"/></g>
<g stroke="#7b2ff2" stroke-width="3" fill="#7b2ff2"><line x1="300" y1="205" x2="470" y2="205"/><path d="M466 199 L476 205 L466 211z"/></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="60" y="204" fill="currentColor">no field: domains random</text><text x="310" y="28" fill="currentColor">field on: aligned domains grow</text><text x="200" y="216" fill="#7b2ff2">B₀</text></g></svg>`,
cap:"In iron, regions of aligned atoms (domains) grow and turn to follow an applied field, hugely strengthening it.",
hist:R`<b>Pierre Curie</b> (1859–1906) found in <b>1895</b> that ferromagnets lose their magnetism above a certain temperature. <b>Pierre Weiss</b> proposed magnetic domains in <b>1907</b>. In <b>1997</b> Andre Geim levitated a live frog in a 16 T magnet using diamagnetism, winning an Ig Nobel Prize.`,
worked:[{q:"A solenoid's field is 5.0 × 10⁻³ T with an air core. An iron core with K_m = 1400 is inserted (well below saturation). Estimate the new field.",s:[R`\(B = K_mB_0 = (1400)(5.0\times10^{-3}) = 7.0\ \text{T}\) in principle.`,R`In practice iron saturates at about 2 T, so the real field is limited to roughly 2 T. Still 400 times stronger: this is why electromagnets have iron cores.`]}],
short:[{q:"Why is iron strongly attracted to magnets but aluminium only weakly?",a:"Iron is ferromagnetic: its domains align and multiply the field. Aluminium is only paramagnetic, with weak, mostly random atomic moments."},{q:"What is the Curie temperature?",a:"The temperature above which a ferromagnet loses its spontaneous magnetisation and becomes paramagnetic."},{q:"What is hysteresis?",a:"The magnetisation of a ferromagnet depends on its past; it can stay magnetised after the field is removed."}],
mcq:[{q:"Water is…",o:["ferromagnetic","paramagnetic","diamagnetic","non-magnetic in every way"],a:2,s:"It is weakly repelled by magnets."},{q:"Magnetic domains are found in…",o:["diamagnets","paramagnets","ferromagnets","all metals"],a:2,s:"Regions of aligned moments."},{q:"For a diamagnetic material, K_m is…",o:["exactly 1","slightly less than 1","slightly more than 1","thousands"],a:1,s:"It weakens the field slightly."}]}
]};
})();
