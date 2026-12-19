/* Physicstos · Chapter 44 · Particles and the Cosmos. Original text written for Physicstos. */
(()=>{const R=String.raw;
const T=(x,y,t,c='currentColor',s=12,a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Inter,sans-serif" font-size="${s}" font-weight="700" fill="${c}">${t}</text>`;
window.PT_CH[44]={
intro:R`The final chapter joins the smallest scales to the largest. What is everything made of, and what holds it together? And where did it all come from? The answers, the Standard Model of particles and the Big Bang model of the universe, turn out to depend on each other: the early universe was the greatest particle accelerator of all.`,
topics:[

{title:"Fundamental particles",
notes:R`<p>By 1932 physics seemed simple: protons, neutrons and electrons made all matter. Then came a flood of new particles from cosmic rays and accelerators.</p>
<ul><li><b>Antimatter</b>: every particle has an antiparticle with the same mass and opposite charge. An electron (e⁻) and a positron (e⁺) can <b>annihilate</b> into photons, and a photon with enough energy can <b>create</b> a pair.</li><li>Particles are sorted by spin. <b>Fermions</b> (half-integer spin: electrons, quarks, neutrinos) obey the exclusion principle and make up matter. <b>Bosons</b> (integer spin: photons, gluons, W, Z, Higgs) carry forces.</li><li><b>Leptons</b> do not feel the strong force: electron, muon, tau, and three kinds of neutrino. <b>Hadrons</b> feel the strong force: <b>baryons</b> (proton, neutron) and <b>mesons</b> (pions, kaons).</li><li>Conservation laws decide which reactions are allowed: charge, energy, momentum, and also <b>baryon number</b> and <b>lepton number</b>.</li></ul>`,
keys:[{t:"Pair annihilation",f:R`e^- + e^+ \to \gamma + \gamma, \qquad E_\gamma = m_ec^2 = 0.511\ \text{MeV each (at rest)}`},{t:"Minimum photon energy for pair creation",f:R`E_\gamma \ge 2m_ec^2 = 1.022\ \text{MeV}`}],
deriv:[{h:"Photons from electron–positron annihilation",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="An electron and a positron at rest meet and annihilate into two gamma-ray photons that fly off in opposite directions">
<rect width="520" height="200" rx="16" fill="var(--soft)"/>
<circle cx="200" cy="100" r="14" fill="#2448d8"/>${T(200,105,'e⁻','#fff',11,'middle')}<circle cx="232" cy="100" r="14" fill="#ff5a36"/>${T(232,105,'e⁺','#fff',11,'middle')}
<path d="${Array.from({length:61},(_,i)=>(i?'L':'M')+(260+i*3)+' '+(100+8*Math.sin(i*.8)).toFixed(1)).join(' ')}" fill="none" stroke="#e8590c" stroke-width="2.5"/>
<path d="${Array.from({length:51},(_,i)=>(i?'L':'M')+(172-i*3)+' '+(100+8*Math.sin(i*.8)).toFixed(1)).join(' ')}" fill="none" stroke="#e8590c" stroke-width="2.5"/>
${T(440,80,'γ 0.511 MeV','#e8590c')}${T(30,80,'γ 0.511 MeV','#e8590c')}${T(216,150,'total momentum 0 → photons back to back','currentColor',12,'middle')}</svg>`,
cap:"The mass of both particles turns entirely into light.",
given:[R`Electron and positron at rest; \(m_ec^2 = 0.511\) MeV.`],
s:[R`<b>Energy before.</b> \(2m_ec^2 = 1.022\ \text{MeV}\).`,R`<b>Momentum before.</b> Zero. A single photon always carries momentum \(E/c\), so <b>one photon is impossible</b>; at least two must leave in opposite directions.`,R`<b>Share equally.</b> Equal and opposite momenta mean equal energies: each photon has 0.511 MeV.`,R`<b>Wavelength.</b> \(\lambda = \dfrac{hc}{E} = \dfrac{1240\ \text{eV nm}}{511\,000\ \text{eV}} = 2.43\ \text{pm}\): gamma rays.`],
result:R`E_\gamma = 0.511\ \text{MeV}, \quad \lambda = 2.43\ \text{pm}`,rnote:"PET scanners detect exactly these back-to-back 511 keV photon pairs from positron-emitting tracers."}],
hist:R`<b>Paul Dirac</b> predicted antimatter from his relativistic equation in <b>1928</b>; <b>Carl Anderson</b> found the positron in cosmic rays in <b>1932</b>. The muon was found in <b>1936</b>, the pion by <b>Cecil Powell</b> in <b>1947</b>. <b>Wolfgang Pauli</b> proposed the neutrino in <b>1930</b>; <b>Cowan</b> and <b>Reines</b> detected it in <b>1956</b>.`,
worked:[{q:"Is p + p → p + π⁺ allowed? (π⁺ is a meson with baryon number 0)",s:[R`Charge: 2 → 2 ✓.`,R`Baryon number: 1 + 1 = 2 before, 1 + 0 = 1 after ✗.`,R`Forbidden. (p + p → p + n + π⁺ is allowed.)`]}],
short:[{q:"What is antimatter?",a:"Particles with the same mass as ordinary particles but opposite charge and other opposite quantum numbers."},{q:"What is the difference between a lepton and a hadron?",a:"Hadrons feel the strong force; leptons don't."},{q:"Why can't an electron–positron pair at rest annihilate into one photon?",a:"Total momentum is zero, but a single photon always carries momentum."}],
mcq:[{q:"The antiparticle of the electron is the…",o:["proton","positron","neutrino","photon"],a:1,s:"Positive electron."},{q:"Which is a lepton?",o:["proton","pion","muon","neutron"],a:2,s:"Heavy electron."},{q:"Minimum γ energy to create an e⁻e⁺ pair:",o:["0.511 MeV","1.022 MeV","938 MeV","13.6 eV"],a:1,s:"Two electron masses (near a nucleus)."}]},

{title:"Particle accelerators",
notes:R`<p>To make heavy particles you need concentrated energy (E = mc²), and to see small things you need short wavelengths (λ = h/p). Both mean very fast particles.</p>
<ul><li><b>Linear accelerators</b> push charged particles through a line of electric fields (SLAC: 3 km long).</li><li>The <b>cyclotron</b> bends particles in a magnetic field so they pass the same accelerating gap again and again. The frequency \(f = \dfrac{qB}{2\pi m}\) does not depend on speed (at non-relativistic speeds).</li><li><b>Synchrotrons</b> raise B as particles gain energy, keeping them on a fixed ring. The <b>Large Hadron Collider</b> (CERN, 27 km ring) collides protons of 6.8 TeV each.</li><li><b>Colliders beat fixed targets</b>: in a head-on collision of equal beams, the whole energy is available to make new particles, with nothing wasted on the motion of the centre of mass.</li><li>Detectors track the debris using magnetic fields (curvature gives momentum) and calorimeters (energy).</li></ul>`,
keys:[{t:"Cyclotron frequency",f:R`f = \frac{qB}{2\pi m}, \qquad r = \frac{mv}{qB}`},{t:"Available energy, fixed target",f:R`E_a = \sqrt{2mc^2\,E}\ \text{(for } E \gg mc^2\text{)}`}],
deriv:[{h:"Why the cyclotron frequency doesn't depend on speed",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Top view of a cyclotron: two D-shaped electrodes with a gap between them, a spiral path of a proton growing outward, magnetic field into the page">
<rect width="520" height="230" rx="16" fill="var(--soft)"/>
<path d="M245 20 A95 95 0 0 0 245 210 Z" fill="#2448d8" opacity=".15" stroke="#2448d8" stroke-width="2"/><path d="M275 20 A95 95 0 0 1 275 210 Z" fill="#2448d8" opacity=".15" stroke="#2448d8" stroke-width="2"/>
<path d="${(()=>{let d='M260 115',y=115,r=10,side=1;for(let k=0;k<9;k++){const ny=y-side*2*r;d+=` A${r} ${r} 0 0 1 260 ${ny.toFixed(1)}`;y=ny;r+=8;side=-side}return d})()}" fill="none" stroke="#ff5a36" stroke-width="2"/>
${T(165,30,'D','#2448d8',14)}${T(345,30,'D','#2448d8',14)}${T(380,120,'B into page ⊗')}${T(380,140,'gap: alternating E field')}${T(380,170,'f = qB / 2πm','#e8590c',13)}</svg>`,
cap:"Each half-turn takes the same time, so a fixed-frequency voltage keeps kicking the particle at the gap.",
given:[R`Magnetic force \(qvB\) supplies centripetal force.`],
s:[R`<b>Radius.</b> \(qvB = \dfrac{mv^2}{r}\Rightarrow r = \dfrac{mv}{qB}\).`,R`<b>Time per turn.</b> \(T = \dfrac{2\pi r}{v} = \dfrac{2\pi m}{qB}\): the speed cancels.`,R`<b>Frequency.</b> \(f = \dfrac{1}{T} = \dfrac{qB}{2\pi m}\).`,R`<b>Limit.</b> Near light speed the effective mass grows (γm), the particle falls out of step: hence synchrotrons.`],
result:R`f = \frac{qB}{2\pi m}`,rnote:"For protons in 1.0 T: f = 15.2 MHz, a radio frequency."}],
hist:R`<b>Ernest Lawrence</b> built the first cyclotron in <b>1931</b> (it fitted in his hand; Nobel Prize 1939). The <b>CERN</b> laboratory was founded in <b>1954</b>. The <b>Large Hadron Collider</b> began operating in <b>2008</b>; in <b>2012</b> it found the Higgs boson.`,
worked:[{q:"A proton (6.8 TeV) at the LHC: find γ and how far below c it travels. (mc² = 0.938 GeV)",s:[R`\(\gamma = E/mc^2 = 6800/0.938 = 7250\).`,R`\(1 - v/c \approx \dfrac{1}{2\gamma^2} = 9.5\times10^{-9}\): only about 3 m/s slower than light.`]}],
short:[{q:"Why do physicists need higher energies to study smaller structures?",a:"Resolution is limited by de Broglie wavelength λ = h/p; smaller λ needs larger momentum."},{q:"Why are colliders preferred to fixed targets?",a:"In a head-on collision all the energy is available to create new particles; with a fixed target much goes into moving the centre of mass."}],
mcq:[{q:"Cyclotron frequency depends on…",o:["speed","radius","q, B and m","the voltage"],a:2,s:"f = qB/2πm."},{q:"The LHC ring is about… around.",o:["27 m","2.7 km","27 km","270 km"],a:2,s:"27 km tunnel."},{q:"In a particle detector a magnetic field measures…",o:["mass","momentum","spin","colour"],a:1,s:"r = p/qB."}]},

{title:"The four interactions",
notes:R`<p>All forces in nature come from just four fundamental interactions:</p>
<div class="scroll"><table><tr><th>Interaction</th><th>Relative strength</th><th>Range</th><th>Carrier</th><th>Acts on</th></tr>
<tr><td><b>Strong</b></td><td>1</td><td>≈ 10⁻¹⁵ m</td><td>gluons</td><td>quarks (hadrons)</td></tr>
<tr><td><b>Electromagnetic</b></td><td>1/137</td><td>infinite</td><td>photon</td><td>charged particles</td></tr>
<tr><td><b>Weak</b></td><td>≈ 10⁻⁶</td><td>≈ 10⁻¹⁸ m</td><td>W⁺, W⁻, Z⁰</td><td>quarks and leptons</td></tr>
<tr><td><b>Gravity</b></td><td>≈ 10⁻³⁸</td><td>infinite</td><td>(graviton, not seen)</td><td>everything with energy</td></tr></table></div>
<p>In quantum field theory, forces work by exchanging <b>virtual particles</b>. A virtual particle of mass m can exist only briefly (uncertainty principle, Δt ≈ ħ/mc²), so it travels a distance of about \(\hbar/mc\): <b>heavy carriers give short ranges</b>, massless ones give infinite range.</p>
<ul><li>The weak interaction causes beta decay and lets the Sun burn hydrogen. Its W and Z are very heavy (80 and 91 GeV), hence its tiny range.</li><li>Gravity is by far the weakest, yet it dominates the cosmos because it is always attractive and long-range.</li></ul>`,
keys:[{t:"Range of a force from its carrier mass",f:R`r \approx \frac{\hbar}{mc} = \frac{\hbar c}{mc^2}, \qquad \hbar c = 197\ \text{MeV fm}`}],
deriv:[{h:"Yukawa's estimate of the nuclear force range",
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="Feynman-style diagram: two nucleons exchange a virtual pion across a distance of about 1.4 femtometres">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="3"><line x1="120" y1="190" x2="120" y2="20"/><line x1="400" y1="190" x2="400" y2="20"/></g>
<line x1="120" y1="120" x2="400" y2="80" stroke="#ff5a36" stroke-width="3" stroke-dasharray="8 6"/>
${T(108,205,'nucleon','currentColor',12,'middle')}${T(412,205,'nucleon','currentColor',12,'middle')}${T(260,86,'virtual π (140 MeV)','#ff5a36',13,'middle')}${T(30,30,'time ↑')}${T(260,150,'range ≈ ħc / mc² ≈ 1.4 fm','#2448d8',13,'middle')}</svg>`,
cap:"A virtual particle borrows energy for a short time; the heavier it is, the shorter it can travel.",
given:[R`Energy–time uncertainty: \(\Delta E\,\Delta t \approx \hbar\).`,R`Nuclear force range ≈ 1.5 fm (measured).`],
s:[R`<b>Energy borrowed.</b> Creating a carrier of mass m needs \(\Delta E = mc^2\).`,R`<b>How long it may last.</b> \(\Delta t \approx \dfrac{\hbar}{mc^2}\).`,R`<b>How far it gets.</b> Even at nearly c: \(r \approx c\,\Delta t = \dfrac{\hbar}{mc}\).`,R`<b>Turn it round.</b> For \(r \approx 1.4\) fm: \(mc^2 \approx \dfrac{\hbar c}{r} = \dfrac{197\ \text{MeV fm}}{1.4\ \text{fm}} \approx 140\ \text{MeV}\).`],
result:R`m_\pi c^2 \approx \frac{\hbar c}{r} \approx 140\ \text{MeV}`,rnote:"Yukawa predicted a particle of about 100–200 MeV in 1935; the pion (140 MeV) was found in 1947."}],
hist:R`<b>Hideki Yukawa</b> proposed meson exchange in <b>1935</b> (Nobel Prize 1949). <b>Sheldon Glashow</b>, <b>Abdus Salam</b> and <b>Steven Weinberg</b> unified the electromagnetic and weak forces in the <b>1960s</b> (Nobel 1979); the W and Z were found at CERN in <b>1983</b> by <b>Carlo Rubbia</b> and <b>Simon van der Meer</b>.`,
worked:[{q:"Estimate the range of the weak force from the W mass (80.4 GeV).",s:[R`\(r \approx \dfrac{197\ \text{MeV fm}}{80\,400\ \text{MeV}} = 2.5\times10^{-3}\ \text{fm} = 2.5\times10^{-18}\ \text{m}\).`]}],
short:[{q:"Why is the electromagnetic force long-range?",a:"Its carrier, the photon, is massless."},{q:"Why does gravity dominate the universe even though it is weakest?",a:"It is long-range and always attractive, while electric charges cancel out in bulk matter."}],
mcq:[{q:"The carrier of the strong force is the…",o:["photon","gluon","W boson","graviton"],a:1,s:"Gluons bind quarks."},{q:"Beta decay is caused by the… interaction.",o:["strong","electromagnetic","weak","gravitational"],a:2,s:"W boson."},{q:"Heavier force carrier → range is…",o:["longer","shorter","the same","infinite"],a:1,s:"r ≈ ħ/mc."}]},

{title:"Quarks",
notes:R`<p>Hundreds of hadrons are found, but they are all built from just six kinds (<b>flavours</b>) of <b>quark</b>, which have <b>fractional charges</b>:</p>
<div class="scroll"><table><tr><th>Quark</th><th>Charge</th><th>Mass (approx.)</th></tr>
<tr><td>up (u)</td><td>+2/3 e</td><td>2 MeV/c²</td></tr><tr><td>down (d)</td><td>−1/3 e</td><td>5 MeV/c²</td></tr>
<tr><td>charm (c)</td><td>+2/3 e</td><td>1.3 GeV/c²</td></tr><tr><td>strange (s)</td><td>−1/3 e</td><td>95 MeV/c²</td></tr>
<tr><td>top (t)</td><td>+2/3 e</td><td>173 GeV/c²</td></tr><tr><td>bottom (b)</td><td>−1/3 e</td><td>4.2 GeV/c²</td></tr></table></div>
<ul><li><b>Baryons</b> are three quarks: proton = uud, neutron = udd. <b>Mesons</b> are a quark and an antiquark: π⁺ = u d̄.</li><li>Quarks carry a strong-force charge called <b>colour</b> (red, green, blue). Only colour-neutral ("white") combinations exist freely.</li><li><b>Confinement</b>: the force between quarks does not weaken with distance. Pulling two apart stores so much energy that new quark–antiquark pairs form; you never get a lone quark.</li><li>Most of the proton's mass (938 MeV) comes not from its quarks (≈ 9 MeV) but from the energy of the gluon field binding them.</li></ul>`,
keys:[{t:"Proton and neutron",f:R`p = uud:\ \tfrac23+\tfrac23-\tfrac13 = +1, \qquad n = udd:\ \tfrac23-\tfrac13-\tfrac13 = 0`}],
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="A proton drawn as two up quarks and one down quark coloured red, green and blue, connected by gluon springs; a neutron as one up and two down quarks">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
${[[140,'proton',['u','u','d']],[380,'neutron',['u','d','d']]].map(([cx,n,q])=>`<circle cx="${cx}" cy="100" r="78" fill="none" stroke="currentColor" stroke-width="2" opacity=".4"/>${[[0,-40],[-36,26],[36,26]].map(([dx,dy],i)=>`<path d="M${cx} 100 ${Array.from({length:8},(_,k)=>`L${(cx+dx*(k+1)/8+((k%2)?4:-4)).toFixed(1)} ${(100+dy*(k+1)/8).toFixed(1)}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".6"/><circle cx="${cx+dx}" cy="${100+dy}" r="18" fill="${['#ff5a36','#0f9d8a','#2448d8'][i]}"/>${T(cx+dx,100+dy+5,q[i],'#fff',14,'middle')}`).join('')}${T(cx,200,n+' ('+q.join('')+')','currentColor',13,'middle')}`).join('')}</svg>`,
cap:"Three quarks, one of each colour, held by gluons (springs). The total colour is neutral.",
hist:R`<b>Murray Gell-Mann</b> and <b>George Zweig</b> independently proposed quarks in <b>1964</b> (Gell-Mann took the name from James Joyce). Electron-scattering experiments at <b>SLAC</b> in <b>1968</b> saw point-like pieces inside the proton. The top quark, heaviest of all, was found at <b>Fermilab</b> in <b>1995</b>.`,
worked:[{q:"The Ω⁻ baryon is made of sss. Check its charge.",s:[R`\(3\times(-\tfrac13) = -1\) ✓.`]},{q:"What is the charge of a meson made of c and s̄?",s:[R`\(+\tfrac23 + \tfrac13 = +1\) (the antiquark has the opposite charge).`]}],
short:[{q:"Why has no one ever seen a free quark?",a:"Confinement: pulling quarks apart creates new quark–antiquark pairs instead of a lone quark."},{q:"What is colour in particle physics?",a:"The strong-force charge carried by quarks and gluons; it has nothing to do with visual colour."},{q:"Where does most of the proton's mass come from?",a:"The energy of the gluon field and the quarks' motion inside it, not the quark masses."}],
mcq:[{q:"A neutron is…",o:["uud","udd","uds","ud̄"],a:1,s:"Charge 0."},{q:"Mesons contain…",o:["three quarks","a quark and an antiquark","two quarks","leptons"],a:1,s:"q q̄."},{q:"The charge of a down quark is…",o:["+1/3 e","−1/3 e","+2/3 e","−2/3 e"],a:1,s:"Down type."}]},

{title:"The Standard Model",
notes:R`<p>The <b>Standard Model</b> is the theory of all known particles and three of the four forces (not gravity). It has been tested to extraordinary precision.</p>
<ul><li><b>Matter</b>: 6 quarks and 6 leptons in three <b>generations</b>; ordinary matter uses only the first (u, d, e, ν_e).</li><li><b>Forces</b>: photon (EM), gluons (strong), W and Z (weak).</li><li><b>The Higgs boson</b>: particles gain mass by interacting with the Higgs field, which fills all space. The heavier the particle, the more strongly it couples. Found at 125 GeV in 2012.</li></ul>
<p><b>What it can't explain</b>: gravity; why neutrinos have tiny masses; dark matter and dark energy; why there is far more matter than antimatter. So physicists believe it is a very good approximation to a deeper theory.</p>`,
keys:[{t:"Particle content",f:R`\text{12 fermions (6 quarks + 6 leptons)} + \text{12 gauge bosons} + \text{Higgs}`}],
fig:R`<svg viewBox="0 0 520 260" role="img" aria-label="Standard Model table: three generations of quarks (up, down; charm, strange; top, bottom) and leptons (electron, electron neutrino; muon, muon neutrino; tau, tau neutrino), plus force carriers gluon, photon, Z, W, and the Higgs boson">
<rect width="520" height="260" rx="16" fill="var(--soft)"/>
${[['u','c','t'],['d','s','b'],['e','μ','τ'],['νₑ','νμ','ντ']].map((row,r)=>row.map((p,c)=>`<rect x="${30+c*78}" y="${30+r*52}" width="70" height="44" rx="8" fill="${r<2?'#7b2ff2':'#0f9d8a'}" opacity=".85"/>${T(30+c*78+35,30+r*52+28,p,'#fff',16,'middle')}`).join('')).join('')}
${['g','γ','Z','W'].map((p,r)=>`<rect x="280" y="${30+r*52}" width="70" height="44" rx="8" fill="#e8590c" opacity=".9"/>${T(315,30+r*52+28,p,'#fff',16,'middle')}`).join('')}
<rect x="370" y="30" width="70" height="44" rx="8" fill="#ff5a36"/>${T(405,58,'H','#fff',16,'middle')}
${T(65,22,'I','currentColor',11,'middle')}${T(143,22,'II','currentColor',11,'middle')}${T(221,22,'III','currentColor',11,'middle')}
${T(30,250,'■ quarks','#7b2ff2')}${T(110,250,'■ leptons','#0f9d8a')}${T(200,250,'■ force carriers','#e8590c')}${T(330,250,'■ Higgs','#ff5a36')}${T(370,120,'generations','currentColor',11)}${T(370,136,'I, II, III →','currentColor',11)}</svg>`,
cap:"The whole Standard Model on one card.",
hist:R`The Standard Model came together in the <b>1970s</b>. <b>Peter Higgs</b>, <b>François Englert</b>, <b>Robert Brout</b> and others proposed the mass mechanism in <b>1964</b>; the ATLAS and CMS experiments at the LHC announced the Higgs boson on <b>4 July 2012</b> (Nobel Prize to Higgs and Englert, 2013).`,
worked:[{q:"How many times heavier than the proton is the Higgs boson?",s:[R`\(125\ \text{GeV}/0.938\ \text{GeV} \approx 133\).`]}],
short:[{q:"Which force is missing from the Standard Model?",a:"Gravity."},{q:"What does the Higgs field do?",a:"It gives mass to the fundamental particles that interact with it."},{q:"Which generation makes up ordinary matter?",a:"The first: up and down quarks, the electron and the electron neutrino."}],
mcq:[{q:"How many quark flavours are there?",o:["3","4","6","12"],a:2,s:"u d c s t b."},{q:"The Higgs boson was discovered in…",o:["1964","1983","1995","2012"],a:3,s:"At the LHC."},{q:"Which is NOT explained by the Standard Model?",o:["beta decay","dark matter","the photon","quark charges"],a:1,s:"Open problem."}]},

{title:"The expanding universe",
notes:R`<p>In the 1920s astronomers found that distant galaxies are all moving <b>away</b> from us, and the farther they are, the faster. This is <b>Hubble's law</b>:</p>
\[v = H_0d, \qquad H_0 \approx 70\ \text{km/s per Mpc}\]
<p>(1 megaparsec, Mpc = 3.26 million light-years.) Speeds are measured from the <b>redshift</b> of spectral lines, \(z = \Delta\lambda/\lambda \approx v/c\) for small z.</p>
<ul><li>We are not at the centre. <b>Space itself is stretching</b>, carrying galaxies apart: from <i>any</i> galaxy, all others appear to recede, like dots on an inflating balloon.</li><li>Run it backwards: everything was once together. The <b>Hubble time</b> \(1/H_0 \approx 14\) billion years estimates the age of the universe.</li><li>Galaxies spin too fast for their visible matter: there is unseen <b>dark matter</b>. And since 1998 we know the expansion is <b>accelerating</b>, driven by mysterious <b>dark energy</b>. Today's mix: about 5% ordinary matter, 27% dark matter, 68% dark energy.</li></ul>`,
keys:[{t:"Hubble's law",f:R`v = H_0d`},{t:"Age estimate",f:R`t \approx \frac{1}{H_0} \approx 14\ \text{billion years}`},{t:"Critical density",f:R`\rho_c = \frac{3H_0^2}{8\pi G}`}],
deriv:[{h:"Critical density: will the universe expand forever?",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A sphere of the universe of radius r with a galaxy of mass m on its edge moving outward at speed H r; inside, mass M pulls it back">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<circle cx="200" cy="110" r="86" fill="#2448d8" opacity=".12" stroke="#2448d8" stroke-width="2"/>
${Array.from({length:40},(_,i)=>{const a=i*2.4,r=80*Math.sqrt((i+.5)/40);return `<circle cx="${(200+r*Math.cos(a)).toFixed(1)}" cy="${(110+r*Math.sin(a)).toFixed(1)}" r="2.5" fill="#2448d8"/>`}).join('')}
<line x1="200" y1="110" x2="286" y2="110" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="286" cy="110" r="7" fill="#ff5a36"/>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="296" y1="110" x2="360" y2="110"/><path d="M356 104 L366 110 L356 116z"/></g>
${T(236,102,'r')}${T(300,94,'m','#ff5a36')}${T(370,114,'v = H r','#ff5a36')}${T(150,212,'mass M = (4/3)πr³ρ inside','#2448d8')}</svg>`,
cap:"A galaxy at the edge of a sphere escapes only if its expansion speed beats the pull of the mass inside.",
given:[R`Galaxy speed \(v = H_0r\).`,R`Mass inside \(M = \tfrac43\pi r^3\rho\).`,R`Escape when kinetic energy ≥ gravitational binding: \(\tfrac12mv^2 \ge \dfrac{GMm}{r}\).`],
s:[R`<b>Borderline case.</b> \(\tfrac12mH_0^2r^2 = \dfrac{Gm}{r}\cdot\tfrac43\pi r^3\rho_c\).`,R`<b>Cancel m and r².</b> \(\tfrac12H_0^2 = \tfrac43\pi G\rho_c\).`,R`<b>Solve.</b> \(\rho_c = \dfrac{3H_0^2}{8\pi G}\).`,R`<b>Number.</b> \(H_0 = 70\ \text{km/s/Mpc} = 2.27\times10^{-18}\ \text{s}^{-1}\): \(\rho_c = \dfrac{3(2.27\times10^{-18})^2}{8\pi(6.67\times10^{-11})} = 9.2\times10^{-27}\ \text{kg/m}^3\), about 5 protons per cubic metre.`],
result:R`\rho_c = \frac{3H_0^2}{8\pi G} \approx 9\times10^{-27}\ \text{kg/m}^3`,rnote:"Observations show the universe is very close to this critical density, once dark matter and dark energy are counted."}],
anim:"hubble",
hist:R`<b>Vesto Slipher</b> measured galaxy redshifts from <b>1912</b>. <b>Georges Lemaître</b> (<b>1927</b>) and <b>Edwin Hubble</b> (<b>1929</b>) found that speed grows with distance. <b>Vera Rubin</b> showed in the <b>1970s</b> that galaxies' rotation demands dark matter. <b>Saul Perlmutter</b>, <b>Brian Schmidt</b> and <b>Adam Riess</b> discovered accelerating expansion in <b>1998</b> (Nobel 2011).`,
worked:[{q:"A galaxy is 100 Mpc away. How fast does it recede, and what is its redshift?",s:[R`\(v = (70)(100) = 7000\ \text{km/s}\).`,R`\(z \approx v/c = 7000/300\,000 = 0.023\).`]},
{q:"Find the Hubble time for H₀ = 70 km/s/Mpc.",s:[R`1 Mpc = \(3.086\times10^{19}\) km, so \(1/H_0 = \dfrac{3.086\times10^{19}}{70}\ \text{s} = 4.41\times10^{17}\ \text{s}\).`,R`Divide by \(3.156\times10^7\) s/yr: 14.0 billion years.`]}],
short:[{q:"Does Hubble's law mean we are at the centre of the universe?",a:"No. Every observer in a uniformly expanding universe sees all others receding the same way."},{q:"How do astronomers measure a galaxy's recession speed?",a:"From the redshift of its spectral lines."},{q:"What evidence suggests dark matter exists?",a:"Galaxies rotate too fast at their edges to be held by their visible matter alone (also lensing and galaxy clusters)."}],
mcq:[{q:"Hubble's law: v = …",o:["H₀/d","H₀d","H₀d²","d/H₀"],a:1,s:"Linear."},{q:"Dark energy makes up about… of the universe.",o:["5%","27%","68%","95%"],a:2,s:"Biggest share."},{q:"1/H₀ is roughly…",o:["14 million yr","14 billion yr","4.5 billion yr","140 billion yr"],a:1,s:"Hubble time."}]},

{title:"The Big Bang",
notes:R`<p>The <b>Big Bang</b> theory says the universe began about <b>13.8 billion years</b> ago in an extremely hot, dense state and has been expanding and cooling ever since. It was not an explosion into space; space itself expanded everywhere.</p>
<ul><li><b>First seconds</b>: a hot soup of quarks, leptons and photons. As it cooled, quarks combined into protons and neutrons (about 10⁻⁶ s).</li><li><b>First few minutes</b>: <b>Big Bang nucleosynthesis</b> fused about 25% of the mass into helium-4, with traces of deuterium and lithium. The predicted amounts match what we observe.</li><li><b>380 000 years</b>: at about 3000 K electrons joined nuclei to form neutral atoms, and the universe became transparent. That light still fills space, stretched by expansion into the <b>cosmic microwave background</b> (CMB) at 2.725 K.</li><li>Gravity then pulled the slightly denser regions together into stars and galaxies (first stars after ≈ 100–200 million years).</li></ul>
<p>Three pillars of evidence: Hubble expansion, the CMB, and the abundances of light elements.</p>`,
keys:[{t:"CMB temperature and peak",f:R`T = 2.725\ \text{K}, \qquad \lambda_{\max} = \frac{2.898\times10^{-3}\ \text{m K}}{T} = 1.06\ \text{mm}`},{t:"Stretching of light",f:R`1+z = \frac{\lambda_{\text{obs}}}{\lambda_{\text{emit}}} = \frac{T_{\text{then}}}{T_{\text{now}}}`}],
deriv:[{h:"How much the universe has stretched since the CMB was released",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Timeline of the universe from the Big Bang: quarks to protons at a microsecond, helium made in the first minutes, atoms and the CMB at 380 thousand years, first stars at about 200 million years, today at 13.8 billion years">
<rect width="520" height="230" rx="16" fill="var(--soft)"/>
<defs><linearGradient id="bbg" x1="0" x2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".15" stop-color="#ff5a36"/><stop offset=".45" stop-color="#7b2ff2"/><stop offset="1" stop-color="#14183a"/></linearGradient></defs>
<path d="M30 115 L500 40 L500 190 Z" fill="url(#bbg)" opacity=".85"/>
${[[60,'10⁻⁶ s','protons'],[120,'3 min','helium'],[210,'380 000 yr','CMB, atoms'],[320,'200 Myr','first stars'],[470,'13.8 Gyr','today']].map(([x,t,e],i)=>`<line x1="${x}" y1="${i%2?200:30}" x2="${x}" y2="${i%2?180:50}" stroke="currentColor" stroke-width="2"/>${T(x,i%2?214:24,t+' · '+e,'currentColor',11,'middle')}`).join('')}</svg>`,
cap:"The universe has cooled from trillions of kelvin to 2.7 K.",
given:[R`Atoms formed at \(T_{\text{then}} \approx 3000\ \text{K}\).`,R`CMB today \(T_{\text{now}} = 2.725\ \text{K}\).`,R`Blackbody radiation stays blackbody as it stretches, with \(T \propto 1/\lambda\) (Wien's law).`],
s:[R`<b>Wavelengths stretch with space.</b> Every wavelength grows by the same factor as the universe, \(1+z\).`,R`<b>Temperature follows.</b> Since \(\lambda_{\max}T\) is constant, T falls by the same factor.`,R`<b>Compute.</b> \(1+z = \dfrac{3000}{2.725} \approx 1100\).`,R`<b>Meaning.</b> Distances in the universe have grown about 1100 times since the CMB was emitted; the light, once orange-hot (peak ≈ 1 μm), now peaks at 1.06 mm in microwaves.`],
result:R`1+z_{\text{CMB}} \approx 1100`,rnote:"The CMB is the oldest light we can see, a baby picture of the universe."}],
hist:R`<b>Georges Lemaître</b> proposed the "primeval atom" in <b>1931</b>. <b>Ralph Alpher</b> and <b>George Gamow</b> calculated helium production in <b>1948</b>, and Alpher and <b>Robert Herman</b> predicted leftover radiation at about 5 K. <b>Arno Penzias</b> and <b>Robert Wilson</b> found the CMB by accident in <b>1965</b> (Nobel 1978). The <b>COBE</b> satellite (<b>1992</b>) measured its perfect blackbody spectrum and tiny ripples; <b>WMAP</b> and <b>Planck</b> mapped them in detail.`,
worked:[{q:"Find the peak wavelength of the CMB today.",s:[R`\(\lambda_{\max} = \dfrac{2.898\times10^{-3}}{2.725} = 1.06\times10^{-3}\ \text{m}\): microwaves.`]},
{q:"Typical photon energy at T = 10¹⁰ K (one second after the Big Bang)? Could it make electron–positron pairs?",s:[R`\(kT = (8.62\times10^{-5}\ \text{eV/K})(10^{10}\ \text{K}) = 0.86\ \text{MeV}\).`,R`Comparable to 1.022 MeV: yes, photons were constantly creating and annihilating e⁺e⁻ pairs.`]}],
short:[{q:"Give three pieces of evidence for the Big Bang.",a:"Galaxies receding by Hubble's law; the cosmic microwave background; the observed abundances of hydrogen, helium and light elements."},{q:"Why couldn't light travel freely before 380 000 years?",a:"Free electrons scattered photons constantly; only when neutral atoms formed did the universe become transparent."},{q:"Where did the Big Bang happen?",a:"Everywhere: all of space was once in that hot dense state; it was not an explosion from a single point in space."}],
mcq:[{q:"The age of the universe is about…",o:["4.6 billion yr","13.8 billion yr","100 billion yr","6000 yr"],a:1,s:"From CMB data."},{q:"The CMB temperature is…",o:["0 K","2.7 K","300 K","3000 K"],a:1,s:"Microwaves."},{q:"About what fraction of ordinary matter's mass became helium in the Big Bang?",o:["1%","25%","75%","100%"],a:1,s:"Nucleosynthesis."}]}
]};
})();
