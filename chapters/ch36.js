/* Physicstos · Chapter 36 · Diffraction. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[36]={
intro:R`Waves bend around corners and spread out after passing through openings. You can hear someone round a corner because sound diffracts easily. Light diffracts too, but only noticeably through very small gaps. Diffraction makes the rainbow sheen on a DVD, lets scientists map the atoms in crystals and DNA, and sets the sharpest detail any telescope or microscope can ever see.`,
topics:[

{title:"Near-field and far-field diffraction",
notes:R`<p><b>Diffraction</b> is the bending and spreading of waves when they pass an obstacle or an opening. It is really interference: by Huygens's principle, every point in the opening sends out wavelets, and they interfere with one another.</p>
<ul><li>Diffraction is strong when the opening is about the size of the wavelength, and weak when it is much bigger. Sound (λ ≈ 1 m) diffracts round doorways; light (λ ≈ 500 nm) needs tiny slits.</li><li><b>Fresnel</b> (near-field) diffraction: the screen is close, and the pattern is complicated.</li><li><b>Fraunhofer</b> (far-field) diffraction: the screen is far away (or a lens is used), so the rays from the opening to a point are nearly parallel. The patterns are simpler, and this chapter deals with them.</li></ul>`,
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Plane waves pass through a wide opening and stay mostly straight; through a narrow opening about one wavelength wide, they spread out in circular waves">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
${[0,1].map(j=>{const x0=20+j*260,w=j?16:110;return `${[0,1,2,3].map(i=>`<line x1="${x0+10+i*18}" y1="30" x2="${x0+10+i*18}" y2="190" stroke="#2448d8" stroke-width="2"/>`).join('')}<rect x="${x0+90}" y="20" width="8" height="${90-w/2}" fill="currentColor"/><rect x="${x0+90}" y="${110+w/2}" width="8" height="${90-w/2}" fill="currentColor"/>${j?[20,40,60,80,100,120].map(r=>`<path d="M${x0+98} ${110-r} A${r} ${r} 0 0 1 ${x0+98} ${110+r}" fill="none" stroke="#2448d8" stroke-width="2"/>`).join(''):[0,1,2,3,4].map(i=>`<path d="M${x0+110+i*24} ${60} L${x0+110+i*24} ${160} M${x0+110+i*24} 60 Q${x0+100+i*24} 50 ${x0+96+i*24} 44 M${x0+110+i*24} 160 Q${x0+100+i*24} 170 ${x0+96+i*24} 176" fill="none" stroke="#2448d8" stroke-width="2"/>`).join('')}`}).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="40" y="212" fill="currentColor">wide gap: little spreading</text><text x="300" y="212" fill="currentColor">gap ≈ λ: strong spreading</text></g></svg>`,
cap:"The narrower the opening compared with the wavelength, the more the wave spreads.",
hist:R`<b>Francesco Grimaldi</b> (1618–1663) named diffraction ("breaking apart") in a book published in <b>1665</b>. <b>Augustin-Jean Fresnel</b> explained it with wave theory in <b>1818</b>; <b>Siméon Poisson</b> argued this predicted an absurd bright spot in the centre of a round shadow, and <b>François Arago</b> then found it: the "Poisson spot".`,
short:[{q:"Why can you hear but not see around a corner?",a:"Sound wavelengths (around a metre) are comparable to doorways, so sound diffracts strongly; light's wavelength is far too small."},{q:"What is the difference between Fresnel and Fraunhofer diffraction?",a:"Fresnel: screen close to the opening, curved wavefronts, complicated pattern. Fraunhofer: screen far away, nearly parallel rays, simpler pattern."}],
mcq:[{q:"Diffraction is strongest when the opening is…",o:["much larger than λ","about λ","much smaller than the screen","perfectly round"],a:1,s:"Comparable to the wavelength."},{q:"Diffraction is a result of…",o:["refraction","interference of wavelets","polarisation","absorption"],a:1,s:"Huygens wavelets interfering."},{q:"Fraunhofer diffraction assumes…",o:["a near screen","parallel rays to a far screen","no slit","particles"],a:1,s:"Far field."}]},

{title:"Single-slit diffraction",
notes:R`<p>Light through a single narrow slit of width \(a\) makes a pattern on a distant screen: a wide, bright <b>central maximum</b>, flanked by much fainter bands.</p>
<ul><li>Dark fringes where \(\sin\theta = \dfrac{m\lambda}{a}\), \(m = \pm1, \pm2, \ldots\) (not \(m = 0\): the centre is bright).</li><li>On a screen at distance \(R\): \(y_m = R\dfrac{m\lambda}{a}\). The central bright band is <b>twice as wide</b> as the others.</li><li>A narrower slit gives a <b>wider</b> pattern: squeeze the light and it spreads out more.</li><li>Intensity: \(I = I_0\left[\dfrac{\sin(\beta/2)}{\beta/2}\right]^2\), \(\beta = \dfrac{2\pi a\sin\theta}{\lambda}\). The side maxima are only about 4.5% and 1.6% of the centre.</li></ul>`,
keys:[{t:"Single-slit dark fringes",f:R`\sin\theta = \frac{m\lambda}{a}\ (m = \pm1, \pm2, \ldots), \qquad y_m = R\frac{m\lambda}{a}`},{t:"Single-slit intensity",f:R`I = I_0\left[\frac{\sin(\beta/2)}{\beta/2}\right]^2, \qquad \beta = \frac{2\pi a\sin\theta}{\lambda}`}],
deriv:[{h:"Deriving the first dark fringe",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="A slit of width a divided into a top half and a bottom half. Each wavelet from the top half pairs with one from the bottom half a distance a/2 lower; their path difference is (a/2) sin theta">
<rect width="520" height="230" rx="14" fill="var(--soft)"/>
<rect x="120" y="10" width="10" height="50" fill="currentColor"/><rect x="120" y="180" width="10" height="40" fill="currentColor"/>
<line x1="125" y1="120" x2="125" y2="120" stroke="currentColor"/>
${[60,90,120,150,180].map((y,i)=>`<circle cx="130" cy="${y}" r="3.5" fill="${i<2?'#ff5a36':i>2?'#2448d8':'currentColor'}"/>`).join('')}
${[60,120,180].map((y,i)=>`<line x1="130" y1="${y}" x2="480" y2="${y-140}" stroke="${['#ff5a36','currentColor','#2448d8'][i]}" stroke-width="2"/>`).join('')}
<line x1="130" y1="60" x2="${130+60*Math.sin(Math.atan(140/350))*Math.cos(Math.atan(140/350))}" y2="${60+60*Math.cos(Math.atan(140/350))**2}" stroke="#0f9d8a" stroke-width="2"/>
<g stroke="currentColor" stroke-width="1.5" fill="none"><line x1="100" y1="60" x2="100" y2="120"/><line x1="100" y1="120" x2="100" y2="180"/></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="78" y="94" fill="currentColor">a/2</text><text x="78" y="154" fill="currentColor">a/2</text><text x="170" y="214" fill="#0f9d8a">pairs differ by (a/2) sin θ</text><text x="340" y="40" fill="currentColor">to a distant point at angle θ</text></g></svg>`,
cap:"Split the slit into two halves. Each point in the top half has a partner exactly a/2 below it.",
given:[R`Slit width \(a\), distant screen, rays at angle \(\theta\) nearly parallel.`,R`Two waves cancel if their path difference is \(\lambda/2\).`],
s:[R`<b>Split the slit in half.</b> Pair each Huygens source in the top half with the one a distance \(a/2\) below it in the bottom half.`,R`<b>Path difference of each pair.</b> \(\dfrac a2\sin\theta\) (the same triangle as for two slits).`,R`<b>Every pair cancels</b> if \(\dfrac a2\sin\theta = \dfrac\lambda2\), i.e. \(\sin\theta = \dfrac\lambda a\). Since all the pairs cancel, the screen is dark there.`,R`<b>Higher dark fringes.</b> Split the slit into 4, 6, … equal strips and pair neighbours the same way: dark when \(\sin\theta = \dfrac{m\lambda}{a}\).`],
result:R`\sin\theta = \frac{m\lambda}{a}\quad(m = \pm1, \pm2, \ldots)`,rnote:"Careful: for two slits d sin θ = mλ means bright; for one slit a sin θ = mλ means dark."}],
anim:"diffraction",
hist:R`<b>Joseph von Fraunhofer</b> (1787–1826) studied far-field diffraction through slits and wires precisely in <b>1821–1823</b>, and used gratings to measure the wavelengths of the dark lines in sunlight.`,
worked:[{q:"Red laser light (633 nm) passes through a slit 0.10 mm wide onto a wall 3.0 m away. Find the width of the central bright band.",s:[R`First dark fringe: \(y_1 = R\dfrac\lambda a = (3.0)\dfrac{633\times10^{-9}}{1.0\times10^{-4}} = 0.019\ \text{m}\).`,R`Central band width: \(2y_1 = 3.8\ \text{cm}\).`]}],
short:[{q:"What happens to the diffraction pattern if the slit is made narrower?",a:"It spreads out: the central maximum gets wider."},{q:"Why is the central maximum twice as wide as the others?",a:"It runs from m = −1 to m = +1, while each other bright band lies between two neighbouring dark fringes."}],
mcq:[{q:"First dark fringe of a single slit: sin θ = …",o:["λ/2a","λ/a","2λ/a","a/λ"],a:1,s:"a sin θ = λ."},{q:"Using blue instead of red light makes the pattern…",o:["wider","narrower","the same","disappear"],a:1,s:"Smaller λ."},{q:"The first side maximum is about … of the central intensity.",o:["50%","25%","4.5%","0.1%"],a:2,s:"Much fainter."}]},

{title:"Many slits",
notes:R`<p>With <b>N</b> equally spaced slits (spacing \(d\)), the principal bright fringes are in the same places as for two slits, \(d\sin\theta = m\lambda\), but they become much <b>narrower and brighter</b>:</p>
<ul><li>Peak intensity grows as \(N^2\).</li><li>Between neighbouring principal maxima there are \(N - 1\) dark fringes and \(N - 2\) tiny secondary maxima.</li><li>The whole pattern is multiplied by the single-slit envelope of each slit's width \(a\), so some orders can be missing.</li></ul>
<p>With hundreds or thousands of slits the bright lines become razor sharp: that is a diffraction grating.</p>`,
keys:[{t:"Principal maxima (N slits)",f:R`d\sin\theta = m\lambda, \qquad I_{\max} \propto N^2`}],
deriv:[{h:"Why more slits give sharper peaks",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Intensity patterns for 2, 4 and 8 slits: the principal maxima stay in the same places but get narrower and taller, with small secondary maxima in between">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
${[[2,'#2448d8',0],[4,'#0f9d8a',1],[8,'#ff5a36',2]].map(([N,c,j])=>{const y0=60+j*65;return `<path d="${Array.from({length:401},(_,i)=>{const ph=(i/400*4-2)*Math.PI*2,num=Math.sin(N*ph/2),den=Math.sin(ph/2),I=Math.abs(den)<1e-6?1:(num/den/N)**2;return (i?'L':'M')+(60+i)+' '+(y0-45*I).toFixed(1)}).join(' ')}" fill="none" stroke="${c}" stroke-width="2"/><text x="470" y="${y0-4}" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="${c}">N = ${N}</text>`}).join('')}
<text x="60" y="214" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="currentColor">peaks scaled to the same height; real peaks grow as N²</text></svg>`,
cap:"Same peak positions, but more slits make each peak narrower.",
given:[R`Phasors: each slit contributes a field \(E\); neighbours differ in phase by \(\phi = 2\pi d\sin\theta/\lambda\).`],
s:[R`<b>At a principal maximum</b> (\(\phi = 2\pi m\)) all N phasors line up: amplitude \(NE\), intensity \(\propto N^2E^2\).`,R`<b>Move slightly off the peak.</b> Each phasor turns by a small extra angle relative to its neighbour. The chain of N phasors curls up.`,R`<b>First zero.</b> The chain closes into a complete polygon (resultant zero) when the total turn is \(2\pi\): \(N\phi = 2\pi\), i.e. \(\phi = 2\pi/N\).`,R`<b>Width.</b> So the peak's half-width in phase is \(2\pi/N\): N times narrower for N times more slits.`],
result:R`\text{peak width} \propto \frac{1}{N}, \qquad \text{peak height} \propto N^2`,rnote:"Total energy goes as N (N slits let through N times the light); it's concentrated into narrower peaks."}],
hist:R`<b>David Rittenhouse</b> made the first diffraction grating from hairs strung between screws in <b>1785</b>. Fraunhofer built gratings of fine wires in <b>1821</b>.`,
worked:[{q:"For 6 slits, how many dark fringes and secondary maxima lie between two principal maxima?",s:[R`Dark fringes: \(N - 1 = 5\).`,R`Secondary maxima: \(N - 2 = 4\).`]}],
short:[{q:"How does the brightness of the principal maxima change with N?",a:"It grows as N²."},{q:"How does the width of the principal maxima change with N?",a:"They become narrower, roughly as 1/N."}],
mcq:[{q:"With 10 slits, between principal maxima there are… minima.",o:["8","9","10","11"],a:1,s:"N − 1."},{q:"Principal maxima for N slits are at…",o:["a sin θ = mλ","d sin θ = mλ","d sin θ = (m + ½)λ","N sin θ = mλ"],a:1,s:"Same as two slits."},{q:"Tripling N makes peak intensity…",o:["3×","6×","9×","27×"],a:2,s:"N²."}]},

{title:"The diffraction grating",
notes:R`<p>A <b>diffraction grating</b> has a huge number of equally spaced slits or grooves, often hundreds per millimetre. Its bright lines are extremely sharp and fall at</p>
\[d\sin\theta = m\lambda\]
<ul><li>Different wavelengths come out at different angles, so a grating spreads light into a spectrum, usually much more precisely than a prism.</li><li><b>Spectrometers</b> use gratings to identify elements by their spectral lines: how astronomers know what stars are made of.</li><li>The <b>resolving power</b> \(R = \lambda/\Delta\lambda = Nm\): more lines and higher orders separate closer wavelengths.</li><li>The rainbow on a CD or DVD comes from its closely spaced tracks acting as a reflection grating.</li></ul>`,
keys:[{t:"Grating equation",f:R`d\sin\theta = m\lambda, \qquad d = \frac{1}{\text{lines per metre}}`},{t:"Resolving power",f:R`R = \frac{\lambda}{\Delta\lambda} = Nm`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="White light passing through a diffraction grating: a white central line, then first- and second-order spectra fanning out on both sides with violet closest to the centre">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<rect x="100" y="30" width="8" height="160" fill="currentColor" opacity=".7"/>
<line x1="20" y1="110" x2="100" y2="110" stroke="currentColor" stroke-width="5"/>
<line x1="108" y1="110" x2="500" y2="110" stroke="currentColor" stroke-width="3"/>
${[1,-1].map(sg=>['#7b2ff2','#2448d8','#12a150','#f2d000','#e5383b'].map((c,i)=>{const a1=sg*(0.25+i*0.05),a2=sg*(0.55+i*0.11);return `<line x1="108" y1="110" x2="500" y2="${110-392*Math.tan(a1)}" stroke="${c}" stroke-width="2.5"/><line x1="108" y1="110" x2="${108+180*Math.cos(a2)}" y2="${110-180*Math.sin(a2)}" stroke="${c}" stroke-width="2" opacity=".6"/>`}).join('')).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="440" y="104" fill="currentColor">m = 0</text><text x="420" y="34" fill="currentColor">m = 1</text><text x="200" y="22" fill="currentColor">m = 2</text><text x="20" y="100" fill="currentColor">white</text></g></svg>`,
cap:"Each order is a full spectrum, with violet nearest the centre because it has the shortest wavelength.",
hist:R`<b>Henry Rowland</b> (1848–1901) built ruling engines in the <b>1880s</b> that cut over 500 lines per millimetre into metal, making the best gratings in the world. Spectra taken with gratings revealed helium in the Sun in <b>1868</b>, before it was found on Earth.`,
worked:[{q:"A grating has 600 lines/mm. At what angles does 500 nm light appear? What is the highest order?",s:[R`\(d = 1/600\ \text{mm} = 1.67\ \mu\text{m}\).`,R`\(m = 1\): \(\sin\theta = 0.30\), \(\theta = 17.5°\). \(m = 2\): \(\theta = 36.9°\). \(m = 3\): \(\theta = 64.2°\).`,R`\(m = 4\) would need \(\sin\theta = 1.2\): impossible. Highest order: 3.`]},
{q:"The same grating spreads hydrogen's red (656 nm) and blue-green (486 nm) lines in first order. Find both angles.",s:[R`Red: \(\sin\theta = 0.656/1.667 = 0.394\), \(\theta = 23.2°\).`,R`Blue-green: \(\sin\theta = 0.292\), \(\theta = 17.0°\).`]}],
short:[{q:"Why are a grating's lines much sharper than a double slit's fringes?",a:"With many slits the waves cancel almost everywhere except at the exact angles d sin θ = mλ."},{q:"Why does a CD show rainbow colours?",a:"Its evenly spaced tracks act as a reflection grating, sending each wavelength out at a different angle."}],
mcq:[{q:"A grating with more lines per mm makes the spectrum…",o:["narrower","more spread out","dimmer only","the same"],a:1,s:"Smaller d, bigger angles."},{q:"In a grating spectrum, which colour is closest to the central line?",o:["red","yellow","violet","green"],a:2,s:"Shortest λ, smallest angle."},{q:"Resolving power of a grating is…",o:["N/m","Nm","λ/N","d/λ"],a:1,s:"R = Nm."}]},

{title:"X-ray diffraction",
notes:R`<p>X-rays have wavelengths of about 0.1 nm, the same size as the spacing between atoms in a crystal. So a crystal acts as a natural three-dimensional diffraction grating for X-rays.</p>
<p>Think of the atoms as forming many parallel planes, spacing \(d\). X-rays reflecting from neighbouring planes reinforce when the <b>Bragg condition</b> holds:</p>
\[2d\sin\theta = m\lambda\]
<p>(here \(\theta\) is measured from the <b>plane</b>, not the normal). Measuring the angles of the bright spots reveals the arrangement of atoms. X-ray crystallography has mapped the structures of salts, metals, proteins, viruses and DNA.</p>`,
keys:[{t:"Bragg condition",f:R`2d\sin\theta = m\lambda`}],
deriv:[{h:"Deriving the Bragg condition",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Two parallel rows of atoms a distance d apart. X-rays reflect off both at angle theta; the lower ray travels an extra 2 d sin theta">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
${[80,150].map(y=>Array.from({length:9},(_,i)=>`<circle cx="${60+i*50}" cy="${y}" r="7" fill="#2448d8"/>`).join('')).join('')}
<g stroke="#ff5a36" stroke-width="2.5" fill="none"><path d="M100 20 L260 80 L420 20"/><path d="M100 90 L260 150 L420 90"/></g>
<line x1="260" y1="80" x2="260" y2="150" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="270" y="122" fill="currentColor">d</text><text x="150" y="70" fill="#ff5a36">θ</text><text x="300" y="200" fill="#0f9d8a">lower ray: extra 2d sin θ</text><text x="20" y="200" fill="#2448d8">planes of atoms</text></g></svg>`,
cap:"The ray reflecting off the lower plane travels farther, down and back up.",
given:[R`Atomic planes spacing \(d\); X-rays at angle \(\theta\) to the planes, reflecting at the same angle.`],
s:[R`<b>Extra path going down.</b> From the upper plane to the lower plane along the ray: the extra length is \(d\sin\theta\) (drop perpendiculars from the upper reflection point).`,R`<b>Extra path coming back up.</b> Another \(d\sin\theta\).`,R`<b>Total path difference.</b> \(2d\sin\theta\).`,R`<b>Constructive interference.</b> \(2d\sin\theta = m\lambda\).`],
result:R`2d\sin\theta = m\lambda`,rnote:"The angle θ here is measured from the planes (the glancing angle), unlike optics where angles are from the normal."}],
hist:R`<b>Max von Laue</b> showed X-rays diffract from crystals in <b>1912</b> (Nobel Prize 1914). <b>William Henry Bragg</b> and his son <b>William Lawrence Bragg</b> found the simple law and began solving crystal structures in <b>1913</b> (joint Nobel Prize 1915; Lawrence was 25). <b>Rosalind Franklin</b>'s X-ray photograph 51 (<b>1952</b>) revealed DNA's helix.`,
worked:[{q:"X-rays of 0.154 nm reflect from planes 0.282 nm apart in salt. Find the first-order Bragg angle.",s:[R`\(\sin\theta = \dfrac{\lambda}{2d} = \dfrac{0.154}{2(0.282)} = 0.273\).`,R`\(\theta = 15.8°\).`]}],
short:[{q:"Why are X-rays, not visible light, used to study crystal structures?",a:"Their wavelength (~0.1 nm) matches the atomic spacing; visible light's is thousands of times too long."},{q:"In Bragg's law, where is θ measured from?",a:"From the atomic planes, not from the normal."}],
mcq:[{q:"Bragg's law is…",o:["d sin θ = mλ","2d sin θ = mλ","2d cos θ = mλ","d = mλ"],a:1,s:"Down and back."},{q:"Typical X-ray wavelengths are about…",o:["500 nm","1 μm","0.1 nm","1 m"],a:2,s:"Atomic size."},{q:"X-ray crystallography helped reveal the structure of…",o:["the atom's nucleus","DNA","black holes","quarks"],a:1,s:"Franklin's Photo 51."}]},

{title:"Resolving power",
notes:R`<p>Light from a point passing through a <b>circular</b> opening (a lens, a telescope mirror, your pupil) diffracts into a bright central disc, the <b>Airy disc</b>, with faint rings. Two nearby points make two overlapping discs. If they're too close, they blur into one.</p>
<p><b>Rayleigh's criterion</b>: two points are just resolved when the centre of one disc falls on the first dark ring of the other:</p>
\[\sin\theta_1 = 1.22\frac{\lambda}{D}\]
<ul><li>Bigger apertures (D) resolve finer detail: that is a major reason for huge telescopes.</li><li>Shorter wavelengths resolve finer detail: electron microscopes, using electron "waves" far shorter than light, see individual atoms.</li><li>This diffraction limit applies even to a perfect lens.</li></ul>`,
keys:[{t:"Rayleigh's criterion (circular aperture)",f:R`\sin\theta_1 \approx \theta_1 = 1.22\frac{\lambda}{D}`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Intensity profiles of two point images: well resolved, just resolved by Rayleigh's criterion, and unresolved (merged into one bump)">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
${[[2.2,0],[1.0,1],[0.5,2]].map(([sep,j])=>{const x0=30+j*165,g=(u)=>{const v=u*3.83/1.0;return Math.abs(v)<1e-6?1:(2*besselJ1(v)/v)**2};return `<path d="${Array.from({length:141},(_,i)=>{const u=(i-70)/35,I=g(u+sep/2)+g(u-sep/2);return (i?'L':'M')+(x0+i)+' '+(160-55*I).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="2.5"/>`}).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700" text-anchor="middle"><text x="100" y="196" fill="currentColor">resolved</text><text x="265" y="196" fill="currentColor">just resolved (Rayleigh)</text><text x="430" y="196" fill="currentColor">not resolved</text></g></svg>`,
cap:"At Rayleigh's limit you can just make out a dip between the two peaks.",
hist:R`<b>George Airy</b> (1801–1892) calculated the diffraction pattern of a circular lens in <b>1835</b>. <b>Lord Rayleigh</b> stated his resolution criterion in <b>1879</b>. <b>Ernst Ruska</b> built the first electron microscope in <b>1931</b> (Nobel Prize 1986).`,
worked:[{q:"Your pupil is 5.0 mm wide. What is the smallest angle you can resolve with 550 nm light? How far away can you tell apart car headlights 1.2 m apart?",s:[R`\(\theta_1 = 1.22\dfrac{550\times10^{-9}}{5.0\times10^{-3}} = 1.3\times10^{-4}\ \text{rad}\).`,R`Distance: \(L = \dfrac{1.2}{1.34\times10^{-4}} = 8.9\times10^3\ \text{m}\), about 9 km (in practice less, because of the eye's other imperfections).`]},
{q:"Find the diffraction limit of the Hubble Space Telescope (D = 2.4 m) at 550 nm.",s:[R`\(\theta_1 = 1.22\dfrac{550\times10^{-9}}{2.4} = 2.8\times10^{-7}\ \text{rad}\), about 0.06 arcseconds.`]}],
short:[{q:"Why do astronomers build telescopes with enormous mirrors?",a:"A larger aperture D gives a smaller diffraction angle 1.22λ/D, so finer detail can be resolved (and more light collected)."},{q:"Why can electron microscopes see much smaller things than light microscopes?",a:"Fast electrons have wavelengths thousands of times shorter than visible light, so their diffraction limit is far smaller."}],
mcq:[{q:"Doubling a telescope's diameter makes its smallest resolvable angle…",o:["double","half","quarter","unchanged"],a:1,s:"θ ∝ 1/D."},{q:"Resolution improves with…",o:["longer λ","shorter λ","smaller aperture","dimmer light"],a:1,s:"θ ∝ λ."},{q:"The factor 1.22 appears for…",o:["single slits","circular apertures","gratings","mirrors only"],a:1,s:"Airy pattern."}]}
]};
function besselJ1(x){let s=0,t=x/2,k=0;for(k=0;k<30;k++){s+=t;t*=-(x*x/4)/((k+1)*(k+2))}return s}
})();
