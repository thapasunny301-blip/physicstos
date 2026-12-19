/* Physicstos · Chapter 40 · Quantum Mechanics. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[40]={
intro:R`If particles are waves, what is waving, and what rule does it obey? Quantum mechanics answers with the wave function and the Schrödinger equation. From one equation come energy levels, chemical bonds, transistors, and the strange ability of particles to pass through walls.`,
topics:[

{title:"Wave functions and the Schrödinger equation",
notes:R`<p>In quantum mechanics a particle is described by a <b>wave function</b> \(\Psi(x,t)\). It is not something you can see directly. Its meaning (Born's rule):</p>
\[|\Psi(x,t)|^2\,dx = \text{probability of finding the particle between } x \text{ and } x + dx\]
<ul><li>The probabilities must add to 1: \(\int|\Psi|^2dx = 1\) (<b>normalisation</b>).</li><li>The wave function obeys the <b>Schrödinger equation</b>. For a particle of mass \(m\) in a potential energy \(U(x)\), states of definite energy \(E\) satisfy the time-independent form:</li></ul>
\[-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + U(x)\psi = E\psi\]
<ul><li>Read it as "kinetic energy + potential energy = total energy", with kinetic energy linked to how sharply ψ curves.</li><li>Where \(E > U\) the wave function oscillates; where \(E < U\) (classically forbidden) it decays exponentially.</li></ul>`,
keys:[{t:"Probability density",f:R`P(x)\,dx = |\psi(x)|^2\,dx, \qquad \int_{-\infty}^{\infty}|\psi|^2\,dx = 1`},{t:"Time-independent Schrödinger equation",f:R`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + U(x)\psi(x) = E\psi(x)`}],
deriv:[{h:"Checking the Schrödinger equation with a free particle",
fig:R`<svg viewBox="0 0 520 190" role="img" aria-label="A free particle's wave function: a sinusoid of wavelength lambda with constant probability density everywhere">
<rect width="520" height="190" rx="14" fill="var(--soft)"/>
<line x1="20" y1="90" x2="500" y2="90" stroke="currentColor" stroke-width="1.5" opacity=".4"/>
<path d="${Array.from({length:241},(_,i)=>{const x=20+i*2;return (i?'L':'M')+x+' '+(90-45*Math.sin(i*0.13)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3"/>
<line x1="20" y1="160" x2="500" y2="160" stroke="#ff5a36" stroke-width="3"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="30" y="30" fill="#2448d8">ψ = A sin kx, k = p/ħ</text><text x="30" y="182" fill="#ff5a36">free particle with definite p: equally likely anywhere</text></g></svg>`,
cap:"A particle with an exact momentum has a perfect sine-wave ψ: we know p exactly, but nothing about x.",
given:[R`Free particle: \(U = 0\). Energy is all kinetic: \(E = \dfrac{p^2}{2m}\).`,R`de Broglie: \(p = h/\lambda = \hbar k\), with \(k = 2\pi/\lambda\).`],
s:[R`<b>Try a sine wave.</b> \(\psi = A\sin kx\).`,R`<b>Second derivative.</b> \(\dfrac{d^2\psi}{dx^2} = -k^2A\sin kx = -k^2\psi\).`,R`<b>Put into the equation with U = 0.</b> \(-\dfrac{\hbar^2}{2m}(-k^2\psi) = \dfrac{\hbar^2k^2}{2m}\psi\).`,R`<b>Compare.</b> This equals \(E\psi\) if \(E = \dfrac{\hbar^2k^2}{2m} = \dfrac{p^2}{2m}\): exactly the kinetic energy, with \(p = \hbar k\). ✓`],
result:R`E = \frac{\hbar^2k^2}{2m} = \frac{p^2}{2m}`,rnote:"The curvature of ψ measures kinetic energy: tighter wiggles (bigger k) mean more energy."}],
hist:R`<b>Erwin Schrödinger</b> (1887–1961) published his wave equation in <b>1926</b>, over a series of papers written partly on a skiing holiday. <b>Max Born</b> gave the probability interpretation the same year (Nobel Prize 1954). Schrödinger shared the Nobel Prize in <b>1933</b>.`,
short:[{q:"What does |ψ|² tell us?",a:"The probability density of finding the particle at each place."},{q:"Why must a wave function be normalised?",a:"The particle must be found somewhere, so the total probability is 1."},{q:"What happens to ψ in a region where E < U?",a:"It decays exponentially instead of oscillating."}],
mcq:[{q:"Born's rule says probability density is…",o:["ψ","|ψ|²","ψ³","dψ/dx"],a:1,s:"The square of the magnitude."},{q:"The Schrödinger equation was published in…",o:["1900","1913","1926","1945"],a:2,s:"1926."},{q:"A more sharply curving ψ means more…",o:["potential energy","kinetic energy","charge","mass"],a:1,s:"Curvature ↔ kinetic energy."}]},

{title:"Particle in a box",
notes:R`<p>The simplest quantum system: a particle trapped between two impenetrable walls a distance \(L\) apart. The wave function must be zero at the walls (the particle can't be there), just like a string fixed at both ends (Chapter 15).</p>
\[\psi_n(x) = \sqrt{\frac2L}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2h^2}{8mL^2}, \qquad n = 1, 2, 3, \ldots\]
<ul><li>Energy is <b>quantised</b>: only certain values are allowed.</li><li>The lowest energy, \(E_1\), is <b>not zero</b>: a confined particle can never be completely at rest (the uncertainty principle again). This is the <b>zero-point energy</b>.</li><li>A smaller box means larger energy steps. Tiny semiconductor crystals (<b>quantum dots</b>) glow in colours set by their size.</li></ul>`,
keys:[{t:"Particle in a box",f:R`\psi_n = \sqrt{\frac2L}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2h^2}{8mL^2}`}],
deriv:[{h:"Deriving the energy levels of a particle in a box",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="An infinitely deep square well of width L. The first three wave functions are half a wave, a full wave and one and a half waves, each zero at the walls, drawn at their energies">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<rect x="120" y="10" width="8" height="220" fill="currentColor"/><rect x="392" y="10" width="8" height="220" fill="currentColor"/>
${[1,2,3].map(n=>{const y=210-n*n*20;return `<line x1="128" y1="${y}" x2="392" y2="${y}" stroke="currentColor" stroke-width="1" opacity=".4"/><path d="${Array.from({length:133},(_,i)=>{const x=128+i*2;return (i?'L':'M')+x+' '+(y-16*Math.sin(n*Math.PI*i/132)).toFixed(1)}).join(' ')}" fill="none" stroke="${['#2448d8','#0f9d8a','#ff5a36'][n-1]}" stroke-width="3"/><text x="404" y="${y+4}" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="currentColor">n = ${n}, E = ${n*n}E₁</text>`}).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="240" y="234" fill="currentColor">L</text><text x="20" y="40" fill="currentColor">U = ∞</text><text x="20" y="60" fill="currentColor">at walls</text></g></svg>`,
cap:"Like waves on a string fixed at both ends, only whole numbers of half-wavelengths fit.",
given:[R`Inside the box \(U = 0\); ψ must vanish at \(x = 0\) and \(x = L\).`,R`From the free-particle solution: inside, \(\psi = A\sin kx\) with \(E = \hbar^2k^2/2m\).`],
s:[R`<b>Left wall.</b> \(\sin(0) = 0\): already satisfied (that's why we chose sine).`,R`<b>Right wall.</b> \(\sin kL = 0\) requires \(kL = n\pi\): \(k_n = \dfrac{n\pi}{L}\), i.e. \(L = n\dfrac{\lambda}{2}\).`,R`<b>Energies.</b>\[E_n = \frac{\hbar^2k_n^2}{2m} = \frac{\hbar^2n^2\pi^2}{2mL^2} = \frac{n^2h^2}{8mL^2}\]`,R`<b>Normalise.</b> \(\int_0^LA^2\sin^2\dfrac{n\pi x}{L}\,dx = A^2\dfrac L2 = 1\), so \(A = \sqrt{2/L}\).`,R`<b>No n = 0.</b> That would give ψ = 0 everywhere: no particle. So the lowest level is n = 1 with \(E_1 > 0\).`],
result:R`E_n = \frac{n^2h^2}{8mL^2}`,rnote:"Energy levels grow as n² and shrink as 1/L²: confine harder, and the energies jump up."}],
anim:"qbox",
hist:R`The particle in a box became the standard first example in quantum courses from the <b>late 1920s</b>. <b>Louis Brus</b> and <b>Alexei Ekimov</b> made quantum dots in the early <b>1980s</b>; with <b>Moungi Bawendi</b> they won the Nobel Prize in Chemistry in <b>2023</b>.`,
worked:[{q:"Find the ground-state energy of an electron in a box 0.10 nm wide (about an atom).",s:[R`\(E_1 = \dfrac{h^2}{8mL^2} = \dfrac{(6.626\times10^{-34})^2}{8(9.109\times10^{-31})(1.0\times10^{-10})^2} = 6.0\times10^{-18}\ \text{J} = 38\ \text{eV}\).`]},
{q:"An electron in a 1.0 nm box drops from n = 2 to n = 1. What wavelength photon does it emit?",s:[R`\(E_1 = 38/100 = 0.376\ \text{eV}\) (L ten times larger, E 100 times smaller).`,R`\(\Delta E = (4 - 1)(0.376) = 1.13\ \text{eV}\); \(\lambda = 1240/1.13 = 1.1\times10^3\ \text{nm}\) (infrared).`]},
{q:"For n = 1, what is the probability of finding the particle in the middle third of the box?",s:[R`\(P = \dfrac2L\displaystyle\int_{L/3}^{2L/3}\sin^2\dfrac{\pi x}{L}\,dx = \dfrac13 + \dfrac{\sin(2\pi/3)}{\pi} = 0.61\).`,R`Classically it would be 1/3; quantum-mechanically the particle prefers the middle.`]}],
short:[{q:"Why can't a particle in a box have zero energy?",a:"n = 0 would make ψ zero everywhere (no particle). Also, confinement means Δp ≠ 0 by the uncertainty principle."},{q:"How do the energy levels change if the box is made narrower?",a:"They all rise, as 1/L²."},{q:"Where is a particle in the n = 2 state never found?",a:"At the walls and at the exact centre (a node)."}],
mcq:[{q:"E₃ for a particle in a box equals…",o:["3E₁","6E₁","9E₁","27E₁"],a:2,s:"E ∝ n²."},{q:"Halving L makes E₁…",o:["half","double","four times","a quarter"],a:2,s:"E ∝ 1/L²."},{q:"The number of nodes inside the box (not counting the walls) for state n is…",o:["n","n − 1","n + 1","2n"],a:1,s:"n = 1 has none."}]},

{title:"Finite potential wells",
notes:R`<p>Real wells have walls of finite height \(U_0\). Solving Schrödinger's equation for such a well shows:</p>
<ul><li>Inside, ψ oscillates; outside, it <b>decays exponentially</b> but is not zero. The particle has some chance of being found inside the "forbidden" walls!</li><li>Because the wave leaks out a little, it has slightly longer wavelengths than in an infinite well, so the energy levels are a bit <b>lower</b>.</li><li>There are only a <b>finite number</b> of bound states (at least one). A particle with \(E > U_0\) is not bound at all.</li></ul>
<p>The decay length outside is \(1/\kappa\), with \(\kappa = \dfrac{\sqrt{2m(U_0 - E)}}{\hbar}\). The deeper below the top, the faster the decay.</p>`,
keys:[{t:"Decay outside the well",f:R`\psi \propto e^{-\kappa x}, \qquad \kappa = \frac{\sqrt{2m(U_0 - E)}}{\hbar}`}],
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="A finite square well of depth U0. The lowest two wave functions oscillate inside and leak a little into the walls, decaying exponentially outside">
<rect width="520" height="230" rx="14" fill="var(--soft)"/>
<path d="M20 50 H160 V200 H360 V50 H500" fill="none" stroke="currentColor" stroke-width="3"/>
${[[1,170,'#2448d8'],[2,110,'#ff5a36']].map(([n,y,c])=>{const pts=[];for(let i=0;i<=240;i++){const x=20+i*2,u=(x-260)/100;let v;if(Math.abs(u)<=1){v=n===1?Math.cos(u*Math.PI/2*0.85):Math.sin(u*Math.PI*0.88)}else{const edge=n===1?Math.cos(Math.PI/2*0.85):Math.sin(Math.PI*0.88)*Math.sign(u);v=edge*Math.exp(-(Math.abs(u)-1)*3.5)}pts.push((i?'L':'M')+x+' '+(y-28*v).toFixed(1))}return `<line x1="20" y1="${y}" x2="500" y2="${y}" stroke="currentColor" stroke-width="1" opacity=".3"/><path d="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="3"/>`}).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="30" y="40" fill="currentColor">U₀</text><text x="370" y="196" fill="currentColor" font-size="12">ψ leaks into the walls</text><text x="220" y="222" fill="currentColor">well (U = 0)</text></g></svg>`,
cap:"The wave function seeps into the walls and dies away. Classically, the particle could never be there.",
hist:R`Finite wells are the model behind <b>quantum well</b> lasers and LEDs, built from thin semiconductor layers since the <b>1970s</b>. <b>Zhores Alferov</b> and <b>Herbert Kroemer</b> won the Nobel Prize in <b>2000</b> for such layered structures.`,
worked:[{q:"An electron is 3.0 eV below the top of a well. Find the decay length 1/κ in the wall.",s:[R`\(\kappa = \dfrac{\sqrt{2(9.109\times10^{-31})(3.0)(1.602\times10^{-19})}}{1.055\times10^{-34}} = 8.9\times10^9\ \text{m}^{-1}\).`,R`\(1/\kappa = 0.11\ \text{nm}\): the electron penetrates about an atom's width into the wall.`]}],
short:[{q:"How do the energy levels of a finite well compare with an infinite well of the same width?",a:"They are slightly lower, because the wave function spreads into the walls, giving a longer effective wavelength."},{q:"How many bound states does a finite well have?",a:"A finite number, at least one."}],
mcq:[{q:"Outside a finite well, ψ…",o:["is zero","oscillates","decays exponentially","grows"],a:2,s:"E < U₀ there."},{q:"A deeper (larger U₀ − E) state penetrates the wall…",o:["more","less","the same","not at all"],a:1,s:"κ larger, faster decay."},{q:"A finite well always has at least… bound state(s).",o:["0","1","2","infinitely many"],a:1,s:"In one dimension."}]},

{title:"Quantum tunnelling",
notes:R`<p>If a particle meets a barrier higher than its energy, classical physics says it must bounce back. Quantum mechanically, its wave function decays inside the barrier but, if the barrier is thin enough, it is not zero on the far side. The particle has a small chance of appearing beyond: <b>tunnelling</b>.</p>
\[T \approx Ge^{-2\kappa L}, \qquad G = 16\frac{E}{U_0}\left(1 - \frac{E}{U_0}\right), \qquad \kappa = \frac{\sqrt{2m(U_0 - E)}}{\hbar}\]
<ul><li>The probability depends <b>exponentially</b> on the barrier width \(L\): a little thicker makes it far less likely.</li><li>Heavier particles tunnel far less.</li><li>Tunnelling is everywhere: <b>alpha decay</b> of nuclei, <b>nuclear fusion</b> in the Sun (protons tunnel through their electric repulsion), <b>flash memory</b> (electrons tunnel through thin oxide), and the <b>scanning tunnelling microscope</b>, which images individual atoms.</li></ul>`,
keys:[{t:"Tunnelling probability (wide barrier)",f:R`T \approx Ge^{-2\kappa L}, \qquad \kappa = \frac{\sqrt{2m(U_0 - E)}}{\hbar}`}],
deriv:[{h:"Why tunnelling depends exponentially on width",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A wave hits a rectangular barrier of height U0 and width L. Inside, the wave function decays exponentially; a small transmitted wave emerges on the far side">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<rect x="220" y="40" width="80" height="150" fill="#9aa5c4" opacity=".5"/>
<line x1="20" y1="190" x2="500" y2="190" stroke="currentColor" stroke-width="2"/>
<path d="${Array.from({length:101},(_,i)=>{const x=20+i*2;return (i?'L':'M')+x+' '+(120-40*Math.sin(i*0.2)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3"/>
<path d="${Array.from({length:41},(_,i)=>{const x=220+i*2,a=Math.sin(100*0.2);return (i?'L':'M')+x+' '+(120-40*a*Math.exp(-i*0.06)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3"/>
<path d="${Array.from({length:101},(_,i)=>{const x=300+i*2,a=40*Math.sin(20)*Math.exp(-2.4);return (i?'L':'M')+x+' '+(120-a*Math.cos(i*0.2)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="230" y="32" fill="currentColor">U₀ &gt; E</text><text x="250" y="210" fill="currentColor">L</text><text x="30" y="40" fill="#2448d8">incoming</text><text x="330" y="80" fill="#2448d8">small transmitted wave</text></g></svg>`,
cap:"The wave doesn't stop at the barrier: it fades inside it. If the barrier is thin, some gets through.",
given:[R`Inside the barrier \(E < U_0\), and ψ decays as \(e^{-\kappa x}\).`,R`Probability goes as \(|\psi|^2\).`],
s:[R`<b>Amplitude across the barrier.</b> From entry to exit, ψ shrinks by a factor \(e^{-\kappa L}\).`,R`<b>Probability.</b> Squaring: the transmitted probability carries a factor \(e^{-2\kappa L}\).`,R`<b>Edge matching.</b> Joining the waves smoothly at both edges gives an extra factor \(G = 16\dfrac{E}{U_0}\left(1 - \dfrac{E}{U_0}\right)\) of order 1.`,R`<b>Result</b> (for \(\kappa L \gg 1\)): \(T \approx Ge^{-2\kappa L}\).`],
result:R`T \approx G\,e^{-2\kappa L}`,rnote:"Doubling L squares the tiny exponential factor: tunnelling is exquisitely sensitive to distance, which is what makes the STM so precise."}],
hist:R`<b>George Gamow</b> (and independently <b>Gurney and Condon</b>) explained alpha decay as tunnelling in <b>1928</b>. <b>Leo Esaki</b> built the tunnel diode in <b>1957</b>; <b>Gerd Binnig</b> and <b>Heinrich Rohrer</b> invented the scanning tunnelling microscope in <b>1981</b> (Nobel Prize 1986).`,
worked:[{q:"A 2.0 eV electron meets a 5.0 eV barrier 0.50 nm wide. Estimate the tunnelling probability.",s:[R`\(\kappa = \sqrt{2m(3.0\ \text{eV})}/\hbar = 8.9\times10^9\ \text{m}^{-1}\).`,R`\(G = 16(0.40)(0.60) = 3.84\); \(2\kappa L = 8.9\).`,R`\(T \approx 3.84\,e^{-8.9} = 5.4\times10^{-4}\): about 1 in 2000.`]},
{q:"Same electron, barrier twice as wide (1.0 nm)?",s:[R`\(2\kappa L = 17.7\): \(T \approx 3.84\,e^{-17.7} = 7.5\times10^{-8}\). Doubling the width cut T by a factor of about 7000.`]}],
short:[{q:"Why don't we see people tunnelling through walls?",a:"Their mass is enormous and walls are thick, making κL astronomically large and T effectively zero."},{q:"How does a scanning tunnelling microscope work?",a:"It measures the tunnelling current between a sharp tip and a surface; since it depends exponentially on the gap, it detects height changes smaller than an atom."},{q:"How does tunnelling help the Sun shine?",a:"Protons don't have enough energy to overcome their repulsion classically, but they can tunnel close enough to fuse."}],
mcq:[{q:"Tunnelling probability depends on barrier width…",o:["linearly","as 1/L","exponentially","not at all"],a:2,s:"e^(−2κL)."},{q:"Which tunnels more easily, with the same energy and barrier?",o:["a proton","an electron","an alpha particle","all equally"],a:1,s:"Lightest mass, smallest κ."},{q:"Alpha decay is explained by…",o:["fission","tunnelling","pair production","Compton scattering"],a:1,s:"Gamow, 1928."}]},

{title:"The quantum harmonic oscillator",
notes:R`<p>A particle in a parabolic potential \(U = \tfrac12k'x^2\) (a quantum mass on a spring) is the model for vibrating molecules and atoms in solids. Its energy levels are <b>equally spaced</b>:</p>
\[E_n = \left(n + \tfrac12\right)\hbar\omega, \qquad \omega = \sqrt{k'/m}, \qquad n = 0, 1, 2, \ldots\]
<ul><li>The lowest energy is \(\tfrac12\hbar\omega\), not zero: the <b>zero-point energy</b>. Even at absolute zero, atoms still jiggle.</li><li>The step size \(\hbar\omega\) is exactly Planck's energy step for an oscillator (Chapter 39).</li><li>The ground-state wave function is a <b>Gaussian</b> (bell curve), extending slightly beyond the classical turning points.</li></ul>`,
keys:[{t:"Quantum harmonic oscillator",f:R`E_n = \left(n + \tfrac12\right)\hbar\omega`}],
deriv:[{h:"Estimating the zero-point energy with the uncertainty principle",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="A parabolic potential with equally spaced energy levels; the ground state wave function is a bell curve centred at the bottom">
<rect width="520" height="230" rx="14" fill="var(--soft)"/>
<path d="${Array.from({length:201},(_,i)=>{const x=60+i*2,u=(x-260)/200;return (i?'L':'M')+x+' '+(210-190*u*u).toFixed(1)}).join(' ')}" fill="none" stroke="currentColor" stroke-width="3"/>
${[0,1,2,3].map(n=>{const E=(n+.5)*40,u=Math.sqrt(E/190);return `<line x1="${260-u*200}" y1="${210-E}" x2="${260+u*200}" y2="${210-E}" stroke="currentColor" stroke-width="1.5" opacity=".6"/><text x="${262+u*200}" y="${214-E}" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="currentColor">n = ${n}</text>`}).join('')}
<path d="${Array.from({length:121},(_,i)=>{const x=140+i*2,u=(x-260)/45;return (i?'L':'M')+x+' '+(190-30*Math.exp(-u*u)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="210" y="40" fill="currentColor">U = ½k′x²</text><text x="290" y="224" fill="#2448d8">ground state (Gaussian), E₀ = ½ħω</text></g></svg>`,
cap:"Equally spaced levels. The ground state is not at the bottom of the well.",
given:[R`Energy \(E = \dfrac{p^2}{2m} + \tfrac12m\omega^2x^2\).`,R`Uncertainty: \(\Delta x\,\Delta p \approx \hbar/2\).`],
s:[R`<b>Spread sizes.</b> In the ground state, take \(p \sim \Delta p\) and \(x \sim \Delta x = \dfrac{\hbar}{2\Delta p}\).`,R`<b>Energy as a function of Δp.</b> \(E \approx \dfrac{\Delta p^2}{2m} + \dfrac{m\omega^2\hbar^2}{8\Delta p^2}\).`,R`<b>Minimise.</b> Setting \(dE/d(\Delta p^2) = 0\): \(\dfrac1{2m} = \dfrac{m\omega^2\hbar^2}{8\Delta p^4}\), so \(\Delta p^2 = \dfrac{m\omega\hbar}{2}\).`,R`<b>Substitute back.</b> \(E \approx \dfrac{\hbar\omega}{4} + \dfrac{\hbar\omega}{4} = \tfrac12\hbar\omega\): exactly the true ground-state energy.`],
result:R`E_0 = \tfrac12\hbar\omega`,rnote:"Squeezing the particle into the bottom costs kinetic energy; letting it spread costs potential energy. The balance is ½ħω."}],
hist:R`<b>Werner Heisenberg</b> solved the quantum oscillator in his first matrix-mechanics paper in <b>1925</b>, finding the half-step ½ħω. <b>Paul Dirac</b> gave the elegant "ladder operator" solution in <b>1930</b>.`,
worked:[{q:"The HCl molecule vibrates with ω = 5.63 × 10¹⁴ rad/s. Find the spacing of its levels and its zero-point energy in eV.",s:[R`\(\hbar\omega = (1.055\times10^{-34})(5.63\times10^{14}) = 5.94\times10^{-20}\ \text{J} = 0.37\ \text{eV}\).`,R`Zero-point energy: \(\tfrac12\hbar\omega = 0.19\ \text{eV}\).`,R`Photons for jumps between levels: \(\lambda = 1240/0.37 = 3.4\ \mu\text{m}\) (infrared).`]}],
short:[{q:"Why are the oscillator's levels equally spaced while the box's are not?",a:"The parabola widens as energy rises, so higher states have room for longer wavelengths than in a box, giving equal steps ħω instead of n² growth."},{q:"What is zero-point energy?",a:"The lowest possible energy, ½ħω, that the oscillator keeps even at absolute zero."}],
mcq:[{q:"E_n for the quantum oscillator is…",o:["nħω","(n + ½)ħω","n²ħω","ħω/n"],a:1,s:"Equally spaced."},{q:"The spacing between levels is…",o:["½ħω","ħω","2ħω","growing with n"],a:1,s:"ħω."},{q:"The ground-state wave function is…",o:["a sine wave","a Gaussian","a straight line","zero"],a:1,s:"Bell-shaped."}]},

{title:"Measurement",
notes:R`<p>Measurement plays a special role in quantum mechanics.</p>
<ul><li>Before measurement, a particle can be in a <b>superposition</b>: a combination of states (for example, partly in level 1 and partly in level 2).</li><li>A measurement gives one definite result. The probability of each result is set by the wave function.</li><li>After the measurement, the system is in the state matching the result (the wave function "collapses").</li><li>The <b>expectation value</b> \(\langle x\rangle = \int x|\psi|^2dx\) is the average of many measurements on identically prepared systems, not the result of any one.</li></ul>
<p>Physicists still debate what really happens during a measurement (Copenhagen, many-worlds and other interpretations), but the predictions are clear and have been confirmed to extraordinary precision. Superposition is the resource behind <b>quantum computers</b>.</p>`,
keys:[{t:"Expectation value",f:R`\langle x\rangle = \int_{-\infty}^{\infty}x\,|\psi(x)|^2\,dx`}],
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="Before measurement a superposition spread over two regions; after measurement the particle is found in one place and the wave function is concentrated there">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
<path d="${Array.from({length:111},(_,i)=>{const x=20+i*2,u1=(x-80)/22,u2=(x-180)/22;return (i?'L':'M')+x+' '+(150-80*(Math.exp(-u1*u1)+0.7*Math.exp(-u2*u2))).toFixed(1)}).join(' ')}" fill="#2448d8" fill-opacity=".2" stroke="#2448d8" stroke-width="3"/>
<g stroke="currentColor" stroke-width="3" fill="currentColor"><line x1="250" y1="110" x2="300" y2="110"/><path d="M296 104 L306 110 L296 116z"/></g>
<path d="${Array.from({length:91},(_,i)=>{const x=330+i*2,u=(x-420)/8;return (i?'L':'M')+x+' '+(150-110*Math.exp(-u*u)).toFixed(1)}).join(' ')}" fill="#ff5a36" fill-opacity=".2" stroke="#ff5a36" stroke-width="3"/>
<line x1="20" y1="150" x2="500" y2="150" stroke="currentColor" stroke-width="1.5" opacity=".4"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="40" y="186" fill="#2448d8">before: superposition</text><text x="250" y="96" fill="currentColor">measure</text><text x="340" y="186" fill="#ff5a36">after: found here</text></g></svg>`,
cap:"A measurement picks one outcome with probability given by |ψ|², and the state afterwards matches that outcome.",
hist:R`The <b>Copenhagen interpretation</b> was developed by <b>Bohr</b> and <b>Heisenberg</b> around <b>1927</b>. <b>Schrödinger</b>'s famous cat (<b>1935</b>) was meant to show how strange it is. <b>Hugh Everett</b> proposed the many-worlds interpretation in <b>1957</b>. <b>Alain Aspect</b>, <b>John Clauser</b> and <b>Anton Zeilinger</b> won the <b>2022</b> Nobel Prize for experiments testing quantum entanglement.`,
worked:[{q:"A particle is equally likely to be in two non-overlapping regions centred at x = 1 nm and x = 3 nm. What is ⟨x⟩? Will any single measurement give that value?",s:[R`\(\langle x\rangle = \tfrac12(1) + \tfrac12(3) = 2\ \text{nm}\).`,R`No: each measurement finds it near 1 nm or near 3 nm. ⟨x⟩ is only the average of many measurements.`]}],
short:[{q:"What is a superposition?",a:"A state that is a combination of two or more states; a measurement finds one of them, with probabilities set by the wave function."},{q:"What does the expectation value mean?",a:"The average result of many measurements on identically prepared systems."}],
mcq:[{q:"After a position measurement finds a particle at x₀, its wave function is…",o:["unchanged","concentrated near x₀","zero","spread everywhere equally"],a:1,s:"Collapse."},{q:"⟨x⟩ is…",o:["the most likely result","the average over many measurements","always zero","always measured"],a:1,s:"An average."},{q:"Quantum computers make use of…",o:["friction","superposition","gravity","resistance"],a:1,s:"Qubits in superposition."}]}
]};
})();
