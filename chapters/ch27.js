/* Physicstos · Chapter 27 · Magnetic Fields and Forces. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[27]={
intro:R`Fridge magnets, compass needles, electric motors, MRI scanners and the northern lights all come from one force: the push that a magnetic field gives to moving charges. This chapter describes the magnetic field and the strange sideways force it exerts.`,
topics:[

{title:"Magnetism",
notes:R`<p>Every magnet has two <b>poles</b>, called <b>north (N)</b> and <b>south (S)</b>. Like poles repel and unlike poles attract. A freely hanging magnet (a compass needle) turns until its N pole points roughly towards Earth's geographic north, because Earth itself is a giant magnet.</p>
<ul><li>Poles always come in pairs. Cut a bar magnet in half and you get two smaller magnets, each with its own N and S. No isolated "magnetic monopole" has ever been found.</li><li>Magnetism and electricity are closely linked: <b>moving charges</b> (currents) create magnetic fields, and magnetic fields push on moving charges. In permanent magnets the "currents" are the spinning and orbiting electrons inside atoms.</li></ul>
<div class="note">Earth's geographic North Pole is actually near a magnetic <b>south</b> pole: that is what attracts the north end of compass needles.</div>`,
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A bar magnet with field lines looping from its north pole around to its south pole; a compass needle lines up with the field">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
${[30,55,80].map(h=>`<path d="M170 110 C 170 ${110-h*1.6}, 350 ${110-h*1.6}, 350 110" fill="none" stroke="#7b2ff2" stroke-width="2"/><path d="M170 110 C 170 ${110+h*1.6}, 350 ${110+h*1.6}, 350 110" fill="none" stroke="#7b2ff2" stroke-width="2"/>`).join('')}
<rect x="200" y="94" width="60" height="32" fill="#ff5a36"/><rect x="260" y="94" width="60" height="32" fill="#2448d8"/>
<g font-family="Inter,sans-serif" font-size="18" font-weight="700" fill="#fff" text-anchor="middle"><text x="230" y="117">S</text><text x="290" y="117">N</text></g>
<g transform="translate(260 30)"><path d="M-22 0 L0 -6 L22 0 L0 6 Z" fill="#2448d8"/><path d="M-22 0 L0 -6 L0 6 Z" fill="#ff5a36"/></g>
<path d="M260 22 l-8 -4 M260 22 l-8 4" stroke="#7b2ff2" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="300" y="34" fill="currentColor">compass lines up with B</text><text x="30" y="200" fill="#7b2ff2">field lines leave N, return to S</text></g></svg>`,
cap:"Field lines leave the north pole and loop round into the south pole. A compass needle points along them.",
hist:R`The lodestone (naturally magnetic rock) was known in ancient Greece and China; Chinese navigators used compasses by about <b>1100</b>. <b>William Gilbert</b> (1544–1603) proposed in <b>1600</b> that Earth is a giant magnet. <b>Hans Christian Ørsted</b> (1777–1851) discovered in <b>1820</b> that an electric current deflects a compass, linking electricity and magnetism.`,
short:[{q:"What happens if you cut a bar magnet in half?",a:"You get two smaller magnets, each with a north and a south pole."},{q:"What really causes magnetism in a permanent magnet?",a:"The spin and orbital motion of electrons in its atoms, which act like tiny current loops lined up together."},{q:"Is Earth's geographic North Pole a magnetic north or south pole?",a:"A magnetic south pole, which attracts the north end of a compass."}],
mcq:[{q:"Two north poles…",o:["attract","repel","do nothing","cancel"],a:1,s:"Like poles repel."},{q:"An isolated magnetic monopole…",o:["is common","has never been observed","is a compass","is a bar magnet"],a:1,s:"Poles always come in pairs."},{q:"The link between electricity and magnetism was discovered by…",o:["Newton","Ørsted","Kepler","Galileo"],a:1,s:"In 1820."}]},

{title:"Magnetic field and flux",
notes:R`<p>A <b>magnetic field</b> \(\vec B\) surrounds every magnet and every current. We define it by the force it exerts on a moving charge \(q\) with velocity \(\vec v\):</p>
\[\vec F = q\vec v\times\vec B, \qquad F = |q|vB\sin\phi\]
<ul><li>The force is <b>perpendicular to both</b> \(\vec v\) and \(\vec B\). Use the <b>right-hand rule</b>: fingers along \(\vec v\), curl them towards \(\vec B\), thumb gives the force on a positive charge. For a negative charge it is opposite.</li><li>A charge at rest, or moving along the field, feels <b>no</b> magnetic force.</li><li>Unit: the <b>tesla</b> (T) = 1 N/(A·m). Earth's field is about 5 × 10⁻⁵ T; a fridge magnet about 0.01 T; an MRI scanner 1.5–3 T.</li></ul>
<p><b>Magnetic flux</b> through a surface works like electric flux: \(\Phi_B = \int\vec B\cdot d\vec A\), unit the <b>weber</b> (Wb = T·m²). Because field lines always form closed loops, the net magnetic flux out of any closed surface is <b>zero</b>: Gauss's law for magnetism.</p>`,
keys:[{t:"Magnetic force on a moving charge",f:R`\vec F = q\vec v\times\vec B`},{t:"Magnetic flux",f:R`\Phi_B = \int\vec B\cdot d\vec A = BA\cos\phi\ \text{(uniform B, flat area)}`},{t:"Gauss's law for magnetism",f:R`\oint\vec B\cdot d\vec A = 0`}],
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Right-hand rule: velocity v along x, magnetic field B along y, force on a positive charge along z, perpendicular to both">
<rect width="520" height="230" rx="16" fill="var(--soft)"/>
<circle cx="200" cy="140" r="10" fill="#ff5a36"/><text x="200" y="145" font-size="13" font-weight="700" fill="#fff" text-anchor="middle" font-family="Inter,sans-serif">+</text>
<g stroke-width="4"><line x1="212" y1="140" x2="340" y2="140" stroke="#2448d8"/><line x1="200" y1="128" x2="200" y2="30" stroke="#ff5a36"/><line x1="192" y1="148" x2="120" y2="200" stroke="#7b2ff2"/></g>
<path d="M334 132 L348 140 L334 148z" fill="#2448d8"/><path d="M192 36 L200 22 L208 36z" fill="#ff5a36"/><path d="M118 190 L112 206 L128 202z" fill="#7b2ff2"/>
<path d="M260 140 A60 60 0 0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700"><text x="350" y="145" fill="#2448d8">v</text><text x="90" y="215" fill="#7b2ff2">B</text><text x="212" y="30" fill="#ff5a36">F = qv × B</text><text x="330" y="60" fill="currentColor" font-size="13">fingers: v, curl to B,</text><text x="330" y="78" fill="currentColor" font-size="13">thumb: F (for + charge)</text></g></svg>`,
cap:"The magnetic force is always at right angles to both the velocity and the field.",
hist:R`The tesla honours <b>Nikola Tesla</b> (1856–1943), pioneer of AC power. <b>Hendrik Lorentz</b> (1853–1928) wrote the full force law F = q(E + v × B) in <b>1895</b>; it is called the <b>Lorentz force</b>. The weber honours <b>Wilhelm Weber</b> (1804–1891).`,
worked:[{q:"A proton moves at 3.0 × 10⁶ m/s at right angles to a 2.0 T field. Find the force on it.",s:[R`\(F = qvB\sin90° = (1.602\times10^{-19})(3.0\times10^6)(2.0) = 9.6\times10^{-13}\ \text{N}\).`,R`Its weight is about \(1.6\times10^{-26}\) N, so gravity is completely negligible.`]},
{q:"A 0.020 m² loop sits in a uniform 0.50 T field, its normal at 60° to the field. Find the flux.",s:[R`\(\Phi_B = BA\cos\phi = (0.50)(0.020)(0.50) = 5.0\times10^{-3}\ \text{Wb}\).`]}],
short:[{q:"When is the magnetic force on a moving charge zero?",a:"When it moves parallel (or antiparallel) to the field, or is at rest."},{q:"Why can't a magnetic force change a particle's speed?",a:"The force is always perpendicular to the velocity, so it does no work; it only changes direction."},{q:"Why is the net magnetic flux through any closed surface zero?",a:"Field lines always form closed loops; every line that enters also leaves. There are no magnetic monopoles."}],
mcq:[{q:"The unit of B is the…",o:["weber","tesla","henry","gauss per metre"],a:1,s:"1 T = 1 N/(A·m)."},{q:"The magnetic force on a charge moving at 30° to B is proportional to…",o:["cos 30°","sin 30°","tan 30°","1"],a:1,s:"F = qvB sin φ."},{q:"The work done by a magnetic force on a moving charge is…",o:["qvB","positive","negative","zero"],a:3,s:"F ⟂ v always."}]},

{title:"Charged particles in magnetic fields",
notes:R`<p>A charged particle moving at right angles to a uniform field feels a force of constant size, always perpendicular to its velocity. That is exactly the condition for <b>uniform circular motion</b>.</p>
<ul><li>Radius: \(R = \dfrac{mv}{|q|B}\). Fast, heavy particles make big circles; strong fields make small ones.</li><li>Angular frequency: \(\omega = \dfrac{|q|B}{m}\), the <b>cyclotron frequency</b>. It does <b>not</b> depend on speed.</li><li>If the velocity has a part along \(\vec B\), the particle spirals in a <b>helix</b>. This traps charged particles from the Sun in Earth's field, guiding them to the poles where they light up the sky as <b>auroras</b>.</li></ul>
<p>Uses: the <b>velocity selector</b> (crossed E and B fields let through only particles with \(v = E/B\)), the <b>mass spectrometer</b> (different masses make different circles), and the <b>cyclotron</b> particle accelerator.</p>`,
keys:[{t:"Circular orbit in a magnetic field",f:R`R = \frac{mv}{|q|B}, \qquad \omega = \frac{|q|B}{m}`},{t:"Velocity selector",f:R`v = \frac{E}{B}`}],
deriv:[{h:"Deriving the radius and cyclotron frequency",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Field B points into the page (crosses). A positive charge moves in a circle; at each point the magnetic force points to the centre">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
${Array.from({length:40},(_,i)=>{const x=40+(i%10)*48,y=30+Math.floor(i/10)*58;return `<path d="M${x-5} ${y-5} L${x+5} ${y+5} M${x+5} ${y-5} L${x-5} ${y+5}" stroke="#7b2ff2" stroke-width="2" opacity=".45"/>`}).join('')}
<circle cx="260" cy="120" r="80" fill="none" stroke="#2448d8" stroke-width="3" stroke-dasharray="7 5"/>
<circle cx="260" cy="40" r="10" fill="#ff5a36"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="248" y1="40" x2="180" y2="40"/><path d="M184 34 L174 40 L184 46z"/></g>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="260" y1="52" x2="260" y2="100"/><path d="M254 96 L260 106 L266 96z"/></g>
<line x1="260" y1="120" x2="316" y2="177" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="156" y="44" fill="#0f9d8a">v</text><text x="330" y="44" fill="currentColor" font-size="12">+ charge goes anticlockwise</text><text x="268" y="84" fill="#ff5a36">F = qvB</text><text x="290" y="160" fill="currentColor">R</text><text x="380" y="226" fill="#7b2ff2">B into page (×)</text></g></svg>`,
cap:"The magnetic force always points towards the centre, so it acts as the centripetal force.",
given:[R`Velocity \(\vec v\) perpendicular to uniform \(\vec B\): force size \(F = |q|vB\), always perpendicular to \(\vec v\).`,R`Uniform circular motion needs a centripetal force \(F = mv^2/R\).`],
s:[R`<b>The magnetic force provides the centripetal force.</b>\[|q|vB = \frac{mv^2}{R}\]`,R`<b>Cancel one v and solve for R.</b>\[R = \frac{mv}{|q|B}\]`,R`<b>Angular frequency.</b> \(\omega = v/R = v\cdot\dfrac{|q|B}{mv}\):\[\omega = \frac{|q|B}{m}\]`,R`<b>Period.</b> \(T = 2\pi/\omega = 2\pi m/|q|B\). The speed has cancelled: fast particles go round bigger circles in the same time.`],
result:R`R = \frac{mv}{|q|B}, \qquad \omega = \frac{|q|B}{m}`,rnote:"Speed-independence of ω is what makes the cyclotron accelerator work: the particles stay in step with a fixed-frequency voltage as they speed up."}],
anim:"lorentz",
hist:R`<b>J. J. Thomson</b> (1856–1940) used crossed electric and magnetic fields in <b>1897</b> to measure the charge-to-mass ratio of the electron, discovering the first subatomic particle. <b>Ernest Lawrence</b> (1901–1958) built the first cyclotron in <b>1931</b> (Nobel Prize 1939).`,
worked:[{q:"An electron moves at 1.0 × 10⁷ m/s perpendicular to a 1.0 mT field. Find the radius of its path and its cyclotron frequency.",s:[R`\(R = \dfrac{mv}{eB} = \dfrac{(9.109\times10^{-31})(1.0\times10^7)}{(1.602\times10^{-19})(1.0\times10^{-3})} = 0.057\ \text{m}\).`,R`\(f = \dfrac{eB}{2\pi m} = 2.8\times10^7\ \text{Hz}\) (28 MHz).`]},
{q:"In a velocity selector, E = 1.0 × 10⁴ V/m and B = 0.050 T. What speed passes straight through?",s:[R`Electric and magnetic forces must balance: \(qE = qvB\), so \(v = E/B = 1.0\times10^4/0.050 = 2.0\times10^5\ \text{m/s}\).`]},
{q:"Singly charged ¹²C and ¹⁴C ions, both at 1.0 × 10⁵ m/s, enter a 0.50 T field in a mass spectrometer. Find the radii (1 u = 1.6605 × 10⁻²⁷ kg).",s:[R`¹²C: \(R = \dfrac{(12)(1.6605\times10^{-27})(1.0\times10^5)}{(1.602\times10^{-19})(0.50)} = 2.49\ \text{cm}\).`,R`¹⁴C: \(R = 2.90\ \text{cm}\). After half a circle they land 8 mm apart: easily separated.`]}],
short:[{q:"Why does a charged particle in a uniform B field move in a circle?",a:"The force has constant size and is always perpendicular to the velocity, which is exactly what circular motion needs."},{q:"What makes the cyclotron frequency special?",a:"It does not depend on the particle's speed."},{q:"How do auroras happen?",a:"Charged particles from the Sun spiral along Earth's field lines to the polar regions and make the upper air glow."}],
mcq:[{q:"Doubling a particle's speed in the same field makes its circle's radius…",o:["half","the same","double","four times"],a:2,s:"R ∝ v."},{q:"Doubling B makes the period…",o:["half","double","the same","four times"],a:0,s:"T = 2πm/|q|B."},{q:"A particle moving parallel to B follows…",o:["a circle","a helix","a straight line","a parabola"],a:2,s:"No magnetic force."}]},

{title:"Force on a current-carrying wire",
notes:R`<p>A current is a stream of moving charges, so a wire carrying current in a magnetic field feels a force: the sum of the forces on all its drifting charges.</p>
\[\vec F = I\vec l\times\vec B, \qquad F = IlB\sin\phi\]
<ul><li>\(\vec l\) points along the wire in the direction of the current.</li><li>Biggest force when the wire is perpendicular to \(\vec B\); zero when parallel.</li><li>For a curved wire, add the forces on small pieces: \(d\vec F = I\,d\vec l\times\vec B\).</li></ul>
<p>This force drives every <b>electric motor</b> and <b>loudspeaker</b>.</p>`,
keys:[{t:"Force on a straight wire",f:R`\vec F = I\vec l\times\vec B`},{t:"Small piece of wire",f:R`d\vec F = I\,d\vec l\times\vec B`}],
deriv:[{h:"Deriving F = IlB from the force on each charge",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A straight wire segment of length l and cross-section A in a magnetic field into the page. Drifting charges each feel q v_d B upward, adding up to I l B">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
${Array.from({length:30},(_,i)=>{const x=40+(i%10)*48,y=30+Math.floor(i/10)*80;return `<path d="M${x-5} ${y-5} L${x+5} ${y+5} M${x+5} ${y-5} L${x-5} ${y+5}" stroke="#7b2ff2" stroke-width="2" opacity=".45"/>`}).join('')}
<rect x="80" y="100" width="360" height="30" rx="6" fill="#e8590c" opacity=".7"/>
${[120,190,260,330,400].map(x=>`<circle cx="${x}" cy="115" r="6" fill="#ff5a36"/><g stroke="#ff5a36" stroke-width="2" fill="#ff5a36"><line x1="${x}" y1="105" x2="${x}" y2="80"/><path d="M${x-4} 84 L${x} 76 L${x+4} 84z"/></g>`).join('')}
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="200" y1="160" x2="320" y2="160"/><path d="M316 154 L326 160 L316 166z"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="210" y="184" fill="#0f9d8a">current I (charges drift at v_d)</text><text x="130" y="70" fill="#ff5a36">each feels q v_d B</text><text x="450" y="120" fill="currentColor">length l</text><text x="370" y="210" fill="#7b2ff2">B into page</text></g></svg>`,
cap:"Every drifting charge in the wire is pushed sideways. All the small pushes add up to the force on the wire.",
given:[R`Force on one charge: \(qv_dB\) (velocity perpendicular to B).`,R`Number of moving charges in the segment: \(n\times\text{volume} = nAl\).`,R`\(I = nqv_dA\) (Chapter 25).`],
s:[R`<b>Add up the forces on all the charges.</b> \(F = (nAl)(qv_dB)\).`,R`<b>Regroup.</b> \(F = (nqv_dA)\,lB\).`,R`<b>Recognise the current.</b> \(nqv_dA = I\), so\[F = IlB\]`,R`<b>General direction.</b> For a wire at angle \(\phi\) to \(\vec B\), only the perpendicular part counts: \(\vec F = I\vec l\times\vec B\), \(F = IlB\sin\phi\).`],
result:R`\vec F = I\vec l\times\vec B`,rnote:"The sign of the charge carriers doesn't matter: negative charges drifting backwards give the same force as positive charges drifting forwards."}],
hist:R`<b>André-Marie Ampère</b> measured forces between current-carrying wires in <b>1820</b>, within weeks of hearing about Ørsted's discovery. <b>Michael Faraday</b> built the first electric motor, a wire spinning around a magnet in a cup of mercury, in <b>1821</b>.`,
worked:[{q:"A 1.0 m wire carrying 50 A runs at right angles to a 1.2 T field. Find the force. What if it is at 45° to the field?",s:[R`\(F = IlB = (50)(1.0)(1.2) = 60\ \text{N}\).`,R`At 45°: \(F = 60\sin45° = 42\ \text{N}\).`]},
{q:"A horizontal wire of mass 20 g and length 0.40 m is to be held up by magnetic force in a horizontal field of 0.50 T perpendicular to it. What current is needed?",s:[R`Balance weight: \(IlB = mg\).`,R`\(I = \dfrac{mg}{lB} = \dfrac{(0.020)(9.8)}{(0.40)(0.50)} = 0.98\ \text{A}\).`]}],
short:[{q:"When is the force on a current-carrying wire in a field zero?",a:"When the wire is parallel to the field."},{q:"How does a loudspeaker use this force?",a:"A coil carrying the audio current sits in a magnet's field; the changing force moves the coil and the attached cone back and forth, making sound."}],
mcq:[{q:"F on a wire is greatest when the angle between the wire and B is…",o:["0°","45°","90°","180°"],a:2,s:"sin 90° = 1."},{q:"Doubling both I and B multiplies the force by…",o:["2","4","½","1"],a:1,s:"F ∝ IB."},{q:"The force on a wire is perpendicular to…",o:["the wire only","B only","both the wire and B","neither"],a:2,s:"Cross product."}]},

{title:"Torque on a current loop",
notes:R`<p>A loop of wire carrying current in a magnetic field feels forces on its sides. In a uniform field the forces add to <b>zero net force</b>, but they make a <b>torque</b> that twists the loop.</p>
<ul><li>The loop has a <b>magnetic dipole moment</b> \(\vec\mu\) of size \(\mu = IA\) (times \(N\) for a coil of \(N\) turns). Its direction is given by the right hand: fingers curl with the current, thumb points along \(\vec\mu\).</li><li>Torque: \(\vec\tau = \vec\mu\times\vec B\), \(\tau = \mu B\sin\phi\).</li><li>Energy: \(U = -\vec\mu\cdot\vec B\). The loop is most stable with \(\vec\mu\) along \(\vec B\).</li></ul>
<p>A <b>DC motor</b> keeps turning because a <b>commutator</b> reverses the current every half turn, so the torque always pushes the same way round. Compare with the electric dipole in Chapter 21: the formulas have the same shape.</p>`,
keys:[{t:"Magnetic moment of a coil",f:R`\mu = NIA`},{t:"Torque and energy",f:R`\vec\tau = \vec\mu\times\vec B, \qquad U = -\vec\mu\cdot\vec B`}],
deriv:[{h:"Deriving τ = IAB sin φ for a rectangular loop",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Side view of a rectangular loop tilted at angle phi in a horizontal field. Forces on the two long sides are equal and opposite but along different lines, producing a torque">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
${[50,100,150,200].map(y=>`<line x1="20" y1="${y}" x2="500" y2="${y}" stroke="#7b2ff2" stroke-width="1.5" opacity=".4"/><path d="M490 ${y-5} L500 ${y} L490 ${y+5}" fill="none" stroke="#7b2ff2" stroke-width="1.5" opacity=".6"/>`).join('')}
<line x1="200" y1="190" x2="320" y2="50" stroke="currentColor" stroke-width="5"/>
<circle cx="320" cy="50" r="10" fill="#ff5a36"/><text x="320" y="55" font-size="13" font-weight="700" fill="#fff" text-anchor="middle" font-family="Inter,sans-serif">•</text>
<circle cx="200" cy="190" r="10" fill="#2448d8"/><path d="M194 184 L206 196 M206 184 L194 196" stroke="#fff" stroke-width="2"/>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="320" y1="38" x2="320" y2="16"/><path d="M314 20 L320 8 L326 20z"/></g>
<g stroke="#2448d8" stroke-width="3" fill="#2448d8"><line x1="200" y1="202" x2="200" y2="224"/><path d="M194 220 L200 232 L206 220z"/></g>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="260" y1="120" x2="330" y2="180"/><path d="M322 180 L336 186 L330 172z"/></g>
<line x1="260" y1="120" x2="380" y2="120" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<path d="M300 120 A40 40 0 0 1 290 146" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="332" y="24" fill="#ff5a36">F = IaB (up)</text><text x="94" y="222" fill="#2448d8">F = IaB (down)</text><text x="340" y="196" fill="#0f9d8a">μ</text><text x="306" y="150" fill="currentColor">φ</text><text x="240" y="90" fill="currentColor">b</text><text x="420" y="230" fill="#7b2ff2">B →</text><text x="20" y="30" fill="currentColor" font-size="12">sides of length a seen end-on:</text><text x="20" y="46" fill="currentColor" font-size="12">• current out, × current in</text></g></svg>`,
cap:"The two forces are equal and opposite but don't act along the same line, so they twist the loop.",
given:[R`Rectangular loop with sides \(a\) (perpendicular to \(\vec B\)) and \(b\), current \(I\), area \(A = ab\).`,R`\(\phi\) is the angle between \(\vec\mu\) (the loop's normal) and \(\vec B\).`],
s:[R`<b>Forces on the sides of length b.</b> They are equal and opposite and along the same line (the rotation axis): no net force, no torque.`,R`<b>Forces on the sides of length a.</b> Each side is perpendicular to \(\vec B\): \(F = IaB\), in opposite directions.`,R`<b>Lever arm.</b> Each force acts at distance \(\tfrac b2\) from the axis, and the perpendicular part of the lever arm is \(\tfrac b2\sin\phi\).`,R`<b>Total torque.</b>\[\tau = 2\,(IaB)\left(\frac b2\sin\phi\right) = I(ab)B\sin\phi = IAB\sin\phi\]`,R`<b>With μ = IA.</b> \(\tau = \mu B\sin\phi\), or in vector form \(\vec\tau = \vec\mu\times\vec B\). For N turns, multiply by N.`],
result:R`\tau = NIAB\sin\phi = \mu B\sin\phi`,rnote:"The result holds for any flat loop shape, not just rectangles: only the area matters."}],
hist:R`<b>Thomas Davenport</b> patented the first practical DC electric motor in <b>1837</b>, and <b>Zénobe Gramme</b> built efficient motors and generators in the <b>1870s</b>.`,
worked:[{q:"A circular coil of 100 turns, radius 5.0 cm, carries 0.50 A in a 0.20 T field. Find its magnetic moment and the largest torque on it.",s:[R`\(\mu = NIA = (100)(0.50)\pi(0.050)^2 = 0.39\ \text{A\,m}^2\).`,R`\(\tau_{\max} = \mu B = (0.39)(0.20) = 0.079\ \text{N\,m}\) (at φ = 90°).`]},
{q:"How much work is needed to turn that coil from φ = 0 to φ = 180°?",s:[R`\(\Delta U = (+\mu B) - (-\mu B) = 2\mu B = 2(0.39)(0.20) = 0.16\ \text{J}\).`]}],
short:[{q:"Why is there no net force on a current loop in a uniform field?",a:"The forces on opposite sides are equal and opposite and cancel."},{q:"What does a commutator do in a DC motor?",a:"It reverses the current in the coil every half turn so the torque keeps turning the motor the same way."},{q:"In which orientation is a current loop stable in a magnetic field?",a:"With its magnetic moment pointing along B (φ = 0), where U = −μB is lowest."}],
mcq:[{q:"The magnetic moment of a loop is…",o:["IB","IA","AB","I/A"],a:1,s:"μ = IA."},{q:"Torque on a loop is zero when φ is…",o:["0°","45°","90°","60°"],a:0,s:"sin 0 = 0."},{q:"A 10-turn coil compared to 1 turn (same I, A) has torque…",o:["the same","10×","100×","1/10"],a:1,s:"τ ∝ N."}]},

{title:"The Hall effect",
notes:R`<p>Put a flat strip carrying a current into a magnetic field perpendicular to it. The moving charges are pushed sideways and pile up on one edge, creating a voltage across the strip: the <b>Hall voltage</b>.</p>
<ul><li>The pile-up continues until the sideways electric field it creates exactly balances the magnetic force.</li><li>The <b>sign</b> of the Hall voltage reveals whether the moving charges are positive or negative. This experiment proved that the carriers in most metals are electrons, but showed positive "holes" in some semiconductors.</li><li>The size gives the <b>number of carriers per volume</b> \(n\).</li><li><b>Hall sensors</b> measure magnetic fields: they are in phones (compass), car wheel-speed sensors and laptop lid switches.</li></ul>`,
keys:[{t:"Hall voltage across a strip of thickness t",f:R`V_H = \frac{IB}{n|q|t}`}],
deriv:[{h:"Deriving the Hall voltage",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="A conducting strip with current to the right and magnetic field out of the page. Electrons are pushed to the bottom edge, leaving the top positive; the Hall field and voltage appear across the width">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<rect x="80" y="60" width="360" height="110" fill="#9aa5c4" opacity=".4" stroke="currentColor" stroke-width="2"/>
${Array.from({length:21},(_,i)=>{const x=40+(i%7)*72,y=26+Math.floor(i/7)*90;return `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#7b2ff2" stroke-width="1.5" opacity=".5"/><circle cx="${x}" cy="${y}" r="1.5" fill="#7b2ff2" opacity=".6"/>`}).join('')}
${[110,170,230,290,350,410].map(x=>`<text x="${x}" y="78" font-size="15" font-weight="700" fill="#ff5a36" text-anchor="middle">+</text><text x="${x}" y="166" font-size="15" font-weight="700" fill="#2448d8" text-anchor="middle">−</text>`).join('')}
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="200" y1="115" x2="320" y2="115"/><path d="M316 109 L326 115 L316 121z"/></g>
<circle cx="260" cy="135" r="7" fill="#2448d8"/><g stroke="#2448d8" stroke-width="2.5" fill="#2448d8"><line x1="260" y1="143" x2="260" y2="152"/><path d="M256 150 L260 157 L264 150z"/></g>
<g stroke="#ff5a36" stroke-width="2.5" fill="#ff5a36"><line x1="452" y1="70" x2="452" y2="160"/><path d="M447 154 L452 164 L457 154z"/></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="210" y="106" fill="#0f9d8a">current I</text><text x="200" y="200" fill="#2448d8">electrons pushed down</text><text x="462" y="118" fill="#ff5a36">E_H</text><text x="20" y="222" fill="#7b2ff2">B out of page (•)</text><text x="300" y="222" fill="currentColor">width d, thickness t</text></g></svg>`,
cap:"Electrons drifting left (current to the right) are pushed to the bottom edge by the magnetic force. The charge build-up makes a sideways field E_H.",
given:[R`Carriers: charge \(q\), density \(n\), drift speed \(v_d\). Strip width \(d\), thickness \(t\).`,R`\(I = nqv_dA\) with \(A = dt\).`,R`In the steady state the sideways electric force balances the magnetic force.`],
s:[R`<b>Balance of forces on a carrier.</b> \(|q|E_H = |q|v_dB\), so \(E_H = v_dB\).`,R`<b>Hall voltage across the width.</b> \(V_H = E_Hd = v_dBd\).`,R`<b>Replace v_d using the current.</b> \(v_d = \dfrac{I}{n|q|dt}\). Then\[V_H = \frac{I}{n|q|dt}Bd = \frac{IB}{n|q|t}\]`,R`<b>Read off n.</b> Measure \(V_H\), \(I\), \(B\) and \(t\): \(n = \dfrac{IB}{|q|tV_H}\).`],
result:R`V_H = \frac{IB}{n|q|t}`,rnote:"Metals have huge n, so V_H is tiny (microvolts). Semiconductors have far fewer carriers, so their Hall voltage is much larger: ideal for sensors."}],
hist:R`<b>Edwin Hall</b> (1855–1938) discovered the effect in <b>1879</b> as a graduate student, 18 years before the electron was discovered. The <b>quantum Hall effect</b>, found by <b>Klaus von Klitzing</b> in <b>1980</b>, earned a Nobel Prize in 1985.`,
worked:[{q:"A copper strip 0.10 mm thick carries 10 A in a 1.0 T field. Copper has n = 8.5 × 10²⁸ m⁻³. Find the Hall voltage.",s:[R`\(V_H = \dfrac{IB}{nqt} = \dfrac{(10)(1.0)}{(8.5\times10^{28})(1.602\times10^{-19})(1.0\times10^{-4})}\).`,R`\(V_H = 7.3\times10^{-6}\ \text{V}\): only 7.3 μV.`]}],
short:[{q:"What does the sign of the Hall voltage tell you?",a:"Whether the moving charge carriers are positive or negative."},{q:"Why are Hall sensors made from semiconductors, not metals?",a:"Semiconductors have far fewer carriers (smaller n), so the Hall voltage is much larger and easier to measure."}],
mcq:[{q:"The Hall voltage is proportional to…",o:["1/B","B","B²","√B"],a:1,s:"V_H = IB/nqt."},{q:"A larger carrier density n gives a Hall voltage that is…",o:["larger","smaller","the same","reversed"],a:1,s:"V_H ∝ 1/n."},{q:"The Hall effect was discovered in…",o:["1820","1879","1897","1980"],a:1,s:"By Edwin Hall."}]}
]};
})();
