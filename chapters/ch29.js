/* Physicstos · Chapter 29 · Electromagnetic Induction. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[29]={
intro:R`Almost all the electricity you use was made by spinning a coil in a magnetic field. Wireless phone chargers, electric guitar pickups, induction cooktops and metal detectors all rely on the same discovery: a changing magnetic field creates an electric field. This is electromagnetic induction.`,
topics:[

{title:"Faraday's law",
notes:R`<p>Push a magnet into a coil connected to a meter, and a current flows, but only while the magnet is <b>moving</b>. Hold it still: nothing. Pull it out: current the other way. What matters is a <b>change in magnetic flux</b> through the coil.</p>
<p><b>Faraday's law</b>: the induced emf in a loop equals the rate of change of magnetic flux through it (with a minus sign):</p>
\[\mathcal E = -\frac{d\Phi_B}{dt}\]
<ul><li>For a coil of \(N\) turns, multiply by \(N\).</li><li>The flux can change in three ways: the field strength changes, the area changes, or the angle between them changes (rotation).</li><li>A coil spinning at angular speed \(\omega\) in a uniform field gives an emf that varies like a sine wave: this is an <b>AC generator</b>, \(\mathcal E = NBA\omega\sin\omega t\).</li></ul>`,
keys:[{t:"Faraday's law",f:R`\mathcal E = -N\frac{d\Phi_B}{dt}`},{t:"Rotating-coil generator",f:R`\mathcal E = NBA\omega\sin\omega t`}],
deriv:[{h:"Deriving the emf of an AC generator",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="A rectangular coil rotating at angular speed omega in a uniform horizontal field; the angle between the coil's normal and the field is omega t. Below, the emf is a sine wave">
<rect width="520" height="230" rx="14" fill="var(--soft)"/>
${[40,80,120].map(y=>`<line x1="20" y1="${y}" x2="250" y2="${y}" stroke="#7b2ff2" stroke-width="1.5" opacity=".5"/><path d="M242 ${y-5} L252 ${y} L242 ${y+5}" fill="none" stroke="#7b2ff2" stroke-width="1.5"/>`).join('')}
<path d="M90 30 L170 50 L170 140 L90 120 Z" fill="#e8590c" fill-opacity=".25" stroke="#e8590c" stroke-width="3"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="130" y1="85" x2="185" y2="40"/><path d="M178 40 L190 36 L186 48z"/></g>
<line x1="130" y1="85" x2="200" y2="85" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>
<path d="M160 85 A30 30 0 0 0 153 66" fill="none" stroke="currentColor" stroke-width="2"/>
<g stroke="currentColor" stroke-width="1.5" opacity=".5"><line x1="280" y1="120" x2="500" y2="120"/><line x1="280" y1="40" x2="280" y2="200"/></g>
<path d="${Array.from({length:110},(_,i)=>{const t=i/109*4*Math.PI;return (i?'L':'M')+(280+i*2).toFixed(1)+' '+(120-60*Math.sin(t)).toFixed(1)}).join(' ')}" fill="none" stroke="#ff5a36" stroke-width="3"/>
<path d="${Array.from({length:110},(_,i)=>{const t=i/109*4*Math.PI;return (i?'L':'M')+(280+i*2).toFixed(1)+' '+(120-40*Math.cos(t)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="2" stroke-dasharray="5 4"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="192" y="36" fill="#0f9d8a">normal</text><text x="164" y="78" fill="currentColor">ωt</text><text x="20" y="160" fill="#7b2ff2">B</text><text x="60" y="200" fill="#e8590c">coil: N turns, area A</text><text x="420" y="50" fill="#ff5a36">emf</text><text x="420" y="214" fill="#2448d8">flux (dashed)</text></g></svg>`,
cap:"As the coil turns, the flux through it rises and falls like a cosine; the emf, its rate of change, is a sine.",
given:[R`Coil of \(N\) turns, area \(A\), turning at steady angular speed \(\omega\) in uniform \(\vec B\).`,R`Angle between the normal and \(\vec B\): \(\phi = \omega t\).`],
s:[R`<b>Flux through one turn.</b> \(\Phi_B = BA\cos\omega t\).`,R`<b>Differentiate.</b> \(\dfrac{d\Phi_B}{dt} = -BA\omega\sin\omega t\).`,R`<b>Faraday's law with N turns.</b>\[\mathcal E = -N\frac{d\Phi_B}{dt} = NBA\omega\sin\omega t\]`,R`<b>Peak emf.</b> \(\mathcal E_{\max} = NBA\omega\), reached when the coil's plane is parallel to the field (flux zero but changing fastest).`],
result:R`\mathcal E = NBA\omega\sin\omega t`,rnote:"Spin faster, use a stronger magnet, a bigger coil or more turns: more emf. Power stations do exactly this."}],
anim:"generator",
hist:R`<b>Michael Faraday</b> discovered induction on <b>29 August 1831</b> with two coils wound on an iron ring: switching the current in one gave a brief kick in a meter on the other. <b>Joseph Henry</b> (1797–1878) made the same discovery independently in America around the same time.`,
worked:[{q:"A 500-turn coil of area 4.0 × 10⁻³ m² sits in a field that rises steadily from 0 to 0.20 T in 0.10 s, perpendicular to the coil. Find the induced emf.",s:[R`\(\Delta\Phi_B\) per turn \(= (0.20)(4.0\times10^{-3}) = 8.0\times10^{-4}\ \text{Wb}\).`,R`\(|\mathcal E| = N\dfrac{\Delta\Phi_B}{\Delta t} = (500)\dfrac{8.0\times10^{-4}}{0.10} = 4.0\ \text{V}\).`]},
{q:"A generator coil has 100 turns of area 0.010 m² in a 0.50 T field and spins at 60 rev/s. Find the peak emf.",s:[R`\(\omega = 2\pi(60) = 377\ \text{rad/s}\).`,R`\(\mathcal E_{\max} = NBA\omega = (100)(0.50)(0.010)(377) = 189\ \text{V}\).`]}],
short:[{q:"Why does a stationary magnet in a coil induce no current?",a:"The flux through the coil isn't changing, and only a changing flux induces an emf."},{q:"List three ways to change the magnetic flux through a loop.",a:"Change B, change the loop's area, or change the angle between the loop and B (rotate it)."},{q:"When is the emf of a rotating coil largest?",a:"When the plane of the coil is parallel to B: the flux is zero but changing fastest."}],
mcq:[{q:"The unit of dΦ_B/dt is…",o:["T","Wb","V","A"],a:2,s:"Wb/s = V."},{q:"Doubling the spin rate of a generator makes its peak emf…",o:["half","double","four times","the same"],a:1,s:"ℰ_max ∝ ω."},{q:"A coil's flux goes from 0.3 Wb to 0.1 Wb in 0.5 s (1 turn). |ℰ| = …",o:["0.1 V","0.4 V","0.8 V","2 V"],a:1,s:"0.2/0.5."}]},

{title:"Lenz's law",
notes:R`<p>What does the minus sign in Faraday's law mean? <b>Lenz's law</b>: the induced current always flows in the direction that <b>opposes the change</b> that caused it.</p>
<ul><li>Push a magnet's north pole into a coil: the flux grows, so the induced current makes the coil's near face a <b>north</b> pole, pushing back on the magnet.</li><li>Pull it out: the flux shrinks, so the induced current makes a <b>south</b> pole that pulls on the magnet, trying to keep the flux.</li></ul>
<p>This is energy conservation in disguise. If the induced current helped the change, the magnet would speed itself up and you would get energy for nothing. Because it opposes, <b>you must do work</b> to move the magnet, and that work becomes electrical energy.</p>`,
keys:[{t:"Lenz's law (the minus sign)",f:R`\mathcal E = -\frac{d\Phi_B}{dt}\quad\text{(induced current opposes the change in flux)}`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A bar magnet with its north pole moving toward a coil. The induced current makes the coil's near face a north pole, so the coil repels the approaching magnet">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<rect x="40" y="90" width="60" height="36" fill="#2448d8"/><rect x="100" y="90" width="60" height="36" fill="#ff5a36"/>
<g font-family="Inter,sans-serif" font-size="17" font-weight="700" fill="#fff" text-anchor="middle"><text x="70" y="114">S</text><text x="130" y="114">N</text></g>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="100" y1="70" x2="170" y2="70"/><path d="M166 64 L176 70 L166 76z"/></g>
${[260,285,310,335,360].map(x=>`<ellipse cx="${x}" cy="108" rx="14" ry="50" fill="none" stroke="#e8590c" stroke-width="3"/>`).join('')}
<g stroke="#7b2ff2" stroke-width="3" fill="#7b2ff2"><line x1="240" y1="108" x2="190" y2="108"/><path d="M194 102 L184 108 L194 114z"/></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="96" y="60" fill="#0f9d8a">magnet pushed in</text><text x="230" y="40" fill="#e8590c">induced current makes</text><text x="230" y="56" fill="#e8590c">this face a N pole</text><text x="170" y="140" fill="#7b2ff2">coil's field</text><text x="200" y="200" fill="currentColor">N faces N: the coil pushes back</text></g></svg>`,
cap:"The coil fights the incoming north pole by becoming a north pole itself. You must do work to push the magnet in.",
hist:R`<b>Heinrich Lenz</b> (1804–1865), working in St Petersburg, stated the rule in <b>1834</b>. It was later seen as a direct consequence of conservation of energy.`,
worked:[{q:"A copper ring lies flat on a table. A magnet's north pole is dropped towards it from above. Which way does the induced current flow, seen from above?",s:[R`The downward flux through the ring is increasing. The induced current must make an <b>upward</b> field to oppose it.`,R`By the right-hand grip rule, an upward field inside the ring needs an <b>anticlockwise</b> current seen from above.`]}],
short:[{q:"State Lenz's law.",a:"An induced current flows in the direction that opposes the change in magnetic flux that produced it."},{q:"Why is Lenz's law a consequence of energy conservation?",a:"If the induced current helped the change, it would speed itself up and create energy from nothing."},{q:"A magnet falls through a copper tube. Why does it fall slowly?",a:"Its moving field induces currents in the tube which, by Lenz's law, create forces opposing its motion."}],
mcq:[{q:"Pulling a magnet's N pole away from a coil makes the near face of the coil a…",o:["N pole","S pole","no pole","neutral"],a:1,s:"It attracts the magnet back, opposing the decrease in flux."},{q:"Lenz's law follows from conservation of…",o:["charge","momentum","energy","mass"],a:2,s:"No free energy."},{q:"The minus sign in Faraday's law represents…",o:["negative charge","Lenz's law","resistance","a typo"],a:1,s:"Opposition to the change."}]},

{title:"Motional emf",
notes:R`<p>A conductor moving through a magnetic field has an emf across it, even if the field itself never changes. The magnetic force pushes the free charges inside it to one end:</p>
\[\mathcal E = vBL\]
<p>for a rod of length \(L\) moving at speed \(v\) perpendicular to both itself and \(\vec B\). If the rod slides along rails forming a circuit, a current flows, and by Lenz's law the rod feels a magnetic <b>drag</b> force opposing its motion. Something must keep pushing to keep it moving: that work becomes electrical energy.</p>
<div class="note">An aeroplane's wings are a conductor moving through Earth's field: a small motional emf, about half a volt, appears from wingtip to wingtip.</div>`,
keys:[{t:"Motional emf (rod ⟂ v ⟂ B)",f:R`\mathcal E = vBL`},{t:"General form",f:R`\mathcal E = \oint(\vec v\times\vec B)\cdot d\vec l`}],
deriv:[{h:"Motional emf and energy for a sliding bar",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="A metal bar slides to the right at speed v along two rails connected by a resistor R, in a field into the page. The induced current flows around the circuit, and the bar feels a drag force to the left">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
${Array.from({length:30},(_,i)=>{const x=40+(i%10)*48,y=30+Math.floor(i/10)*80;return `<path d="M${x-5} ${y-5} L${x+5} ${y+5} M${x+5} ${y-5} L${x-5} ${y+5}" stroke="#7b2ff2" stroke-width="2" opacity=".4"/>`}).join('')}
<line x1="60" y1="60" x2="480" y2="60" stroke="currentColor" stroke-width="4"/><line x1="60" y1="190" x2="480" y2="190" stroke="currentColor" stroke-width="4"/>
<path d="M60 60 V95 l-10 6 l20 8 l-20 8 l20 8 l-20 8 l10 6 V190" fill="none" stroke="#2448d8" stroke-width="3"/>
<rect x="300" y="52" width="12" height="146" fill="#e8590c"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="318" y1="125" x2="380" y2="125"/><path d="M376 119 L386 125 L376 131z"/></g>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="294" y1="150" x2="240" y2="150"/><path d="M244 144 L234 150 L244 156z"/></g>
<g stroke="#ff5a36" stroke-width="2" fill="#ff5a36"><line x1="306" y1="175" x2="306" y2="80"/><path d="M300 86 L306 76 L312 86z"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="390" y="130" fill="#0f9d8a">v</text><text x="200" y="146" fill="#ff5a36">F_drag</text><text x="320" y="96" fill="#ff5a36">I</text><text x="80" y="128" fill="#2448d8">R</text><text x="322" y="214" fill="currentColor">L (rail gap)</text><text x="400" y="228" fill="#7b2ff2">B into page</text></g></svg>`,
cap:"Charges in the moving bar feel qv × B along the bar, driving a current round the circuit. The current in B then pulls the bar back.",
given:[R`Bar of length \(L\) moving at \(v\) through uniform \(\vec B\) into the page; circuit resistance \(R\).`,R`Force on a charge: \(q\vec v\times\vec B\). Force on a current: \(IL B\).`],
s:[R`<b>Force on each charge along the bar.</b> \(F = qvB\). The work done moving a charge the length of the bar is \(qvBL\).`,R`<b>emf is work per charge.</b>\[\mathcal E = \frac{qvBL}{q} = vBL\]`,R`<b>Faraday check.</b> The circuit's area grows by \(Lv\) each second, so \(d\Phi_B/dt = BLv\). Same answer ✓.`,R`<b>Current and drag.</b> \(I = \dfrac{vBL}{R}\). The current in the bar feels \(F = ILB = \dfrac{B^2L^2v}{R}\), opposing the motion (Lenz).`,R`<b>Energy balance.</b> Power to push the bar: \(Fv = \dfrac{B^2L^2v^2}{R}\). Electrical power in R: \(\dfrac{\mathcal E^2}{R} = \dfrac{B^2L^2v^2}{R}\). Equal: mechanical work becomes electrical energy.`],
result:R`\mathcal E = vBL, \qquad F_{\text{drag}} = \frac{B^2L^2v}{R}`,rnote:"The faster you push, the harder it pushes back. This is magnetic braking, used in roller coasters and trains."}],
hist:R`<b>Faraday</b> built the first <b>dynamo</b> in <b>October 1831</b>: a copper disc spinning between the poles of a magnet, with a motional emf between its rim and axle.`,
worked:[{q:"A 0.10 m bar slides at 2.5 m/s on rails in a 0.60 T field. The circuit resistance is 0.030 Ω. Find the emf, current, drag force and power.",s:[R`\(\mathcal E = vBL = (2.5)(0.60)(0.10) = 0.15\ \text{V}\).`,R`\(I = 0.15/0.030 = 5.0\ \text{A}\).`,R`\(F = ILB = (5.0)(0.10)(0.60) = 0.30\ \text{N}\).`,R`Power: \(Fv = (0.30)(2.5) = 0.75\ \text{W}\) = \(\mathcal E I = (0.15)(5.0)\) ✓.`]},
{q:"A jet with a 40 m wingspan flies at 250 m/s where the vertical part of Earth's field is 5.0 × 10⁻⁵ T. Find the wingtip-to-wingtip emf.",s:[R`\(\mathcal E = vBL = (250)(5.0\times10^{-5})(40) = 0.50\ \text{V}\).`]}],
short:[{q:"Why does a sliding bar on rails slow down if nothing pushes it?",a:"The induced current in the bar interacts with B to produce a drag force opposing its motion."},{q:"Can there be an emf in a conductor moving through a constant field?",a:"Yes: motional emf, from the magnetic force on the charges in the moving conductor."}],
mcq:[{q:"Doubling the speed of a sliding bar doubles…",o:["only ℰ","only I","ℰ, I and the drag force","nothing"],a:2,s:"All are ∝ v."},{q:"A 1 m rod at 10 m/s across a 0.1 T field has emf…",o:["0.01 V","0.1 V","1 V","10 V"],a:2,s:"vBL."},{q:"The drag force on a sliding bar is proportional to…",o:["v","v²","1/v","√v"],a:0,s:"B²L²v/R."}]},

{title:"Induced electric fields",
notes:R`<p>When a stationary loop sits in a <b>changing</b> magnetic field, what pushes the charges round? Not the magnetic force (the charges aren't moving to begin with). The answer: a changing magnetic field <b>creates an electric field</b>.</p>
\[\oint\vec E\cdot d\vec l = -\frac{d\Phi_B}{dt}\]
<ul><li>This induced electric field is real: it exists even with no wire present.</li><li>Its field lines form <b>closed loops</b>, unlike electrostatic field lines that start and end on charges. So it is <b>not conservative</b> and cannot be described by a potential.</li><li>It is the general form of Faraday's law and one of Maxwell's equations.</li></ul>`,
keys:[{t:"Faraday's law (general form)",f:R`\oint\vec E\cdot d\vec l = -\frac{d\Phi_B}{dt}`}],
deriv:[{h:"Induced field inside a solenoid with changing current",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="End view of a solenoid with field out of the page increasing. Circular induced electric field lines circle inside it">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<circle cx="200" cy="110" r="90" fill="#7b2ff2" fill-opacity=".08" stroke="#e8590c" stroke-width="4"/>
${Array.from({length:16},(_,i)=>{const x=140+(i%4)*40,y=50+Math.floor(i/4)*40;return `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#7b2ff2" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="1.5" fill="#7b2ff2"/>`}).join('')}
<circle cx="200" cy="110" r="55" fill="none" stroke="#ff5a36" stroke-width="3"/>
<path d="M247 104 l8 12 l8 -12" fill="none" stroke="#ff5a36" stroke-width="3"/>
<line x1="200" y1="110" x2="255" y2="110" stroke="currentColor" stroke-width="1.5"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="220" y="104" fill="currentColor">r</text><text x="310" y="60" fill="#7b2ff2">B out of page, growing</text><text x="310" y="90" fill="#ff5a36">induced E: closed circles (clockwise)</text><text x="310" y="120" fill="#e8590c">solenoid wall</text></g></svg>`,
cap:"A growing B field inside the solenoid makes circular electric field lines, even where there is no wire.",
given:[R`Inside a long solenoid \(B = \mu_0nI\), uniform; \(I\) is changing at rate \(dI/dt\).`,R`By symmetry the induced \(\vec E\) is tangent to circles round the axis, same size at the same \(r\).`],
s:[R`<b>Flux through a circle of radius r (inside).</b> \(\Phi_B = B\pi r^2 = \mu_0nI\pi r^2\).`,R`<b>Rate of change.</b> \(\dfrac{d\Phi_B}{dt} = \mu_0n\pi r^2\dfrac{dI}{dt}\).`,R`<b>Line integral of E round the circle.</b> \(\oint\vec E\cdot d\vec l = E(2\pi r)\).`,R`<b>Faraday's law (magnitudes).</b>\[E(2\pi r) = \mu_0n\pi r^2\frac{dI}{dt} \;\Rightarrow\; E = \frac{\mu_0nr}{2}\frac{dI}{dt}\]`],
result:R`E = \frac{r}{2}\frac{dB}{dt}\quad(\text{inside})`,rnote:"Induced E grows with distance from the axis inside the solenoid. This is how a betatron accelerates electrons."}],
hist:R`<b>James Clerk Maxwell</b> realised in <b>1861–1865</b> that Faraday's law describes a real electric field made by a changing magnetic field, whether or not any wire is present. This idea was essential to predicting electromagnetic waves.`,
worked:[{q:"A solenoid with 500 turns/m and radius 2.0 cm has its current rising at 100 A/s. Find the induced E at r = 1.0 cm.",s:[R`\(\dfrac{dB}{dt} = \mu_0n\dfrac{dI}{dt} = (4\pi\times10^{-7})(500)(100) = 0.063\ \text{T/s}\).`,R`\(E = \dfrac r2\dfrac{dB}{dt} = (0.0050)(0.063) = 3.1\times10^{-4}\ \text{V/m}\).`]}],
short:[{q:"How is an induced electric field different from an electrostatic one?",a:"Its field lines form closed loops (they don't start and end on charges), and it is not conservative."},{q:"Does an induced electric field need a wire to exist?",a:"No. The wire only lets charges respond to it."}],
mcq:[{q:"Induced electric field lines are…",o:["radial","closed loops","straight","nonexistent"],a:1,s:"They circle the changing flux."},{q:"An induced E field is…",o:["conservative","non-conservative","zero always","only in conductors"],a:1,s:"∮E·dl ≠ 0."},{q:"Inside a solenoid with growing current, induced E at radius r is proportional to…",o:["1/r","r","r²","constant"],a:1,s:"E = (r/2) dB/dt."}]},

{title:"Eddy currents",
notes:R`<p>When a solid piece of metal moves through a magnetic field, or sits in a changing one, induced currents swirl around inside it. These are <b>eddy currents</b>.</p>
<ul><li><b>Useful</b>: magnetic brakes on trains and roller coasters, induction cooktops (eddy currents heat the pan directly), metal detectors and airport scanners, sorting aluminium cans from rubbish.</li><li><b>Wasteful</b>: in transformer and motor cores they turn energy into unwanted heat. Engineers cut them down by building cores from thin, insulated <b>laminations</b>, so the currents can't flow in big loops.</li></ul>
<p>By Lenz's law, eddy currents always oppose the motion or change that causes them.</p>`,
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A metal disc moving out of a magnetic field region; swirling eddy currents form at the edge of the field and produce a force opposing the motion">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<rect x="40" y="30" width="200" height="160" fill="#7b2ff2" fill-opacity=".1" stroke="#7b2ff2" stroke-width="2" stroke-dasharray="6 5"/>
${Array.from({length:12},(_,i)=>{const x=70+(i%4)*45,y=60+Math.floor(i/4)*50;return `<path d="M${x-4} ${y-4} l8 8 M${x+4} ${y-4} l-8 8" stroke="#7b2ff2" stroke-width="1.8"/>`}).join('')}
<circle cx="260" cy="110" r="80" fill="#9aa5c4" fill-opacity=".5" stroke="currentColor" stroke-width="2"/>
<ellipse cx="230" cy="80" rx="24" ry="20" fill="none" stroke="#ff5a36" stroke-width="2.5"/><path d="M252 76 l2 8 l6 -5" fill="none" stroke="#ff5a36" stroke-width="2.5"/>
<ellipse cx="230" cy="140" rx="24" ry="20" fill="none" stroke="#ff5a36" stroke-width="2.5"/><path d="M208 144 l-2 -8 l-6 5" fill="none" stroke="#ff5a36" stroke-width="2.5"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="350" y1="110" x2="420" y2="110"/><path d="M416 104 L426 110 L416 116z"/></g>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="330" y1="180" x2="270" y2="180"/><path d="M274 174 L264 180 L274 186z"/></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="432" y="114" fill="#0f9d8a">v</text><text x="340" y="200" fill="#ff5a36">braking force</text><text x="60" y="210" fill="#7b2ff2">field region (into page)</text><text x="290" y="40" fill="#ff5a36">eddy currents</text></g></svg>`,
cap:"Eddy currents swirl where the flux through the metal is changing, and their forces oppose the motion: magnetic braking.",
hist:R`<b>François Arago</b> noticed in <b>1824</b> that a spinning copper disc drags a compass needle round (Arago's disc). <b>Léon Foucault</b> studied eddy currents in <b>1855</b>; in France they are still called "Foucault currents".`,
worked:[{q:"Why does slotting a metal pendulum blade with deep cuts reduce the braking when it swings through a magnet?",s:[R`The slots break up the large loops that eddy currents need to circulate.`,R`With smaller loops, the induced currents (and so the opposing forces) are much weaker, and the pendulum swings freely.`]}],
short:[{q:"Why are transformer cores made of thin, insulated sheets?",a:"To break up eddy current loops, which would otherwise waste energy as heat."},{q:"How does an induction cooktop heat a pan?",a:"A rapidly changing magnetic field induces eddy currents in the metal pan, and their resistance heats it."}],
mcq:[{q:"Eddy currents in a moving conductor…",o:["speed it up","oppose its motion","have no effect","make it magnetic permanently"],a:1,s:"Lenz's law."},{q:"Laminating a core reduces…",o:["the field","eddy current losses","resistance","the number of turns"],a:1,s:"Small loops, small currents."},{q:"Which uses eddy currents?",o:["a battery","an induction cooktop","a resistor","a capacitor"],a:1,s:"It heats by induced currents."}]},

{title:"Displacement current and Maxwell's equations",
notes:R`<p>Ampère's law has a problem. While a capacitor charges, current flows in the wires but <b>no charge crosses the gap</b> between the plates. A loop around the wire sees current; a surface bulging through the gap sees none. Which is right?</p>
<p><b>Maxwell's fix</b>: a changing electric field acts like a current. In the gap, the growing field gives a <b>displacement current</b>:</p>
\[i_D = \epsilon_0\frac{d\Phi_E}{dt}\]
<p>Ampère's law becomes \(\oint\vec B\cdot d\vec l = \mu_0(i_C + i_D)\). Now <b>a changing E makes B</b>, just as a changing B makes E. That symmetry lets the two fields sustain each other as a travelling wave: <b>light</b> (Chapter 32).</p>
<p>The four <b>Maxwell's equations</b> describe all of classical electricity and magnetism:</p>
<div class="scroll"><table><tr><th>Law</th><th>Equation</th><th>Says</th></tr>
<tr><td>Gauss (E)</td><td>\(\oint\vec E\cdot d\vec A = Q_{\text{encl}}/\epsilon_0\)</td><td>charges make E</td></tr>
<tr><td>Gauss (B)</td><td>\(\oint\vec B\cdot d\vec A = 0\)</td><td>no magnetic monopoles</td></tr>
<tr><td>Faraday</td><td>\(\oint\vec E\cdot d\vec l = -d\Phi_B/dt\)</td><td>changing B makes E</td></tr>
<tr><td>Ampère–Maxwell</td><td>\(\oint\vec B\cdot d\vec l = \mu_0\left(i_C + \epsilon_0\,d\Phi_E/dt\right)\)</td><td>currents and changing E make B</td></tr></table></div>`,
keys:[{t:"Displacement current",f:R`i_D = \epsilon_0\frac{d\Phi_E}{dt}`},{t:"Ampère–Maxwell law",f:R`\oint\vec B\cdot d\vec l = \mu_0\left(i_C + \epsilon_0\frac{d\Phi_E}{dt}\right)`}],
deriv:[{h:"Displacement current in a charging capacitor equals the wire current",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A charging parallel-plate capacitor: conduction current i_C in the wires, and between the plates a growing electric field giving displacement current i_D equal to i_C">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<line x1="30" y1="110" x2="210" y2="110" stroke="currentColor" stroke-width="4"/><line x1="310" y1="110" x2="490" y2="110" stroke="currentColor" stroke-width="4"/>
<rect x="210" y="40" width="12" height="140" fill="#ff5a36"/><rect x="298" y="40" width="12" height="140" fill="#2448d8"/>
${[60,90,130,160].map(y=>`<g stroke="#7b2ff2" stroke-width="2" fill="#7b2ff2"><line x1="226" y1="${y}" x2="290" y2="${y}"/><path d="M286 ${y-4} L294 ${y} L286 ${y+4}z"/></g>`).join('')}
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="80" y1="95" x2="150" y2="95"/><path d="M146 89 L156 95 L146 101z"/><line x1="360" y1="95" x2="430" y2="95"/><path d="M426 89 L436 95 L426 101z"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="90" y="84" fill="#0f9d8a">i_C</text><text x="380" y="84" fill="#0f9d8a">i_C</text><text x="232" y="200" fill="#7b2ff2">E growing: i_D</text><text x="214" y="30" fill="currentColor">+q</text><text x="296" y="30" fill="currentColor">−q</text></g></svg>`,
cap:"No charge crosses the gap, but the growing field there carries an equal 'displacement current', so current is continuous.",
given:[R`Plates of area \(A\), charge \(q\) growing at rate \(i_C = dq/dt\).`,R`Field between plates: \(E = \dfrac{q}{\epsilon_0A}\). Flux: \(\Phi_E = EA\).`],
s:[R`<b>Electric flux in the gap.</b> \(\Phi_E = EA = \dfrac{q}{\epsilon_0}\).`,R`<b>Its rate of change.</b> \(\dfrac{d\Phi_E}{dt} = \dfrac1{\epsilon_0}\dfrac{dq}{dt} = \dfrac{i_C}{\epsilon_0}\).`,R`<b>Displacement current.</b>\[i_D = \epsilon_0\frac{d\Phi_E}{dt} = i_C\]`,R`<b>Conclusion.</b> The displacement current in the gap exactly equals the conduction current in the wires, so Ampère's law gives the same B whichever surface you pick.`],
result:R`i_D = \epsilon_0\frac{d\Phi_E}{dt} = i_C`,rnote:"Maxwell added this term on theoretical grounds; it was confirmed when Hertz produced electromagnetic waves in 1887."}],
hist:R`<b>James Clerk Maxwell</b> (1831–1879) introduced the displacement current in <b>1861</b> and published his full theory in <b>1865</b>. <b>Oliver Heaviside</b> (1850–1925) rewrote Maxwell's twenty equations as the compact four used today, in <b>1884</b>.`,
worked:[{q:"A capacitor with plates of area 0.010 m² is being charged by a 2.0 A current. Find the displacement current and the rate at which E changes between the plates.",s:[R`\(i_D = i_C = 2.0\ \text{A}\).`,R`\(\dfrac{dE}{dt} = \dfrac{i_D}{\epsilon_0A} = \dfrac{2.0}{(8.854\times10^{-12})(0.010)} = 2.3\times10^{13}\ \text{V/(m\,s)}\).`]}],
short:[{q:"What problem does the displacement current solve?",a:"It keeps Ampère's law consistent when current flows into a capacitor, where no charge crosses the gap."},{q:"What is the deep consequence of adding the displacement current?",a:"A changing E makes B, as a changing B makes E: together they allow self-sustaining electromagnetic waves (light)."},{q:"Which Maxwell equation says there are no magnetic monopoles?",a:"Gauss's law for magnetism: ∮B·dA = 0."}],
mcq:[{q:"Displacement current is caused by…",o:["moving charges","a changing electric field","a magnet","resistance"],a:1,s:"i_D = ε₀ dΦ_E/dt."},{q:"How many Maxwell's equations are there (in the usual form)?",o:["2","3","4","6"],a:2,s:"Four."},{q:"In a charging capacitor, i_D between the plates is…",o:["zero","equal to the wire current","larger","smaller"],a:1,s:"Exactly equal."}]}
]};
})();
