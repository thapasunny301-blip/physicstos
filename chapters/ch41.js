/* Physicstos · Chapter 41 · Atomic Structure. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[41]={
intro:R`Why is the periodic table shaped the way it is? Why are neon and argon so unreactive while sodium explodes in water? The answers come from solving Schrödinger's equation in three dimensions, adding one strange property called spin, and one simple rule: no two electrons can be in the same state.`,
topics:[

{title:"The Schrödinger equation in 3D",
notes:R`<p>Atoms are three-dimensional, so the wave function depends on \(x, y, z\):</p>
\[-\frac{\hbar^2}{2m}\left(\frac{\partial^2\psi}{\partial x^2} + \frac{\partial^2\psi}{\partial y^2} + \frac{\partial^2\psi}{\partial z^2}\right) + U\psi = E\psi\]
<ul><li>In 3D, a state needs <b>three quantum numbers</b>, one for each direction of freedom.</li><li>For a cubic box of side \(L\): \(E = \dfrac{(n_X^2 + n_Y^2 + n_Z^2)\pi^2\hbar^2}{2mL^2}\).</li><li>Different combinations can give the <b>same energy</b>: (2, 1, 1), (1, 2, 1) and (1, 1, 2) all have \(n^2\)-sum 6. Such states are <b>degenerate</b>. Degeneracy is a sign of symmetry, and it is crucial for understanding atoms.</li></ul>
<p>For an atom, the potential depends only on distance from the nucleus, so we use spherical coordinates (r, θ, φ), which leads to the quantum numbers n, l and m_l.</p>`,
keys:[{t:"3D cubical box",f:R`E = \frac{(n_X^2 + n_Y^2 + n_Z^2)\pi^2\hbar^2}{2mL^2}`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Energy levels of a particle in a cubical box: the lowest is single (1,1,1), the next is triple-degenerate (2,1,1), (1,2,1), (1,1,2)">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
${[[3,['(1,1,1)']],[6,['(2,1,1)','(1,2,1)','(1,1,2)']],[9,['(2,2,1)','(2,1,2)','(1,2,2)']],[11,['(3,1,1)','(1,3,1)','(1,1,3)']]].map(([s,ls])=>{const y=200-s*15;return ls.map((l,i)=>`<line x1="${80+i*120}" y1="${y}" x2="${170+i*120}" y2="${y}" stroke="#2448d8" stroke-width="3"/><text x="${125+i*120}" y="${y-6}" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="currentColor">${l}</text>`).join('')+`<text x="440" y="${y+4}" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#ff5a36">${s}E₀ ${ls.length>1?'('+ls.length+' states)':''}</text>`}).join('')}
<text x="20" y="40" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="currentColor">E ↑</text></svg>`,
cap:"Symmetry of the cube makes several states share the same energy: degeneracy.",
hist:R`<b>Erwin Schrödinger</b> solved the hydrogen atom with his equation in his first wave-mechanics paper in <b>January 1926</b>, getting exactly the Bohr energies but with a far richer picture of the states.`,
worked:[{q:"An electron is in a cubical box. Which energy level has (n_X, n_Y, n_Z) = (2, 2, 1), and how many states share it?",s:[R`Sum of squares: \(4 + 4 + 1 = 9\), so \(E = 9E_0\) with \(E_0 = \pi^2\hbar^2/2mL^2\).`,R`The same sum comes from (2,2,1), (2,1,2), (1,2,2): 3 states (degeneracy 3).`]}],
short:[{q:"Why do states in 3D need three quantum numbers?",a:"There are three independent directions of motion, each with its own quantised behaviour."},{q:"What is degeneracy?",a:"Different quantum states having exactly the same energy."}],
mcq:[{q:"The ground state of a cubical box is…",o:["(0,0,0)","(1,0,0)","(1,1,1)","(1,1,2)"],a:2,s:"No quantum number can be 0."},{q:"Degeneracy usually comes from…",o:["friction","symmetry","temperature","charge"],a:1,s:"Equivalent directions."},{q:"How many states share E = 6E₀ in a cube?",o:["1","2","3","6"],a:2,s:"(2,1,1) and permutations."}]},

{title:"The hydrogen atom",
notes:R`<p>Solving Schrödinger's equation for hydrogen gives states labelled by three quantum numbers:</p>
<div class="scroll"><table><tr><th>Number</th><th>Name</th><th>Values</th><th>Sets</th></tr>
<tr><td>\(n\)</td><td>principal</td><td>1, 2, 3, …</td><td>energy \(E_n = -13.6\ \text{eV}/n^2\)</td></tr>
<tr><td>\(l\)</td><td>orbital</td><td>0, 1, …, n − 1</td><td>size of angular momentum \(L = \sqrt{l(l+1)}\,\hbar\)</td></tr>
<tr><td>\(m_l\)</td><td>magnetic</td><td>−l, …, 0, …, +l</td><td>its z-component \(L_z = m_l\hbar\)</td></tr></table></div>
<ul><li>The energies match Bohr's exactly, but the electron is a 3D probability <b>cloud</b>, not a planet on an orbit.</li><li>Letters for l: s (0), p (1), d (2), f (3). So "2p" means n = 2, l = 1.</li><li>For each n there are \(n^2\) combinations of l and m_l, all with the same energy (in hydrogen).</li><li>\(L\) can never point exactly along z, since \(|m_l| < \sqrt{l(l+1)}\): another uncertainty effect.</li></ul>`,
keys:[{t:"Hydrogen quantum numbers",f:R`E_n = -\frac{13.6\ \text{eV}}{n^2}, \quad L = \sqrt{l(l+1)}\,\hbar, \quad L_z = m_l\hbar`}],
deriv:[{h:"Counting the states for each n",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Orbital shapes: a spherical s cloud, a dumbbell-shaped p orbital, and a four-lobed d orbital">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<circle cx="90" cy="110" r="50" fill="#2448d8" fill-opacity=".35"/>
<ellipse cx="260" cy="70" rx="28" ry="42" fill="#ff5a36" fill-opacity=".4"/><ellipse cx="260" cy="150" rx="28" ry="42" fill="#2448d8" fill-opacity=".4"/>
${[[45,0],[135,0],[225,0],[315,0]].map(([a],i)=>`<ellipse cx="${430+40*Math.cos(a*Math.PI/180)}" cy="${110-40*Math.sin(a*Math.PI/180)}" rx="16" ry="30" transform="rotate(${-a+90} ${430+40*Math.cos(a*Math.PI/180)} ${110-40*Math.sin(a*Math.PI/180)})" fill="${i%2?'#2448d8':'#ff5a36'}" fill-opacity=".4"/>`).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700" text-anchor="middle"><text x="90" y="200" fill="currentColor">s (l = 0)</text><text x="260" y="210" fill="currentColor">p (l = 1)</text><text x="430" y="200" fill="currentColor">d (l = 2)</text></g></svg>`,
cap:"The shape of the probability cloud depends on l.",
given:[R`For a given n, \(l = 0, 1, \ldots, n-1\).`,R`For a given l, \(m_l\) takes \(2l + 1\) values.`],
s:[R`<b>Count m_l values for each l.</b> \(2l + 1\).`,R`<b>Add over all l from 0 to n − 1.</b>\[\sum_{l=0}^{n-1}(2l + 1) = 2\cdot\frac{(n-1)n}{2} + n = n^2\]`,R`<b>Example, n = 3.</b> l = 0 (1 state), l = 1 (3), l = 2 (5): total 9 = 3².`],
result:R`\text{number of }(l, m_l)\text{ states for level }n = n^2`,rnote:"Including electron spin (two values), each level holds 2n² states: 2, 8, 18, 32, …"}],
hist:R`<b>Arnold Sommerfeld</b> added elliptical orbits and the l quantum number to Bohr's model in <b>1916</b>. Schrödinger's <b>1926</b> solution gave all three quantum numbers naturally. The s, p, d, f labels come from 19th-century spectroscopy: <b>sharp</b>, <b>principal</b>, <b>diffuse</b>, <b>fundamental</b>.`,
worked:[{q:"List the possible l and m_l values for n = 3, and the size of L for the 3d state.",s:[R`l = 0: m_l = 0. l = 1: m_l = −1, 0, 1. l = 2: m_l = −2, −1, 0, 1, 2. Total 9.`,R`3d means l = 2: \(L = \sqrt{2\cdot3}\,\hbar = \sqrt6\,\hbar = 2.58\times10^{-34}\ \text{J\,s}\).`]}],
short:[{q:"Why can't L point exactly along the z-axis?",a:"Its largest z-component is lħ, which is always less than its size √(l(l+1))ħ."},{q:"What does '2p' mean?",a:"n = 2, l = 1."},{q:"How many (l, m_l) states does n = 4 have?",a:"16."}],
mcq:[{q:"For n = 2, l can be…",o:["0 only","0 or 1","1 or 2","0, 1 or 2"],a:1,s:"0 to n − 1."},{q:"For l = 3, m_l has… values.",o:["3","4","6","7"],a:3,s:"2l + 1."},{q:"An s state has l = …",o:["0","1","2","3"],a:0,s:"Spherical."}]},

{title:"The Zeeman effect",
notes:R`<p>An orbiting electron is a tiny current loop, so it has a <b>magnetic moment</b>. In an external magnetic field \(\vec B\) along z, its energy shifts depending on \(m_l\):</p>
\[U = m_l\mu_BB, \qquad \mu_B = \frac{e\hbar}{2m} = 5.788\times10^{-5}\ \text{eV/T}\]
<p>\(\mu_B\) is the <b>Bohr magneton</b>. A level with a given \(l\) splits into \(2l + 1\) equally spaced sublevels, so a single spectral line splits into several closely spaced lines: the <b>Zeeman effect</b>. Astronomers use it to measure magnetic fields on the Sun and other stars.</p>`,
keys:[{t:"Zeeman energy shift",f:R`U = m_l\mu_BB, \qquad \mu_B = \frac{e\hbar}{2m}`}],
deriv:[{h:"Deriving the Bohr magneton",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Left: an electron in a circular orbit acts like a current loop with a magnetic moment. Right: in a magnetic field a p level splits into three levels with m_l = +1, 0, -1">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<ellipse cx="120" cy="120" rx="80" ry="30" fill="none" stroke="#2448d8" stroke-width="3"/>
<circle cx="120" cy="120" r="7" fill="#ff5a36"/><circle cx="198" cy="125" r="6" fill="#2448d8"/>
<g stroke="#7b2ff2" stroke-width="3" fill="#7b2ff2"><line x1="120" y1="110" x2="120" y2="40"/><path d="M114 46 L120 34 L126 46z"/></g>
<line x1="300" y1="120" x2="360" y2="120" stroke="currentColor" stroke-width="3"/>
<g stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"><line x1="360" y1="120" x2="400" y2="80"/><line x1="360" y1="120" x2="400" y2="160"/></g>
${[[80,'+1'],[120,'0'],[160,'−1']].map(([y,m])=>`<line x1="400" y1="${y}" x2="460" y2="${y}" stroke="#ff5a36" stroke-width="3"/><text x="466" y="${y+4}" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="currentColor">m_l = ${m}</text>`).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="130" y="44" fill="#7b2ff2">μ (moment)</text><text x="60" y="190" fill="currentColor">orbit = current loop</text><text x="290" y="110" fill="currentColor">B = 0</text><text x="380" y="200" fill="currentColor">B on: 3 levels</text></g></svg>`,
cap:"A p level (l = 1) splits into three in a magnetic field, spaced by μ_B B.",
given:[R`Magnetic moment of a current loop: \(\mu = IA\) (Chapter 27).`,R`Electron orbiting at radius \(r\), speed \(v\): period \(T = 2\pi r/v\), so current \(I = e/T\).`,R`Energy in a field: \(U = -\vec\mu\cdot\vec B\).`],
s:[R`<b>Moment of the orbit.</b> \(\mu = IA = \dfrac{ev}{2\pi r}\cdot\pi r^2 = \dfrac{evr}{2}\).`,R`<b>Write in terms of L = mvr.</b> \(\mu = \dfrac{e}{2m}L\).`,R`<b>z-component.</b> \(\mu_z = -\dfrac{e}{2m}L_z = -\dfrac{e}{2m}m_l\hbar\) (minus: the electron is negative).`,R`<b>Energy.</b> \(U = -\mu_zB = m_l\dfrac{e\hbar}{2m}B = m_l\mu_BB\).`],
result:R`U = m_l\mu_B B, \qquad \mu_B = \frac{e\hbar}{2m} = 5.788\times10^{-5}\ \text{eV/T}`,rnote:"The shifts are tiny compared with atomic energies (a few eV), but easily measured with good spectrometers."}],
hist:R`<b>Pieter Zeeman</b> saw sodium lines broaden in a magnetic field in <b>1896</b>; <b>Hendrik Lorentz</b> explained it, and they shared the Nobel Prize in <b>1902</b>. <b>George Ellery Hale</b> used it in <b>1908</b> to discover the strong magnetic fields of sunspots.`,
worked:[{q:"A hydrogen atom in the 2p state sits in a 1.00 T field. Find the energy spacing between the split levels, and the wavelength change of the 656 nm line.",s:[R`Spacing: \(\mu_BB = 5.79\times10^{-5}\ \text{eV}\).`,R`\(\Delta\lambda = \dfrac{\lambda^2\Delta E}{hc} = \dfrac{(656\ \text{nm})^2(5.79\times10^{-5})}{1240\ \text{eV\,nm}} = 0.020\ \text{nm}\).`]}],
short:[{q:"Why does an orbiting electron have a magnetic moment?",a:"Its circulating charge is a tiny current loop."},{q:"Into how many sublevels does a d level (l = 2) split?",a:"Five (m_l = −2 to +2)."}],
mcq:[{q:"The Bohr magneton is…",o:["eħ/2m","2m/eħ","eh/m","ħ/2"],a:0,s:"Derived above."},{q:"A p level splits into… sublevels in a field.",o:["1","2","3","5"],a:2,s:"2l + 1 = 3."},{q:"The Zeeman effect is used to measure…",o:["star temperatures","magnetic fields of stars","distances","masses"],a:1,s:"Line splitting."}]},

{title:"Electron spin",
notes:R`<p>Some Zeeman splittings come in pairs, which l can't explain. And in the <b>Stern–Gerlach experiment</b>, a beam of silver atoms (with l = 0) passing through an uneven magnetic field split into exactly <b>two</b> beams.</p>
<p>The explanation: the electron has its own built-in angular momentum, called <b>spin</b>, as if it were spinning (though it isn't literally a spinning ball):</p>
\[S = \sqrt{s(s+1)}\,\hbar = \sqrt{\tfrac34}\,\hbar, \qquad S_z = m_s\hbar, \quad m_s = \pm\tfrac12\]
<ul><li>"Spin up" (m_s = +½) and "spin down" (m_s = −½).</li><li>So a complete description of an electron in an atom needs <b>four</b> quantum numbers: \(n, l, m_l, m_s\).</li><li>Spin gives the electron a magnetic moment of about one Bohr magneton. Lined-up electron spins make iron magnetic; nuclear spins are what MRI scanners detect.</li><li>Interaction between spin and orbital motion slightly splits levels (<b>fine structure</b>), such as sodium's two famous yellow lines.</li></ul>`,
keys:[{t:"Electron spin",f:R`S = \sqrt{\tfrac34}\,\hbar, \qquad S_z = \pm\tfrac12\hbar`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Stern-Gerlach experiment: a beam of silver atoms passes between specially shaped magnet poles and splits into two separate spots on a screen">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<rect x="30" y="100" width="50" height="22" rx="4" fill="#9aa5c4"/>
<line x1="80" y1="111" x2="200" y2="111" stroke="#2448d8" stroke-width="4"/>
<path d="M200 40 L320 40 L300 90 L220 90 Z" fill="#ff5a36"/><path d="M200 180 L320 180 L320 132 L200 132 Z" fill="#2448d8"/>
<path d="M200 111 Q300 111 460 60" fill="none" stroke="#2448d8" stroke-width="4"/><path d="M200 111 Q300 111 460 162" fill="none" stroke="#2448d8" stroke-width="4"/>
<rect x="460" y="30" width="10" height="160" fill="currentColor" opacity=".5"/>
<circle cx="458" cy="60" r="6" fill="#ff5a36"/><circle cx="458" cy="162" r="6" fill="#ff5a36"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="20" y="92" fill="currentColor">silver atoms</text><text x="230" y="70" fill="#fff">N</text><text x="250" y="160" fill="#fff">S</text><text x="340" y="40" fill="currentColor">spin up</text><text x="340" y="200" fill="currentColor">spin down</text></g></svg>`,
cap:"Not a smear, but exactly two spots: the electron's spin has only two possible orientations.",
hist:R`<b>Otto Stern</b> and <b>Walther Gerlach</b> did their experiment in Frankfurt in <b>1922</b>. <b>George Uhlenbeck</b> and <b>Samuel Goudsmit</b>, two graduate students, proposed electron spin in <b>1925</b>. <b>Paul Dirac</b>'s relativistic equation (<b>1928</b>) showed spin arises naturally.`,
worked:[{q:"List all four quantum numbers for the possible states of an electron in a 2p level.",s:[R`n = 2, l = 1, m_l ∈ {−1, 0, +1}, m_s ∈ {+½, −½}.`,R`That's 3 × 2 = 6 states.`]}],
short:[{q:"What did the Stern–Gerlach experiment show?",a:"Atoms with an unpaired electron split into exactly two beams in a non-uniform magnetic field, revealing two spin states."},{q:"How many quantum numbers describe an electron in an atom?",a:"Four: n, l, m_l and m_s."}],
mcq:[{q:"m_s can be…",o:["0 only","±1","±½","any value"],a:2,s:"Spin ½."},{q:"Spin was proposed by…",o:["Bohr","Uhlenbeck and Goudsmit","Einstein","Rutherford"],a:1,s:"1925."},{q:"The size of the electron's spin angular momentum is…",o:["ħ/2","√(3/4) ħ","ħ","0"],a:1,s:"√(s(s+1)) ħ."}]},

{title:"The exclusion principle and the periodic table",
notes:R`<p><b>Pauli's exclusion principle</b>: no two electrons in an atom can have the same set of four quantum numbers \((n, l, m_l, m_s)\). Each state holds at most one electron.</p>
<p>Build atoms by adding electrons one at a time into the lowest available states:</p>
<ul><li>Each <b>subshell</b> (n, l) holds \(2(2l + 1)\) electrons: s 2, p 6, d 10, f 14. Each <b>shell</b> n holds \(2n^2\).</li><li>Filling order (roughly): 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, … (4s fills before 3d because inner electrons screen the nucleus less for penetrating s orbitals).</li><li>Elements with the same outer-electron pattern behave alike, giving the <b>columns</b> of the periodic table. Noble gases (He, Ne, Ar) have full shells and are inert; alkali metals (Li, Na, K) have one loosely held outer electron and react violently.</li></ul>
<div class="note">Without the exclusion principle, every electron would fall into 1s, there would be no chemistry, and you could walk through walls. Pauli's rule is why matter takes up space.</div>`,
keys:[{t:"Subshell and shell capacities",f:R`N_{\text{subshell}} = 2(2l + 1), \qquad N_{\text{shell}} = 2n^2`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Electron configuration of sodium shown as boxes: 1s with two arrows, 2s with two, 2p with six, and 3s with one unpaired electron">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
${[['1s',1,2,190],['2s',1,2,140],['2p',3,6,140],['3s',1,1,80]].map(([n,b,e,y],j)=>{const x0=[40,40,140,40][j];let s='';for(let i=0;i<b;i++){const x=x0+i*46;s+=`<rect x="${x}" y="${y-30}" width="40" height="34" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>`;const k=Math.min(2,Math.max(0,e-i))-(e>b&&i<e-b?0:0);const up=(i<e)?1:0,dn=(e>b&&i<e-b)?1:0;if(up)s+=`<path d="M${x+14} ${y-2} V${y-26} l-5 7 M${x+14} ${y-26} l5 7" stroke="#2448d8" stroke-width="2.5" fill="none"/>`;if(dn)s+=`<path d="M${x+27} ${y-26} V${y-2} l-5 -7 M${x+27} ${y-2} l5 -7" stroke="#ff5a36" stroke-width="2.5" fill="none"/>`}return s+`<text x="${x0-4}" y="${y+18}" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="currentColor">${n}</text>`}).join('')}
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="300" y="60" fill="currentColor">sodium, Z = 11</text><text x="300" y="86" fill="#2448d8">1s² 2s² 2p⁶ 3s¹</text><text x="300" y="120" fill="currentColor" font-size="12">one lonely outer electron:</text><text x="300" y="138" fill="currentColor" font-size="12">easily lost, very reactive</text></g></svg>`,
cap:"Each box holds at most two electrons with opposite spins. Sodium's lone 3s electron explains its chemistry.",
anim:"shells",
hist:R`<b>Wolfgang Pauli</b> (1900–1958) stated the exclusion principle in <b>1925</b> (Nobel Prize 1945). <b>Dmitri Mendeleev</b> arranged the periodic table in <b>1869</b>, leaving gaps for undiscovered elements, decades before anyone knew why it worked.`,
worked:[{q:"Write the ground-state configuration of chlorine (Z = 17) and explain why it readily gains an electron.",s:[R`1s² 2s² 2p⁶ 3s² 3p⁵ (2 + 2 + 6 + 2 + 5 = 17).`,R`Its 3p subshell is one short of full (6); gaining one electron completes it, like the noble gas argon.`]},
{q:"How many electrons can the n = 3 shell hold?",s:[R`\(2n^2 = 18\): 3s (2) + 3p (6) + 3d (10).`]}],
short:[{q:"State the exclusion principle.",a:"No two electrons in an atom can have the same four quantum numbers."},{q:"Why are the noble gases unreactive?",a:"Their outer shells are completely full, so they neither easily lose nor gain electrons."},{q:"Why are lithium, sodium and potassium in the same column?",a:"Each has a single s electron outside filled shells, so they react similarly."}],
mcq:[{q:"A p subshell holds up to… electrons.",o:["2","6","10","14"],a:1,s:"2(2·1 + 1)."},{q:"Neon's configuration is…",o:["1s² 2s² 2p⁶","1s² 2s² 2p⁴","1s² 2s² 2p⁶ 3s¹","1s² 2p⁸"],a:0,s:"Z = 10, full shell."},{q:"The n = 4 shell can hold…",o:["8","18","32","50"],a:2,s:"2n²."}]},

{title:"X-ray spectra",
notes:R`<p>When a fast electron knocks an electron out of the innermost (K) shell of a heavy atom, an electron from a higher shell drops in to fill the hole, emitting an X-ray photon. These <b>characteristic X-rays</b> are the sharp peaks on X-ray spectra (Chapter 38).</p>
<ul><li>The <b>K\(_\alpha\)</b> line comes from an L-shell (n = 2) electron dropping into the K shell (n = 1).</li><li>The dropping electron "sees" a nuclear charge of about \((Z - 1)e\): Z protons minus the one remaining K electron screening them.</li><li><b>Moseley's law</b>: \(E_{K\alpha} \approx (Z - 1)^2(10.2\ \text{eV})\). Measuring an element's X-ray lines gives its atomic number Z.</li></ul>`,
keys:[{t:"Moseley's law",f:R`E_{K\alpha} \approx (Z - 1)^2(10.2\ \text{eV})`}],
deriv:[{h:"Deriving Moseley's law",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A heavy atom with a missing K-shell electron; an L-shell electron drops into the gap and emits a K-alpha X-ray photon. The remaining K electron screens one unit of nuclear charge">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<circle cx="160" cy="110" r="14" fill="#ff5a36"/><circle cx="160" cy="110" r="45" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="160" cy="110" r="90" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="115" cy="110" r="7" fill="#2448d8"/><circle cx="205" cy="110" r="7" fill="none" stroke="#2448d8" stroke-width="2.5" stroke-dasharray="3 3"/>
<circle cx="250" cy="110" r="7" fill="#2448d8"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="243" y1="110" x2="216" y2="110"/><path d="M220 104 L210 110 L220 116z"/></g>
<path d="${Array.from({length:40},(_,i)=>{const x=260+i*5;return (i?'L':'M')+x+' '+(60-6*Math.sin(i*1.4)).toFixed(1)}).join(' ')}" fill="none" stroke="#7b2ff2" stroke-width="2.5"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="146" y="114" fill="#fff">Z</text><text x="196" y="96" fill="#2448d8">hole</text><text x="270" y="140" fill="currentColor">L (n = 2) → K (n = 1)</text><text x="370" y="50" fill="#7b2ff2">Kα X-ray</text><text x="60" y="200" fill="currentColor">one K electron left: screens 1 charge</text></g></svg>`,
cap:"The falling electron feels roughly Z − 1 protons' worth of charge.",
given:[R`Hydrogen-like energies for nuclear charge \(Z_{\text{eff}}e\): \(E_n = -\dfrac{Z_{\text{eff}}^2(13.6\ \text{eV})}{n^2}\).`,R`Screening by the remaining K electron: \(Z_{\text{eff}} \approx Z - 1\).`],
s:[R`<b>Energy drop from n = 2 to n = 1.</b>\[\Delta E = Z_{\text{eff}}^2(13.6\ \text{eV})\left(\frac11 - \frac14\right) = Z_{\text{eff}}^2(10.2\ \text{eV})\]`,R`<b>Insert screening.</b>\[E_{K\alpha} \approx (Z - 1)^2(10.2\ \text{eV})\]`,R`<b>Consequence.</b> \(\sqrt{E}\) (or \(\sqrt f\)) rises in a straight line with Z: exactly what Moseley found.`],
result:R`E_{K\alpha} \approx (Z - 1)^2(10.2\ \text{eV})`,rnote:"This gave the first direct measurement of atomic number, and showed gaps in the periodic table where elements were missing."}],
hist:R`<b>Henry Moseley</b> (1887–1915) measured the X-ray lines of many elements in <b>1913</b>, showing that atomic number (nuclear charge), not atomic mass, orders the periodic table. He was killed at Gallipoli in 1915, aged 27.`,
worked:[{q:"Estimate the Kα energy and wavelength for copper (Z = 29).",s:[R`\(E \approx (28)^2(10.2) = 8.0\times10^3\ \text{eV}\).`,R`\(\lambda = 1240/8000 = 0.155\ \text{nm}\). (Measured: 0.154 nm; this is the "copper Kα" used in labs worldwide.)`]},
{q:"An unknown element's Kα line is at 6.4 keV. What is it?",s:[R`\((Z - 1)^2 = 6400/10.2 = 627\), \(Z - 1 = 25\), \(Z = 26\): iron.`]}],
short:[{q:"Why do we use Z − 1 rather than Z in Moseley's law?",a:"The one remaining K-shell electron partly shields the nucleus, so the falling electron feels about Z − 1 charges."},{q:"How did Moseley's work improve the periodic table?",a:"It showed elements should be ordered by atomic number, fixed some misplaced pairs, and revealed missing elements."}],
mcq:[{q:"Kα X-rays come from electrons falling from…",o:["n = 3 to 2","n = 2 to 1","n = 1 to 2","∞ to 1"],a:1,s:"L to K."},{q:"Kα energy grows roughly as…",o:["Z","(Z − 1)²","1/Z","√Z"],a:1,s:"Moseley's law."},{q:"Moseley showed elements are ordered by…",o:["mass","atomic number","density","colour"],a:1,s:"Nuclear charge."}]},

{title:"Quantum entanglement",
notes:R`<p>Two particles can share a single quantum state, so that measuring one instantly tells you about the other, however far apart they are. They are <b>entangled</b>.</p>
<ul><li>Example: two electrons made with total spin zero. Neither has a definite spin direction until measured, but if one is found spin-up along some axis, the other will always be spin-down along that axis.</li><li>Einstein called this "spooky action at a distance" and argued quantum mechanics must be incomplete (the <b>EPR paper</b>, 1935): perhaps hidden instructions were set when the particles separated.</li><li><b>Bell's theorem</b> (1964) showed that any such "hidden variable" theory predicts different statistics from quantum mechanics. Experiments since the 1970s agree with quantum mechanics.</li><li>Entanglement can't be used to send messages faster than light: each person's own results look random until compared.</li><li>It is the resource behind <b>quantum cryptography</b>, <b>quantum teleportation</b> and <b>quantum computing</b>.</li></ul>`,
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="A source emits two entangled particles in opposite directions to two distant detectors; when one is measured spin up, the other is always found spin down">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
<circle cx="260" cy="100" r="16" fill="#7b2ff2"/>
<path d="M244 100 Q160 60 80 100" fill="none" stroke="#7b2ff2" stroke-width="2" stroke-dasharray="6 5"/><path d="M276 100 Q360 60 440 100" fill="none" stroke="#7b2ff2" stroke-width="2" stroke-dasharray="6 5"/>
<rect x="40" y="70" width="50" height="60" rx="8" fill="#2448d8" fill-opacity=".3" stroke="#2448d8" stroke-width="2"/><rect x="430" y="70" width="50" height="60" rx="8" fill="#ff5a36" fill-opacity=".3" stroke="#ff5a36" stroke-width="2"/>
<g stroke="#2448d8" stroke-width="3" fill="#2448d8"><line x1="65" y1="120" x2="65" y2="84"/><path d="M59 90 L65 80 L71 90z"/></g>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="455" y1="80" x2="455" y2="116"/><path d="M449 110 L455 120 L461 110z"/></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="210" y="140" fill="#7b2ff2">entangled pair</text><text x="30" y="160" fill="#2448d8">Alice: up</text><text x="420" y="160" fill="#ff5a36">Bob: down</text><text x="150" y="190" fill="currentColor">perfectly correlated, however far apart</text></g></svg>`,
cap:"Each result alone is random, but the two always match up.",
hist:R`<b>Einstein</b>, <b>Podolsky</b> and <b>Rosen</b> published their challenge in <b>1935</b>; <b>Schrödinger</b> coined the word "entanglement" the same year. <b>John Bell</b> derived his inequality in <b>1964</b>. <b>Alain Aspect</b>, <b>John Clauser</b> and <b>Anton Zeilinger</b> shared the <b>2022</b> Nobel Prize for experiments confirming entanglement.`,
short:[{q:"Can entanglement be used to send a message faster than light?",a:"No. Each observer's results are random on their own; correlations only appear when results are compared through ordinary communication."},{q:"What did Bell's theorem show?",a:"That no local hidden-variable theory can reproduce all the predictions of quantum mechanics; experiments side with quantum mechanics."},{q:"Give a technology based on entanglement.",a:"Quantum key distribution (quantum cryptography), quantum teleportation, or quantum computing."}],
mcq:[{q:"Einstein described entanglement as…",o:["beautiful","spooky action at a distance","impossible to test","classical"],a:1,s:"His famous phrase."},{q:"Bell's theorem concerns…",o:["gravity","hidden variables","relativity","X-rays"],a:1,s:"Local hidden-variable theories."},{q:"The 2022 Physics Nobel Prize was for…",o:["the Higgs boson","gravitational waves","entanglement experiments","exoplanets"],a:2,s:"Aspect, Clauser, Zeilinger."}]}
]};
})();
