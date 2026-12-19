/* Physicstos · Chapter 39 · Matter as Waves. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[39]={
intro:R`If light waves can act as particles, can particles act as waves? In 1924 a French PhD student said yes, and he was right: electrons diffract and interfere just like light. Matter waves explain why atoms are stable, why they glow in sharp colours, how lasers work, and why nothing can be pinned down perfectly.`,
topics:[

{title:"de Broglie waves",
notes:R`<p>Louis de Broglie proposed that every moving particle has a wavelength, given by the same rule as for photons:</p>
\[\lambda = \frac hp = \frac{h}{mv}\]
<ul><li>For everyday objects, \(p\) is huge and \(\lambda\) absurdly tiny; you'll never see a baseball diffract.</li><li>For electrons, \(\lambda\) is about the size of an atom, so wave effects are crucial.</li><li>An electron accelerated from rest through a voltage \(V\) has \(\lambda = \dfrac{h}{\sqrt{2meV}}\), which is about \(\dfrac{1.23}{\sqrt V}\) nm.</li></ul>`,
keys:[{t:"de Broglie wavelength",f:R`\lambda = \frac{h}{p} = \frac{h}{mv}`},{t:"Electron accelerated through V",f:R`\lambda = \frac{h}{\sqrt{2meV}}`}],
deriv:[{h:"Wavelength of an accelerated electron",
fig:R`<svg viewBox="0 0 520 190" role="img" aria-label="An electron accelerated between two plates through voltage V leaves as a wave with wavelength h over p">
<rect width="520" height="190" rx="14" fill="var(--soft)"/>
<rect x="60" y="30" width="10" height="130" fill="#2448d8"/><rect x="200" y="30" width="10" height="55" fill="#ff5a36"/><rect x="200" y="105" width="10" height="55" fill="#ff5a36"/>
<circle cx="90" cy="95" r="7" fill="#2448d8"/>
<path d="${Array.from({length:130},(_,i)=>{const x=215+i*2;return (i?'L':'M')+x+' '+(95-22*Math.sin(2*Math.PI*i/22)).toFixed(1)}).join(' ')}" fill="none" stroke="#7b2ff2" stroke-width="3"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="40" y="24" fill="#2448d8">0 V</text><text x="196" y="24" fill="#ff5a36">+V</text><text x="330" y="40" fill="#7b2ff2">λ = h/p</text><text x="90" y="182" fill="currentColor">gains K = eV</text></g></svg>`,
cap:"Speed the electron up and its wavelength gets shorter.",
given:[R`\(\lambda = h/p\).`,R`Electron starts at rest; gains \(K = eV\) (non-relativistic).`,R`\(K = \dfrac{p^2}{2m}\).`],
s:[R`<b>Kinetic energy in terms of p.</b> \(K = \tfrac12mv^2 = \dfrac{(mv)^2}{2m} = \dfrac{p^2}{2m}\).`,R`<b>Set K = eV.</b> \(\dfrac{p^2}{2m} = eV\), so \(p = \sqrt{2meV}\).`,R`<b>Wavelength.</b>\[\lambda = \frac hp = \frac{h}{\sqrt{2meV}}\]`,R`<b>Numbers.</b> Putting in h, m and e: \(\lambda \approx \dfrac{1.23\ \text{nm}}{\sqrt{V/\text{volt}}}\).`],
result:R`\lambda = \frac{h}{\sqrt{2meV}}`,rnote:"At 100 V, λ ≈ 0.12 nm: the size of atomic spacings in crystals."}],
hist:R`<b>Louis de Broglie</b> (1892–1987) proposed matter waves in his doctoral thesis in <b>1924</b>. His examiners weren't sure, so they sent it to Einstein, who called it "a first feeble ray of light on this worst of our physical riddles". De Broglie won the Nobel Prize in <b>1929</b>.`,
worked:[{q:"Find the de Broglie wavelength of an electron accelerated through 54 V.",s:[R`\(\lambda = \dfrac{6.626\times10^{-34}}{\sqrt{2(9.109\times10^{-31})(1.602\times10^{-19})(54)}} = 1.67\times10^{-10}\ \text{m} = 0.167\ \text{nm}\).`]},
{q:"Find the wavelength of a 0.145 kg baseball at 40 m/s.",s:[R`\(\lambda = \dfrac{h}{mv} = \dfrac{6.626\times10^{-34}}{(0.145)(40)} = 1.1\times10^{-34}\ \text{m}\), far smaller than a proton. No wave effects are ever visible.`]}],
short:[{q:"Why don't we see wave effects for everyday objects?",a:"Their momentum is so large that their de Broglie wavelength is unimaginably tiny."},{q:"How does an electron's wavelength change if the accelerating voltage is quadrupled?",a:"It halves (λ ∝ 1/√V)."}],
mcq:[{q:"The de Broglie wavelength is…",o:["hp","h/p","p/h","h/E"],a:1,s:"λ = h/p."},{q:"Doubling a particle's speed makes λ…",o:["double","half","quarter","unchanged"],a:1,s:"λ ∝ 1/v."},{q:"A proton and an electron with the same speed: which has the longer λ?",o:["proton","electron","same","neither has one"],a:1,s:"Smaller mass, smaller p."}]},

{title:"Electron diffraction",
notes:R`<p>If electrons are waves, they should diffract from crystals the way X-rays do. In 1927 they were seen to do exactly that, with the angles predicted by \(\lambda = h/p\) and Bragg's law.</p>
<ul><li>Electrons fired through thin metal foils make rings like X-ray patterns.</li><li>Electrons sent through two slits one at a time build up an interference pattern, just like single photons (Chapter 38).</li><li><b>Electron microscopes</b> use electron waves with wavelengths thousands of times shorter than light, resolving individual atoms.</li><li>Neutrons, atoms and even molecules of 2000 atoms have since been diffracted.</li></ul>`,
keys:[{t:"Bragg condition for electrons",f:R`2d\sin\theta = m\lambda = m\frac{h}{p}`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="An electron beam passes through a thin crystalline foil and produces a pattern of concentric bright rings on a screen">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<rect x="30" y="100" width="40" height="20" rx="4" fill="#2448d8"/>
<line x1="70" y1="110" x2="200" y2="110" stroke="#2448d8" stroke-width="4"/>
<rect x="200" y="50" width="8" height="120" fill="#9aa5c4"/>
${[30,55,80].map(r=>`<line x1="208" y1="110" x2="400" y2="${110-r}" stroke="#2448d8" stroke-width="1.2" opacity=".5"/><line x1="208" y1="110" x2="400" y2="${110+r}" stroke="#2448d8" stroke-width="1.2" opacity=".5"/>`).join('')}
<rect x="400" y="15" width="100" height="190" fill="#111827"/>
${[0,30,55,80].map((r,i)=>r?`<ellipse cx="450" cy="110" rx="${r*.45}" ry="${r}" fill="none" stroke="#7ff" stroke-width="${3-i*.5}" opacity=".9"/>`:`<circle cx="450" cy="110" r="5" fill="#7ff"/>`).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="24" y="92" fill="#2448d8">electron gun</text><text x="180" y="190" fill="currentColor">thin crystal foil</text><text x="410" y="215" fill="currentColor" font-size="11">diffraction rings</text></g></svg>`,
cap:"Electrons diffract from the regular rows of atoms in a crystal, making rings: unmistakable wave behaviour.",
hist:R`<b>Clinton Davisson</b> and <b>Lester Germer</b> at Bell Labs found electron diffraction from a nickel crystal in <b>1927</b>, partly by accident after their apparatus was damaged and the nickel recrystallised. <b>George Paget Thomson</b> independently diffracted electrons through thin films the same year; they shared the <b>1937</b> Nobel Prize. (G. P. Thomson's father J. J. had shown the electron was a particle!)`,
worked:[{q:"In the Davisson–Germer experiment, 54 eV electrons (λ = 0.167 nm) gave a strong reflection from nickel planes 0.091 nm apart. At what glancing angle would you expect the first-order Bragg peak?",s:[R`\(\sin\theta = \dfrac{\lambda}{2d} = \dfrac{0.167}{2(0.091)} = 0.92\).`,R`\(\theta = 67°\) (in agreement with their measurement of about 65°).`]}],
short:[{q:"What experiment proved electrons are waves?",a:"Electron diffraction from crystals (Davisson and Germer, G. P. Thomson, 1927)."},{q:"Why can electron microscopes see much finer detail than light microscopes?",a:"Electron wavelengths are far shorter than visible light, so diffraction blurring is far smaller."}],
mcq:[{q:"Electron diffraction confirmed…",o:["the photon","the de Broglie hypothesis","relativity","the nucleus"],a:1,s:"λ = h/p."},{q:"Which has been diffracted?",o:["only light","only electrons","electrons, neutrons, atoms and molecules","nothing with mass"],a:2,s:"All matter waves."},{q:"Electrons in a double-slit experiment sent one at a time…",o:["make two bright lines","build up an interference pattern","never arrive","stop at the slits"],a:1,s:"Wave behaviour."}]},

{title:"Atomic spectra and the Bohr model",
notes:R`<p>Heated gases glow, but only at certain sharp wavelengths: a <b>line spectrum</b> unique to each element, like a fingerprint. Hydrogen's visible lines fit a simple formula, the <b>Balmer series</b>.</p>
<p><b>Bohr's model</b> (1913) of hydrogen explained them:</p>
<ul><li>The electron orbits the proton only in certain allowed orbits, where its angular momentum is \(L = n\hbar\) (\(n = 1, 2, 3, \ldots\); \(\hbar = h/2\pi\)). De Broglie's picture: a whole number of electron wavelengths fits around the orbit.</li><li>Each orbit has a definite energy: \(E_n = -\dfrac{13.6\ \text{eV}}{n^2}\). The lowest, \(n = 1\), is the <b>ground state</b>.</li><li>Jumping down from level \(n_U\) to \(n_L\), the atom emits one photon of energy \(hf = E_U - E_L\). Absorbing that exact energy moves it up.</li></ul>
<p>Bohr's model is too simple for other atoms (Chapter 41), but its energy levels for hydrogen are exactly right.</p>`,
keys:[{t:"Bohr model of hydrogen",f:R`L = n\hbar, \qquad r_n = n^2a_0\ (a_0 = 0.0529\ \text{nm}), \qquad E_n = -\frac{13.6\ \text{eV}}{n^2}`},{t:"Photon emitted or absorbed",f:R`hf = E_U - E_L, \qquad \frac1\lambda = R\left(\frac{1}{n_L^2} - \frac{1}{n_U^2}\right)`}],
deriv:[{h:"Deriving the Bohr energy levels",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Bohr orbits n = 1, 2, 3 around a proton with a whole number of wavelengths fitting each orbit; next to it the energy-level ladder with an electron dropping from n = 3 to n = 2 emitting a red photon">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<circle cx="130" cy="120" r="6" fill="#ff5a36"/>
${[1,2,3].map(n=>`<circle cx="130" cy="120" r="${n*n*10}" fill="none" stroke="#2448d8" stroke-width="1.6" opacity=".7"/>`).join('')}
<path d="${Array.from({length:181},(_,i)=>{const a=i/180*2*Math.PI,r=40+5*Math.sin(2*a);return (i?'L':'M')+(130+r*Math.cos(a)).toFixed(1)+' '+(120+r*Math.sin(a)).toFixed(1)}).join(' ')}" fill="none" stroke="#7b2ff2" stroke-width="2.5"/>
${[[1,200],[2,95],[3,62],[4,50],[5,44]].map(([n,y])=>`<line x1="300" y1="${y}" x2="480" y2="${y}" stroke="currentColor" stroke-width="2"/><text x="486" y="${y+4}" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="currentColor">n = ${n}</text>`).join('')}
<line x1="300" y1="24" x2="480" y2="24" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>
<g stroke="#e5383b" stroke-width="3" fill="#e5383b"><line x1="380" y1="62" x2="380" y2="90"/><path d="M374 86 L380 96 L386 86z"/></g>
<path d="${Array.from({length:30},(_,i)=>{const x=388+i*2.5;return (i?'L':'M')+x+' '+(78+4*Math.sin(i)).toFixed(1)}).join(' ')}" fill="none" stroke="#e5383b" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="12" font-weight="700"><text x="60" y="230" fill="#7b2ff2">n = 2: two wavelengths fit</text><text x="310" y="18" fill="currentColor">E = 0 (free)</text><text x="306" y="216" fill="currentColor">−13.6 eV</text><text x="310" y="112" fill="currentColor">−3.40 eV</text><text x="400" y="74" fill="#e5383b">656 nm</text></g></svg>`,
cap:"Only orbits that fit a whole number of electron waves are allowed. Jumps between them emit photons of definite colours.",
given:[R`Coulomb attraction provides the centripetal force: \(\dfrac{ke^2}{r^2} = \dfrac{mv^2}{r}\).`,R`Bohr's rule: \(L = mvr = n\hbar\).`,R`Energy \(E = K + U = \tfrac12mv^2 - \dfrac{ke^2}{r}\).`],
s:[R`<b>From Bohr's rule.</b> \(v = \dfrac{n\hbar}{mr}\).`,R`<b>Into the force equation.</b> \(\dfrac{ke^2}{r} = mv^2 = m\dfrac{n^2\hbar^2}{m^2r^2}\), so\[r_n = \frac{n^2\hbar^2}{mke^2} = n^2a_0, \qquad a_0 = 0.0529\ \text{nm}\]`,R`<b>Energy.</b> From the force equation, \(\tfrac12mv^2 = \dfrac{ke^2}{2r}\). So \(E = \dfrac{ke^2}{2r} - \dfrac{ke^2}{r} = -\dfrac{ke^2}{2r}\).`,R`<b>Substitute r_n.</b>\[E_n = -\frac{ke^2}{2a_0}\cdot\frac1{n^2} = -\frac{13.6\ \text{eV}}{n^2}\]`,R`<b>Photon from a jump.</b> \(hf = \dfrac{hc}{\lambda} = 13.6\ \text{eV}\left(\dfrac1{n_L^2} - \dfrac1{n_U^2}\right)\): exactly the Balmer-type formula.`],
result:R`E_n = -\frac{13.6\ \text{eV}}{n^2}`,rnote:"Negative energy means bound. 13.6 eV is needed to ionise hydrogen from its ground state."}],
anim:"bohr",
hist:R`<b>Johann Balmer</b>, a schoolteacher, found the formula for hydrogen's visible lines in <b>1885</b>. <b>Niels Bohr</b> (1885–1962) published his atomic model in <b>1913</b> (Nobel Prize 1922). <b>Joseph von Fraunhofer</b> had mapped dark absorption lines in sunlight in <b>1814</b>.`,
worked:[{q:"Find the wavelength of the photon emitted when hydrogen drops from n = 3 to n = 2.",s:[R`\(\Delta E = 13.6\left(\dfrac14 - \dfrac19\right) = 1.89\ \text{eV}\).`,R`\(\lambda = 1240/1.89 = 656\ \text{nm}\): the red H-alpha line.`]},
{q:"What wavelength does a jump from n = 2 to n = 1 produce?",s:[R`\(\Delta E = 13.6(1 - \tfrac14) = 10.2\ \text{eV}\).`,R`\(\lambda = 1240/10.2 = 122\ \text{nm}\): ultraviolet (Lyman series).`]}],
short:[{q:"Why does each element have its own line spectrum?",a:"Each element has its own set of electron energy levels, so its photons (energy differences) have characteristic wavelengths."},{q:"What does a negative energy level mean?",a:"The electron is bound; it needs that much energy added to escape."},{q:"How does de Broglie's idea explain Bohr's allowed orbits?",a:"Only orbits whose circumference holds a whole number of electron wavelengths form stable standing waves."}],
mcq:[{q:"The ground-state energy of hydrogen is…",o:["0","−3.4 eV","−13.6 eV","+13.6 eV"],a:2,s:"n = 1."},{q:"The radius of the n = 3 Bohr orbit is…",o:["3a₀","6a₀","9a₀","a₀/9"],a:2,s:"r ∝ n²."},{q:"Visible hydrogen lines (Balmer series) end on…",o:["n = 1","n = 2","n = 3","n = ∞"],a:1,s:"Balmer: n_L = 2."}]},

{title:"Lasers",
notes:R`<p>An atom in an excited state can drop down and emit a photon by itself (<b>spontaneous emission</b>), or it can be "nudged" by a passing photon of exactly the right energy (<b>stimulated emission</b>). The new photon is a perfect copy: same energy, direction, phase and polarisation.</p>
<p>A <b>laser</b> (Light Amplification by Stimulated Emission of Radiation) needs:</p>
<ul><li>A <b>population inversion</b>: more atoms in the upper level than the lower, usually achieved with a <b>metastable</b> state that lasts unusually long, plus energy "pumped" in.</li><li>Mirrors at each end, so photons bounce back and forth, stimulating more and more copies (a standing wave, Chapter 32). One mirror leaks a little to let the beam out.</li></ul>
<p>The result: intense, single-colour, coherent, tightly aimed light, used in barcode scanners, fibre-optic internet, eye surgery and measuring the distance to the Moon.</p>`,
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Three panels: absorption raises an electron, spontaneous emission releases a photon in a random direction, stimulated emission makes a second identical photon travelling with the first">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
${['absorption','spontaneous','stimulated'].map((n,j)=>{const x=40+j*165;return `<line x1="${x}" y1="60" x2="${x+110}" y2="60" stroke="currentColor" stroke-width="2"/><line x1="${x}" y1="150" x2="${x+110}" y2="150" stroke="currentColor" stroke-width="2"/><text x="${x+55}" y="200" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="currentColor">${n}</text>`}).join('')}
<circle cx="95" cy="60" r="7" fill="#2448d8"/><circle cx="95" cy="150" r="7" fill="#2448d8" opacity=".3"/><g stroke="#2448d8" stroke-width="2" fill="#2448d8"><line x1="95" y1="140" x2="95" y2="72"/><path d="M90 78 L95 68 L100 78z"/></g>
<path d="${Array.from({length:20},(_,i)=>{const x=20+i*3;return (i?'L':'M')+x+' '+(110+4*Math.sin(i*1.4)).toFixed(1)}).join(' ')}" fill="none" stroke="#e5383b" stroke-width="2.5"/>
<circle cx="260" cy="150" r="7" fill="#2448d8"/><circle cx="260" cy="60" r="7" fill="#2448d8" opacity=".3"/>
<path d="${Array.from({length:20},(_,i)=>{const x=272+i*2.2,y=100-i*2.2;return (i?'L':'M')+(x+3*Math.sin(i*1.4)).toFixed(1)+' '+y.toFixed(1)}).join(' ')}" fill="none" stroke="#e5383b" stroke-width="2.5"/>
<circle cx="425" cy="150" r="7" fill="#2448d8"/><circle cx="425" cy="60" r="7" fill="#2448d8" opacity=".3"/>
${[95,115].map(y=>`<path d="${Array.from({length:26},(_,i)=>{const x=410+i*3;return (i?'L':'M')+x+' '+(y+4*Math.sin(i*1.4)).toFixed(1)}).join(' ')}" fill="none" stroke="#e5383b" stroke-width="2.5"/>`).join('')}
<path d="${Array.from({length:12},(_,i)=>{const x=372+i*3;return (i?'L':'M')+x+' '+(95+4*Math.sin(i*1.4)).toFixed(1)}).join(' ')}" fill="none" stroke="#e5383b" stroke-width="2.5"/></svg>`,
cap:"Stimulated emission turns one photon into two identical ones: the heart of a laser.",
hist:R`<b>Albert Einstein</b> predicted stimulated emission in <b>1917</b>. <b>Charles Townes</b> built the first maser (microwaves) in <b>1954</b>, and <b>Theodore Maiman</b> built the first laser, using a ruby crystal, on <b>16 May 1960</b>.`,
worked:[{q:"A helium–neon laser emits 632.8 nm light. What energy gap does each photon correspond to?",s:[R`\(E = 1240/632.8 = 1.96\ \text{eV}\).`]}],
short:[{q:"What is stimulated emission?",a:"A photon of the right energy causes an excited atom to drop down and emit an identical photon."},{q:"Why does a laser need a population inversion?",a:"Otherwise photons are absorbed by atoms in the lower state faster than they stimulate emission, and there's no amplification."},{q:"What makes laser light special?",a:"It is coherent, single-wavelength, highly directional and intense."}],
mcq:[{q:"LASER stands for Light Amplification by… of Radiation.",o:["Spontaneous Emission","Stimulated Emission","Scattered Energy","Simple Electrons"],a:1,s:"Stimulated."},{q:"A stimulated photon has the same… as the stimulating one.",o:["direction only","frequency only","frequency, phase, direction and polarisation","nothing"],a:2,s:"A perfect copy."},{q:"Stimulated emission was predicted by…",o:["Bohr","Einstein","Maiman","Planck"],a:1,s:"In 1917."}]},

{title:"Blackbody radiation",
notes:R`<p>Every object glows with <b>thermal radiation</b>. A perfect absorber, a <b>blackbody</b>, is also a perfect emitter, and its spectrum depends only on its temperature.</p>
<ul><li><b>Wien's law</b>: the peak wavelength shifts shorter as temperature rises: \(\lambda_mT = 2.898\times10^{-3}\) m·K. Hot coals glow red, hotter ones white, the hottest stars blue.</li><li><b>Stefan–Boltzmann law</b> (Chapter 17): total power per area \(= \sigma T^4\).</li><li>Classical physics predicted the intensity would keep rising at short wavelengths forever, the "<b>ultraviolet catastrophe</b>". Wrong!</li><li><b>Planck</b> fixed it in 1900 by assuming the oscillators in the walls can only have energies in steps of \(hf\). This was the birth of quantum physics: short-wavelength modes cost too much energy to be excited.</li></ul>
\[I(\lambda) = \frac{2\pi hc^2}{\lambda^5\left(e^{hc/\lambda kT} - 1\right)}\]`,
keys:[{t:"Wien's displacement law",f:R`\lambda_mT = 2.898\times10^{-3}\ \text{m\,K}`},{t:"Planck's radiation law",f:R`I(\lambda) = \frac{2\pi hc^2}{\lambda^5\left(e^{hc/\lambda kT} - 1\right)}`}],
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Blackbody spectra at three temperatures: hotter curves are higher and peak at shorter wavelengths; the visible band is marked">
<rect width="520" height="230" rx="16" fill="var(--soft)"/>
<defs><linearGradient id="vis39" x1="0" x2="1"><stop offset="0" stop-color="#80f"/><stop offset=".3" stop-color="#06f"/><stop offset=".5" stop-color="#0b0"/><stop offset=".7" stop-color="#ee0"/><stop offset="1" stop-color="#d00"/></linearGradient></defs>
<rect x="${50+400*400/3000}" y="196" width="${400*300/3000}" height="10" fill="url(#vis39)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="50" y1="195" x2="470" y2="195"/><line x1="50" y1="195" x2="50" y2="20"/></g>
${[[6000,'#2448d8'],[5000,'#0f9d8a'],[4000,'#ff5a36']].map(([T,c])=>{const IT=(l,TT)=>1/(l**5*(Math.exp(1.4388e7/(l*TT))-1)),I=l=>IT(l,T),n=IT(2.898e6/6000,6000);return `<path d="${Array.from({length:200},(_,i)=>{const l=100+i*14.5;return (i?'L':'M')+(50+l/3000*400).toFixed(1)+' '+(195-170*I(l)/n).toFixed(1)}).join(' ')}" fill="none" stroke="${c}" stroke-width="3"/><text x="${50+2.898e6/T/3000*400+6}" y="${195-170*I(2.898e6/T)/n-6}" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="${c}">${T} K</text>`}).join('')}
<g font-family="Inter,sans-serif" font-size="12" font-weight="700"><text x="420" y="222" fill="currentColor">λ (nm) → 3000</text><text x="${50+400*400/3000}" y="222" fill="currentColor">visible</text></g></svg>`,
cap:"Hotter bodies radiate far more and peak at shorter wavelengths.",
hist:R`<b>Gustav Kirchhoff</b> defined the blackbody in <b>1860</b>. <b>Wilhelm Wien</b> found his law in <b>1893</b>. <b>Max Planck</b> (1858–1947) presented his radiation law on <b>14 December 1900</b>, calling the energy steps "an act of desperation" (Nobel Prize 1918).`,
worked:[{q:"The Sun's surface is about 5800 K. Where does its spectrum peak?",s:[R`\(\lambda_m = \dfrac{2.898\times10^{-3}}{5800} = 5.0\times10^{-7}\ \text{m} = 500\ \text{nm}\): in the middle of the visible range, which our eyes evolved to use.`]},
{q:"Your skin is about 310 K. Where does its thermal radiation peak?",s:[R`\(\lambda_m = 2.898\times10^{-3}/310 = 9.3\ \mu\text{m}\): infrared, which is why thermal cameras see people in the dark.`]}],
short:[{q:"What was the ultraviolet catastrophe?",a:"Classical physics predicted a blackbody would radiate infinite power at short wavelengths, which is obviously wrong."},{q:"What assumption did Planck make?",a:"That oscillators can only have energies in whole-number steps of hf."},{q:"Why do very hot stars look blue?",a:"Their spectrum peaks at shorter wavelengths (Wien's law)."}],
mcq:[{q:"Doubling the kelvin temperature makes λ_max…",o:["double","half","quarter","unchanged"],a:1,s:"λ_m ∝ 1/T."},{q:"Planck's constant first appeared in the study of…",o:["the photoelectric effect","blackbody radiation","atoms","X-rays"],a:1,s:"In 1900."},{q:"A blackbody is a perfect…",o:["reflector","absorber and emitter","mirror","conductor"],a:1,s:"Absorbs all light."}]},

{title:"The uncertainty principle",
notes:R`<p>A wave can't be in one exact place and have one exact wavelength at the same time. A short wave pulse (well-located) has to be built from many wavelengths (poorly known momentum). For matter waves this is <b>Heisenberg's uncertainty principle</b>:</p>
\[\Delta x\,\Delta p_x \ge \frac\hbar2, \qquad \Delta E\,\Delta t \ge \frac\hbar2\]
<ul><li>The more precisely you know where a particle is, the less precisely you can know its momentum, and vice versa.</li><li>This is not a flaw in our instruments: it is how nature is.</li><li>It explains why electrons don't collapse into the nucleus: squeezing them into a tiny space would give them huge momentum and energy.</li><li>The energy–time version means short-lived excited states have a spread of energies (their spectral lines have a natural width).</li></ul>`,
keys:[{t:"Heisenberg uncertainty principle",f:R`\Delta x\,\Delta p_x \ge \frac{\hbar}{2}, \qquad \Delta E\,\Delta t \ge \frac{\hbar}{2}, \qquad \hbar = \frac{h}{2\pi}`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Top: a long wave with one wavelength, spread out in position but with a sharp momentum. Bottom: a short wave packet, well located, made of many wavelengths with a broad spread in momentum">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<path d="${Array.from({length:231},(_,i)=>{const x=30+i*2;return (i?'L':'M')+x+' '+(60-22*Math.sin(i*0.25)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="2.5"/>
<path d="${Array.from({length:231},(_,i)=>{const x=30+i*2,u=(i-115)/18;return (i?'L':'M')+x+' '+(160-40*Math.exp(-u*u)*Math.sin(i*0.35)).toFixed(1)}).join(' ')}" fill="none" stroke="#ff5a36" stroke-width="2.5"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="30" y="104" fill="#2448d8">Δx large, Δp small (one λ)</text><text x="30" y="212" fill="#ff5a36">Δx small, Δp large (many λ mixed)</text></g></svg>`,
cap:"Pinning down position needs many wavelengths mixed together, which spreads out momentum.",
hist:R`<b>Werner Heisenberg</b> (1901–1976) published the uncertainty principle in <b>1927</b>, aged 25 (Nobel Prize 1932). His "gamma-ray microscope" thought experiment showed that observing an electron disturbs it.`,
worked:[{q:"An electron is confined to a region 0.10 nm wide (an atom). Estimate the minimum uncertainty in its speed.",s:[R`\(\Delta p \ge \dfrac{\hbar}{2\Delta x} = \dfrac{1.055\times10^{-34}}{2(1.0\times10^{-10})} = 5.3\times10^{-25}\ \text{kg\,m/s}\).`,R`\(\Delta v = \Delta p/m = 5.3\times10^{-25}/9.11\times10^{-31} = 5.8\times10^5\ \text{m/s}\). Electrons in atoms must move fast.`]}],
short:[{q:"Does the uncertainty principle come from imperfect instruments?",a:"No. It's a basic feature of nature, following from the wave nature of matter."},{q:"Why can't an electron sit motionless on the nucleus?",a:"Confining it to such a tiny region would give it a huge momentum uncertainty, and thus a huge kinetic energy."}],
mcq:[{q:"If Δx is halved, the minimum Δp…",o:["halves","doubles","is unchanged","quadruples"],a:1,s:"Δx Δp ≥ ħ/2."},{q:"ħ equals…",o:["h","h/2π","2πh","h²"],a:1,s:"Reduced Planck constant."},{q:"The uncertainty principle was stated by…",o:["Bohr","Heisenberg","Schrödinger","de Broglie"],a:1,s:"In 1927."}]}
]};
})();
