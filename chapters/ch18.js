/* Physicstos · Chapter 18 · Gases and Thermal Properties of Matter. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[18]={
intro:R`A balloon swells in the sun, a car tyre's pressure rises after a long drive, and the air in a room weighs more than you might think. Here we connect the big, measurable properties of a gas (pressure, volume, temperature) to the tiny molecules rushing around inside it.`,
topics:[

{title:"Equations of state",
notes:R`<p>The condition of a sample of material is described by a few big-scale quantities called <b>state variables</b>: pressure \(p\), volume \(V\), temperature \(T\) and amount of substance (mass \(m\) or number of moles \(n\)).</p>
<p>These are not independent. An <b>equation of state</b> is a rule that links them; fix some of them and the rest are decided. For most solids and liquids the rule is complicated, but for gases at low density it is wonderfully simple (next topic).</p>
<ul><li>One <b>mole</b> is \(N_A = 6.022\times10^{23}\) particles (Avogadro's number).</li><li>The <b>molar mass</b> \(M\) is the mass of one mole: \(m = nM\). For N₂, \(M = 28.0\) g/mol = 0.0280 kg/mol.</li></ul>
<div class="note">Atmospheric pressure is about 1.013 × 10⁵ Pa = 1 atm. Gauge pressure (what a tyre gauge reads) is the pressure above atmospheric: absolute = gauge + 1 atm.</div>`,
keys:[{t:"Moles, mass and molecules",f:R`m_{\text{total}} = nM, \qquad N = nN_A`}],
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="A gas in a cylinder with a piston, labelled with its state variables pressure, volume, temperature and number of moles">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
<rect x="60" y="40" width="240" height="140" fill="none" stroke="currentColor" stroke-width="4"/>
<rect x="250" y="44" width="16" height="132" fill="#2448d8"/><rect x="266" y="104" width="100" height="12" fill="#2448d8"/>
${[[90,70],[140,100],[110,150],[200,80],[180,140],[220,120],[130,60],[160,160],[100,110],[230,160]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#ff5a36"/>`).join('')}
<g font-family="Inter,sans-serif" font-size="15" font-weight="700"><text x="380" y="70" fill="currentColor">p (pressure)</text><text x="380" y="96" fill="currentColor">V (volume)</text><text x="380" y="122" fill="currentColor">T (temperature)</text><text x="380" y="148" fill="currentColor">n (moles)</text><text x="60" y="200" fill="currentColor" font-size="13">fix some, and the others are set</text></g></svg>`,
cap:"Four state variables describe the gas. An equation of state links them.",
hist:R`<b>Amedeo Avogadro</b> (1776–1856) proposed in <b>1811</b> that equal volumes of gases at the same temperature and pressure hold equal numbers of molecules. The number named after him was first estimated by <b>Josef Loschmidt</b> in <b>1865</b>.`,
worked:[{q:"How many moles and molecules are in 1.00 kg of nitrogen gas (M = 0.0280 kg/mol)?",s:[R`\(n = m/M = 1.00/0.0280 = 35.7\ \text{mol}\).`,R`\(N = nN_A = (35.7)(6.022\times10^{23}) = 2.15\times10^{25}\) molecules.`]}],
short:[{q:"What is an equation of state?",a:"A relation linking the state variables (p, V, T, n) of a material."},{q:"What is the difference between gauge and absolute pressure?",a:"Gauge pressure is measured above atmospheric pressure; absolute = gauge + atmospheric."}],
mcq:[{q:"One mole contains…",o:["6.022 × 10²³ particles","1000 particles","22.4 particles","depends on the gas"],a:0,s:"Avogadro's number."},{q:"The molar mass of a gas is 0.032 kg/mol. 0.64 kg of it is…",o:["2 mol","20 mol","0.02 mol","200 mol"],a:1,s:"n = 0.64/0.032 = 20."},{q:"A tyre gauge reads 2.0 × 10⁵ Pa. The absolute pressure is about…",o:["1.0 × 10⁵ Pa","2.0 × 10⁵ Pa","3.0 × 10⁵ Pa","0.99 × 10⁵ Pa"],a:2,s:"Add one atmosphere."}]},

{title:"The ideal gas law",
notes:R`<p>Experiments on gases at low density found three simple rules:</p>
<ul><li><b>Boyle's law</b>: at fixed \(T\), \(p \propto 1/V\).</li><li><b>Charles's law</b>: at fixed \(p\), \(V \propto T\).</li><li><b>Gay-Lussac's law</b>: at fixed \(V\), \(p \propto T\).</li></ul>
<p>All three, together with Avogadro's idea that \(V \propto n\), combine into one equation, the <b>ideal gas law</b>:</p>
\[pV = nRT\]
<p>Here \(R = 8.314\) J/(mol·K) is the <b>gas constant</b>, and \(T\) is in <b>kelvin</b>. Per molecule, \(pV = NkT\), with <b>Boltzmann's constant</b> \(k = R/N_A = 1.381\times10^{-23}\) J/K.</p>
<p>A gas that obeys this exactly is an <b>ideal gas</b>: its molecules take up no room and don't attract each other. Real gases behave this way well when the pressure is low and the temperature is high. At high density, the <b>van der Waals equation</b> \(\left(p + \dfrac{an^2}{V^2}\right)(V - nb) = nRT\) adds corrections for molecular attraction (\(a\)) and molecular size (\(b\)).</p>`,
keys:[{t:"Ideal gas law",f:R`pV = nRT = NkT`},{t:"Fixed amount of gas, two states",f:R`\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}`},{t:"Density of an ideal gas",f:R`\rho = \frac{pM}{RT}`}],
deriv:[{h:"From the ideal gas law to density and to the two-state rule",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="One gas sample shown in state 1 and state 2 with different pressure, volume and temperature; p V over T is the same in both">
<rect width="520" height="200" rx="14" fill="var(--soft)"/>
<rect x="50" y="50" width="150" height="100" fill="#2448d8" opacity=".25" stroke="#2448d8" stroke-width="3"/>
<rect x="320" y="70" width="110" height="80" fill="#ff5a36" opacity=".25" stroke="#ff5a36" stroke-width="3"/>
<g stroke="currentColor" stroke-width="3" fill="currentColor"><line x1="215" y1="100" x2="300" y2="100"/><path d="M296 94 L306 100 L296 106z"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="70" y="40" fill="#2448d8">state 1: p₁, V₁, T₁</text><text x="310" y="60" fill="#ff5a36">state 2: p₂, V₂, T₂</text><text x="150" y="185" fill="currentColor">same n, so pV/T = nR in both</text></g></svg>`,
cap:"When no gas leaks in or out, pV/T keeps the same value.",
given:[R`\(pV = nRT\).`,R`Total mass \(m = nM\) and density \(\rho = m/V\).`],
s:[R`<b>Two states of the same gas.</b> Rearrange: \(\dfrac{pV}{T} = nR\). If \(n\) does not change, the right side is constant.`,R`<b>So</b>\[\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}\] Each of Boyle's, Charles's and Gay-Lussac's laws is this rule with one variable held fixed.`,R`<b>Now density.</b> Replace \(n\) by \(m/M\): \(pV = \dfrac{m}{M}RT\).`,R`<b>Divide by V.</b> \(p = \dfrac{m}{V}\dfrac{RT}{M} = \rho\dfrac{RT}{M}\).`,R`<b>Solve for ρ.</b>\[\rho = \frac{pM}{RT}\]`],
result:R`\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}, \qquad \rho = \frac{pM}{RT}`,rnote:"Hot air is less dense than cool air at the same pressure, which is why hot-air balloons float."}],
anim:"gas",
hist:R`<b>Robert Boyle</b> published his pressure–volume law in <b>1662</b>. <b>Jacques Charles</b> (1746–1823) found the volume–temperature law around <b>1787</b>, and <b>Joseph Louis Gay-Lussac</b> (1778–1850) published it in <b>1802</b>. <b>Émile Clapeyron</b> (1799–1864) combined them into the ideal gas law in <b>1834</b>. <b>Johannes van der Waals</b> (1837–1923) gave his corrected equation in <b>1873</b> (Nobel Prize 1910).`,
worked:[{q:"What volume does 1.00 mol of ideal gas take up at 0 °C and 1 atm?",s:[R`\(V = \dfrac{nRT}{p} = \dfrac{(1.00)(8.314)(273.15)}{1.013\times10^5}\).`,R`\(V = 0.0224\ \text{m}^3 = 22.4\ \text{L}\), the same for every ideal gas.`]},
{q:"A car tyre has gauge pressure 2.20 × 10⁵ Pa at 20 °C. After driving, the air inside is at 45 °C. Assuming the volume is unchanged, what is the new gauge pressure?",s:[R`Use absolute pressure: \(p_1 = 2.20\times10^5 + 1.013\times10^5 = 3.21\times10^5\ \text{Pa}\).`,R`Fixed V: \(p_2 = p_1\dfrac{T_2}{T_1} = (3.21\times10^5)\dfrac{318.15}{293.15} = 3.49\times10^5\ \text{Pa}\).`,R`Gauge: \(3.49\times10^5 - 1.01\times10^5 = 2.47\times10^5\ \text{Pa}\), about 12% higher.`]},
{q:"Find the density of air (M = 0.0288 kg/mol) at 1 atm and 20 °C, and the number of molecules per cubic metre.",s:[R`\(\rho = \dfrac{pM}{RT} = \dfrac{(1.013\times10^5)(0.0288)}{(8.314)(293.15)} = 1.20\ \text{kg/m}^3\).`,R`\(\dfrac{N}{V} = \dfrac{p}{kT} = \dfrac{1.013\times10^5}{(1.381\times10^{-23})(293.15)} = 2.50\times10^{25}\ \text{m}^{-3}\).`]}],
short:[{q:"Why must T be in kelvin in pV = nRT?",a:"The law says p and V are proportional to T, which only works if T is measured from absolute zero."},{q:"When does a real gas behave like an ideal gas?",a:"At low density: low pressure and high temperature, where molecules are far apart and rarely interact."},{q:"What do the a and b in the van der Waals equation account for?",a:"a: attraction between molecules (which lowers the pressure). b: the volume taken up by the molecules themselves."}],
mcq:[{q:"At constant temperature, halving the volume of a gas makes its pressure…",o:["halve","stay the same","double","quadruple"],a:2,s:"Boyle's law: p ∝ 1/V."},{q:"Boltzmann's constant k equals…",o:["R × N_A","R / N_A","N_A / R","pV/T"],a:1,s:"k = R/N_A."},{q:"At constant pressure, a gas is heated from 300 K to 600 K. Its volume…",o:["halves","doubles","stays the same","quadruples"],a:1,s:"Charles's law: V ∝ T."}]},

{title:"Kinetic theory of gases",
notes:R`<p>Why does a gas push on its container? <b>Kinetic theory</b> pictures a gas as a huge number of tiny molecules flying in straight lines and bouncing off the walls. Each bounce gives the wall a small push; billions of bounces each second add up to a steady pressure.</p>
<p>Assumptions of the simple model:</p>
<ul><li>A very large number of identical molecules, each tiny compared with the gaps between them.</li><li>They move randomly and obey Newton's laws.</li><li>Collisions with walls and each other are perfectly elastic; between collisions there are no forces.</li></ul>
<p>The big result: <b>temperature measures the average kinetic energy of the molecules</b>.</p>
\[K_{\text{avg}} = \tfrac12 m\left(v^2\right)_{\text{avg}} = \tfrac32 kT\]`,
keys:[{t:"Pressure from molecules",f:R`pV = \tfrac13 Nm\left(v^2\right)_{\text{avg}}`},{t:"Average translational kinetic energy",f:R`K_{\text{avg}} = \tfrac32 kT, \qquad K_{\text{total}} = \tfrac32 nRT`}],
deriv:[{h:"Deriving the pressure of a gas from bouncing molecules",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="A molecule hits a wall at speed v_x and bounces back at minus v_x. Molecules within distance v_x dt of the wall, moving toward it, hit it during time dt">
<rect width="520" height="230" rx="14" fill="var(--soft)"/>
<rect x="420" y="30" width="16" height="170" fill="currentColor"/>
<rect x="320" y="30" width="100" height="170" fill="#2448d8" opacity=".15"/>
<circle cx="380" cy="80" r="9" fill="#ff5a36"/>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="300" y1="80" x2="366" y2="80"/><path d="M362 74 L372 80 L362 86z"/><line x1="400" y1="130" x2="330" y2="130"/><path d="M334 124 L324 130 L334 136z"/></g>
<circle cx="408" cy="130" r="9" fill="#ff5a36" opacity=".55"/>
<g stroke="currentColor" stroke-width="2" fill="none"><line x1="320" y1="214" x2="420" y2="214"/><path d="M326 209 L320 214 L326 219 M414 209 L420 214 L414 219"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="230" y="76" fill="#ff5a36">+v_x</text><text x="240" y="135" fill="#ff5a36">−v_x</text><text x="340" y="208" fill="currentColor" font-size="12">v_x dt</text><text x="30" y="40" fill="currentColor">wall area A on the right</text><text x="30" y="170" fill="#2448d8">only molecules in the shaded</text><text x="30" y="188" fill="#2448d8">strip, moving right, hit in dt</text></g></svg>`,
cap:"Each bounce reverses the molecule's x-velocity. Molecules close enough to the wall and heading towards it hit it in a short time dt.",
given:[R`N molecules of mass \(m\) in volume \(V\), moving randomly.`,R`Elastic bounce off a wall of area \(A\): \(v_x \to -v_x\).`,R`Force = rate of change of momentum (Newton's second law).`],
s:[R`<b>Momentum given by one bounce.</b> The molecule's x-momentum changes from \(mv_x\) to \(-mv_x\): a change of \(-2mv_x\). By Newton's third law the wall receives \(+2mv_x\).`,R`<b>How many hit in time dt?</b> A molecule with speed \(v_x\) hits within \(dt\) if it is within distance \(v_x\,dt\) of the wall and moving towards it. The strip has volume \(Av_x\,dt\) and holds \((N/V)Av_x\,dt\) molecules; half of them move towards the wall:\[\text{hits} = \tfrac12\frac{N}{V}Av_x\,dt\]`,R`<b>Total momentum to the wall in dt.</b>\[dP_x = \left(\tfrac12\frac{N}{V}Av_x\,dt\right)(2mv_x) = \frac{NAmv_x^2}{V}\,dt\]`,R`<b>Force and pressure.</b> \(F = dP_x/dt = \dfrac{NAmv_x^2}{V}\), so \(p = \dfrac{F}{A} = \dfrac{Nmv_x^2}{V}\).`,R`<b>Molecules have different speeds.</b> Replace \(v_x^2\) by its average: \(pV = Nm\left(v_x^2\right)_{\text{avg}}\).`,R`<b>No direction is special.</b> \(v^2 = v_x^2 + v_y^2 + v_z^2\) with equal averages, so \(\left(v_x^2\right)_{\text{avg}} = \tfrac13\left(v^2\right)_{\text{avg}}\):\[pV = \tfrac13Nm\left(v^2\right)_{\text{avg}} = \tfrac23N\,K_{\text{avg}}\]`,R`<b>Compare with pV = NkT.</b> \(\tfrac23NK_{\text{avg}} = NkT\), so\[K_{\text{avg}} = \tfrac32kT\]`],
result:R`K_{\text{avg}} = \tfrac12 m\left(v^2\right)_{\text{avg}} = \tfrac32 kT`,rnote:"Temperature is a direct measure of the average kinetic energy of the molecules. It does not depend on what the gas is made of."}],
hist:R`<b>Daniel Bernoulli</b> (1700–1782) first explained gas pressure with moving particles in <b>1738</b>, but was mostly ignored. The theory was rebuilt by <b>Rudolf Clausius</b> (<b>1857</b>), <b>James Clerk Maxwell</b> (<b>1860</b>) and <b>Ludwig Boltzmann</b> (1870s).`,
worked:[{q:"Find the average translational kinetic energy of a gas molecule at 300 K.",s:[R`\(K_{\text{avg}} = \tfrac32kT = \tfrac32(1.381\times10^{-23})(300) = 6.21\times10^{-21}\ \text{J}\).`,R`This is the same for helium, oxygen or any other gas at 300 K.`]},
{q:"What is the total translational kinetic energy of 2.0 mol of gas at 27 °C?",s:[R`\(K_{\text{total}} = \tfrac32nRT = \tfrac32(2.0)(8.314)(300) = 7.5\times10^3\ \text{J}\).`]}],
short:[{q:"Why does a gas exert pressure on its container?",a:"Molecules keep bouncing off the walls, and each bounce transfers momentum. The total rate of momentum transfer per area is the pressure."},{q:"Two different gases are at the same temperature. What is the same about their molecules?",a:"Their average translational kinetic energy, (3/2)kT."},{q:"Why does the factor 1/3 appear in pV = ⅓Nm(v²)avg?",a:"Only the x-part of the motion pushes on a wall facing x, and on average it is one-third of v²."}],
mcq:[{q:"If the kelvin temperature doubles, the molecules' average kinetic energy…",o:["halves","stays the same","doubles","quadruples"],a:2,s:"K_avg ∝ T."},{q:"In a bounce off a wall, a molecule's momentum changes by…",o:["0","mv_x","2mv_x","4mv_x"],a:2,s:"From +mv_x to −mv_x."},{q:"K_avg = (3/2)kT depends on…",o:["the type of gas","the temperature only","the pressure only","the volume"],a:1,s:"Only T."}]},

{title:"Heat capacities",
notes:R`<p>Kinetic theory lets us <b>predict</b> heat capacities. Heat added to a gas at constant volume all goes into the molecules' energy.</p>
<p>The <b>equipartition principle</b>: every independent way a molecule can store energy (a <b>degree of freedom</b>) gets on average \(\tfrac12kT\) per molecule, or \(\tfrac12RT\) per mole.</p>
<ul><li><b>Monatomic gas</b> (He, Ar): 3 directions of motion → \(C_V = \tfrac32R = 12.47\) J/(mol·K).</li><li><b>Diatomic gas</b> (N₂, O₂) near room temperature: 3 directions of motion + 2 ways to rotate → \(C_V = \tfrac52R = 20.8\) J/(mol·K). At very high temperature vibration joins in.</li><li><b>Solids</b>: each atom vibrates in 3 directions, with kinetic and spring energy for each: 6 halves → \(C_V = 3R\). This is the <b>rule of Dulong and Petit</b>.</li></ul>
<div class="note">At low temperatures the measured values fall below these predictions. Rotations and vibrations "freeze out" because quantum mechanics only allows energy in steps: one of the first clues that classical physics was incomplete.</div>`,
keys:[{t:"Molar heat capacity at constant volume",f:R`C_V = \tfrac32R\ \text{(monatomic)}, \quad \tfrac52R\ \text{(diatomic)}, \quad 3R\ \text{(solid)}`},{t:"Heat at constant volume",f:R`Q = nC_V\,\Delta T`}],
deriv:[{h:"Deriving C_V = (3/2)R for a monatomic gas",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="Single atoms move in x, y and z: three degrees of freedom. A diatomic molecule also rotates about two axes: five degrees of freedom">
<rect width="520" height="200" rx="14" fill="var(--soft)"/>
<circle cx="120" cy="100" r="16" fill="#2448d8"/>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="140" y1="100" x2="190" y2="100"/><path d="M186 94 L196 100 L186 106z"/><line x1="120" y1="80" x2="120" y2="36"/><path d="M114 40 L120 30 L126 40z"/><line x1="106" y1="114" x2="74" y2="146"/><path d="M72 138 L68 152 L80 148z"/></g>
<circle cx="350" cy="100" r="14" fill="#0f9d8a"/><circle cx="410" cy="100" r="14" fill="#0f9d8a"/><line x1="364" y1="100" x2="396" y2="100" stroke="#0f9d8a" stroke-width="6"/>
<ellipse cx="380" cy="100" rx="70" ry="22" fill="none" stroke="#7b2ff2" stroke-width="2.5" stroke-dasharray="6 5"/><ellipse cx="380" cy="100" rx="20" ry="60" fill="none" stroke="#7b2ff2" stroke-width="2.5" stroke-dasharray="6 5"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="60" y="186" fill="currentColor">monatomic: 3 (x, y, z)</text><text x="290" y="186" fill="currentColor">diatomic: 3 moving + 2 turning</text></g></svg>`,
cap:"Count the ways a molecule can hold energy. Each one gets ½kT.",
given:[R`\(K_{\text{total}} = \tfrac32nRT\) (previous topic).`,R`At constant volume no work is done, so all heat goes into internal energy: \(dQ = dU\).`,R`For a monatomic ideal gas the internal energy is just the kinetic energy.`],
s:[R`<b>Internal energy.</b> \(U = \tfrac32nRT\).`,R`<b>Raise T by dT at fixed V.</b> \(dU = \tfrac32nR\,dT\).`,R`<b>Heat needed.</b> \(dQ = dU = \tfrac32nR\,dT\).`,R`<b>Compare with the definition</b> \(dQ = nC_V\,dT\):\[C_V = \tfrac32R\]`,R`<b>Generalise.</b> With \(f\) degrees of freedom each worth \(\tfrac12RT\) per mole, \(U = \tfrac f2nRT\) and \(C_V = \tfrac f2R\). Diatomic: \(f = 5\), \(C_V = \tfrac52R\).`],
result:R`C_V = \tfrac{f}{2}R \quad \left(\text{monatomic } f = 3:\ C_V = \tfrac32R\right)`,rnote:"Measured: helium 12.47, argon 12.47, nitrogen 20.76 J/(mol·K). The predictions match."}],
hist:R`<b>Pierre Louis Dulong</b> and <b>Alexis Thérèse Petit</b> found in <b>1819</b> that many solid elements have nearly the same molar heat capacity, about 25 J/(mol·K) = 3R. <b>Albert Einstein</b> explained why it drops at low temperature using quantum ideas in <b>1907</b>.`,
worked:[{q:"How much heat raises 2.0 mol of helium from 300 K to 400 K at constant volume?",s:[R`\(Q = nC_V\Delta T = (2.0)\left(\tfrac32\times8.314\right)(100)\).`,R`\(Q = 2.49\times10^3\ \text{J}\).`]},
{q:"Estimate the specific heat (per kg) of copper, M = 0.0635 kg/mol, using Dulong and Petit.",s:[R`\(C = 3R = 24.9\ \text{J/(mol\,K)}\).`,R`\(c = C/M = 24.9/0.0635 = 392\ \text{J/(kg\,K)}\). The measured value is 385; very close.`]}],
short:[{q:"What does the equipartition principle say?",a:"Each degree of freedom of a molecule holds on average ½kT of energy."},{q:"Why is C_V larger for nitrogen than for helium?",a:"N₂ molecules can also rotate (2 extra degrees of freedom), so they soak up more energy per degree of temperature rise."},{q:"What is the Dulong–Petit rule?",a:"The molar heat capacity of most solid elements is about 3R ≈ 25 J/(mol·K)."}],
mcq:[{q:"C_V for a monatomic ideal gas is…",o:["½R","(3/2)R","(5/2)R","3R"],a:1,s:"Three translational degrees of freedom."},{q:"A diatomic molecule at room temperature has how many active degrees of freedom?",o:["3","5","6","7"],a:1,s:"3 moving + 2 rotating."},{q:"The molar heat capacity of a solid is roughly…",o:["R","(3/2)R","3R","10R"],a:2,s:"Dulong–Petit."}]},

{title:"Molecular speeds",
notes:R`<p>Not every molecule moves at the same speed. Collisions constantly speed some up and slow others down. The spread of speeds is given by the <b>Maxwell–Boltzmann distribution</b>: a hump-shaped curve with a long tail of very fast molecules.</p>
<ul><li><b>Root-mean-square speed</b>: \(v_{\text{rms}} = \sqrt{(v^2)_{\text{avg}}} = \sqrt{3kT/m} = \sqrt{3RT/M}\).</li><li><b>Average speed</b>: \(v_{\text{av}} = \sqrt{8kT/\pi m}\).</li><li><b>Most probable speed</b> (the peak): \(v_{\text{mp}} = \sqrt{2kT/m}\).</li></ul>
<p>Always \(v_{\text{mp}} < v_{\text{av}} < v_{\text{rms}}\). Heavier molecules are slower; hotter gases are faster, and their curve spreads out.</p>
<div class="note">The fast tail matters: it is why water evaporates below its boiling point, and why light hydrogen and helium leak slowly from Earth's atmosphere into space.</div>`,
keys:[{t:"Speeds of gas molecules",f:R`v_{\text{rms}} = \sqrt{\frac{3kT}{m}} = \sqrt{\frac{3RT}{M}}, \quad v_{\text{av}} = \sqrt{\frac{8kT}{\pi m}}, \quad v_{\text{mp}} = \sqrt{\frac{2kT}{m}}`}],
deriv:[{h:"Deriving the rms speed",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Maxwell-Boltzmann speed distribution: a hump with a long tail to the right, with the most probable, average and rms speeds marked in that order">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="40" y1="190" x2="500" y2="190"/><line x1="40" y1="190" x2="40" y2="20"/></g>
<path d="${Array.from({length:150},(_,i)=>{const v=i*3,a=90,y=190-150*(v*v/(a*a))*Math.exp(1-v*v/(a*a));return (i?'L':'M')+(40+v)+' '+y.toFixed(1)}).join(' ')}" fill="#2448d8" fill-opacity=".15" stroke="#2448d8" stroke-width="3"/>
<g stroke-width="2.5"><line x1="130" y1="40" x2="130" y2="190" stroke="#0f9d8a"/><line x1="141.6" y1="40" x2="141.6" y2="190" stroke="#ff5a36"/><line x1="150.2" y1="40" x2="150.2" y2="190" stroke="#7b2ff2"/></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="230" y="50" fill="#0f9d8a">v_mp (peak)</text><text x="230" y="70" fill="#ff5a36">v_av</text><text x="230" y="90" fill="#7b2ff2">v_rms</text><text x="300" y="170" fill="currentColor">long tail of fast molecules</text><text x="420" y="210" fill="currentColor">speed v</text></g></svg>`,
cap:"Speeds spread out in a lopsided hump. The three common 'typical speeds' are close but not equal.",
given:[R`\(\tfrac12m\left(v^2\right)_{\text{avg}} = \tfrac32kT\) (kinetic theory).`,R`\(k = R/N_A\) and \(M = N_Am\).`],
s:[R`<b>Solve for the mean square speed.</b> Multiply both sides by \(2/m\):\[\left(v^2\right)_{\text{avg}} = \frac{3kT}{m}\]`,R`<b>Take the square root.</b> The root of the mean of the square is the rms speed:\[v_{\text{rms}} = \sqrt{\frac{3kT}{m}}\]`,R`<b>Switch to molar quantities.</b> Multiply top and bottom by \(N_A\): \(\dfrac{kN_A}{mN_A} = \dfrac{R}{M}\). So\[v_{\text{rms}} = \sqrt{\frac{3RT}{M}}\]`],
result:R`v_{\text{rms}} = \sqrt{\frac{3RT}{M}}`,rnote:"Compare with the speed of sound, √(γRT/M): sound is a little slower than the molecules themselves, as it should be, since molecules carry the sound."}],
hist:R`<b>James Clerk Maxwell</b> (1831–1879) worked out the speed distribution in <b>1860</b>, and <b>Ludwig Boltzmann</b> generalised it in <b>1868–1872</b>. It was checked directly in <b>1955</b> by Miller and Kusch, who passed molecules through spinning slotted discs that let only one speed through.`,
worked:[{q:"Find the rms speed of nitrogen molecules (M = 0.0280 kg/mol) at 300 K.",s:[R`\(v_{\text{rms}} = \sqrt{\dfrac{3(8.314)(300)}{0.0280}} = \sqrt{2.67\times10^5}\).`,R`\(v_{\text{rms}} = 517\ \text{m/s}\), faster than a jet airliner.`]},
{q:"For oxygen (M = 0.0320 kg/mol) at 300 K, find v_mp, v_av and v_rms.",s:[R`\(v_{\text{mp}} = \sqrt{2RT/M} = 395\ \text{m/s}\).`,R`\(v_{\text{av}} = \sqrt{8RT/\pi M} = 446\ \text{m/s}\).`,R`\(v_{\text{rms}} = \sqrt{3RT/M} = 484\ \text{m/s}\).`]},
{q:"By what factor is hydrogen (M = 0.002 kg/mol) faster than oxygen (0.032 kg/mol) at the same temperature?",s:[R`\(v \propto 1/\sqrt{M}\), so the ratio is \(\sqrt{0.032/0.002} = \sqrt{16} = 4\).`]}],
short:[{q:"Why don't all molecules in a gas have the same speed?",a:"Random collisions keep exchanging energy, speeding some up and slowing others down."},{q:"Why has Earth lost most of its hydrogen?",a:"Hydrogen molecules are light and fast; enough of them in the fast tail exceed escape speed and leak into space."},{q:"Put v_mp, v_av and v_rms in order.",a:"v_mp < v_av < v_rms."}],
mcq:[{q:"If the temperature of a gas is quadrupled, v_rms…",o:["doubles","quadruples","halves","is unchanged"],a:0,s:"v_rms ∝ √T."},{q:"At the same temperature, which gas has the fastest molecules?",o:["O₂","N₂","He","CO₂"],a:2,s:"Lightest molar mass."},{q:"v_rms of a gas is √(3RT/M). For N₂ at 300 K it is about…",o:["52 m/s","170 m/s","517 m/s","5170 m/s"],a:2,s:"About 517 m/s."}]},

{title:"Phases of matter",
notes:R`<p>A material can be solid, liquid or gas depending on its pressure and temperature. A <b>phase diagram</b> shows which phase is stable for each \(p\) and \(T\).</p>
<ul><li>Lines on the diagram mark where two phases can exist together: the <b>fusion</b> curve (solid–liquid), <b>vaporisation</b> curve (liquid–gas) and <b>sublimation</b> curve (solid–gas).</li><li>The <b>triple point</b> is the single \(p, T\) where all three phases coexist. For water: 0.01 °C and 611.7 Pa.</li><li>The vaporisation curve ends at the <b>critical point</b> (water: 374 °C, 22.1 MPa). Beyond it there is no difference between liquid and gas: the substance is a <b>supercritical fluid</b>.</li></ul>
<p>Boiling happens when the liquid's vapour pressure equals the surrounding pressure. Lower the pressure (high on a mountain) and water boils at a lower temperature; raise it (pressure cooker) and it boils hotter.</p>
<div class="note">Water's fusion line leans backwards: squeezing ice can melt it. Most substances do the opposite.</div>`,
fig:R`<svg viewBox="0 0 520 260" role="img" aria-label="Phase diagram of water: pressure against temperature, with solid, liquid and vapour regions separated by three curves meeting at the triple point; the liquid-vapour curve ends at the critical point">
<rect width="520" height="260" rx="16" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="50" y1="230" x2="500" y2="230"/><line x1="50" y1="230" x2="50" y2="20"/></g>
<path d="M60 220 Q130 200 180 160" fill="none" stroke="#2448d8" stroke-width="4"/>
<path d="M180 160 Q280 90 420 50" fill="none" stroke="#ff5a36" stroke-width="4"/>
<path d="M180 160 L168 30" fill="none" stroke="#0f9d8a" stroke-width="4"/>
<circle cx="180" cy="160" r="7" fill="currentColor"/><circle cx="420" cy="50" r="7" fill="#ff5a36"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="80" y="90" fill="#2448d8">SOLID</text><text x="250" y="70" fill="#0f9d8a">LIQUID</text><text x="320" y="180" fill="#e8590c">VAPOUR</text><text x="190" y="182" fill="currentColor" font-size="12">triple point</text><text x="380" y="36" fill="#ff5a36" font-size="12">critical point</text><text x="420" y="250" fill="currentColor">T →</text><text x="20" y="30" fill="currentColor">p</text><text x="436" y="80" fill="currentColor" font-size="12">supercritical</text></g></svg>`,
cap:"Each region is one phase; on a line two phases coexist; at the triple point all three do. The fusion line for water tilts slightly left.",
hist:R`<b>Thomas Andrews</b> (1813–1885) discovered the critical point of carbon dioxide in <b>1869</b>. The triple point of water was used to define the kelvin from <b>1954</b> until <b>2019</b>, when the kelvin was redefined by fixing Boltzmann's constant.`,
worked:[{q:"Water at the top of Mount Everest boils at about 70 °C. Why?",s:[R`Air pressure there is only about one-third of sea level.`,R`Water boils when its vapour pressure equals the surrounding pressure; at that lower pressure, this happens at a lower temperature (about 70 °C). Food cooks slowly.`]},
{q:"Dry ice (solid CO₂) at 1 atm sublimes instead of melting. What does this tell you about CO₂'s triple-point pressure?",s:[R`Below the triple-point pressure there is no liquid phase: heating the solid sends it straight to gas.`,R`So CO₂'s triple-point pressure must be above 1 atm (it is about 5.1 atm).`]}],
short:[{q:"What is the triple point?",a:"The unique pressure and temperature at which solid, liquid and gas can coexist in equilibrium."},{q:"What happens above the critical point?",a:"Liquid and gas become indistinguishable: the substance is a supercritical fluid, with no boiling."},{q:"Why does a pressure cooker cook food faster?",a:"Higher pressure raises water's boiling point, so the water inside gets hotter than 100 °C."}],
mcq:[{q:"Water's triple point is at…",o:["0 °C, 1 atm","0.01 °C, 611.7 Pa","100 °C, 1 atm","374 °C, 22.1 MPa"],a:1,s:"A very low pressure, just above 0 °C."},{q:"Going directly from solid to gas is called…",o:["fusion","condensation","sublimation","evaporation"],a:2,s:"Sublimation."},{q:"Lowering the pressure on water makes its boiling point…",o:["higher","lower","unchanged","exactly 0 °C"],a:1,s:"Follow the vaporisation curve down."}]}
]};
})();
