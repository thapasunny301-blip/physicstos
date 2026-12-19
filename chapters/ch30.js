/* Physicstos · Chapter 30 · Inductance. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[30]={
intro:R`A capacitor stores energy in an electric field; an inductor stores it in a magnetic field. Inductors resist sudden changes of current, which is why switching off a motor can make a spark. Put an inductor and a capacitor together and energy sloshes back and forth between them: the heart of every radio tuner.`,
topics:[

{title:"Mutual inductance",
notes:R`<p>Two coils sit near each other. A changing current \(i_1\) in coil 1 makes a changing flux through coil 2, which induces an emf in coil 2. The strength of this coupling is the <b>mutual inductance</b> \(M\):</p>
\[\mathcal E_2 = -M\frac{di_1}{dt}, \qquad \mathcal E_1 = -M\frac{di_2}{dt}\]
<ul><li>Unit: the <b>henry</b> (H) = 1 V·s/A = 1 Wb/A.</li><li>\(M\) depends only on the shapes, sizes, number of turns and positions of the coils (and any iron core), and it is the same in both directions.</li><li>Uses: transformers, wireless phone chargers, electric toothbrush chargers, pacemaker charging through the skin.</li></ul>`,
keys:[{t:"Mutual inductance",f:R`M = \frac{N_2\Phi_{B2}}{i_1}, \qquad \mathcal E_2 = -M\frac{di_1}{dt}`},{t:"Coil wound on a long solenoid",f:R`M = \frac{\mu_0AN_1N_2}{l}`}],
deriv:[{h:"Mutual inductance of a coil wound around a long solenoid",
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="A long solenoid of N1 turns and length l, with a short coil of N2 turns wound around its middle. The solenoid's field passes through the outer coil">
<rect width="520" height="210" rx="14" fill="var(--soft)"/>
${Array.from({length:16},(_,i)=>`<ellipse cx="${80+i*24}" cy="105" rx="9" ry="45" fill="none" stroke="#2448d8" stroke-width="2.5"/>`).join('')}
${[0,1,2].map(i=>`<ellipse cx="${248+i*12}" cy="105" rx="11" ry="62" fill="none" stroke="#e8590c" stroke-width="3.5"/>`).join('')}
<g stroke="#7b2ff2" stroke-width="2" fill="#7b2ff2">${[85,105,125].map(y=>`<line x1="70" y1="${y}" x2="450" y2="${y}"/><path d="M444 ${y-4} L452 ${y} L444 ${y+4}z"/>`).join('')}</g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="70" y="40" fill="#2448d8">solenoid: N₁ turns, length l, area A, current i₁</text><text x="290" y="190" fill="#e8590c">outer coil: N₂ turns</text><text x="460" y="110" fill="#7b2ff2">B₁</text></g></svg>`,
cap:"All the solenoid's field passes through each turn of the outer coil.",
given:[R`Field inside a long solenoid: \(B_1 = \mu_0n_1i_1 = \dfrac{\mu_0N_1i_1}{l}\) (Chapter 28).`,R`Outside the solenoid the field is nearly zero, so each turn of the outer coil catches flux \(B_1A\).`],
s:[R`<b>Flux through one turn of coil 2.</b>\[\Phi_{B2} = B_1A = \frac{\mu_0N_1Ai_1}{l}\]`,R`<b>Use the definition of M.</b>\[M = \frac{N_2\Phi_{B2}}{i_1} = \frac{N_2}{i_1}\cdot\frac{\mu_0N_1Ai_1}{l}\]`,R`<b>Cancel i₁.</b>\[M = \frac{\mu_0AN_1N_2}{l}\]`],
result:R`M = \frac{\mu_0 A N_1 N_2}{l}`,rnote:"M depends only on geometry and turn numbers, not on the current."}],
hist:R`<b>Michael Faraday</b>'s first induction experiment in <b>1831</b> (two coils on an iron ring) was a demonstration of mutual inductance. The henry honours <b>Joseph Henry</b>, who discovered self-inductance in <b>1832</b>.`,
worked:[{q:"A solenoid 0.50 m long with 1000 turns and area 1.0 × 10⁻³ m² has a 10-turn coil wound round it. Find M, and the emf in the coil when the solenoid current rises at 100 A/s.",s:[R`\(M = \dfrac{(4\pi\times10^{-7})(1.0\times10^{-3})(1000)(10)}{0.50} = 2.5\times10^{-5}\ \text{H}\).`,R`\(|\mathcal E_2| = M\dfrac{di_1}{dt} = (2.5\times10^{-5})(100) = 2.5\times10^{-3}\ \text{V}\).`]}],
short:[{q:"What does mutual inductance measure?",a:"How strongly a changing current in one coil induces an emf in another nearby coil."},{q:"Name a device that relies on mutual inductance.",a:"A transformer, or a wireless phone charger."}],
mcq:[{q:"1 henry equals…",o:["1 V/A","1 V·s/A","1 A/V","1 Wb·A"],a:1,s:"ℰ = M di/dt."},{q:"If di₁/dt is doubled, ℰ₂…",o:["halves","doubles","is unchanged","quadruples"],a:1,s:"ℰ₂ ∝ di₁/dt."},{q:"Doubling N₂ makes M…",o:["half","double","four times","unchanged"],a:1,s:"M ∝ N₁N₂."}]},

{title:"Self-inductance",
notes:R`<p>A single coil's own changing current changes its own flux, inducing an emf in itself. By Lenz's law this emf <b>opposes the change in current</b>:</p>
\[\mathcal E = -L\frac{di}{dt}\]
<ul><li>\(L\) is the <b>self-inductance</b> (in henries). A circuit element designed to have a large \(L\) is an <b>inductor</b>, drawn as a coil.</li><li>An inductor does not oppose current itself, only <b>changes</b> in current. With steady DC it acts like a plain wire.</li><li>Switching off a current through an inductor very suddenly makes \(di/dt\) huge, giving a large emf that can spark across the switch. This is how car ignition coils make the spark for spark plugs.</li></ul>`,
keys:[{t:"Self-inductance",f:R`L = \frac{N\Phi_B}{i}, \qquad \mathcal E = -L\frac{di}{dt}`},{t:"Long solenoid",f:R`L = \frac{\mu_0N^2A}{l}`}],
deriv:[{h:"Self-inductance of a long solenoid",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="A long solenoid with N turns, length l and area A carrying current i; its own field threads all of its turns">
<rect width="520" height="200" rx="14" fill="var(--soft)"/>
${Array.from({length:16},(_,i)=>`<ellipse cx="${80+i*24}" cy="100" rx="9" ry="50" fill="none" stroke="#e8590c" stroke-width="2.5"/>`).join('')}
<g stroke="#7b2ff2" stroke-width="2" fill="#7b2ff2">${[80,100,120].map(y=>`<line x1="70" y1="${y}" x2="450" y2="${y}"/><path d="M444 ${y-4} L452 ${y} L444 ${y+4}z"/>`).join('')}</g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="70" y="36" fill="#e8590c">N turns, length l, area A, current i</text><text x="120" y="182" fill="#7b2ff2">its own field B = μ₀Ni/l threads every turn</text></g></svg>`,
cap:"The coil's own field threads all N of its turns.",
given:[R`\(B = \mu_0\dfrac{N}{l}i\) inside a long solenoid.`,R`Definition: \(L = \dfrac{N\Phi_B}{i}\).`],
s:[R`<b>Flux through one turn.</b> \(\Phi_B = BA = \dfrac{\mu_0NAi}{l}\).`,R`<b>Total linkage.</b> \(N\Phi_B = \dfrac{\mu_0N^2Ai}{l}\).`,R`<b>Divide by i.</b>\[L = \frac{\mu_0N^2A}{l}\]`],
result:R`L = \frac{\mu_0 N^2 A}{l}`,rnote:"L grows as N²: doubling the turns quadruples the inductance. An iron core multiplies it further by K_m."}],
hist:R`<b>Joseph Henry</b> (1797–1878) noticed in <b>1832</b> a bright spark when he broke a circuit containing a long coil of wire: the coil's own induced emf. Faraday discovered the same effect independently in <b>1834</b>.`,
worked:[{q:"A solenoid has 500 turns, length 0.10 m and area 1.0 × 10⁻³ m². Find L, and the emf when the current changes at 50 A/s.",s:[R`\(L = \dfrac{(4\pi\times10^{-7})(500)^2(1.0\times10^{-3})}{0.10} = 3.1\times10^{-3}\ \text{H}\).`,R`\(|\mathcal E| = L\dfrac{di}{dt} = (3.1\times10^{-3})(50) = 0.16\ \text{V}\).`]}],
short:[{q:"Does an inductor oppose a steady current?",a:"No, only changes in current. In steady DC it acts like a wire (apart from its small resistance)."},{q:"Why can switching off an inductive circuit cause a spark?",a:"The current tries to drop to zero almost instantly, so di/dt is huge and the induced emf L di/dt can be thousands of volts."}],
mcq:[{q:"Doubling the number of turns in a solenoid makes L…",o:["double","four times","half","unchanged"],a:1,s:"L ∝ N²."},{q:"The emf of an inductor opposes…",o:["the current","changes in the current","voltage","resistance"],a:1,s:"Lenz's law."},{q:"An inductor of 2 H with current changing at 3 A/s has emf of size…",o:["0.67 V","1.5 V","5 V","6 V"],a:3,s:"L di/dt."}]},

{title:"Energy in a magnetic field",
notes:R`<p>Building up a current in an inductor takes work against its back-emf. That work is stored in the inductor's <b>magnetic field</b>:</p>
\[U = \tfrac12LI^2\]
<p>Just as for the electric field, the energy is spread through the space where the field is. The <b>magnetic energy density</b> in vacuum is</p>
\[u = \frac{B^2}{2\mu_0}\]
<p>Compare: capacitor \(U = \tfrac12CV^2\) with \(u = \tfrac12\epsilon_0E^2\); inductor \(U = \tfrac12LI^2\) with \(u = B^2/2\mu_0\).</p>`,
keys:[{t:"Energy stored in an inductor",f:R`U = \tfrac12LI^2`},{t:"Magnetic energy density",f:R`u = \frac{B^2}{2\mu_0}`}],
deriv:[{h:"Deriving U = ½LI² and u = B²/2μ₀",
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="Power delivered to an inductor while its current grows from zero to I; the energy is the area under the curve L i against i, a triangle of area one half L I squared">
<rect width="520" height="210" rx="14" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="60" y1="180" x2="480" y2="180"/><line x1="60" y1="180" x2="60" y2="20"/></g>
<path d="M60 180 L400 40 L400 180 Z" fill="#0f9d8a" fill-opacity=".25"/><line x1="60" y1="180" x2="400" y2="40" stroke="#7b2ff2" stroke-width="4"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="20" y="30" fill="currentColor">Li</text><text x="470" y="200" fill="currentColor">i</text><text x="392" y="200" fill="currentColor">I</text><text x="290" y="160" fill="#0f9d8a">area = ½LI²</text></g></svg>`,
cap:"The work to raise the current from 0 to I is the area under Li against i: a triangle.",
given:[R`To push current \(i\) against the back-emf, the source supplies power \(P = \mathcal E i = Li\dfrac{di}{dt}\).`,R`Solenoid: \(L = \mu_0N^2A/l\), \(B = \mu_0Ni/l\), field volume \(Al\).`],
s:[R`<b>Energy for a small step.</b> \(dU = P\,dt = Li\,di\).`,R`<b>Add up from 0 to I.</b>\[U = \int_0^ILi\,di = \tfrac12LI^2\]`,R`<b>Use solenoid formulas.</b> \(U = \tfrac12\dfrac{\mu_0N^2A}{l}I^2\). Write \(I = \dfrac{Bl}{\mu_0N}\):\[U = \tfrac12\frac{\mu_0N^2A}{l}\cdot\frac{B^2l^2}{\mu_0^2N^2} = \frac{B^2}{2\mu_0}Al\]`,R`<b>Divide by the volume Al.</b>\[u = \frac{B^2}{2\mu_0}\]`],
result:R`U = \tfrac12LI^2, \qquad u = \frac{B^2}{2\mu_0}`,rnote:"Like u = ½ε₀E² for the electric field, this holds for any magnetic field, not just in a solenoid."}],
hist:R`The idea that energy resides in the field itself was developed by <b>Maxwell</b> (<b>1865–1873</b>). Superconducting magnetic energy storage (SMES) devices, built from the <b>1970s</b>, store grid energy in the fields of huge superconducting coils.`,
worked:[{q:"A 3.1 mH inductor carries 2.0 A. How much energy is stored?",s:[R`\(U = \tfrac12LI^2 = \tfrac12(3.1\times10^{-3})(2.0)^2 = 6.3\times10^{-3}\ \text{J}\).`]},
{q:"Find the energy density in a 1.5 T MRI magnet.",s:[R`\(u = \dfrac{B^2}{2\mu_0} = \dfrac{(1.5)^2}{2(4\pi\times10^{-7})} = 9.0\times10^5\ \text{J/m}^3\).`,R`Nearly a megajoule in each cubic metre of the bore: compare the ~40 J/m³ maximum for an electric field in air.`]}],
short:[{q:"Where is the energy of a current-carrying inductor stored?",a:"In its magnetic field."},{q:"If the current in an inductor is tripled, how does its stored energy change?",a:"It becomes 9 times larger (U ∝ I²)."}],
mcq:[{q:"Energy in an inductor is…",o:["LI","½LI²","½L²I","LI²"],a:1,s:"½LI²."},{q:"Magnetic energy density is…",o:["B²/2μ₀","μ₀B²/2","B/2μ₀","½ε₀B²"],a:0,s:"u = B²/2μ₀."},{q:"Doubling B multiplies u by…",o:["2","4","½","1"],a:1,s:"u ∝ B²."}]},

{title:"R–L circuits",
notes:R`<p>Connect a battery to a resistor and inductor in series. The current cannot jump to its final value \(\mathcal E/R\) at once; the inductor's back-emf slows it down. It rises <b>exponentially</b>:</p>
\[i = \frac{\mathcal E}{R}\left(1 - e^{-(R/L)t}\right)\]
<ul><li>The <b>time constant</b> is \(\tau = L/R\). After one τ, the current reaches 63% of its final value.</li><li>If the battery is removed (and the circuit stays closed through R), the current dies away: \(i = I_0e^{-(R/L)t}\).</li><li>Compare R–C circuits (Chapter 26): there τ = RC.</li></ul>`,
keys:[{t:"Time constant",f:R`\tau = \frac{L}{R}`},{t:"Growth and decay of current",f:R`i = \frac{\mathcal E}{R}\left(1 - e^{-t/\tau}\right), \qquad i = I_0e^{-t/\tau}`}],
deriv:[{h:"Deriving the current growth in an R–L circuit",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Series circuit of battery, resistor and inductor, and a graph of current rising from zero towards emf over R, reaching 63 percent at t equals L over R">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<path d="M30 50 H70 l6 -10 l12 20 l12 -20 l12 20 l6 -10 H140 c 6 -16 14 -16 18 0 c 4 -16 12 -16 18 0 c 4 -16 12 -16 18 0 H210 V170 H30 V120 M18 120 H42 M24 108 H36 M30 108 V50" fill="none" stroke="currentColor" stroke-width="3"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="250" y1="190" x2="500" y2="190"/><line x1="250" y1="190" x2="250" y2="30"/></g>
<path d="${Array.from({length:100},(_,i)=>{const t=i/99*5;return (i?'L':'M')+(250+t*48).toFixed(1)+' '+(190-140*(1-Math.exp(-t))).toFixed(1)}).join(' ')}" fill="none" stroke="#7b2ff2" stroke-width="3.5"/>
<line x1="250" y1="50" x2="500" y2="50" stroke="#7b2ff2" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="298" y1="190" x2="298" y2="101" stroke="#ff5a36" stroke-width="1.5" stroke-dasharray="4 4"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="80" y="34" fill="currentColor">R</text><text x="160" y="34" fill="currentColor">L</text><text x="0" y="122" fill="currentColor">ℰ</text><text x="440" y="44" fill="#7b2ff2">ℰ/R</text><text x="304" y="176" fill="#ff5a36">63% at t = L/R</text><text x="480" y="208" fill="currentColor">t</text><text x="238" y="30" fill="currentColor">i</text></g></svg>`,
cap:"The inductor holds the current back at first; it then rises towards ℰ/R.",
given:[R`Loop rule: \(\mathcal E - iR - L\dfrac{di}{dt} = 0\).`,R`At \(t = 0\), \(i = 0\).`],
s:[R`<b>Rearrange.</b> \(L\dfrac{di}{dt} = \mathcal E - iR = -R\left(i - \dfrac{\mathcal E}{R}\right)\).`,R`<b>Separate.</b>\[\frac{di}{i - \mathcal E/R} = -\frac RL\,dt\]`,R`<b>Integrate from (0, 0) to (t, i).</b>\[\ln\frac{i - \mathcal E/R}{-\mathcal E/R} = -\frac RLt\]`,R`<b>Undo the log.</b> \(i - \dfrac{\mathcal E}{R} = -\dfrac{\mathcal E}{R}e^{-(R/L)t}\), so\[i = \frac{\mathcal E}{R}\left(1 - e^{-(R/L)t}\right)\]`,R`<b>Starting rate.</b> At t = 0, \(di/dt = \mathcal E/L\): all the battery voltage appears across the inductor.`],
result:R`i = \frac{\mathcal E}{R}\left(1 - e^{-(R/L)t}\right), \qquad \tau = \frac LR`,rnote:"Units: H/Ω = (V·s/A)/(V/A) = s."}],
hist:R`<b>Hermann von Helmholtz</b> worked out the exponential rise of current in a circuit with self-inductance in <b>1851</b>.`,
worked:[{q:"A 0.50 H inductor and 10 Ω resistor are connected to a 12 V battery. Find τ, the final current, and the current after one time constant.",s:[R`\(\tau = L/R = 0.50/10 = 0.050\ \text{s}\).`,R`Final current: \(\mathcal E/R = 1.2\ \text{A}\).`,R`At \(t = \tau\): \(i = 1.2(1 - e^{-1}) = 0.76\ \text{A}\).`]}],
short:[{q:"Right after closing the switch, what is the current in an R–L circuit and why?",a:"Zero: the inductor's back-emf equals the battery emf at that instant, opposing any sudden change."},{q:"Long after closing the switch, how does the inductor behave?",a:"Like a plain wire: the current is steady, so there is no induced emf."}],
mcq:[{q:"τ for an R–L circuit is…",o:["RL","R/L","L/R","1/RL"],a:2,s:"τ = L/R."},{q:"After one time constant, i is about … of its final value.",o:["37%","50%","63%","100%"],a:2,s:"1 − e⁻¹."},{q:"Increasing R in an R–L circuit makes τ…",o:["longer","shorter","the same","zero"],a:1,s:"τ = L/R."}]},

{title:"L–C circuits",
notes:R`<p>Charge a capacitor, then connect it across an inductor. The capacitor discharges through the inductor, building up a current. The inductor's field then keeps the current going, charging the capacitor the <b>other way</b>. And back again. Energy sloshes between the capacitor's electric field and the inductor's magnetic field, like a mass on a spring.</p>
\[q = Q\cos(\omega t + \phi), \qquad \omega = \frac{1}{\sqrt{LC}}\]
<div class="scroll"><table><tr><th>Mass on spring</th><th>L–C circuit</th></tr><tr><td>displacement x</td><td>charge q</td></tr><tr><td>velocity v</td><td>current i</td></tr><tr><td>mass m</td><td>inductance L</td></tr><tr><td>spring constant k</td><td>1/C</td></tr><tr><td>ω = √(k/m)</td><td>ω = 1/√(LC)</td></tr><tr><td>½kx² + ½mv²</td><td>q²/2C + ½Li²</td></tr></table></div>
<p>L–C circuits pick out one frequency: turning a radio dial changes C to tune to a station.</p>`,
keys:[{t:"Natural angular frequency",f:R`\omega = \frac{1}{\sqrt{LC}}`},{t:"Energy is conserved",f:R`\frac{q^2}{2C} + \tfrac12Li^2 = \frac{Q^2}{2C}`}],
deriv:[{h:"Deriving the L–C oscillation",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="An inductor connected across a charged capacitor, and graphs of charge (cosine) and current (sine), a quarter cycle apart">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<path d="M40 60 H100 M100 45 V75 M112 45 V75 M112 60 H170 V90 c 16 6 16 14 0 18 c 16 4 16 12 0 18 c 16 4 16 12 0 18 V170 H40 V60" fill="none" stroke="currentColor" stroke-width="3"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="230" y1="110" x2="500" y2="110"/><line x1="230" y1="30" x2="230" y2="190"/></g>
<path d="${Array.from({length:130},(_,i)=>{const t=i/129*4*Math.PI;return (i?'L':'M')+(230+i*2).toFixed(1)+' '+(110-65*Math.cos(t)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3"/>
<path d="${Array.from({length:130},(_,i)=>{const t=i/129*4*Math.PI;return (i?'L':'M')+(230+i*2).toFixed(1)+' '+(110+45*Math.sin(t)).toFixed(1)}).join(' ')}" fill="none" stroke="#ff5a36" stroke-width="3" stroke-dasharray="6 4"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="96" y="36" fill="currentColor">C</text><text x="186" y="120" fill="currentColor">L</text><text x="400" y="36" fill="#2448d8">charge q</text><text x="400" y="206" fill="#ff5a36">current i (dashed)</text></g></svg>`,
cap:"Charge and current oscillate a quarter cycle apart, just like position and velocity of a mass on a spring.",
given:[R`Loop rule with no battery or resistor: \(-L\dfrac{di}{dt} - \dfrac qC = 0\).`,R`\(i = dq/dt\).`],
s:[R`<b>Write the loop rule in terms of q.</b>\[L\frac{d^2q}{dt^2} + \frac qC = 0 \;\Rightarrow\; \frac{d^2q}{dt^2} = -\frac{1}{LC}q\]`,R`<b>Recognise SHM.</b> This is the same equation as \(\dfrac{d^2x}{dt^2} = -\dfrac kmx\) (Chapter 14), with \(\omega^2 = \dfrac1{LC}\).`,R`<b>Solution.</b> \(q = Q\cos(\omega t + \phi)\), \(\omega = \dfrac1{\sqrt{LC}}\).`,R`<b>Current.</b> \(i = \dfrac{dq}{dt} = -\omega Q\sin(\omega t + \phi)\): a quarter cycle out of step with q.`,R`<b>Energy check.</b> \(\dfrac{q^2}{2C} + \tfrac12Li^2 = \dfrac{Q^2}{2C}\left[\cos^2 + \sin^2\right] = \dfrac{Q^2}{2C}\), constant (using \(L\omega^2 = 1/C\)).`],
result:R`\omega = \frac{1}{\sqrt{LC}}`,rnote:"Bigger L or C: slower oscillation, just as a heavier mass or softer spring oscillates more slowly."}],
anim:"lc",
hist:R`<b>Lord Kelvin</b> predicted in <b>1853</b> that discharging a Leyden jar through a coil would oscillate, and <b>Berend Feddersen</b> photographed the oscillating spark in <b>1857</b>. <b>Heinrich Hertz</b> used L–C sparks to make the first radio waves in <b>1887</b>.`,
worked:[{q:"Find the natural frequency of a circuit with L = 10 mH and C = 1.0 μF.",s:[R`\(\omega = \dfrac1{\sqrt{(10\times10^{-3})(1.0\times10^{-6})}} = 1.0\times10^4\ \text{rad/s}\).`,R`\(f = \omega/2\pi = 1.6\times10^3\ \text{Hz}\).`]},
{q:"A radio has a 0.25 mH coil. What capacitance tunes it to a 1.0 MHz station?",s:[R`\(C = \dfrac1{\omega^2L} = \dfrac{1}{(2\pi\times10^6)^2(2.5\times10^{-4})} = 1.0\times10^{-10}\ \text{F} = 100\ \text{pF}\).`]}],
short:[{q:"What plays the role of mass in an L–C circuit?",a:"The inductance L, which resists changes in current as mass resists changes in velocity."},{q:"When the capacitor is fully charged, what is the current?",a:"Zero; all the energy is in the electric field."},{q:"Why does a real L–C circuit's oscillation die out?",a:"Real wires have resistance, which turns the energy into heat (and some is radiated)."}],
mcq:[{q:"ω for an L–C circuit is…",o:["√(LC)","1/√(LC)","LC","1/LC"],a:1,s:"ω = 1/√(LC)."},{q:"Quadrupling C changes the frequency by a factor of…",o:["4","2","½","¼"],a:2,s:"ω ∝ 1/√C."},{q:"When the current is maximum, the capacitor charge is…",o:["maximum","zero","half","negative maximum"],a:1,s:"Quarter cycle apart."}]},

{title:"L–R–C circuits",
notes:R`<p>Add a resistor to an L–C circuit and the oscillations <b>die away</b>, just like a damped spring (Chapter 14). Energy leaks out as heat in R.</p>
<ul><li><b>Underdamped</b> (small R): oscillates at \(\omega' = \sqrt{\dfrac1{LC} - \dfrac{R^2}{4L^2}}\) with a decaying amplitude \(Qe^{-(R/2L)t}\).</li><li><b>Critically damped</b> (\(R = 2\sqrt{L/C}\)): returns to zero as fast as possible without oscillating.</li><li><b>Overdamped</b> (large R): creeps back to zero slowly, no oscillation.</li></ul>`,
keys:[{t:"Underdamped L–R–C",f:R`q = Qe^{-(R/2L)t}\cos(\omega' t + \phi), \qquad \omega' = \sqrt{\frac{1}{LC} - \frac{R^2}{4L^2}}`},{t:"Critical damping",f:R`R = 2\sqrt{\frac{L}{C}}`}],
deriv:[{h:"Deriving the damped oscillation",
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="Graph of capacitor charge in an L R C circuit: an oscillation whose amplitude shrinks inside an exponential envelope">
<rect width="520" height="210" rx="14" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="40" y1="105" x2="500" y2="105"/><line x1="40" y1="20" x2="40" y2="190"/></g>
<path d="${Array.from({length:230},(_,i)=>{const t=i/229*6*Math.PI;return (i?'L':'M')+(40+i*2).toFixed(1)+' '+(105-80*Math.exp(-t/8)*Math.cos(t)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3"/>
<path d="${Array.from({length:230},(_,i)=>{const t=i/229*6*Math.PI;return (i?'L':'M')+(40+i*2).toFixed(1)+' '+(105-80*Math.exp(-t/8)).toFixed(1)}).join(' ')}" fill="none" stroke="#ff5a36" stroke-width="2" stroke-dasharray="5 4"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="300" y="40" fill="#ff5a36">envelope Q e^(−Rt/2L)</text><text x="300" y="190" fill="#2448d8">charge q(t)</text></g></svg>`,
cap:"Resistance makes the oscillation shrink exponentially.",
given:[R`Loop rule: \(-L\dfrac{di}{dt} - iR - \dfrac qC = 0\) with \(i = dq/dt\).`],
s:[R`<b>Write it for q.</b>\[L\frac{d^2q}{dt^2} + R\frac{dq}{dt} + \frac qC = 0\]`,R`<b>Compare with a damped spring</b> \(m\ddot x + b\dot x + kx = 0\): \(m \to L\), \(b \to R\), \(k \to 1/C\).`,R`<b>Borrow the damped-SHM solution.</b> For \(b^2 < 4km\): \(x = Ae^{-(b/2m)t}\cos(\omega't + \phi)\) with \(\omega' = \sqrt{k/m - b^2/4m^2}\).`,R`<b>Translate.</b>\[q = Qe^{-(R/2L)t}\cos(\omega't + \phi), \qquad \omega' = \sqrt{\frac1{LC} - \frac{R^2}{4L^2}}\]`,R`<b>Critical damping</b> when \(\omega' = 0\): \(\dfrac{R^2}{4L^2} = \dfrac1{LC}\), i.e. \(R = 2\sqrt{L/C}\).`],
result:R`\omega' = \sqrt{\frac{1}{LC} - \frac{R^2}{4L^2}}`,rnote:"Mechanical and electrical oscillators obey identical equations, an example of how the same mathematics describes different physics."}],
hist:R`The analogy between electrical circuits and mechanical oscillators was developed by <b>Lord Rayleigh</b> in <i>The Theory of Sound</i> (<b>1877</b>) and became a standard engineering tool in the early <b>1900s</b>.`,
worked:[{q:"An L–R–C circuit has L = 0.50 H, C = 2.0 μF and R = 200 Ω. Find ω₀, ω′ and the critical resistance.",s:[R`\(\omega_0 = 1/\sqrt{LC} = 1/\sqrt{1.0\times10^{-6}} = 1000\ \text{rad/s}\).`,R`\(\omega' = \sqrt{10^6 - (200/1.0)^2} = \sqrt{9.6\times10^5} = 980\ \text{rad/s}\).`,R`\(R_{\text{crit}} = 2\sqrt{L/C} = 2\sqrt{2.5\times10^5} = 1000\ \Omega\).`]}],
short:[{q:"What role does R play in an L–R–C circuit?",a:"It is like friction: it turns electrical energy into heat and makes the oscillations die out."},{q:"What does critical damping mean?",a:"The resistance is just enough to stop oscillation; the charge returns to zero as fast as possible without swinging past it."}],
mcq:[{q:"In the spring analogy, R corresponds to…",o:["mass","spring constant","damping constant b","displacement"],a:2,s:"R ↔ b."},{q:"Increasing R (still underdamped) makes ω′…",o:["larger","smaller","unchanged","infinite"],a:1,s:"More damping, slower oscillation."},{q:"With R above 2√(L/C), the circuit is…",o:["underdamped","critically damped","overdamped","undamped"],a:2,s:"No oscillation."}]}
]};
})();
