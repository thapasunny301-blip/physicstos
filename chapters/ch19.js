/* Physicstos · Chapter 19 · The First Law of Thermodynamics. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[19]={
intro:R`A car engine turns burning fuel into motion; a bicycle pump gets warm as you push it; a spray can feels cold as gas rushes out. All of these follow one rule: energy is never created or destroyed, only moved around as heat and work. That rule is the first law of thermodynamics.`,
topics:[

{title:"Thermodynamic systems",
notes:R`<p>In thermodynamics we pick a <b>system</b> to study (gas in a cylinder, the water in a kettle, a whole engine) and call everything else its <b>surroundings</b>. Energy can cross the boundary in two ways:</p>
<ul><li><b>Heat</b> \(Q\): energy that flows because of a temperature difference.</li><li><b>Work</b> \(W\): energy transferred by a force acting through a distance, for example gas pushing a piston.</li></ul>
<p><b>Sign rules</b> used in Physicstos (and most physics books):</p>
<ul><li>\(Q > 0\): heat flows <b>into</b> the system. \(Q < 0\): heat flows out.</li><li>\(W > 0\): work done <b>by</b> the system on its surroundings (gas expands). \(W < 0\): work done <b>on</b> the system (gas is compressed).</li></ul>
<div class="note">Some chemistry and engineering books define W as work done on the system, which flips the sign in the first law. Always check which rule a book uses.</div>`,
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A gas in a cylinder is the system. Heat Q flows in from a flame below and the gas does work W by pushing the piston up">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<rect x="190" y="40" width="140" height="130" fill="none" stroke="currentColor" stroke-width="4"/>
<rect x="194" y="70" width="132" height="98" fill="#2448d8" opacity=".25"/><rect x="194" y="60" width="132" height="12" fill="#2448d8"/><rect x="254" y="20" width="12" height="40" fill="#2448d8"/>
<path d="M245 210 Q240 190 252 178 Q252 192 262 186 Q268 200 260 210 Z" fill="#ff5a36"/>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="150" y1="190" x2="186" y2="160"/><path d="M178 160 L190 156 L186 168z"/></g>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="290" y1="40" x2="290" y2="14"/><path d="M284 18 L290 8 L296 18z"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="60" y="186" fill="#ff5a36">Q &gt; 0 (heat in)</text><text x="304" y="26" fill="#0f9d8a">W &gt; 0 (gas pushes out)</text><text x="222" y="126" fill="#2448d8">system</text><text x="360" y="130" fill="currentColor">surroundings</text></g></svg>`,
cap:"Heat in is positive. Work done by the gas as it expands is positive.",
hist:R`<b>Sadi Carnot</b> (1796–1832) started the science of thermodynamics in <b>1824</b> with a small book asking how much work a steam engine can get from heat. The word <b>thermodynamics</b> was coined by <b>William Thomson (Lord Kelvin)</b> in <b>1849</b>.`,
short:[{q:"What does W > 0 mean in our sign convention?",a:"The system does work on its surroundings, for example a gas expanding and pushing a piston out."},{q:"Name the two ways energy can cross a system's boundary.",a:"Heat (because of a temperature difference) and work (a force acting through a distance)."}],
mcq:[{q:"A gas is compressed by a piston. W is…",o:["positive","negative","zero","undefined"],a:1,s:"Work is done on the gas."},{q:"Heat leaves a system. Q is…",o:["positive","negative","zero","always equal to W"],a:1,s:"Out means negative."},{q:"Everything outside the system is called the…",o:["boundary","environment of state","surroundings","reservoir only"],a:2,s:"Surroundings."}]},

{title:"Work done in volume changes",
notes:R`<p>When a gas expands, it pushes its walls outwards and does work. For a small volume change \(dV\) at pressure \(p\):</p>
\[dW = p\,dV, \qquad W = \int_{V_1}^{V_2} p\,dV\]
<p>On a <b>pV-diagram</b> (pressure up, volume across) this work is the <b>area under the curve</b>. Expansion (moving right) gives positive work; compression (moving left) gives negative work.</p>
<p>The work depends on the <b>path</b> taken between two states, not just on the start and end points. Two different routes from state 1 to state 2 enclose different areas and so involve different work.</p>`,
keys:[{t:"Work done by a gas",f:R`W = \int_{V_1}^{V_2} p\,dV`},{t:"Constant pressure",f:R`W = p\,(V_2 - V_1)`},{t:"Isothermal ideal gas",f:R`W = nRT\ln\frac{V_2}{V_1}`}],
deriv:[{h:"Deriving W = ∫p dV",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="Gas pushes a piston of area A outward by a small distance dx with force pA. The swept volume is A dx">
<rect width="520" height="200" rx="14" fill="var(--soft)"/>
<rect x="60" y="50" width="300" height="100" fill="none" stroke="currentColor" stroke-width="4"/>
<rect x="64" y="54" width="230" height="92" fill="#2448d8" opacity=".25"/>
<rect x="294" y="54" width="12" height="92" fill="#2448d8"/><rect x="306" y="54" width="20" height="92" fill="#ff5a36" opacity=".3"/>
<g stroke="#2448d8" stroke-width="3" fill="#2448d8"><line x1="310" y1="100" x2="380" y2="100"/><path d="M376 94 L386 100 L376 106z"/></g>
<g stroke="currentColor" stroke-width="2" fill="none"><line x1="300" y1="168" x2="326" y2="168"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="390" y="104" fill="#2448d8">F = pA</text><text x="304" y="188" fill="currentColor">dx</text><text x="140" y="104" fill="#2448d8">gas at p</text><text x="330" y="44" fill="#ff5a36">dV = A dx</text></g></svg>`,
cap:"Moving the piston a tiny distance dx sweeps out a tiny volume dV = A dx.",
given:[R`Gas at pressure \(p\) pushes on a piston of area \(A\): force \(F = pA\).`,R`Work by a force over a small displacement: \(dW = F\,dx\).`],
s:[R`<b>Small step.</b> The piston moves out by \(dx\). The gas does work \(dW = F\,dx = pA\,dx\).`,R`<b>Recognise the volume change.</b> \(A\,dx = dV\), the volume swept out. So \(dW = p\,dV\).`,R`<b>Add up all the steps.</b> If \(p\) changes as the volume changes, sum (integrate) the small pieces:\[W = \int_{V_1}^{V_2} p\,dV\]`,R`<b>Constant pressure.</b> \(p\) comes out of the integral: \(W = p(V_2 - V_1)\).`,R`<b>Isothermal ideal gas.</b> \(p = nRT/V\) with \(T\) fixed:\[W = nRT\int_{V_1}^{V_2}\frac{dV}{V} = nRT\ln\frac{V_2}{V_1}\]`],
result:R`W = \int_{V_1}^{V_2} p\,dV`,rnote:"Work is the area under the curve on a pV-diagram. It is positive for expansion and negative for compression."}],
anim:"pv",
hist:R`<b>James Watt</b> and his assistant <b>John Southern</b> invented the <b>indicator diagram</b> around <b>1796</b>: a pen attached to a steam cylinder drew pressure against volume, and the enclosed area showed the work done in each stroke. It is the ancestor of the pV-diagram.`,
worked:[{q:"2.0 mol of ideal gas expands at a constant 300 K from 0.020 m³ to 0.040 m³. How much work does it do?",s:[R`\(W = nRT\ln\dfrac{V_2}{V_1} = (2.0)(8.314)(300)\ln 2\).`,R`\(W = 3.46\times10^3\ \text{J}\).`]},
{q:"1.0 kg of water boils at 1 atm. Its volume goes from 1.0 × 10⁻³ m³ (liquid) to 1.671 m³ (steam). How much work does it do pushing back the atmosphere?",s:[R`Constant pressure: \(W = p\Delta V = (1.013\times10^5)(1.671 - 0.001)\).`,R`\(W = 1.69\times10^5\ \text{J}\).`]}],
short:[{q:"What does the area under a curve on a pV-diagram represent?",a:"The work done by the gas during that process."},{q:"Why is work called path-dependent?",a:"Different routes between the same two states enclose different areas under the pV curve, so different amounts of work are done."},{q:"How much work is done if the volume stays constant?",a:"None: dV = 0, so W = 0."}],
mcq:[{q:"A gas expands from 1.0 L to 3.0 L at 2.0 × 10⁵ Pa. The work done is…",o:["200 J","400 J","600 J","4000 J"],a:1,s:"W = pΔV = 2.0×10⁵ × 2.0×10⁻³ = 400 J."},{q:"In an isothermal expansion where V doubles, W = …",o:["nRT","nRT ln 2","2nRT","0"],a:1,s:"W = nRT ln(V₂/V₁)."},{q:"For a compression, W is…",o:["positive","negative","zero","infinite"],a:1,s:"Moving left on the pV-diagram."}]},

{title:"Internal energy",
notes:R`<p>The <b>internal energy</b> \(U\) of a system is the total energy of all its molecules: their kinetic energy (moving, rotating, vibrating) plus the potential energy of the forces between them.</p>
<p>Unlike \(Q\) and \(W\), internal energy is a <b>state function</b>: it depends only on the present state (p, V, T), not on how the system got there. Go round any closed loop and \(U\) returns to its starting value.</p>
<p>For an <b>ideal gas</b>, there are no forces between molecules, so \(U\) is all kinetic energy and depends <b>only on temperature</b>:</p>
\[U = nC_VT, \qquad \Delta U = nC_V\,\Delta T\ \text{(for any process)}\]
<div class="note">This is a powerful shortcut: for an ideal gas, if the temperature does not change, ΔU = 0, whatever else happens.</div>`,
keys:[{t:"Ideal gas internal energy",f:R`\Delta U = nC_V\,\Delta T\quad\text{(any process)}`}],
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="pV diagram with two different paths from state 1 to state 2. The work under each path is different but the change in internal energy is the same">
<rect width="520" height="230" rx="16" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="50" y1="200" x2="490" y2="200"/><line x1="50" y1="200" x2="50" y2="20"/></g>
<path d="M120 60 L400 60 L400 160" fill="none" stroke="#ff5a36" stroke-width="4"/>
<path d="M120 60 L120 160 L400 160" fill="none" stroke="#2448d8" stroke-width="4"/>
<circle cx="120" cy="60" r="7" fill="currentColor"/><circle cx="400" cy="160" r="7" fill="currentColor"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="96" y="48" fill="currentColor">1</text><text x="410" y="180" fill="currentColor">2</text><text x="200" y="50" fill="#ff5a36">path A: more work</text><text x="200" y="185" fill="#2448d8">path B: less work</text><text x="160" y="118" fill="currentColor">ΔU is the same for both</text><text x="470" y="218" fill="currentColor">V</text><text x="30" y="30" fill="currentColor">p</text></g></svg>`,
cap:"Q and W depend on the path, but U depends only on the end points.",
hist:R`<b>Rudolf Clausius</b> (1822–1888) introduced internal energy as a state function in <b>1850</b>. <b>James Joule</b>'s <b>1843</b> free-expansion experiment showed that a gas's internal energy barely changes when it expands into a vacuum, supporting U = U(T) for gases at low density.`,
worked:[{q:"3.0 mol of helium (C_V = 12.47 J/mol·K) cools from 400 K to 300 K by any process. Find ΔU.",s:[R`\(\Delta U = nC_V\Delta T = (3.0)(12.47)(-100) = -3.74\times10^3\ \text{J}\).`,R`It does not matter whether the cooling happened at constant volume, constant pressure or any other way.`]}],
short:[{q:"Why is U a state function but Q is not?",a:"U depends only on the present state. Q (and W) depend on how the system moved between states."},{q:"For an ideal gas, what single variable determines U?",a:"Temperature (for a fixed amount of gas)."}],
mcq:[{q:"An ideal gas goes round a closed loop. ΔU is…",o:["positive","negative","zero","equal to W"],a:2,s:"It returns to the same state."},{q:"An ideal gas expands at constant temperature. ΔU is…",o:["positive","negative","zero","nRT"],a:2,s:"U depends only on T."},{q:"Which is a state function?",o:["Q","W","U","Q and W"],a:2,s:"Only U."}]},

{title:"The first law",
notes:R`<p>Energy is conserved. Heat added to a system goes partly into raising its internal energy and partly into work the system does:</p>
\[Q = \Delta U + W \qquad\text{or}\qquad \Delta U = Q - W\]
<ul><li>Heat in, no work: all of it raises \(U\) (warming a sealed can).</li><li>Work out, no heat: \(U\) drops (gas expanding in a spray can cools).</li><li>Round a <b>cycle</b>: \(\Delta U = 0\), so the net heat in equals the net work out. This is how engines work.</li></ul>
<p>The first law rules out a <b>perpetual-motion machine of the first kind</b>: no device can produce work forever without an energy input.</p>`,
keys:[{t:"First law of thermodynamics",f:R`\Delta U = Q - W`},{t:"Cyclic process",f:R`\Delta U = 0 \;\Rightarrow\; Q_{\text{net}} = W_{\text{net}}`}],
deriv:[{h:"Energy bookkeeping for a system",
fig:R`<svg viewBox="0 0 520 190" role="img" aria-label="Energy flow diagram: heat Q enters a box labelled internal energy U; part leaves as work W; the rest raises U">
<rect width="520" height="190" rx="14" fill="var(--soft)"/>
<rect x="190" y="50" width="150" height="90" rx="14" fill="#2448d8"/>
<g stroke="#ff5a36" stroke-width="16" stroke-linecap="butt"><line x1="40" y1="95" x2="182" y2="95"/></g><path d="M182 80 L200 95 L182 110z" fill="#ff5a36"/>
<g stroke="#0f9d8a" stroke-width="10"><line x1="340" y1="95" x2="470" y2="95"/></g><path d="M466 84 L484 95 L466 106z" fill="#0f9d8a"/>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700"><text x="60" y="76" fill="#ff5a36">heat in Q</text><text x="370" y="76" fill="#0f9d8a">work out W</text><text x="265" y="90" fill="#fff" text-anchor="middle">internal</text><text x="265" y="110" fill="#fff" text-anchor="middle">energy rises ΔU</text><text x="150" y="172" fill="currentColor">Q = ΔU + W</text></g></svg>`,
cap:"Whatever heat comes in and is not used for work stays as internal energy.",
given:[R`Energy cannot be created or destroyed.`,R`Energy enters as heat \(Q\) and leaves as work \(W\) (sign rules from 19.1).`],
s:[R`<b>Energy in.</b> The system receives \(Q\).`,R`<b>Energy out.</b> It gives \(W\) to its surroundings by doing work.`,R`<b>What is left stays inside.</b> The change in stored energy is in minus out:\[\Delta U = Q - W\]`,R`<b>Small steps.</b> For a tiny change: \(dU = dQ - dW = dQ - p\,dV\).`],
result:R`\Delta U = Q - W`,rnote:"The first law is conservation of energy, with heat recognised as a form of energy transfer."}],
hist:R`<b>Julius Robert Mayer</b> (1814–1878) stated energy conservation including heat in <b>1842</b>; <b>James Joule</b> measured the mechanical equivalent of heat in <b>1843–1850</b>; and <b>Hermann von Helmholtz</b> (1821–1894) gave the general principle in <b>1847</b>.`,
worked:[{q:"A gas absorbs 500 J of heat and does 200 J of work. Find ΔU.",s:[R`\(\Delta U = Q - W = 500 - 200 = 300\ \text{J}\).`]},
{q:"For the boiling water in topic 19.2 (Q = mL_v = 2.256 × 10⁶ J, W = 1.69 × 10⁵ J), find ΔU.",s:[R`\(\Delta U = Q - W = 2.256\times10^6 - 1.69\times10^5 = 2.09\times10^6\ \text{J}\).`,R`Most of the heat goes into pulling the molecules apart (raising U), only a little into pushing back the air.`]},
{q:"A gas is compressed with 800 J of work done on it while it loses 300 J of heat. Find ΔU.",s:[R`\(W = -800\ \text{J}\) (work done on the gas), \(Q = -300\ \text{J}\).`,R`\(\Delta U = -300 - (-800) = +500\ \text{J}\): the gas gets hotter.`]}],
short:[{q:"State the first law in words.",a:"The change in a system's internal energy equals the heat added to it minus the work it does."},{q:"Why does a bicycle pump get warm?",a:"You do work on the air (W < 0). With little time for heat to escape, ΔU = −W > 0, so the air heats up."},{q:"In a complete cycle, how is net heat related to net work?",a:"They are equal, because ΔU = 0 around a cycle."}],
mcq:[{q:"Q = 100 J, W = 100 J. ΔU = …",o:["0","100 J","200 J","−100 J"],a:0,s:"ΔU = Q − W."},{q:"A gas does 50 J of work with no heat exchange. ΔU = …",o:["+50 J","−50 J","0","depends on n"],a:1,s:"ΔU = 0 − 50."},{q:"The first law is a statement of…",o:["momentum conservation","energy conservation","entropy increase","Newton's third law"],a:1,s:"Energy conservation."}]},

{title:"Thermodynamic processes",
notes:R`<p>Four special processes appear again and again. For each, one quantity is held fixed:</p>
<div class="scroll"><table><tr><th>Process</th><th>Fixed</th><th>Work W</th><th>Heat Q</th><th>ΔU</th></tr>
<tr><td><b>Isochoric</b></td><td>V</td><td>0</td><td>\(nC_V\Delta T\)</td><td>\(Q\)</td></tr>
<tr><td><b>Isobaric</b></td><td>p</td><td>\(p\Delta V\)</td><td>\(nC_p\Delta T\)</td><td>\(nC_V\Delta T\)</td></tr>
<tr><td><b>Isothermal</b></td><td>T</td><td>\(nRT\ln(V_2/V_1)\)</td><td>\(W\)</td><td>0</td></tr>
<tr><td><b>Adiabatic</b></td><td>no heat</td><td>\(-\Delta U\)</td><td>0</td><td>\(nC_V\Delta T\)</td></tr></table></div>
<p>At constant pressure the gas must also do work as it expands, so it needs <b>more heat</b> for the same temperature rise. That is why \(C_p > C_V\). For an ideal gas the difference is exactly \(R\). Their ratio is \(\gamma = C_p/C_V\): 5/3 for monatomic gases, 7/5 for diatomic.</p>`,
keys:[{t:"Heat capacities of an ideal gas",f:R`C_p = C_V + R, \qquad \gamma = \frac{C_p}{C_V}`}],
deriv:[{h:"Deriving C_p = C_V + R",
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="Two cylinders heated by the same temperature rise: one with a fixed lid (constant volume) and one with a free piston (constant pressure) that rises and does work">
<rect width="520" height="210" rx="14" fill="var(--soft)"/>
<rect x="70" y="60" width="130" height="110" fill="none" stroke="currentColor" stroke-width="4"/><rect x="74" y="64" width="122" height="102" fill="#2448d8" opacity=".25"/><rect x="66" y="52" width="138" height="10" fill="currentColor"/>
<rect x="310" y="40" width="130" height="130" fill="none" stroke="currentColor" stroke-width="4"/><rect x="314" y="60" width="122" height="106" fill="#ff5a36" opacity=".25"/><rect x="314" y="50" width="122" height="10" fill="#2448d8"/>
<g stroke="#2448d8" stroke-width="3" fill="#2448d8"><line x1="375" y1="46" x2="375" y2="16"/><path d="M369 20 L375 10 L381 20z"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="60" y="192" fill="currentColor">fixed V: Q = nC_V dT</text><text x="290" y="192" fill="currentColor">fixed p: Q = nC_p dT</text><text x="388" y="26" fill="#2448d8">does work p dV</text></g></svg>`,
cap:"Same temperature rise, so same ΔU. But the constant-pressure gas also does work, so it needs more heat.",
given:[R`For an ideal gas \(dU = nC_V\,dT\) in any process.`,R`First law: \(dQ = dU + p\,dV\).`,R`Ideal gas law: \(pV = nRT\).`],
s:[R`<b>Heat at constant pressure.</b> By definition \(dQ = nC_p\,dT\).`,R`<b>Write the first law.</b> \(nC_p\,dT = nC_V\,dT + p\,dV\).`,R`<b>Find p dV at constant pressure.</b> Differentiate \(pV = nRT\) with \(p\) fixed: \(p\,dV = nR\,dT\).`,R`<b>Substitute.</b> \(nC_p\,dT = nC_V\,dT + nR\,dT\).`,R`<b>Cancel n dT.</b>\[C_p = C_V + R\]`],
result:R`C_p = C_V + R`,rnote:"Monatomic: C_V = 3R/2, C_p = 5R/2, γ = 5/3 ≈ 1.67. Diatomic: C_V = 5R/2, C_p = 7R/2, γ = 7/5 = 1.40."}],
hist:R`<b>Julius Robert Mayer</b> used the difference C_p − C_V for air in <b>1842</b> to calculate how much work is equivalent to a given amount of heat, one of the first estimates of the mechanical equivalent of heat.`,
worked:[{q:"2.0 mol of nitrogen (C_V = 20.8, C_p = 29.1 J/mol·K) is heated from 300 K to 350 K at constant pressure. Find Q, W and ΔU.",s:[R`\(Q = nC_p\Delta T = (2.0)(29.1)(50) = 2.91\times10^3\ \text{J}\).`,R`\(W = p\Delta V = nR\Delta T = (2.0)(8.314)(50) = 831\ \text{J}\).`,R`\(\Delta U = nC_V\Delta T = (2.0)(20.8)(50) = 2.08\times10^3\ \text{J}\). Check: \(Q - W = 2910 - 831 = 2079\ \text{J}\). ✓`]},
{q:"The same gas is heated by the same 50 K at constant volume. How much heat is needed now?",s:[R`\(Q = nC_V\Delta T = 2.08\times10^3\ \text{J}\): less, since no work is done.`]}],
short:[{q:"Why is C_p larger than C_V?",a:"At constant pressure the gas expands and does work, so extra heat is needed for the same temperature rise."},{q:"In an isothermal process for an ideal gas, how are Q and W related?",a:"Q = W, because ΔU = 0."},{q:"What is γ for a monatomic ideal gas?",a:"5/3 ≈ 1.67."}],
mcq:[{q:"In an isochoric process, W = …",o:["pΔV","nRΔT","0","Q"],a:2,s:"No volume change."},{q:"C_p − C_V for an ideal gas equals…",o:["0","R","γ","3R/2"],a:1,s:"Derived above."},{q:"For a diatomic ideal gas, γ = …",o:["1.00","1.33","1.40","1.67"],a:2,s:"7/5."}]},

{title:"Adiabatic processes",
notes:R`<p>An <b>adiabatic</b> process has <b>no heat flow</b>: \(Q = 0\). It happens when a system is well insulated, or when a change is so <b>fast</b> that heat has no time to flow (sound waves, the compression stroke of an engine).</p>
<ul><li>Expanding adiabatically, a gas does work using its own internal energy, so it <b>cools</b>. Air rising in the atmosphere cools this way and forms clouds.</li><li>Compressed adiabatically, it <b>heats up</b>. Diesel engines use this to ignite fuel without a spark plug.</li></ul>
<p>For an ideal gas the adiabatic curve on a pV-diagram is <b>steeper</b> than the isothermal curve through the same point.</p>`,
keys:[{t:"Adiabatic ideal gas",f:R`pV^\gamma = \text{constant}, \qquad TV^{\gamma-1} = \text{constant}`},{t:"Work in an adiabatic process",f:R`W = nC_V(T_1 - T_2) = \frac{p_1V_1 - p_2V_2}{\gamma - 1}`}],
deriv:[{h:"Deriving TV^(γ−1) = constant and pV^γ = constant",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="pV diagram: through the same starting point, the adiabatic curve falls more steeply than the isothermal curve">
<rect width="520" height="230" rx="14" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="50" y1="200" x2="490" y2="200"/><line x1="50" y1="200" x2="50" y2="20"/></g>
<path d="${Array.from({length:60},(_,i)=>{const V=1+i*.05,x=50+V*120,y=200-150/V;return (i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3.5"/>
<path d="${Array.from({length:60},(_,i)=>{const V=1+i*.05,x=50+V*120,y=200-150/Math.pow(V,1.4);return (i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}).join(' ')}" fill="none" stroke="#ff5a36" stroke-width="3.5"/>
<circle cx="170" cy="50" r="7" fill="currentColor"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="270" y="92" fill="#2448d8">isothermal: pV = const</text><text x="190" y="190" fill="#ff5a36">adiabatic: pV^γ = const (steeper)</text><text x="470" y="218" fill="currentColor">V</text><text x="30" y="30" fill="currentColor">p</text></g></svg>`,
cap:"In adiabatic expansion the gas also cools, so its pressure drops faster than at constant temperature.",
given:[R`\(Q = 0\), so the first law gives \(dU = -p\,dV\).`,R`Ideal gas: \(dU = nC_V\,dT\), \(p = nRT/V\), \(R = C_p - C_V\), \(\gamma = C_p/C_V\).`],
s:[R`<b>First law with Q = 0.</b>\[nC_V\,dT = -p\,dV = -\frac{nRT}{V}\,dV\]`,R`<b>Separate the variables.</b> Divide by \(nC_VT\):\[\frac{dT}{T} + \frac{R}{C_V}\frac{dV}{V} = 0\]`,R`<b>Simplify R/C_V.</b> \(\dfrac{R}{C_V} = \dfrac{C_p - C_V}{C_V} = \gamma - 1\). So \(\dfrac{dT}{T} + (\gamma-1)\dfrac{dV}{V} = 0\).`,R`<b>Integrate.</b> \(\ln T + (\gamma - 1)\ln V = \text{constant}\), which means\[TV^{\gamma-1} = \text{constant}\]`,R`<b>Change to p and V.</b> Replace \(T = pV/nR\): \(\dfrac{pV}{nR}V^{\gamma-1} = \text{const}\). Since \(nR\) is fixed,\[pV^{\gamma} = \text{constant}\]`,R`<b>Work done.</b> \(W = -\Delta U = nC_V(T_1 - T_2)\). Using \(nT = pV/R\) and \(C_V/R = 1/(\gamma-1)\): \(W = \dfrac{p_1V_1 - p_2V_2}{\gamma-1}\).`],
result:R`pV^{\gamma} = \text{constant}, \quad TV^{\gamma-1} = \text{constant}`,rnote:"Because γ > 1, an adiabatic curve is always steeper than an isotherm through the same point."}],
hist:R`<b>Siméon Denis Poisson</b> (1781–1840) derived the adiabatic law pV^γ = constant in <b>1823</b>, building on Laplace's work on the speed of sound. <b>Rudolf Diesel</b> (1858–1913) patented his compression-ignition engine in <b>1892</b>, relying on adiabatic heating.`,
worked:[{q:"A diesel engine compresses air (γ = 1.40) at 27 °C and 1.00 atm adiabatically to one-fifteenth of its volume. Find the final temperature and pressure.",s:[R`\(T_2 = T_1\left(\dfrac{V_1}{V_2}\right)^{\gamma-1} = (300)(15)^{0.40} = 886\ \text{K}\), about 613 °C: hot enough to ignite diesel fuel.`,R`\(p_2 = p_1\left(\dfrac{V_1}{V_2}\right)^{\gamma} = (1.00)(15)^{1.40} = 44.3\ \text{atm}\).`]},
{q:"If the cylinder starts with 1.00 L at 1.00 atm, how much work is done on the air during this compression?",s:[R`\(p_1V_1 = (1.013\times10^5)(1.00\times10^{-3}) = 101.3\ \text{J}\).`,R`\(p_2V_2 = (44.3)(1.013\times10^5)(1.00\times10^{-3}/15) = 299\ \text{J}\).`,R`\(W = \dfrac{101.3 - 299}{0.40} = -495\ \text{J}\): about 495 J of work is done on the air.`]}],
short:[{q:"Why does a gas cool when it expands adiabatically?",a:"With no heat coming in, the work it does comes out of its internal energy, so its temperature drops."},{q:"Give two examples of nearly adiabatic processes.",a:"Compression in a diesel engine, sound waves in air, rising air in the atmosphere, gas rushing out of a spray can."},{q:"Why is the adiabatic curve steeper than the isotherm?",a:"As the gas expands adiabatically it also cools, which lowers the pressure further than expansion alone."}],
mcq:[{q:"In an adiabatic process…",o:["T is constant","Q = 0","W = 0","p is constant"],a:1,s:"No heat flow."},{q:"An ideal gas is compressed adiabatically. Its temperature…",o:["rises","falls","stays the same","goes to zero"],a:0,s:"Work on the gas raises U."},{q:"For an adiabatic ideal gas, which stays constant?",o:["pV","pV^γ","V/T","p/T"],a:1,s:"Poisson's law."}]}
]};
})();
