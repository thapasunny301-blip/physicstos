/* Physicstos · Chapter 25 · Current, Resistance and EMF. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[25]={
intro:R`Flip a switch and a light comes on instantly, yet the electrons in the wire crawl along slower than a snail. This chapter explains what an electric current really is, why wires resist it, what a battery actually does, and how electrical energy turns into light and heat.`,
topics:[

{title:"Electric current",
notes:R`<p>An <b>electric current</b> is a flow of charge. Its size is the charge passing through a cross-section per second:</p>
\[I = \frac{dQ}{dt}\]
<ul><li>Unit: the <b>ampere</b> (A) = 1 C/s.</li><li>By convention the current direction is the way <b>positive</b> charge would flow. In metal wires the moving charges are electrons, which drift the <b>opposite</b> way.</li><li>Without a field, free electrons zoom around randomly at about 10⁶ m/s but go nowhere on average. A field adds a tiny average <b>drift velocity</b> \(v_d\), typically less than a millimetre per second.</li><li>The light comes on instantly because the <b>field</b> travels along the wire at nearly the speed of light, starting all the electrons drifting at once.</li></ul>
<p><b>Current density</b> \(\vec J\) is current per unit area: \(J = I/A = nqv_d\).</p>`,
keys:[{t:"Current",f:R`I = \frac{dQ}{dt} = nqv_dA`},{t:"Current density",f:R`\vec J = nq\vec v_d`}],
deriv:[{h:"Deriving I = nqv_dA",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A section of wire with cross-sectional area A. Charges drift at speed v_d; in time dt, all charges within length v_d dt of the cross-section pass through it">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<rect x="40" y="60" width="440" height="100" rx="10" fill="none" stroke="currentColor" stroke-width="3"/>
<rect x="260" y="63" width="110" height="94" fill="#0f9d8a" opacity=".2"/>
<ellipse cx="370" cy="110" rx="14" ry="50" fill="#2448d8" opacity=".3" stroke="#2448d8" stroke-width="2"/>
${[[80,90],[120,130],[170,100],[210,140],[280,85],[300,130],[340,100],[330,145],[410,90],[440,130]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#ff5a36"/><line x1="${x+8}" y1="${y}" x2="${x+22}" y2="${y}" stroke="#ff5a36" stroke-width="2"/>`).join('')}
<g stroke="currentColor" stroke-width="2" fill="none"><line x1="260" y1="182" x2="370" y2="182"/><path d="M266 177 L260 182 L266 187 M364 177 L370 182 L364 187"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="290" y="204" fill="currentColor">v_d dt</text><text x="380" y="50" fill="#2448d8">area A</text><text x="60" y="44" fill="#ff5a36">charges q, n per m³, drifting at v_d →</text></g></svg>`,
cap:"Every charge in the shaded slice crosses the blue surface within time dt.",
given:[R`\(n\) moving charges per cubic metre, each with charge \(q\), drifting at speed \(v_d\).`,R`Wire cross-section \(A\).`],
s:[R`<b>Who crosses in time dt?</b> Each charge moves \(v_d\,dt\). All the charges within that distance behind the surface get through.`,R`<b>Volume of that slice.</b> \(A\,v_d\,dt\).`,R`<b>Number of charges in it.</b> \(nAv_d\,dt\).`,R`<b>Charge that crosses.</b> \(dQ = q\,nAv_d\,dt\).`,R`<b>Current.</b>\[I = \frac{dQ}{dt} = nqv_dA\]`],
result:R`I = nqv_dA`,rnote:"Because n is enormous in metals (about 10²⁹ per m³), a large current needs only a very small drift speed."}],
anim:"circuit",
hist:R`The ampere is named after <b>André-Marie Ampère</b> (1775–1836), who studied the forces between currents in <b>1820</b>. Since <b>2019</b> it has been defined by fixing the value of the elementary charge e.`,
worked:[{q:"A copper wire of cross-section 1.0 mm² carries 2.0 A. Copper has n = 8.5 × 10²⁸ free electrons per m³. Find the drift speed.",s:[R`\(v_d = \dfrac{I}{nqA} = \dfrac{2.0}{(8.5\times10^{28})(1.602\times10^{-19})(1.0\times10^{-6})}\).`,R`\(v_d = 1.5\times10^{-4}\ \text{m/s}\): about half a metre per hour.`]},
{q:"A phone battery delivers 0.50 A for one hour. How many electrons pass through it?",s:[R`\(Q = It = (0.50)(3600) = 1800\ \text{C}\).`,R`\(N = Q/e = 1800/1.602\times10^{-19} = 1.1\times10^{22}\) electrons.`]}],
short:[{q:"If electrons drift so slowly, why does a lamp light at once?",a:"The electric field travels along the wire almost at the speed of light and sets all the electrons (already present everywhere in the wire) drifting at once."},{q:"Which way do electrons move compared with the conventional current?",a:"Opposite."},{q:"What is current density?",a:"Current per unit cross-sectional area, J = I/A = nqv_d."}],
mcq:[{q:"1 ampere is…",o:["1 C·s","1 C/s","1 J/C","1 V/Ω·s"],a:1,s:"Charge per second."},{q:"A typical drift speed in a household wire is about…",o:["10⁸ m/s","10⁶ m/s","1 m/s","10⁻⁴ m/s"],a:3,s:"Fractions of a millimetre per second."},{q:"Doubling the current in the same wire doubles…",o:["n","q","v_d","A"],a:2,s:"I = nqv_dA."}]},

{title:"Resistivity",
notes:R`<p>How easily does a material carry current? In many materials the current density is proportional to the field pushing the charges:</p>
\[\rho = \frac{E}{J}\]
<p>\(\rho\) is the <b>resistivity</b> (unit Ω·m). Its inverse \(\sigma = 1/\rho\) is the <b>conductivity</b>.</p>
<ul><li>Good conductors: silver 1.47 × 10⁻⁸, copper 1.72 × 10⁻⁸ Ω·m.</li><li>Semiconductors: silicon about 2300 Ω·m.</li><li>Insulators: glass 10¹⁰–10¹⁴, rubber about 10¹³ Ω·m.</li></ul>
<p>Metals' resistivity <b>rises</b> with temperature (hotter atoms vibrate more and get in the electrons' way). Approximately \(\rho(T) = \rho_0[1 + \alpha(T - T_0)]\), with \(\alpha\) the <b>temperature coefficient</b>. Semiconductors do the opposite: hotter means more free charges, so lower resistivity. Some materials become <b>superconductors</b> at low temperature, with exactly zero resistivity.</p>`,
keys:[{t:"Resistivity",f:R`\rho = \frac{E}{J}, \qquad \sigma = \frac1\rho`},{t:"Temperature dependence (metals)",f:R`\rho(T) = \rho_0\left[1 + \alpha(T - T_0)\right]`}],
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="Resistivity against temperature: rising for a metal, falling for a semiconductor, and dropping suddenly to zero for a superconductor at its critical temperature">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
${[0,1,2].map(i=>{const x0=30+i*165;return `<g stroke="currentColor" stroke-width="1.5" opacity=".5"><line x1="${x0}" y1="170" x2="${x0+140}" y2="170"/><line x1="${x0}" y1="170" x2="${x0}" y2="40"/></g>`}).join('')}
<path d="M30 140 Q60 138 90 120 T170 60" fill="none" stroke="#ff5a36" stroke-width="3.5"/>
<path d="M195 50 Q220 120 260 145 T335 160" fill="none" stroke="#2448d8" stroke-width="3.5"/>
<path d="M360 168 L400 168 L400 120 Q440 110 500 90" fill="none" stroke="#7b2ff2" stroke-width="3.5"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700" text-anchor="middle"><text x="100" y="196" fill="#ff5a36">metal</text><text x="265" y="196" fill="#2448d8">semiconductor</text><text x="430" y="196" fill="#7b2ff2">superconductor</text><text x="400" y="186" fill="currentColor" font-size="11">T_c</text><text x="40" y="34" fill="currentColor">ρ</text></g></svg>`,
cap:"Temperature makes metals worse conductors, semiconductors better ones, and superconductors perfect below T_c.",
hist:R`<b>Heike Kamerlingh Onnes</b> (1853–1926) discovered superconductivity in mercury cooled to 4.2 K in <b>1911</b> (Nobel Prize 1913). High-temperature superconductors (above 77 K) were found by <b>Bednorz</b> and <b>Müller</b> in <b>1986</b>.`,
worked:[{q:"A copper wire carries current density 2.0 × 10⁶ A/m². What field is needed inside it?",s:[R`\(E = \rho J = (1.72\times10^{-8})(2.0\times10^6) = 0.034\ \text{V/m}\). A very small field drives a sizeable current.`]},
{q:"A copper wire (α = 3.93 × 10⁻³ K⁻¹) has resistance 0.86 Ω at 20 °C. Find its resistance at 80 °C.",s:[R`\(R = R_0[1 + \alpha\Delta T] = 0.86[1 + (3.93\times10^{-3})(60)] = 0.86(1.236)\).`,R`\(R = 1.06\ \Omega\), about 24% more.`]}],
short:[{q:"Why does the resistivity of a metal increase with temperature?",a:"The atoms vibrate more strongly and scatter the drifting electrons more often."},{q:"What is a superconductor?",a:"A material whose resistivity drops to exactly zero below a critical temperature."}],
mcq:[{q:"Which has the lowest resistivity?",o:["silver","silicon","glass","rubber"],a:0,s:"Silver is the best conductor."},{q:"The unit of resistivity is…",o:["Ω","Ω/m","Ω·m","S"],a:2,s:"ρ = RA/L."},{q:"Heating a semiconductor usually makes its resistivity…",o:["rise","fall","zero","unchanged"],a:1,s:"More charge carriers are freed."}]},

{title:"Resistance and Ohm's law",
notes:R`<p>For a whole conductor (a wire, a component) we use <b>resistance</b>, the voltage needed per ampere of current:</p>
\[R = \frac{V}{I}\]
<ul><li>Unit: the <b>ohm</b> (Ω) = 1 V/A.</li><li>For a uniform wire of length \(L\) and cross-section \(A\): \(R = \rho L/A\). Longer and thinner wires resist more.</li><li><b>Ohm's law</b>: for many materials (metals at fixed temperature), \(R\) stays constant whatever the voltage, so \(V = IR\) with \(I\) proportional to \(V\). These are <b>ohmic</b> conductors.</li><li>Many devices are <b>non-ohmic</b>: a diode lets current through easily one way and hardly at all the other; a light bulb's resistance rises as its filament heats.</li></ul>
<div class="note">Ohm's law is not a law of nature like Newton's laws; it is a useful description of how certain materials behave.</div>`,
keys:[{t:"Resistance and Ohm's law",f:R`V = IR`},{t:"Resistance of a wire",f:R`R = \frac{\rho L}{A}`}],
deriv:[{h:"Deriving R = ρL/A",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="A uniform wire of length L and cross-section A with potential difference V across it and current I through it">
<rect width="520" height="200" rx="14" fill="var(--soft)"/>
<rect x="90" y="70" width="340" height="60" rx="8" fill="#e8590c" opacity=".6"/>
<ellipse cx="430" cy="100" rx="12" ry="30" fill="#e8590c"/>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="40" y1="100" x2="82" y2="100"/><path d="M78 94 L88 100 L78 106z"/><line x1="444" y1="100" x2="480" y2="100"/><path d="M476 94 L486 100 L476 106z"/></g>
<g stroke="currentColor" stroke-width="2" fill="none"><line x1="90" y1="154" x2="430" y2="154"/><path d="M96 149 L90 154 L96 159 M424 149 L430 154 L424 159"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="44" y="90" fill="#ff5a36">I</text><text x="250" y="176" fill="currentColor">L</text><text x="440" y="60" fill="currentColor">area A</text><text x="70" y="60" fill="#2448d8">V_a</text><text x="410" y="190" fill="#2448d8">V_b</text><text x="210" y="106" fill="#fff">E = V/L inside</text></g></svg>`,
cap:"A steady voltage V across a uniform wire makes a uniform field V/L inside it.",
given:[R`\(\rho = E/J\).`,R`Uniform wire: \(E = V/L\) and \(J = I/A\).`],
s:[R`<b>Write ρ with whole-wire quantities.</b>\[\rho = \frac{E}{J} = \frac{V/L}{I/A} = \frac{VA}{IL}\]`,R`<b>Rearrange for V/I.</b>\[\frac VI = \frac{\rho L}{A}\]`,R`<b>Recognise V/I as R.</b>\[R = \frac{\rho L}{A}\]`],
result:R`R = \frac{\rho L}{A}`,rnote:"Double the length: double R. Double the area: half R. Thick, short copper wires have tiny resistance."}],
hist:R`<b>Georg Simon Ohm</b> (1789–1854) published his law in <b>1827</b> after careful experiments with wires of different lengths. His work was at first dismissed; the unit of resistance was named after him in <b>1881</b>.`,
worked:[{q:"Find the resistance of 50 m of copper wire with cross-section 1.0 mm².",s:[R`\(R = \dfrac{\rho L}{A} = \dfrac{(1.72\times10^{-8})(50)}{1.0\times10^{-6}} = 0.86\ \Omega\).`]},
{q:"A 9.6 Ω heater is plugged into 120 V. Find the current.",s:[R`\(I = V/R = 120/9.6 = 12.5\ \text{A}\).`]},
{q:"A wire is stretched to twice its length (volume unchanged). How does its resistance change?",s:[R`Length doubles; to keep volume the same, area halves.`,R`\(R = \rho L/A\) becomes \(\rho(2L)/(A/2) = 4R\). Four times as large.`]}],
short:[{q:"What makes a conductor ohmic?",a:"Its resistance stays constant as the voltage changes, so I is proportional to V."},{q:"Why does a bulb's filament not obey Ohm's law?",a:"It heats up as current increases, and its resistance rises with temperature."},{q:"Why are long-distance power cables thick?",a:"Larger cross-section means lower resistance, so less energy is wasted as heat."}],
mcq:[{q:"A 4 Ω resistor has 2 A through it. V = …",o:["0.5 V","2 V","6 V","8 V"],a:3,s:"V = IR."},{q:"Doubling a wire's diameter makes R…",o:["½","¼","2×","4×"],a:1,s:"Area quadruples."},{q:"1 ohm equals…",o:["1 A/V","1 V/A","1 V·A","1 C/s"],a:1,s:"R = V/I."}]},

{title:"Electromotive force and circuits",
notes:R`<p>A steady current needs a <b>complete loop</b> (a circuit) and something that keeps pushing charges around it. Resistors only let charges lose energy; a <b>source of emf</b> (battery, generator, solar cell) gives energy back, lifting charges from low to high potential, like a pump lifting water to the top of a hill.</p>
<ul><li>The <b>emf</b> \(\mathcal E\) is the energy given to each coulomb: unit volt. (Despite the name, it is not a force.)</li><li>Every real source has some <b>internal resistance</b> \(r\). When current flows, part of the emf is lost inside the source, so the <b>terminal voltage</b> is \(V_{ab} = \mathcal E - Ir\).</li><li>Connected to an external resistor \(R\): \(I = \dfrac{\mathcal E}{R + r}\).</li></ul>
<p>Going around a circuit, the potential rises across the source and drops across every resistance, and the total change round the loop is zero.</p>`,
keys:[{t:"Terminal voltage",f:R`V_{ab} = \mathcal E - Ir`},{t:"Simple circuit",f:R`I = \frac{\mathcal E}{R + r}`}],
deriv:[{h:"Current in a simple circuit",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="A battery with emf epsilon and internal resistance r connected to an external resistor R. The potential rises by epsilon in the battery and drops by I r inside it and I R in the external resistor">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<path d="M120 60 H400 V180 H120 Z" fill="none" stroke="currentColor" stroke-width="3"/>
<rect x="100" y="90" width="40" height="70" fill="var(--soft)"/>
<line x1="104" y1="104" x2="136" y2="104" stroke="currentColor" stroke-width="4"/><line x1="112" y1="114" x2="128" y2="114" stroke="currentColor" stroke-width="4"/>
<path d="M120 124 l-8 4 l16 6 l-16 6 l16 6 l-8 4" fill="none" stroke="#ff5a36" stroke-width="3"/>
<rect x="380" y="90" width="40" height="70" fill="var(--soft)"/>
<path d="M400 90 l-10 6 l20 8 l-20 8 l20 8 l-20 8 l20 8 l-20 8 l10 6" fill="none" stroke="#2448d8" stroke-width="3"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="220" y1="60" x2="300" y2="60"/><path d="M296 54 L306 60 L296 66z"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="30" y="110" fill="currentColor">ℰ</text><text x="30" y="144" fill="#ff5a36">r</text><text x="430" y="130" fill="#2448d8">R</text><text x="250" y="50" fill="#0f9d8a">I</text><text x="146" y="80" fill="currentColor" font-size="12">a (+)</text><text x="146" y="176" fill="currentColor" font-size="12">b (−)</text><text x="160" y="220" fill="currentColor">gain ℰ, lose Ir and IR</text></g></svg>`,
cap:"Around the loop: the battery adds ℰ; its own resistance r and the load R each take some away.",
given:[R`Energy given per coulomb by the source: \(\mathcal E\).`,R`Energy lost per coulomb in a resistance: \(IR\) (Ohm's law).`,R`Going all the way around a loop, the potential returns to where it started.`],
s:[R`<b>Walk around the loop</b> in the direction of the current, starting at b.`,R`<b>Through the battery:</b> rise \(\mathcal E\), then drop \(Ir\) across the internal resistance.`,R`<b>Through the external resistor:</b> drop \(IR\).`,R`<b>Total change is zero.</b>\[\mathcal E - Ir - IR = 0\]`,R`<b>Solve for I.</b>\[I = \frac{\mathcal E}{R + r}\] and the terminal voltage is \(V_{ab} = IR = \mathcal E - Ir\).`],
result:R`I = \frac{\mathcal E}{R + r}, \qquad V_{ab} = \mathcal E - Ir`,rnote:"With no current (open circuit), V_ab = ℰ. A short circuit (R = 0) gives the largest current, ℰ/r, and can make a battery dangerously hot."}],
hist:R`<b>Alessandro Volta</b> stacked zinc and copper discs separated by brine-soaked cloth to make the first battery in <b>1800</b>. The term "electromotive force" comes from his time, before energy was understood.`,
worked:[{q:"A battery with ℰ = 12 V and r = 2.0 Ω is connected to a 4.0 Ω resistor. Find the current and terminal voltage.",s:[R`\(I = \dfrac{\mathcal E}{R + r} = \dfrac{12}{6.0} = 2.0\ \text{A}\).`,R`\(V_{ab} = \mathcal E - Ir = 12 - (2.0)(2.0) = 8.0\ \text{V}\) (also \(IR = 8.0\) V ✓).`]},
{q:"A car battery reads 12.6 V with nothing connected and 10.2 V while the starter draws 120 A. Find its internal resistance.",s:[R`\(Ir = \mathcal E - V_{ab} = 12.6 - 10.2 = 2.4\ \text{V}\).`,R`\(r = 2.4/120 = 0.020\ \Omega\).`]}],
short:[{q:"Why is emf not really a force?",a:"It is energy per unit charge (volts), not a push measured in newtons."},{q:"Why does a battery's terminal voltage drop when it supplies a large current?",a:"Part of the emf is used up driving current through its own internal resistance: V = ℰ − Ir."},{q:"What does a voltmeter read across a battery with no current flowing?",a:"The emf ℰ."}],
mcq:[{q:"ℰ = 9 V, r = 1 Ω, R = 8 Ω. I = …",o:["1 A","9 A","1.125 A","0.9 A"],a:0,s:"9/(8 + 1)."},{q:"For that circuit, the terminal voltage is…",o:["9 V","8 V","1 V","0 V"],a:1,s:"9 − 1 × 1."},{q:"A short circuit current equals…",o:["ℰ/R","ℰ/r","0","ℰr"],a:1,s:"R = 0."}]},

{title:"Energy and power in circuits",
notes:R`<p>As charge \(Q\) moves through a potential difference \(V\), its energy changes by \(QV\). Per second, that is the <b>power</b>:</p>
\[P = VI\]
<ul><li>In a resistor the energy becomes heat (and light, in a bulb): \(P = I^2R = V^2/R\). This is <b>Joule heating</b>.</li><li>A source of emf delivers \(\mathcal E I\); it loses \(I^2r\) inside itself, so it gives \(\mathcal EI - I^2r\) to the outside circuit.</li><li>Electricity companies charge for <b>energy</b>, in <b>kilowatt-hours</b>: 1 kWh = 3.6 × 10⁶ J.</li></ul>`,
keys:[{t:"Power",f:R`P = VI = I^2R = \frac{V^2}{R}`},{t:"Power output of a source",f:R`P = \mathcal EI - I^2r`}],
deriv:[{h:"Deriving P = VI and P = I²R",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="A charge dQ moves through a resistor from high potential V_a to low potential V_b, losing energy dQ times V, which becomes heat">
<rect width="520" height="200" rx="14" fill="var(--soft)"/>
<line x1="40" y1="100" x2="160" y2="100" stroke="currentColor" stroke-width="3"/><line x1="360" y1="100" x2="480" y2="100" stroke="currentColor" stroke-width="3"/>
<path d="M160 100 l15 -22 l30 44 l30 -44 l30 44 l30 -44 l30 44 l15 -22" fill="none" stroke="#2448d8" stroke-width="4"/>
<circle cx="100" cy="100" r="9" fill="#ff5a36"/>
<path d="M230 40 q10 -14 0 -26 M260 40 q10 -14 0 -26 M290 40 q10 -14 0 -26" fill="none" stroke="#e8590c" stroke-width="3"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="80" y="80" fill="#ff5a36">dQ</text><text x="40" y="140" fill="currentColor">V_a (high)</text><text x="400" y="140" fill="currentColor">V_b (low)</text><text x="200" y="160" fill="#2448d8">R, current I</text><text x="320" y="30" fill="#e8590c">heat: dQ·V</text></g></svg>`,
cap:"Each bit of charge loses energy V per coulomb going through the resistor; that energy becomes heat.",
given:[R`Energy change of charge \(dQ\) across potential difference \(V\): \(dW = V\,dQ\).`,R`\(I = dQ/dt\) and \(V = IR\).`],
s:[R`<b>Energy per small time.</b> In time \(dt\), charge \(dQ = I\,dt\) passes, giving up \(dW = V\,I\,dt\).`,R`<b>Power is energy per time.</b>\[P = \frac{dW}{dt} = VI\]`,R`<b>For a resistor, use V = IR.</b> \(P = (IR)I = I^2R\).`,R`<b>Or use I = V/R.</b> \(P = V\cdot\dfrac VR = \dfrac{V^2}{R}\).`],
result:R`P = VI = I^2R = \frac{V^2}{R}`,rnote:"P = VI works for any circuit element; I²R and V²/R are only for resistors."}],
hist:R`<b>James Prescott Joule</b> found in <b>1841</b> that the heat produced by a current is proportional to I²R. The <b>watt</b> honours <b>James Watt</b>; it was adopted as an electrical unit in <b>1882</b>.`,
worked:[{q:"For the circuit in topic 25.4 (ℰ = 12 V, r = 2.0 Ω, R = 4.0 Ω, I = 2.0 A), find the power delivered by the battery's emf, wasted inside it, and used by R.",s:[R`Emf supplies \(\mathcal EI = (12)(2.0) = 24\ \text{W}\).`,R`Lost inside: \(I^2r = (2.0)^2(2.0) = 8.0\ \text{W}\).`,R`Used by R: \(I^2R = (2.0)^2(4.0) = 16\ \text{W}\). Check: 24 = 8 + 16 ✓.`]},
{q:"A 1500 W heater runs for 3.0 hours a day for 30 days at $0.15 per kWh. What does it cost?",s:[R`Energy: \(1.5\ \text{kW}\times90\ \text{h} = 135\ \text{kWh}\).`,R`Cost: \(135\times0.15 = \$20.25\).`]},
{q:"Show that a battery delivers the most power to R when R = r.",s:[R`\(P = I^2R = \dfrac{\mathcal E^2R}{(R+r)^2}\).`,R`Set \(dP/dR = 0\): \(\mathcal E^2\dfrac{(R+r)^2 - 2R(R+r)}{(R+r)^4} = 0\), so \(R + r = 2R\), i.e. \(R = r\).`,R`Then \(P_{\max} = \mathcal E^2/4r\). (This is called impedance matching.)`]}],
short:[{q:"Which formula for power works for any device, and which only for resistors?",a:"P = VI works for any device; I²R and V²/R only for resistors."},{q:"Why do power companies send electricity at very high voltage?",a:"For a given power P = VI, higher V means smaller I, so the I²R losses in the cables are much smaller."},{q:"What does a kilowatt-hour measure?",a:"Energy: the energy used by 1 kW for one hour, 3.6 × 10⁶ J."}],
mcq:[{q:"A 60 W bulb on 120 V draws…",o:["0.5 A","2 A","7200 A","60 A"],a:0,s:"I = P/V."},{q:"Doubling the current through a resistor makes the power…",o:["double","quadruple","halve","unchanged"],a:1,s:"P = I²R."},{q:"1 kWh equals…",o:["1000 J","3600 J","3.6 × 10⁶ J","1 W"],a:2,s:"1000 W × 3600 s."}]}
]};
})();
