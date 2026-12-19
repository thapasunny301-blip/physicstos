/* Physicstos · Chapter 35 · Interference. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[35]={
intro:R`The rainbow swirls on a soap bubble, the colours on an oil slick, the shimmer of a peacock feather: none of these come from pigment. They come from light waves adding together and cancelling out. Interference is the clearest proof that light is a wave.`,
topics:[

{title:"Coherent sources",
notes:R`<p>When two waves overlap, their displacements add (<b>superposition</b>, Chapter 15). Where crests meet crests, they reinforce: <b>constructive interference</b>. Where crests meet troughs, they cancel: <b>destructive interference</b>.</p>
<p>To see a steady interference pattern, the two sources must be <b>coherent</b>: same frequency and a constant phase relationship. Two ordinary light bulbs are not coherent (each emits random bursts), so their light never shows stable interference. Lasers are highly coherent; splitting one beam into two also gives coherent sources.</p>
<p>For two sources in phase, at a point with distances \(r_1\) and \(r_2\):</p>
<ul><li>Constructive: \(r_2 - r_1 = m\lambda\) (\(m = 0, \pm1, \pm2, \ldots\))</li><li>Destructive: \(r_2 - r_1 = (m + \tfrac12)\lambda\)</li></ul>`,
keys:[{t:"Path-difference conditions (sources in phase)",f:R`r_2 - r_1 = m\lambda\ \text{(bright)}, \qquad r_2 - r_1 = \left(m + \tfrac12\right)\lambda\ \text{(dark)}`}],
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Circular wavefronts from two nearby coherent sources overlap; lines of constructive interference fan out where crests meet crests, separated by lines of destructive interference">
<rect width="520" height="240" rx="16" fill="var(--soft)"/>
${[0,1].map(j=>[30,60,90,120,150,180,210].map(r=>`<circle cx="60" cy="${90+j*60}" r="${r}" fill="none" stroke="${j?'#2448d8':'#ff5a36'}" stroke-width="1.6" opacity=".55"/>`).join('')).join('')}
<circle cx="60" cy="90" r="6" fill="#ff5a36"/><circle cx="60" cy="150" r="6" fill="#2448d8"/>
${[-1,0,1].map(m=>`<line x1="60" y1="120" x2="500" y2="${120+m*170}" stroke="#0f9d8a" stroke-width="3" opacity=".8"/>`).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="20" y="84" fill="#ff5a36">S₁</text><text x="20" y="168" fill="#2448d8">S₂</text><text x="380" y="100" fill="#0f9d8a">constructive lines</text><text x="380" y="118" fill="currentColor" font-size="12">(crest meets crest)</text></g></svg>`,
cap:"Two coherent sources make a fixed pattern of bright (constructive) and dark (destructive) directions.",
hist:R`<b>Thomas Young</b> (1773–1829) described interference of water waves and light in <b>1801–1803</b>. The laser, the ideal coherent source, was first built by <b>Theodore Maiman</b> in <b>1960</b>.`,
worked:[{q:"Two speakers in phase emit 340 Hz sound (λ = 1.0 m). You stand 4.0 m from one and 5.5 m from the other. Loud or quiet?",s:[R`Path difference: \(5.5 - 4.0 = 1.5\ \text{m} = 1.5\lambda\).`,R`That is a half-integer multiple: destructive interference, a quiet spot.`]}],
short:[{q:"Why don't two car headlights produce an interference pattern?",a:"They are not coherent: their light is emitted in random, unrelated bursts, so any pattern changes billions of times a second and averages out."},{q:"What is the condition for constructive interference of two in-phase sources?",a:"The path difference is a whole number of wavelengths."}],
mcq:[{q:"Coherent sources have…",o:["the same amplitude only","the same frequency and a fixed phase difference","different colours","random phases"],a:1,s:"Definition."},{q:"Path difference λ/2 (in-phase sources) gives…",o:["constructive","destructive","no change","doubling"],a:1,s:"Crest meets trough."},{q:"Path difference 3λ gives…",o:["constructive","destructive","half intensity","nothing"],a:0,s:"Whole number."}]},

{title:"Two-source interference",
notes:R`<p><b>Young's double-slit experiment</b>: light from one source passes through two narrow slits a distance \(d\) apart. The slits act as two coherent sources, and a screen far away shows evenly spaced bright and dark <b>fringes</b>.</p>
<ul><li>Bright fringes at angles where \(d\sin\theta = m\lambda\).</li><li>Dark fringes where \(d\sin\theta = (m + \tfrac12)\lambda\).</li><li>On a screen at distance \(R\) (with small angles), the bright fringes are at \(y_m = R\dfrac{m\lambda}{d}\), evenly spaced by \(R\lambda/d\).</li></ul>
<p>Measuring the fringe spacing gives the wavelength of light. Young did exactly that in 1803.</p>`,
keys:[{t:"Double-slit bright fringes",f:R`d\sin\theta = m\lambda, \qquad y_m = R\frac{m\lambda}{d}`},{t:"Dark fringes",f:R`d\sin\theta = \left(m + \tfrac12\right)\lambda`}],
deriv:[{h:"Deriving the positions of the fringes",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Two slits a distance d apart send rays to a distant point on a screen at angle theta. The lower ray travels an extra distance d sin theta">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<rect x="100" y="20" width="10" height="70" fill="currentColor"/><rect x="100" y="104" width="10" height="32" fill="currentColor"/><rect x="100" y="150" width="10" height="70" fill="currentColor"/>
<rect x="470" y="20" width="10" height="200" fill="#2448d8" opacity=".6"/>
<line x1="110" y1="97" x2="470" y2="40" stroke="#ff5a36" stroke-width="2.2"/><line x1="110" y1="143" x2="470" y2="86" stroke="#ff5a36" stroke-width="2.2"/>
<line x1="110" y1="97" x2="117" y2="141" stroke="#0f9d8a" stroke-width="2"/>
<line x1="110" y1="143" x2="117" y2="141" stroke="#0f9d8a" stroke-width="4"/>
<line x1="110" y1="120" x2="470" y2="120" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="110" y1="120" x2="470" y2="63" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="70" y="124" fill="currentColor">d</text><text x="120" y="170" fill="#0f9d8a">extra path d sin θ</text><text x="300" y="112" fill="currentColor">θ</text><text x="480" y="66" fill="#2448d8">y</text><text x="270" y="140" fill="currentColor">R</text></g></svg>`,
cap:"For a distant screen the two rays are almost parallel; the lower one travels d sin θ farther.",
given:[R`Slits \(d\) apart, screen at distance \(R \gg d\).`,R`Rays to the same distant point are nearly parallel, at angle \(\theta\) from the centre line.`,R`Bright when the path difference is \(m\lambda\).`],
s:[R`<b>Extra path.</b> Drop a perpendicular from the upper slit onto the lower ray. The small right triangle has hypotenuse \(d\) and angle \(\theta\), so the extra path is \(d\sin\theta\).`,R`<b>Bright fringes.</b> \(d\sin\theta = m\lambda\). <b>Dark fringes.</b> \(d\sin\theta = (m + \tfrac12)\lambda\).`,R`<b>Position on the screen.</b> \(y = R\tan\theta\). For small angles \(\tan\theta \approx \sin\theta \approx \theta\).`,R`<b>Combine.</b>\[y_m = R\sin\theta = R\frac{m\lambda}{d}\]`,R`<b>Spacing.</b> \(\Delta y = y_{m+1} - y_m = \dfrac{R\lambda}{d}\).`],
result:R`y_m = R\frac{m\lambda}{d}, \qquad \Delta y = \frac{R\lambda}{d}`,rnote:"Closer slits or longer wavelengths spread the fringes out."}],
anim:"doubleslit",
hist:R`<b>Thomas Young</b> presented his double-slit (originally a card edge splitting a sunbeam) results to the Royal Society in <b>1803</b>, measuring wavelengths of different colours for the first time. In <b>1909</b> Geoffrey Taylor showed the pattern still forms with light so faint that only one photon passes at a time.`,
worked:[{q:"Light of 500 nm passes through slits 0.20 mm apart onto a screen 1.0 m away. Find the fringe spacing.",s:[R`\(\Delta y = \dfrac{R\lambda}{d} = \dfrac{(1.0)(500\times10^{-9})}{0.20\times10^{-3}} = 2.5\times10^{-3}\ \text{m} = 2.5\ \text{mm}\).`]},
{q:"With slits 0.10 mm apart and a screen 3.0 m away, the third bright fringe is 4.5 cm from the centre. Find λ.",s:[R`\(\lambda = \dfrac{y_md}{mR} = \dfrac{(0.045)(1.0\times10^{-4})}{(3)(3.0)} = 5.0\times10^{-7}\ \text{m} = 500\ \text{nm}\).`]}],
short:[{q:"What happens to the fringe spacing if the slits are moved closer together?",a:"It increases: Δy = Rλ/d."},{q:"Why was Young's experiment so important?",a:"It showed light interferes, proving it behaves as a wave, and let him measure its wavelength."}],
mcq:[{q:"Red light instead of blue makes the fringes…",o:["closer","farther apart","disappear","the same"],a:1,s:"Longer λ."},{q:"Bright fringe condition:",o:["d sin θ = mλ","d cos θ = mλ","d sin θ = (m + ½)λ","λ sin θ = md"],a:0,s:"Whole wavelengths."},{q:"The central fringe (m = 0) is…",o:["dark","bright","coloured","missing"],a:1,s:"Equal paths."}]},

{title:"Intensity patterns",
notes:R`<p>Between the brightest and darkest points, the intensity varies smoothly. For two equal coherent sources, with phase difference \(\phi\) between the waves at a point:</p>
\[I = I_0\cos^2\frac\phi2, \qquad \phi = \frac{2\pi}{\lambda}(r_2 - r_1) = \frac{2\pi d}{\lambda}\sin\theta\]
<ul><li>\(I_0\) is the maximum intensity, <b>four times</b> the intensity from one source alone. Energy isn't created: it is moved from the dark fringes to the bright ones.</li><li>The average intensity over the pattern is \(I_0/2\), twice that of one source, as energy conservation demands.</li></ul>`,
keys:[{t:"Two-source intensity",f:R`I = I_0\cos^2\frac{\phi}{2}, \qquad \phi = \frac{2\pi d\sin\theta}{\lambda}`}],
deriv:[{h:"Deriving I = I₀ cos²(φ/2) with phasors",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Phasor addition of two equal fields E separated by phase phi; the resultant has length 2E cos(phi/2). Next to it, the cos squared intensity pattern">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<g stroke-width="4"><line x1="60" y1="170" x2="200" y2="170" stroke="#ff5a36"/><line x1="200" y1="170" x2="${200+140*Math.cos(0.9)}" y2="${170-140*Math.sin(0.9)}" stroke="#2448d8"/><line x1="60" y1="170" x2="${200+140*Math.cos(0.9)}" y2="${170-140*Math.sin(0.9)}" stroke="#0f9d8a"/></g>
<path d="M240 170 A40 40 0 0 0 ${200+40*Math.cos(0.9)} ${170-40*Math.sin(0.9)}" fill="none" stroke="currentColor" stroke-width="2"/>
<g stroke="currentColor" stroke-width="1.5" opacity=".5"><line x1="300" y1="190" x2="500" y2="190"/></g>
<path d="${Array.from({length:101},(_,i)=>{const x=300+i*2,ph=(i-50)/50*3*Math.PI;return (i?'L':'M')+x+' '+(190-150*Math.cos(ph/2)**2).toFixed(1)}).join(' ')}" fill="#f2d000" fill-opacity=".3" stroke="#e8590c" stroke-width="2.5"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="120" y="194" fill="#ff5a36">E</text><text x="270" y="110" fill="#2448d8">E</text><text x="96" y="110" fill="#0f9d8a">E_P = 2E cos(φ/2)</text><text x="246" y="160" fill="currentColor">φ</text><text x="380" y="30" fill="#e8590c">I ∝ cos²(φ/2)</text></g></svg>`,
cap:"Two equal phasors at angle φ add to a resultant of length 2E cos(φ/2). Squaring gives the intensity.",
given:[R`Two waves of equal amplitude \(E\) at the point, with phase difference \(\phi\).`,R`Intensity ∝ (amplitude)².`],
s:[R`<b>Add the phasors.</b> Two arrows of length \(E\) with angle \(\phi\) between their directions form an isosceles triangle with the resultant \(E_P\).`,R`<b>Geometry.</b> Splitting the triangle in half: \(E_P = 2E\cos\dfrac\phi2\).`,R`<b>Intensity.</b> \(I \propto E_P^2 = 4E^2\cos^2\dfrac\phi2\). Calling \(I_0\) the maximum (\(\propto4E^2\)):\[I = I_0\cos^2\frac\phi2\]`,R`<b>Phase from path.</b> One wavelength of path difference = \(2\pi\) of phase: \(\phi = \dfrac{2\pi}{\lambda}d\sin\theta\).`],
result:R`I = I_0\cos^2\frac{\phi}{2}`,rnote:"At φ = 0, 2π, … the intensity is I₀ (bright); at φ = π, 3π, … it is zero (dark)."}],
hist:R`<b>Augustin-Jean Fresnel</b> worked out interference intensities in <b>1815–1818</b> using what we would now call phasors, winning a French Academy prize for his wave theory of diffraction in <b>1819</b>.`,
worked:[{q:"In the 500 nm, 0.20 mm-slit setup (fringe spacing 2.5 mm), what is the intensity at y = 0.625 mm from the centre?",s:[R`That is a quarter of a fringe spacing: path difference \(\lambda/4\), phase \(\phi = \pi/2\).`,R`\(I = I_0\cos^2(\pi/4) = \tfrac12I_0\).`]}],
short:[{q:"If each slit alone gives intensity I₁, what is the maximum intensity with both?",a:"4I₁, because the amplitudes add (2E) and intensity goes as amplitude squared."},{q:"Does interference violate energy conservation?",a:"No: energy is redistributed from dark fringes to bright ones; the average is 2I₁."}],
mcq:[{q:"At phase difference φ = π, I = …",o:["I₀","I₀/2","0","2I₀"],a:2,s:"cos²(π/2) = 0."},{q:"At φ = 2π/3, I/I₀ = …",o:["0.25","0.5","0.75","1"],a:0,s:"cos²(π/3) = ¼."},{q:"One wavelength of path difference equals a phase of…",o:["π/2","π","2π","1 rad"],a:2,s:"A full cycle."}]},

{title:"Thin-film colours",
notes:R`<p>Light reflecting from a thin film (soap bubble, oil on water, a lens coating) reflects from <b>both</b> its top and bottom surfaces. The two reflected waves interfere.</p>
<ul><li>The wave from the bottom surface travels an extra distance \(2t\) (there and back) inside the film, where its wavelength is \(\lambda/n\).</li><li><b>Phase flip</b>: a wave reflecting off a material with <b>higher</b> \(n\) is flipped by half a cycle (like a wave on a string hitting a fixed end). Reflecting off lower \(n\): no flip.</li><li>One flip (soap film in air): bright when \(2t = (m + \tfrac12)\dfrac{\lambda}{n}\), dark when \(2t = m\dfrac\lambda n\).</li><li>Zero or two flips (coating on glass): the conditions swap.</li></ul>
<p>Different thicknesses reinforce different colours, giving the swirling rainbows on bubbles. <b>Anti-reflection coatings</b> on glasses and camera lenses are made exactly the right thickness to cancel reflected light.</p>`,
keys:[{t:"Thin film, one phase flip",f:R`2t = \left(m + \tfrac12\right)\frac{\lambda}{n}\ \text{(bright)}, \qquad 2t = m\frac{\lambda}{n}\ \text{(dark)}`},{t:"Thin film, zero or two flips",f:R`2t = m\frac{\lambda}{n}\ \text{(bright)}, \qquad 2t = \left(m + \tfrac12\right)\frac{\lambda}{n}\ \text{(dark)}`}],
deriv:[{h:"Interference in a soap film",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Light hits a soap film of thickness t. Ray 1 reflects from the top surface with a half-cycle flip; ray 2 reflects from the bottom surface without a flip after travelling 2t through the film">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<rect x="20" y="100" width="480" height="50" fill="#0f9d8a" fill-opacity=".25"/>
<line x1="20" y1="100" x2="500" y2="100" stroke="currentColor" stroke-width="2"/><line x1="20" y1="150" x2="500" y2="150" stroke="currentColor" stroke-width="2"/>
<g stroke="#ff5a36" stroke-width="2.5" fill="none"><line x1="120" y1="20" x2="200" y2="100"/><line x1="200" y1="100" x2="280" y2="20"/><line x1="200" y1="100" x2="230" y2="150"/><line x1="230" y1="150" x2="260" y2="100"/><line x1="260" y1="100" x2="340" y2="20"/></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="290" y="36" fill="#ff5a36">1 (flip: air→soap)</text><text x="350" y="56" fill="#ff5a36">2 (no flip: soap→air)</text><text x="30" y="130" fill="#0f9d8a">soap, n</text><text x="30" y="86" fill="currentColor">air</text><text x="30" y="176" fill="currentColor">air</text><text x="240" y="132" fill="currentColor">t</text><text x="300" y="190" fill="currentColor">extra path 2t inside the film</text></g></svg>`,
cap:"Ray 2 travels 2t further in the film. Ray 1 is flipped on reflection, ray 2 isn't.",
given:[R`Film thickness \(t\), index \(n\), surrounded by air (\(n = 1\)). Near-normal incidence.`,R`Reflection off a higher index: half-cycle phase flip.`,R`Wavelength in the film: \(\lambda/n\).`],
s:[R`<b>Phase flips.</b> Ray 1 reflects off soap (higher n): flipped. Ray 2 reflects off air (lower n): not flipped. That alone puts them half a cycle out of step.`,R`<b>Extra path.</b> Ray 2 travels \(2t\) more, inside the film, which is \(2t/(\lambda/n)\) film-wavelengths.`,R`<b>Constructive (bright).</b> The extra path must make up the half-cycle: \(2t = (m + \tfrac12)\dfrac\lambda n\).`,R`<b>Destructive (dark).</b> \(2t = m\dfrac\lambda n\). For very thin films (\(t \to 0\)) the film looks black: just before a bubble pops, its top goes dark.`],
result:R`2t = \left(m + \tfrac12\right)\frac{\lambda}{n}\ \text{(bright, one flip)}`,rnote:"Always count the flips first, then apply the right condition."}],
hist:R`<b>Robert Hooke</b> (<b>1665</b>) and <b>Isaac Newton</b> (Newton's rings, <b>1704</b>) studied thin-film colours but could not explain them; Thomas Young did in <b>1802</b>. <b>Katharine Blodgett</b> invented anti-reflective glass in <b>1938</b>.`,
worked:[{q:"What is the thinnest soap film (n = 1.33) that strongly reflects 540 nm green light?",s:[R`One flip; bright with m = 0: \(2t = \dfrac{\lambda}{2n}\).`,R`\(t = \dfrac{\lambda}{4n} = \dfrac{540}{4(1.33)} = 102\ \text{nm}\).`]},
{q:"A lens (n = 1.52) gets an MgF₂ coating (n = 1.38) to cancel reflection at 550 nm. What is the thinnest coating?",s:[R`Air→MgF₂: flip. MgF₂→glass (higher n): flip. Two flips cancel.`,R`Destructive with two flips: \(2t = \tfrac12\dfrac\lambda n\), so \(t = \dfrac{\lambda}{4n} = \dfrac{550}{4(1.38)} = 100\ \text{nm}\).`]}],
short:[{q:"Why do soap bubbles show many colours?",a:"Their thickness varies, and each thickness reinforces a different wavelength in reflected light."},{q:"When does a reflected wave get a half-cycle phase flip?",a:"When it reflects off a material with a higher index of refraction."},{q:"Why does the top of a soap bubble look black just before it pops?",a:"It is so thin that the path difference is nearly zero, and the single phase flip makes the two reflections cancel."}],
mcq:[{q:"Light reflecting from air onto glass…",o:["flips by half a cycle","doesn't flip","flips a full cycle","stops"],a:0,s:"Lower to higher n."},{q:"An anti-reflection coating works by…",o:["absorbing light","destructive interference of reflections","polarisation","scattering"],a:1,s:"The two reflections cancel."},{q:"A quarter-wave coating has thickness…",o:["λ","λ/2n","λ/4n","4λn"],a:2,s:"Path difference half a wavelength."}]},

{title:"The Michelson interferometer",
notes:R`<p>An <b>interferometer</b> uses interference to measure tiny distances. In <b>Michelson's</b> design, a half-silvered mirror (beam splitter) sends light along two perpendicular arms. Each beam bounces off a mirror and comes back; they recombine and interfere.</p>
<ul><li>Moving one mirror by \(\lambda/2\) changes that beam's path by \(\lambda\), shifting the pattern by one whole fringe.</li><li>Counting \(m\) fringes as the mirror moves a distance \(y\): \(y = m\lambda/2\). Distances of a fraction of a wavelength can be measured.</li><li>The <b>Michelson–Morley experiment</b> (1887) used this to look for Earth's motion through a supposed "ether": no shift was found, a key step towards relativity (Chapter 37).</li><li><b>LIGO</b> uses 4 km arms to detect gravitational waves that change the arm lengths by less than 1/10 000 of a proton's width.</li></ul>`,
keys:[{t:"Mirror displacement and fringes counted",f:R`y = m\frac{\lambda}{2}`}],
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Michelson interferometer: a light source sends a beam to a beam splitter, which sends part to a fixed mirror and part to a movable mirror; the returning beams combine and travel to a detector">
<rect width="520" height="240" rx="16" fill="var(--soft)"/>
<rect x="30" y="100" width="40" height="30" rx="6" fill="#e8590c"/>
<line x1="230" y1="90" x2="270" y2="140" stroke="#2448d8" stroke-width="5"/>
<rect x="440" y="95" width="10" height="40" fill="currentColor"/><rect x="230" y="20" width="40" height="10" fill="currentColor"/>
<g stroke="#ff5a36" stroke-width="2.5"><line x1="70" y1="115" x2="440" y2="115"/><line x1="250" y1="115" x2="250" y2="30"/><line x1="250" y1="115" x2="250" y2="210"/></g>
<g stroke="currentColor" stroke-width="2" fill="currentColor"><line x1="455" y1="160" x2="495" y2="160"/><path d="M491 154 L501 160 L491 166z"/><path d="M459 154 L449 160 L459 166z"/></g>
<circle cx="250" cy="222" r="12" fill="#0f9d8a"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="20" y="150" fill="#e8590c">source</text><text x="280" y="86" fill="#2448d8">beam splitter</text><text x="276" y="30" fill="currentColor">fixed mirror</text><text x="390" y="80" fill="currentColor">movable mirror</text><text x="270" y="228" fill="#0f9d8a">detector: fringes</text><text x="430" y="186" fill="currentColor">move y</text></g></svg>`,
cap:"Moving one mirror by half a wavelength shifts the pattern by one whole fringe.",
hist:R`<b>Albert Michelson</b> (1852–1931) built his interferometer in <b>1881</b> and, with <b>Edward Morley</b>, performed the famous null experiment in <b>1887</b>. He became the first American Nobel laureate in science in <b>1907</b>. LIGO first detected gravitational waves on <b>14 September 2015</b>.`,
worked:[{q:"While one mirror of a Michelson interferometer is moved, 100 fringes pass the detector. The light is 589 nm. How far did the mirror move?",s:[R`\(y = m\dfrac\lambda2 = 100\times\dfrac{589\ \text{nm}}{2} = 2.9\times10^{4}\ \text{nm} = 29\ \mu\text{m}\).`]}],
short:[{q:"Why does moving a mirror by λ/2 shift the pattern by one fringe?",a:"The light travels to the mirror and back, so the path changes by twice the movement: λ."},{q:"What did the Michelson–Morley experiment show?",a:"No sign of Earth moving through an ether: the speed of light is the same in all directions, supporting special relativity."}],
mcq:[{q:"Moving a mirror 1 μm with 500 nm light shifts… fringes.",o:["1","2","4","8"],a:2,s:"m = 2y/λ = 4."},{q:"In a Michelson interferometer the beam splitter is…",o:["a lens","a half-silvered mirror","a prism","a slit"],a:1,s:"It splits and recombines."},{q:"LIGO detects…",o:["radio waves","gravitational waves","X-rays","neutrinos"],a:1,s:"Tiny arm-length changes."}]}
]};
})();
