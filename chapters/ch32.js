/* Physicstos · Chapter 32 · Electromagnetic Waves. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[32]={
intro:R`Radio, microwaves, the warmth of the Sun, visible light, X-rays: all of them are the same thing, electric and magnetic fields chasing each other through space. Maxwell's equations predicted these waves and their speed, revealing that light itself is electromagnetic. This chapter closes the Electricity and Magnetism section by showing how it all comes together.`,
topics:[

{title:"Maxwell's equations and light",
notes:R`<p>Maxwell's four equations (Chapter 29) contain a remarkable possibility. A changing magnetic field makes an electric field (Faraday). A changing electric field makes a magnetic field (Ampère–Maxwell). So a disturbance in one can create the other, which creates the first again, and the pair can travel away from their source on their own, even through empty space.</p>
<p>That is an <b>electromagnetic wave</b>. It is made by <b>accelerating charges</b>, for example electrons surging back and forth in a radio antenna.</p>
<p>The <b>electromagnetic spectrum</b> covers all wavelengths. All travel at the same speed in vacuum, \(c\):</p>
<div class="scroll"><table><tr><th>Type</th><th>Wavelength</th><th>Example source</th></tr>
<tr><td>Radio</td><td>&gt; 1 m</td><td>broadcast antennas</td></tr><tr><td>Microwave</td><td>1 mm – 1 m</td><td>ovens, Wi-Fi, radar</td></tr><tr><td>Infrared</td><td>700 nm – 1 mm</td><td>warm objects</td></tr><tr><td>Visible</td><td>400 – 700 nm</td><td>the Sun, lamps</td></tr><tr><td>Ultraviolet</td><td>10 – 400 nm</td><td>the Sun</td></tr><tr><td>X-rays</td><td>0.01 – 10 nm</td><td>X-ray tubes</td></tr><tr><td>Gamma rays</td><td>&lt; 0.01 nm</td><td>nuclei</td></tr></table></div>`,
keys:[{t:"Wave relation",f:R`c = \lambda f`}],
fig:R`<svg viewBox="0 0 520 170" role="img" aria-label="The electromagnetic spectrum as a band from long radio waves to short gamma rays, with the narrow visible rainbow section in the middle">
<rect width="520" height="170" rx="16" fill="var(--soft)"/>
<defs><linearGradient id="vis32" x1="0" x2="1"><stop offset="0" stop-color="#d00"/><stop offset=".2" stop-color="#f80"/><stop offset=".4" stop-color="#ee0"/><stop offset=".6" stop-color="#0b0"/><stop offset=".8" stop-color="#06f"/><stop offset="1" stop-color="#80f"/></linearGradient></defs>
${[['radio',20,'#9aa5c4'],['micro',100,'#7f8db5'],['infrared',170,'#a55'],['UV',300,'#8a6fd0'],['X-ray',370,'#6a6aa8'],['gamma',440,'#4a4a80']].map(([n,x,c])=>`<rect x="${x}" y="60" width="${n==='infrared'?100:70}" height="40" fill="${c}"/><text x="${x+(n==='infrared'?50:35)}" y="85" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>`).join('')}
<rect x="270" y="60" width="30" height="40" fill="url(#vis32)"/>
<path d="${Array.from({length:240},(_,i)=>{const x=20+i*2,lam=60*Math.pow(0.985,i);return (i?'L':'M')+x+' '+(35-10*Math.sin(2*Math.PI*(x-20)/lam*3)).toFixed(1)}).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.5"/>
<g font-family="Inter,sans-serif" font-size="12" font-weight="700"><text x="20" y="130" fill="currentColor">long λ, low f</text><text x="400" y="130" fill="currentColor">short λ, high f</text><text x="250" y="122" fill="currentColor">visible</text></g></svg>`,
cap:"All of these are the same kind of wave, differing only in wavelength. Visible light is a tiny slice.",
hist:R`<b>James Clerk Maxwell</b> calculated in <b>1862</b> that his predicted waves travel at 3.1 × 10⁸ m/s, matching the measured speed of light, and concluded that light is an electromagnetic wave. <b>Heinrich Hertz</b> (1857–1894) made and detected radio waves in his laboratory in <b>1887–1888</b>.`,
worked:[{q:"An FM station broadcasts at 100 MHz. What is the wavelength?",s:[R`\(\lambda = c/f = (3.00\times10^8)/(100\times10^6) = 3.0\ \text{m}\).`]},{q:"Green light has wavelength 540 nm. Find its frequency.",s:[R`\(f = c/\lambda = (3.00\times10^8)/(540\times10^{-9}) = 5.6\times10^{14}\ \text{Hz}\).`]}],
short:[{q:"What produces electromagnetic waves?",a:"Accelerating electric charges."},{q:"Why can light cross empty space when sound cannot?",a:"Light is a self-sustaining pattern of electric and magnetic fields; it needs no medium. Sound needs matter to compress."},{q:"What do radio waves and X-rays have in common?",a:"Both are electromagnetic waves travelling at c in vacuum; only their wavelengths differ."}],
mcq:[{q:"Which has the shortest wavelength?",o:["radio","visible","X-ray","infrared"],a:2,s:"X-rays (gamma rays are shorter still)."},{q:"All EM waves in vacuum have the same…",o:["frequency","wavelength","speed","energy"],a:2,s:"c."},{q:"Visible light spans roughly…",o:["1–10 nm","400–700 nm","1–10 μm","1 mm–1 m"],a:1,s:"Violet to red."}]},

{title:"Plane waves and the speed of light",
notes:R`<p>The simplest EM wave is a <b>plane wave</b>: at any instant, \(\vec E\) and \(\vec B\) are the same everywhere on each flat plane perpendicular to the direction of travel. Applying Maxwell's equations to such a wave shows that:</p>
<ul><li>\(\vec E\) and \(\vec B\) are both <b>perpendicular</b> to the direction of travel: EM waves are <b>transverse</b>.</li><li>\(\vec E\) and \(\vec B\) are perpendicular to each other, and \(\vec E\times\vec B\) points along the direction of travel.</li><li>Their sizes are linked: \(E = cB\).</li><li>The speed is fixed by two constants of nature: \(c = \dfrac{1}{\sqrt{\epsilon_0\mu_0}} = 2.998\times10^8\) m/s.</li></ul>
<p>In a material, the wave is slower: \(v = c/n\), where \(n\) is the refractive index (Chapter 33).</p>`,
keys:[{t:"Speed of light in vacuum",f:R`c = \frac{1}{\sqrt{\epsilon_0\mu_0}} = 2.998\times10^8\ \text{m/s}`},{t:"Field magnitudes",f:R`E = cB`}],
deriv:[{h:"Deriving c = 1/√(ε₀μ₀) from Maxwell's equations",
fig:R`<svg viewBox="0 0 520 250" role="img" aria-label="A wavefront moving in the x direction at speed c. Behind it, E points up (y) and B points out (z); ahead of it, both are zero. Two thin rectangles, one in the x-y plane and one in the x-z plane, straddle the front">
<rect width="520" height="250" rx="14" fill="var(--soft)"/>
<rect x="40" y="40" width="240" height="170" fill="#2448d8" fill-opacity=".08"/>
<line x1="280" y1="30" x2="280" y2="220" stroke="#0f9d8a" stroke-width="4"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="290" y1="125" x2="350" y2="125"/><path d="M346 119 L356 125 L346 131z"/></g>
${[80,160,240].map(x=>`<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="${x}" y1="150" x2="${x}" y2="80"/><path d="M${x-5} 86 L${x} 76 L${x+5} 86z"/></g><circle cx="${x+20}" cy="170" r="7" fill="none" stroke="#2448d8" stroke-width="2.5"/><circle cx="${x+20}" cy="170" r="2" fill="#2448d8"/>`).join('')}
<rect x="230" y="70" width="100" height="40" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="60" y="34" fill="currentColor">behind the front: E and B</text><text x="300" y="34" fill="currentColor">ahead: no field yet</text><text x="362" y="130" fill="#0f9d8a">wavefront, speed c</text><text x="92" y="74" fill="#ff5a36">E (up)</text><text x="110" y="196" fill="#2448d8">B (out of page)</text><text x="340" y="96" fill="currentColor">loop: height a, width c dt</text></g></svg>`,
cap:"As the front sweeps forward, the region with field grows. That growth is the changing flux in Faraday's and Ampère's laws.",
given:[R`A front moving at speed \(c\) in +x. Behind it: uniform \(\vec E = E\hat\jmath\), \(\vec B = B\hat k\). Ahead: zero.`,R`Faraday: \(\oint\vec E\cdot d\vec l = -d\Phi_B/dt\). Ampère–Maxwell (no current): \(\oint\vec B\cdot d\vec l = \epsilon_0\mu_0\,d\Phi_E/dt\).`],
s:[R`<b>Faraday's law on a loop in the x-y plane</b> straddling the front (height \(a\)). In time \(dt\) the front moves \(c\,dt\), so the area with field B grows by \(ac\,dt\): \(d\Phi_B/dt = Bac\).`,R`<b>Line integral of E.</b> Only the side behind the front has field: magnitude \(Ea\). Matching directions and signs gives\[Ea = Bac \;\Rightarrow\; E = cB\]`,R`<b>Ampère–Maxwell on a loop in the x-z plane.</b> Same reasoning: \(d\Phi_E/dt = Eac\), and the line integral of B is \(Ba\):\[Ba = \epsilon_0\mu_0Eac \;\Rightarrow\; B = \epsilon_0\mu_0cE\]`,R`<b>Combine.</b> Substitute \(E = cB\): \(B = \epsilon_0\mu_0c^2B\), so\[c^2 = \frac{1}{\epsilon_0\mu_0}\]`,R`<b>Put in numbers.</b> \(c = \dfrac{1}{\sqrt{(8.854\times10^{-12})(4\pi\times10^{-7})}} = 2.998\times10^8\ \text{m/s}\).`],
result:R`c = \frac{1}{\sqrt{\epsilon_0\mu_0}}, \qquad E = cB`,rnote:"Two constants measured in table-top experiments with charges and currents give the speed of light. One of the great moments in physics."}],
anim:"emwave",
hist:R`<b>Ole Rømer</b> made the first estimate of the speed of light in <b>1676</b> from delays in the eclipses of Jupiter's moon Io. <b>Hippolyte Fizeau</b> (1849) and <b>Léon Foucault</b> (1862) measured it on Earth. Since <b>1983</b> the metre has been defined by fixing c = 299 792 458 m/s exactly.`,
worked:[{q:"A radio wave has E_max = 100 V/m. Find B_max.",s:[R`\(B_{\max} = E_{\max}/c = 100/(3.00\times10^8) = 3.3\times10^{-7}\ \text{T}\).`]}],
short:[{q:"How are E, B and the direction of travel related in an EM wave?",a:"All three are mutually perpendicular, with E × B pointing along the direction of travel."},{q:"Why was Maxwell's calculation of c so important?",a:"It matched the measured speed of light, showing that light is an electromagnetic wave."}],
mcq:[{q:"In an EM wave, E/B = …",o:["1","c","1/c","ε₀"],a:1,s:"E = cB."},{q:"EM waves are…",o:["longitudinal","transverse","both","neither"],a:1,s:"E and B ⟂ travel."},{q:"c depends on…",o:["frequency","amplitude","ε₀ and μ₀","the source's speed"],a:2,s:"c = 1/√(ε₀μ₀)."}]},

{title:"Sinusoidal electromagnetic waves",
notes:R`<p>Most real EM waves are <b>sinusoidal</b>, made by charges oscillating at a steady frequency. For a wave travelling along +x with \(\vec E\) along y:</p>
\[E_y = E_{\max}\cos(kx - \omega t), \qquad B_z = B_{\max}\cos(kx - \omega t)\]
<ul><li>E and B are <b>in phase</b>: they peak together and pass through zero together.</li><li>\(E_{\max} = cB_{\max}\), \(k = 2\pi/\lambda\), \(\omega = 2\pi f\), and \(\omega/k = c\).</li><li>The direction of \(\vec E\) defines the wave's <b>polarisation</b> (Chapter 33).</li></ul>`,
keys:[{t:"Sinusoidal plane wave",f:R`E_y = E_{\max}\cos(kx - \omega t), \quad B_z = B_{\max}\cos(kx - \omega t), \quad E_{\max} = cB_{\max}`}],
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="A sinusoidal electromagnetic wave: the electric field oscillates vertically and the magnetic field horizontally in depth, in phase, travelling to the right">
<rect width="520" height="240" rx="16" fill="var(--soft)"/>
<line x1="30" y1="130" x2="500" y2="130" stroke="currentColor" stroke-width="2"/>
${Array.from({length:30},(_,i)=>{const x=40+i*15,s=Math.cos(2*Math.PI*i/15);return `<line x1="${x}" y1="130" x2="${x}" y2="${130-70*s}" stroke="#ff5a36" stroke-width="2" opacity=".7"/><line x1="${x}" y1="130" x2="${x-30*s}" y2="${130+30*s}" stroke="#2448d8" stroke-width="2" opacity=".7"/>`}).join('')}
<path d="${Array.from({length:30},(_,i)=>{const x=40+i*15;return (i?'L':'M')+x+' '+(130-70*Math.cos(2*Math.PI*i/15)).toFixed(1)}).join(' ')}" fill="none" stroke="#ff5a36" stroke-width="3"/>
<path d="${Array.from({length:30},(_,i)=>{const x=40+i*15,s=Math.cos(2*Math.PI*i/15);return (i?'L':'M')+(x-30*s).toFixed(1)+' '+(130+30*s).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3"/>

<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="60" y="40" fill="#ff5a36">E (vertical)</text><text x="40" y="200" fill="#2448d8">B (in and out of the page)</text><text x="300" y="232" fill="#0f9d8a">direction of travel →</text><text x="210" y="40" fill="currentColor">λ</text></g>
<line x1="40" y1="50" x2="265" y2="50" stroke="currentColor" stroke-width="1.5"/></svg>`,
cap:"E and B oscillate in perpendicular planes, peaking together, as the wave moves along at c.",
hist:R`<b>Heinrich Hertz</b> showed in <b>1888</b> that his radio waves could be reflected, refracted and polarised like light, and made standing waves to measure their wavelength, confirming they were the same kind of wave.`,
worked:[{q:"A wave has E_y = (300 V/m) cos[(4.0 × 10⁶ m⁻¹)x − ωt]. Find λ, f and B_max.",s:[R`\(\lambda = 2\pi/k = 2\pi/(4.0\times10^6) = 1.57\times10^{-6}\ \text{m}\) (infrared).`,R`\(f = c/\lambda = 1.9\times10^{14}\ \text{Hz}\).`,R`\(B_{\max} = 300/c = 1.0\times10^{-6}\ \text{T}\).`]}],
short:[{q:"Are E and B in phase in a travelling EM wave?",a:"Yes, they reach their maxima and zeros at the same places and times."},{q:"What determines the polarisation of an EM wave?",a:"The direction in which its electric field oscillates."}],
mcq:[{q:"If E_max = 600 V/m, B_max = …",o:["2 × 10⁻⁶ T","1.8 × 10¹¹ T","600 T","5 × 10⁵ T"],a:0,s:"600/3 × 10⁸."},{q:"ω/k for an EM wave in vacuum equals…",o:["1","c","λ","f"],a:1,s:"Wave speed."},{q:"E and B in a plane wave are…",o:["parallel","perpendicular","at 45°","random"],a:1,s:"Mutually perpendicular."}]},

{title:"Energy and momentum of light",
notes:R`<p>EM waves carry energy (that's how sunlight warms you) and momentum (light pushes on what it hits).</p>
<ul><li>The energy flow per square metre per second is the <b>Poynting vector</b> \(\vec S = \dfrac{1}{\mu_0}\vec E\times\vec B\), pointing along the direction of travel.</li><li>Its time average is the <b>intensity</b>: \(I = \dfrac{E_{\max}B_{\max}}{2\mu_0} = \tfrac12\epsilon_0cE_{\max}^2\).</li><li>Energy is shared equally between the electric and magnetic fields.</li><li>Light carries momentum: absorbed light pushes with <b>radiation pressure</b> \(p_{\text{rad}} = I/c\); perfectly reflected light pushes twice as hard, \(2I/c\).</li></ul>
<div class="note">Radiation pressure is tiny on Earth but real: it shapes comet tails and can push solar sails. Japan's IKAROS spacecraft sailed on sunlight in 2010.</div>`,
keys:[{t:"Poynting vector and intensity",f:R`\vec S = \frac{1}{\mu_0}\vec E\times\vec B, \qquad I = \frac{E_{\max}B_{\max}}{2\mu_0} = \tfrac12\epsilon_0cE_{\max}^2`},{t:"Radiation pressure",f:R`p_{\text{rad}} = \frac{I}{c}\ \text{(absorbed)}, \qquad \frac{2I}{c}\ \text{(reflected)}`}],
deriv:[{h:"Deriving the intensity of an EM wave",
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="A box of cross-section A and length c dt next to a surface; all the wave's energy in that box crosses the surface in time dt">
<rect width="520" height="210" rx="14" fill="var(--soft)"/>
<rect x="120" y="50" width="200" height="110" fill="#f4d35e" fill-opacity=".4" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/>
<rect x="320" y="40" width="14" height="130" fill="#2448d8" opacity=".6"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="150" y1="105" x2="290" y2="105"/><path d="M286 99 L296 105 L286 111z"/></g>
<g stroke="currentColor" stroke-width="2" fill="none"><line x1="120" y1="180" x2="320" y2="180"/><path d="M126 175 L120 180 L126 185 M314 175 L320 180 L314 185"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="196" y="200" fill="currentColor">c dt</text><text x="340" y="110" fill="#2448d8">area A</text><text x="150" y="96" fill="#0f9d8a">energy flowing at c</text><text x="130" y="40" fill="currentColor">energy density u = ε₀E²</text></g></svg>`,
cap:"All the energy in a box of length c dt reaches the surface in time dt.",
given:[R`Energy densities: \(u_E = \tfrac12\epsilon_0E^2\), \(u_B = \dfrac{B^2}{2\mu_0}\).`,R`\(B = E/c\) and \(c^2 = 1/\epsilon_0\mu_0\).`],
s:[R`<b>Show the two halves are equal.</b> \(u_B = \dfrac{(E/c)^2}{2\mu_0} = \dfrac{E^2\epsilon_0\mu_0}{2\mu_0} = \tfrac12\epsilon_0E^2 = u_E\). Total \(u = \epsilon_0E^2\).`,R`<b>Energy reaching area A in time dt.</b> It's the energy in a box of volume \(Ac\,dt\): \(dU = \epsilon_0E^2Ac\,dt\).`,R`<b>Power per area.</b>\[S = \frac{dU}{A\,dt} = \epsilon_0cE^2 = \frac{EB}{\mu_0}\]`,R`<b>Average over time.</b> \(E = E_{\max}\cos(\ldots)\), and \(\overline{\cos^2} = \tfrac12\):\[I = \tfrac12\epsilon_0cE_{\max}^2 = \frac{E_{\max}B_{\max}}{2\mu_0}\]`],
result:R`I = \tfrac12\epsilon_0 c E_{\max}^2`,rnote:"Intensity goes as the square of the field amplitude, like all waves."}],
hist:R`<b>John Henry Poynting</b> (1852–1914) derived the energy-flow vector in <b>1884</b>. <b>Pyotr Lebedev</b> first measured radiation pressure in <b>1900</b>, and Nichols and Hull confirmed it in <b>1901</b>.`,
worked:[{q:"Sunlight above the atmosphere has intensity 1361 W/m². Find E_max, B_max, and the pressure on a perfectly absorbing surface.",s:[R`\(E_{\max} = \sqrt{\dfrac{2I}{\epsilon_0c}} = \sqrt{\dfrac{2(1361)}{(8.854\times10^{-12})(3.00\times10^8)}} = 1.0\times10^3\ \text{V/m}\).`,R`\(B_{\max} = E_{\max}/c = 3.4\times10^{-6}\ \text{T}\).`,R`\(p_{\text{rad}} = I/c = 4.5\times10^{-6}\ \text{Pa}\).`]},
{q:"A perfectly reflecting solar sail of area 1.0 km² faces the Sun near Earth. What force does it feel?",s:[R`\(F = \dfrac{2I}{c}A = (9.1\times10^{-6})(1.0\times10^6) = 9.1\ \text{N}\). Small, but it acts continuously, with no fuel.`]}],
short:[{q:"Which direction does the Poynting vector point?",a:"Along the direction of energy flow, the direction the wave travels (along E × B)."},{q:"Why is radiation pressure twice as large for a mirror as for a black surface?",a:"Reflected light reverses its momentum, so twice the momentum is transferred."}],
mcq:[{q:"Doubling E_max multiplies the intensity by…",o:["2","4","½","√2"],a:1,s:"I ∝ E²max."},{q:"In an EM wave, the energy is…",o:["mostly electric","mostly magnetic","shared equally","zero on average"],a:2,s:"u_E = u_B."},{q:"Pressure of absorbed light of intensity I is…",o:["Ic","I/c","2I/c","I/c²"],a:1,s:"p = I/c."}]},

{title:"Standing electromagnetic waves",
notes:R`<p>EM waves reflect from conductors. A wave bouncing back and forth between two parallel metal walls can form a <b>standing wave</b>, like a wave on a string (Chapter 15):</p>
<ul><li>At a conducting wall, \(\vec E\) parallel to the surface must be zero: the walls are <b>nodes of E</b>.</li><li>Nodes of \(\vec E\) are \(\lambda/2\) apart, and the <b>nodes of B</b> sit halfway between them (B is a quarter-wavelength shifted from E).</li><li>Between walls a distance \(L\) apart, only certain wavelengths fit: \(L = n\lambda/2\), giving frequencies \(f_n = \dfrac{nc}{2L}\).</li></ul>
<p>Lasers trap light between two mirrors as a standing wave. A microwave oven's cavity has standing waves, which is why food is heated unevenly and ovens have turntables.</p>`,
keys:[{t:"Allowed modes between conducting walls",f:R`L = n\frac{\lambda_n}{2}, \qquad f_n = \frac{nc}{2L}`}],
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="A standing electromagnetic wave between two metal walls: E has nodes at the walls and every half-wavelength; B has its antinodes there">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
<rect x="40" y="20" width="12" height="170" fill="currentColor" opacity=".7"/><rect x="460" y="20" width="12" height="170" fill="currentColor" opacity=".7"/>
<line x1="52" y1="105" x2="460" y2="105" stroke="currentColor" stroke-width="1.5" opacity=".4"/>
${[1,-1].map(s=>`<path d="${Array.from({length:205},(_,i)=>{const x=52+i*2;return (i?'L':'M')+x+' '+(105-s*60*Math.sin(3*Math.PI*(x-52)/408)).toFixed(1)}).join(' ')}" fill="none" stroke="#ff5a36" stroke-width="${s>0?3:2}" opacity="${s>0?1:.35}"/>`).join('')}
<path d="${Array.from({length:205},(_,i)=>{const x=52+i*2;return (i?'L':'M')+x+' '+(105-35*Math.cos(3*Math.PI*(x-52)/408)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="2.5" stroke-dasharray="6 4"/>
${[0,1,2,3].map(n=>`<circle cx="${52+n*136}" cy="105" r="5" fill="#ff5a36"/>`).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="60" y="200" fill="#ff5a36">E: nodes at the walls (dots)</text><text x="290" y="200" fill="#2448d8">B (dashed): shifted λ/4</text></g></svg>`,
cap:"Here three half-wavelengths fit between the walls (n = 3).",
hist:R`<b>Heinrich Hertz</b> reflected radio waves off a large zinc sheet in <b>1888</b> and found the nodes of the standing wave, measuring the wavelength directly. <b>Percy Spencer</b> invented the microwave oven in <b>1945</b> after a chocolate bar melted in his pocket near a radar magnetron.`,
worked:[{q:"A microwave oven runs at 2.45 GHz. How far apart are the cold spots (E nodes)?",s:[R`\(\lambda = c/f = (3.00\times10^8)/(2.45\times10^9) = 0.122\ \text{m}\).`,R`Nodes are \(\lambda/2 = 6.1\ \text{cm}\) apart. You can check this by heating a plate of cheese without the turntable!`]},
{q:"What is the lowest standing-wave frequency between two mirrors 0.30 m apart?",s:[R`\(f_1 = \dfrac{c}{2L} = \dfrac{3.00\times10^8}{0.60} = 5.0\times10^8\ \text{Hz}\) (500 MHz).`]}],
short:[{q:"Why must E be zero at the surface of a perfect conductor?",a:"Any parallel E would drive an enormous current in the conductor; the free charges rearrange to cancel it."},{q:"Why do microwave ovens have turntables?",a:"The standing waves inside leave fixed hot and cold spots; turning the food moves it through them for even heating."}],
mcq:[{q:"Adjacent nodes of E in a standing wave are… apart.",o:["λ/4","λ/2","λ","2λ"],a:1,s:"Half a wavelength."},{q:"In a standing EM wave, the nodes of B are…",o:["at the nodes of E","halfway between E nodes","nowhere","only at walls"],a:1,s:"Shifted by λ/4."},{q:"Lasers use standing waves between…",o:["two mirrors","two magnets","a prism","a lens"],a:0,s:"The optical cavity."}]}
]};
})();
