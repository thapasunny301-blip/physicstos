/* Physicstos · Chapter 33 · Light: Nature and Propagation. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[33]={
intro:R`Why does a straw look bent in a glass of water? Why is the sky blue and the sunset red? How does an optical fibre carry the internet under the ocean? This chapter follows light as it travels, bounces, bends, splits into colours and lines up its vibrations.`,
topics:[

{title:"What light is",
notes:R`<p>Light is an <b>electromagnetic wave</b> (Chapter 32) with wavelengths from about 400 nm (violet) to 700 nm (red). It also behaves in some experiments as a stream of particles called <b>photons</b> (Chapter 38). In this section, the wave picture explains almost everything.</p>
<ul><li>A <b>wavefront</b> is a surface where the wave is at the same phase (all crests, say). Around a point source, wavefronts are spheres.</li><li>A <b>ray</b> is a line pointing in the direction the wave travels, always perpendicular to the wavefronts.</li><li><b>Geometric optics</b> (Chapters 33–34) uses rays; it works when objects are much bigger than the wavelength. <b>Physical optics</b> (Chapters 35–36) is needed when the wave nature shows up.</li></ul>`,
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="Left: circular wavefronts from a point source with rays pointing outward. Right: far from the source the wavefronts are nearly flat planes with parallel rays">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
<circle cx="100" cy="105" r="6" fill="#ff5a36"/>
${[30,55,80].map(r=>`<circle cx="100" cy="105" r="${r}" fill="none" stroke="#2448d8" stroke-width="2"/>`).join('')}
${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<line x1="${100+8*Math.cos(a)}" y1="${105+8*Math.sin(a)}" x2="${100+95*Math.cos(a)}" y2="${105+95*Math.sin(a)}" stroke="#ff5a36" stroke-width="1.6"/>`}).join('')}
${[300,340,380,420].map(x=>`<line x1="${x}" y1="30" x2="${x}" y2="180" stroke="#2448d8" stroke-width="2"/>`).join('')}
${[60,105,150].map(y=>`<g stroke="#ff5a36" stroke-width="2" fill="#ff5a36"><line x1="270" y1="${y}" x2="470" y2="${y}"/><path d="M464 ${y-5} L474 ${y} L464 ${y+5}z"/></g>`).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="40" y="200" fill="currentColor">near a point source</text><text x="300" y="200" fill="currentColor">far away: plane waves</text><text x="186" y="40" fill="#2448d8">wavefronts</text><text x="380" y="22" fill="#ff5a36">rays ⟂ fronts</text></g></svg>`,
cap:"Rays are perpendicular to wavefronts. Far from the source, wavefronts are nearly flat.",
hist:R`<b>Isaac Newton</b> argued that light is a stream of particles (<i>Opticks</i>, <b>1704</b>), while <b>Christiaan Huygens</b> argued for waves (<b>1690</b>). <b>Thomas Young</b>'s interference experiment (<b>1801</b>) convinced most scientists of the wave theory; quantum physics later showed both pictures are needed.`,
short:[{q:"What is the difference between a ray and a wavefront?",a:"A wavefront joins points of the same phase; a ray shows the direction of travel and is perpendicular to the wavefronts."},{q:"When is the ray model of light good enough?",a:"When the objects and openings involved are much larger than the wavelength of light."}],
mcq:[{q:"Visible light wavelengths are about…",o:["4–7 mm","400–700 μm","400–700 nm","4–7 pm"],a:2,s:"Nanometres."},{q:"Rays are…",o:["parallel to wavefronts","perpendicular to wavefronts","circular","always curved"],a:1,s:"They show the direction of travel."},{q:"Geometric optics treats light as…",o:["particles","rays","standing waves","photons"],a:1,s:"Straight-line rays."}]},

{title:"Reflection and refraction",
notes:R`<p>When light meets the boundary between two materials, part of it <b>reflects</b> and part <b>refracts</b> (passes through, changing direction). Angles are measured from the <b>normal</b>, the line perpendicular to the surface.</p>
<ul><li><b>Law of reflection</b>: angle of reflection = angle of incidence, \(\theta_r = \theta_a\).</li><li><b>Index of refraction</b>: \(n = c/v\). Light is slower in materials: water \(n = 1.33\), glass about 1.5, diamond 2.42.</li><li><b>Snell's law</b>: \(n_a\sin\theta_a = n_b\sin\theta_b\). Going into a slower (higher-n) material, light bends <b>towards</b> the normal; into a faster one, <b>away</b> from it.</li><li>In a material the <b>frequency stays the same</b> but the <b>wavelength shrinks</b>: \(\lambda = \lambda_0/n\).</li></ul>
<div class="note">A straw looks bent in water because light from it bends away from the normal as it leaves the water, so it seems to come from a shallower point.</div>`,
keys:[{t:"Law of reflection",f:R`\theta_r = \theta_a`},{t:"Snell's law",f:R`n_a\sin\theta_a = n_b\sin\theta_b`},{t:"Index of refraction and wavelength",f:R`n = \frac{c}{v}, \qquad \lambda = \frac{\lambda_0}{n}`}],
deriv:[{h:"Why the wavelength shrinks but the frequency doesn't",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="A wave passing from air into glass: the crests stay in step at the boundary, so the frequency is unchanged, but they are closer together in glass">
<rect width="520" height="200" rx="14" fill="var(--soft)"/>
<rect x="260" y="20" width="240" height="160" fill="#2448d8" fill-opacity=".12"/>
<line x1="260" y1="20" x2="260" y2="180" stroke="currentColor" stroke-width="2"/>
<path d="${Array.from({length:116},(_,i)=>{const x=20+i*2;return (i?'L':'M')+x+' '+(100-40*Math.sin(2*Math.PI*(x-20)/80)).toFixed(1)}).join(' ')}" fill="none" stroke="#ff5a36" stroke-width="3"/>
<path d="${Array.from({length:121},(_,i)=>{const x=260+i*2;return (i?'L':'M')+x+' '+(100-40*Math.sin(2*Math.PI*(240/80+(x-260)/52))).toFixed(1)}).join(' ')}" fill="none" stroke="#ff5a36" stroke-width="3"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="40" y="36" fill="currentColor">air: λ₀, speed c</text><text x="290" y="36" fill="#2448d8">glass: λ = λ₀/n, speed c/n</text><text x="120" y="190" fill="currentColor">same number of crests per second (same f)</text></g></svg>`,
cap:"Crests arrive at the boundary at the same rate they leave it, so f is unchanged; slower speed means shorter wavelength.",
given:[R`\(v = \lambda f\) in any medium.`,R`\(n = c/v\).`,R`Every crest that reaches the boundary passes through it: the number of crests per second is the same on both sides.`],
s:[R`<b>Frequency is unchanged.</b> Crests cannot pile up or vanish at the boundary, so \(f\) is the same in both materials.`,R`<b>In vacuum.</b> \(c = \lambda_0f\).`,R`<b>In the material.</b> \(v = \lambda f\) with \(v = c/n\).`,R`<b>Divide.</b> \(\dfrac{\lambda}{\lambda_0} = \dfrac{v}{c} = \dfrac1n\), so\[\lambda = \frac{\lambda_0}{n}\]`],
result:R`\lambda = \frac{\lambda_0}{n}`,rnote:"Colour is set by frequency, so a red laser still looks red underwater even though its wavelength there is shorter."}],
anim:"snell",
hist:R`<b>Ibn Sahl</b> described the law of refraction in Baghdad in <b>984</b>; <b>Willebrord Snell</b> rediscovered it in <b>1621</b>, and <b>René Descartes</b> published it in <b>1637</b>. <b>Ptolemy</b> had measured refraction angles around <b>140 AD</b>.`,
worked:[{q:"Light in air hits glass (n = 1.52) at 60° to the normal. Find the angle of refraction and the angle of reflection.",s:[R`Reflection: \(60°\).`,R`Snell: \(\sin\theta_b = \dfrac{(1.00)\sin60°}{1.52} = 0.570\), so \(\theta_b = 34.7°\).`]},
{q:"Yellow light of wavelength 589 nm in air enters water (n = 1.33). Find its speed and wavelength in water.",s:[R`\(v = c/n = 3.00\times10^8/1.33 = 2.26\times10^8\ \text{m/s}\).`,R`\(\lambda = 589/1.33 = 443\ \text{nm}\).`]}],
short:[{q:"Which way does light bend going from air into glass?",a:"Towards the normal, because it slows down."},{q:"Why does a pool look shallower than it really is?",a:"Light from the bottom bends away from the normal as it leaves the water, so it appears to come from a higher point."},{q:"What stays the same when light enters a new medium: frequency, wavelength or speed?",a:"Frequency."}],
mcq:[{q:"n for a material where light moves at 2.0 × 10⁸ m/s is…",o:["0.67","1.0","1.5","2.0"],a:2,s:"n = c/v."},{q:"Light enters water from air at 0° (along the normal). It…",o:["bends towards the normal","bends away","goes straight on","reflects totally"],a:2,s:"sin 0 = 0 on both sides."},{q:"Snell's law is…",o:["n_a θ_a = n_b θ_b","n_a sin θ_a = n_b sin θ_b","sin θ_a/n_a = sin θ_b/n_b","n_a cos θ_a = n_b cos θ_b"],a:1,s:"Sines, multiplied by indices."}]},

{title:"Total internal reflection",
notes:R`<p>Light going from a <b>slower</b> material into a <b>faster</b> one (glass to air, water to air) bends away from the normal. As the angle of incidence grows, the refracted ray swings towards the surface. At the <b>critical angle</b> it skims along the surface. Beyond that, <b>no light gets out at all</b>: it all reflects. This is <b>total internal reflection</b>.</p>
\[\sin\theta_{\text{crit}} = \frac{n_b}{n_a}\quad(n_a > n_b)\]
<ul><li>Glass to air: θ_crit ≈ 41°. Water to air: 49°. Diamond to air: only 24°, so light bounces around inside a diamond many times, making it sparkle.</li><li><b>Optical fibres</b> trap light by total internal reflection and carry internet data across oceans with very little loss.</li><li>Binoculars use prisms with total internal reflection instead of mirrors: it reflects 100%.</li></ul>`,
keys:[{t:"Critical angle",f:R`\sin\theta_{\text{crit}} = \frac{n_b}{n_a}`}],
deriv:[{h:"Deriving the critical angle",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Rays from inside glass hitting the glass-air surface at increasing angles: at small angles they refract out, at the critical angle the refracted ray grazes the surface, beyond it they reflect totally">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<rect x="20" y="120" width="480" height="110" fill="#2448d8" fill-opacity=".14"/>
<line x1="20" y1="120" x2="500" y2="120" stroke="currentColor" stroke-width="2"/>
<g stroke-width="3" fill="none"><path d="M200 220 L250 120 L280 40" stroke="#0f9d8a"/><path d="M150 220 L250 120 L420 116" stroke="#ff5a36"/><path d="M90 205 L250 120 L410 205" stroke="#7b2ff2"/></g>
<line x1="250" y1="30" x2="250" y2="230" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="290" y="56" fill="#0f9d8a">small angle: escapes</text><text x="300" y="108" fill="#ff5a36">at θ_crit: grazes (90°)</text><text x="330" y="190" fill="#7b2ff2">beyond: totally reflected</text><text x="30" y="140" fill="#2448d8">glass n_a</text><text x="30" y="100" fill="currentColor">air n_b</text><text x="256" y="38" fill="currentColor">normal</text></g></svg>`,
cap:"Past the critical angle, Snell's law has no solution, and all the light reflects back.",
given:[R`Snell's law: \(n_a\sin\theta_a = n_b\sin\theta_b\), with \(n_a > n_b\).`,R`The refracted angle cannot exceed 90°.`],
s:[R`<b>Refracted ray at its limit.</b> At the critical angle, the refracted ray runs along the surface: \(\theta_b = 90°\), \(\sin\theta_b = 1\).`,R`<b>Put into Snell's law.</b> \(n_a\sin\theta_{\text{crit}} = n_b(1)\).`,R`<b>Solve.</b>\[\sin\theta_{\text{crit}} = \frac{n_b}{n_a}\]`,R`<b>Beyond it.</b> For \(\theta_a > \theta_{\text{crit}}\), Snell would need \(\sin\theta_b > 1\): impossible. There is no refracted ray; everything reflects.`],
result:R`\sin\theta_{\text{crit}} = \frac{n_b}{n_a}`,rnote:"Total internal reflection only happens going from higher n to lower n."}],
hist:R`<b>Johannes Kepler</b> described total internal reflection in <b>1611</b>. <b>Daniel Colladon</b> guided light along a curving jet of water in <b>1841</b>, the ancestor of optical fibres. <b>Charles Kao</b> showed in <b>1966</b> that very pure glass fibres could carry signals over long distances (Nobel Prize 2009).`,
worked:[{q:"Find the critical angle for glass (n = 1.52) to air, and for diamond (2.42) to air.",s:[R`Glass: \(\sin\theta_c = 1/1.52 = 0.658\), \(\theta_c = 41.1°\).`,R`Diamond: \(\sin\theta_c = 1/2.42 = 0.413\), \(\theta_c = 24.4°\).`]},
{q:"A diver looks up from underwater (n = 1.33). Through what cone does she see the sky?",s:[R`\(\theta_c = \sin^{-1}(1/1.33) = 48.8°\).`,R`She sees the whole sky squeezed into a circle of half-angle 48.8° overhead ("Snell's window"); beyond it, the surface acts as a mirror.`]}],
short:[{q:"Can total internal reflection happen when light goes from air into water?",a:"No; it only happens going from a higher index to a lower index."},{q:"Why do diamonds sparkle more than glass?",a:"Their critical angle is very small (24°), so light reflects internally many times before escaping."},{q:"How does an optical fibre keep light inside?",a:"The light keeps hitting the fibre's walls beyond the critical angle, so it is totally internally reflected again and again."}],
mcq:[{q:"Critical angle for n_a = 2, n_b = 1 is…",o:["30°","45°","60°","90°"],a:0,s:"sin θ = ½."},{q:"Total internal reflection requires…",o:["n_a < n_b","n_a > n_b","n_a = n_b","a mirror"],a:1,s:"From slow to fast."},{q:"Above the critical angle, the fraction of light reflected is…",o:["0%","50%","about 4%","100%"],a:3,s:"Total reflection."}]},

{title:"Dispersion",
notes:R`<p>The index of refraction is slightly different for different wavelengths. In glass and water, \(n\) is <b>larger for violet</b> light than for red. This is <b>dispersion</b>.</p>
<ul><li>White light entering a prism is split into a spectrum: violet bends most, red least.</li><li><b>Rainbows</b> form when sunlight refracts into raindrops, reflects off their backs and refracts out again. Each colour leaves at a slightly different angle (about 42° for red and 40° for violet from the anti-solar point).</li><li>Dispersion causes <b>chromatic aberration</b> in simple lenses, colour fringes at the edges of images.</li></ul>`,
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A beam of white light enters a triangular glass prism and leaves split into a fan of colours from red (bent least) to violet (bent most)">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<path d="M200 190 L280 30 L360 190 Z" fill="#2448d8" fill-opacity=".15" stroke="#2448d8" stroke-width="2.5"/>
<line x1="30" y1="140" x2="238" y2="110" stroke="currentColor" stroke-width="5"/>
${[['#e5383b',0],['#ff8c00',1],['#f2d000',2],['#12a150',3],['#2448d8',4],['#7b2ff2',5]].map(([c,i])=>`<path d="M238 110 L${318+i*1.5} ${112+i*2} L500 ${118+i*16}" fill="none" stroke="${c}" stroke-width="3"/>`).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="40" y="170" fill="currentColor">white light</text><text x="440" y="110" fill="#e5383b">red</text><text x="440" y="214" fill="#7b2ff2">violet</text></g></svg>`,
cap:"Violet has a larger index of refraction in glass, so it bends more than red.",
hist:R`<b>Isaac Newton</b> showed in <b>1666</b> that white light is a mixture of colours, by splitting it with one prism and recombining it with another. <b>René Descartes</b> explained the rainbow's angle in <b>1637</b>; Newton added the colours using dispersion.`,
worked:[{q:"In a crown glass, n = 1.514 for red and 1.532 for violet. White light hits it at 60°. Find the angular spread inside the glass.",s:[R`Red: \(\sin\theta = \sin60°/1.514 = 0.572\), \(\theta = 34.9°\).`,R`Violet: \(\sin\theta = \sin60°/1.532 = 0.565\), \(\theta = 34.4°\).`,R`Spread: about \(0.47°\). Small, but enough to see colours after a prism's second surface spreads them further.`]}],
short:[{q:"What is dispersion?",a:"The variation of a material's index of refraction with wavelength."},{q:"Which colour bends most in a glass prism?",a:"Violet, because glass has the largest index for short wavelengths."},{q:"Why is the sky inside a rainbow brighter than outside?",a:"Light leaving raindrops at angles smaller than about 42° adds brightness inside the bow; none leaves at larger angles from a single reflection."}],
mcq:[{q:"In glass, n is largest for…",o:["red","yellow","green","violet"],a:3,s:"Short wavelengths."},{q:"Dispersion in lenses causes…",o:["spherical aberration","chromatic aberration","total reflection","polarisation"],a:1,s:"Colour fringes."},{q:"Rainbows involve refraction, dispersion and…",o:["diffraction only","reflection inside the drop","polarisation only","interference only"],a:1,s:"Light reflects off the back of the drop."}]},

{title:"Polarization",
notes:R`<p>In ordinary (<b>unpolarised</b>) light, the electric field points in random directions perpendicular to the ray, changing rapidly. In <b>linearly polarised</b> light, \(\vec E\) always oscillates along one line.</p>
<ul><li>A <b>polariser</b> (like the film in sunglasses) lets through only the part of \(\vec E\) along its <b>transmission axis</b>. Unpolarised light loses half its intensity passing through.</li><li><b>Malus's law</b>: polarised light of intensity \(I_{\max}\) through a polariser at angle \(\phi\) to its polarisation gives \(I = I_{\max}\cos^2\phi\). Two crossed polarisers (90°) block everything.</li><li><b>Polarisation by reflection</b>: at <b>Brewster's angle</b>, \(\tan\theta_p = n_b/n_a\), reflected light is completely polarised parallel to the surface. That is why polarised sunglasses cut glare from water and roads.</li></ul>`,
keys:[{t:"Malus's law",f:R`I = I_{\max}\cos^2\phi`},{t:"Unpolarised through one polariser",f:R`I = \tfrac12I_0`},{t:"Brewster's angle",f:R`\tan\theta_p = \frac{n_b}{n_a}`}],
deriv:[{h:"Deriving Malus's law",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Polarised light with field E meets a polariser whose axis is at angle phi. Only the component E cos phi along the axis passes through">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<circle cx="180" cy="110" r="90" fill="none" stroke="currentColor" stroke-width="2" opacity=".35"/>
<line x1="180" y1="20" x2="180" y2="200" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4" opacity=".6"/>
<line x1="${180-95*Math.sin(Math.PI/6)}" y1="${110+95*Math.cos(Math.PI/6)}" x2="${180+95*Math.sin(Math.PI/6)}" y2="${110-95*Math.cos(Math.PI/6)}" stroke="#0f9d8a" stroke-width="3" stroke-dasharray="8 5"/>
<g stroke="#ff5a36" stroke-width="4" fill="#ff5a36"><line x1="180" y1="110" x2="180" y2="40"/><path d="M174 46 L180 34 L186 46z"/></g>
<g stroke="#2448d8" stroke-width="4" fill="#2448d8"><line x1="180" y1="110" x2="${180+70*Math.cos(Math.PI/6)*Math.sin(Math.PI/6)}" y2="${110-70*Math.cos(Math.PI/6)*Math.cos(Math.PI/6)}"/></g>
<line x1="180" y1="40" x2="${180+70*Math.cos(Math.PI/6)*Math.sin(Math.PI/6)}" y2="${110-70*Math.cos(Math.PI/6)*Math.cos(Math.PI/6)}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"/>
<path d="M180 80 A30 30 0 0 1 195 84" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="160" y="56" fill="#ff5a36">E</text><text x="250" y="40" fill="#0f9d8a">polariser axis</text><text x="214" y="70" fill="#2448d8">E cos φ</text><text x="196" y="80" fill="currentColor">φ</text><text x="320" y="120" fill="currentColor">intensity ∝ (field)²</text><text x="320" y="146" fill="currentColor">so I = I_max cos²φ</text></g></svg>`,
cap:"Only the part of E along the axis gets through. Intensity goes as the square of the field.",
given:[R`Incoming polarised field amplitude \(E\), at angle \(\phi\) to the polariser's axis.`,R`Intensity is proportional to the square of the field amplitude (Chapter 32).`],
s:[R`<b>Split E into two parts.</b> Along the axis: \(E\cos\phi\). Across it: \(E\sin\phi\).`,R`<b>The polariser absorbs the cross part.</b> Only \(E\cos\phi\) gets through.`,R`<b>Intensity.</b>\[\frac{I}{I_{\max}} = \frac{(E\cos\phi)^2}{E^2} = \cos^2\phi\]`,R`<b>Unpolarised light.</b> Its \(\phi\) takes all values at random; the average of \(\cos^2\phi\) is ½, so half gets through.`],
result:R`I = I_{\max}\cos^2\phi`,rnote:"At φ = 90° (crossed polarisers), nothing gets through."}],
hist:R`<b>Étienne-Louis Malus</b> (1775–1812) discovered polarisation by reflection in <b>1808</b>, looking through a crystal at sunlight reflected from the windows of the Luxembourg Palace. <b>David Brewster</b> found the angle law in <b>1815</b>. <b>Edwin Land</b> invented cheap polarising film (Polaroid) in <b>1929</b>.`,
worked:[{q:"Unpolarised light of intensity I₀ passes through two polarisers whose axes are 30° apart. What intensity emerges?",s:[R`First polariser: \(I_1 = \tfrac12I_0\).`,R`Second: \(I_2 = I_1\cos^230° = \tfrac12I_0(0.75) = 0.375I_0\).`]},
{q:"At what angle of incidence is sunlight reflected from water (n = 1.33) completely polarised? And from glass (1.52)?",s:[R`Water: \(\theta_p = \tan^{-1}1.33 = 53°\).`,R`Glass: \(\theta_p = \tan^{-1}1.52 = 57°\).`]}],
short:[{q:"How do polarised sunglasses reduce glare?",a:"Glare from horizontal surfaces is mostly polarised horizontally; the lenses' vertical transmission axis blocks it."},{q:"Can sound waves be polarised?",a:"No. Polarisation needs a transverse wave; sound in air is longitudinal."},{q:"What intensity gets through two crossed polarisers?",a:"Zero."}],
mcq:[{q:"Unpolarised light through one ideal polariser keeps…",o:["0%","25%","50%","100%"],a:2,s:"Half."},{q:"Polarised light through a polariser at 60°: I/I_max = …",o:["0.25","0.5","0.75","0.87"],a:0,s:"cos² 60° = ¼."},{q:"Brewster's angle for glass (n = 1.5) from air is about…",o:["34°","42°","56°","90°"],a:2,s:"tan⁻¹ 1.5."}]},

{title:"Scattering",
notes:R`<p>When sunlight passes through air, the tiny molecules absorb and re-radiate a little of it in all directions: <b>scattering</b>. For particles much smaller than the wavelength (like N₂ and O₂ molecules), the scattered intensity goes as \(1/\lambda^4\): <b>Rayleigh scattering</b>.</p>
<ul><li>Blue light (450 nm) is scattered about 6 times more than red (700 nm). Scattered skylight is mostly blue, so the <b>sky looks blue</b>. (It isn't violet because sunlight has less violet and our eyes are less sensitive to it.)</li><li>At sunrise and sunset sunlight crosses much more air; most blue is scattered out of the direct beam, leaving <b>red and orange</b>.</li><li>Larger particles (water droplets in clouds) scatter all colours about equally, so <b>clouds are white</b>.</li><li>Scattered skylight is partly polarised, strongest 90° from the Sun. Bees use this to navigate.</li></ul>`,
keys:[{t:"Rayleigh scattering",f:R`I_{\text{scattered}} \propto \frac{1}{\lambda^4}`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Sunlight crossing the atmosphere: blue light is scattered sideways toward an observer, making the sky blue; at sunset the long path leaves mostly red light">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<path d="M0 200 Q260 120 520 200" fill="#0f9d8a" opacity=".25"/>
<circle cx="40" cy="50" r="22" fill="#f2d000"/>
<line x1="62" y1="56" x2="460" y2="140" stroke="#f2d000" stroke-width="5"/>
${[150,230,310].map(x=>{const y=56+(x-62)*84/398;return `<circle cx="${x}" cy="${y}" r="4" fill="currentColor"/><g stroke="#2448d8" stroke-width="2.5" fill="none"><path d="M${x} ${y} l-14 -22 M${x} ${y} l18 -18 M${x} ${y} l10 26"/></g>`}).join('')}
<line x1="420" y1="132" x2="500" y2="148" stroke="#e5383b" stroke-width="5"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="80" y="36" fill="currentColor">sunlight</text><text x="170" y="40" fill="#2448d8">blue scattered sideways</text><text x="360" y="176" fill="#e5383b">long path: red left over</text><text x="150" y="190" fill="currentColor">molecules much smaller than λ</text></g></svg>`,
cap:"Short wavelengths scatter far more strongly, painting the sky blue and leaving sunsets red.",
hist:R`<b>John Tyndall</b> showed in <b>1859</b> that fine particles scatter blue light more. <b>Lord Rayleigh</b> (1842–1919) derived the 1/λ⁴ law in <b>1871</b>. <b>Albert Einstein</b> (<b>1910</b>) and <b>Marian Smoluchowski</b> explained that the scattering comes from tiny density fluctuations of the air itself.`,
worked:[{q:"How much more strongly is 450 nm blue light scattered than 700 nm red light?",s:[R`\(\dfrac{I_{\text{blue}}}{I_{\text{red}}} = \left(\dfrac{700}{450}\right)^4 = 5.9\).`]}],
short:[{q:"Why is the sky blue?",a:"Air molecules scatter short wavelengths (blue) much more than long ones (∝ 1/λ⁴), so scattered skylight reaching us from all directions is mainly blue."},{q:"Why are sunsets red?",a:"Sunlight passes through much more air; the blue is scattered out of the beam, leaving red and orange."},{q:"Why are clouds white?",a:"Water droplets are larger than the wavelength and scatter all colours about equally."}],
mcq:[{q:"Rayleigh scattering intensity varies as…",o:["λ","1/λ","1/λ²","1/λ⁴"],a:3,s:"Strongly favours short λ."},{q:"On the Moon (no atmosphere), the daytime sky looks…",o:["blue","red","black","white"],a:2,s:"Nothing to scatter light."},{q:"Halving the wavelength multiplies scattering by…",o:["2","4","8","16"],a:3,s:"2⁴."}]},

{title:"Huygens's principle",
notes:R`<p>How does a wavefront move forward? <b>Huygens's principle</b>: every point on a wavefront acts as a source of tiny spherical <b>wavelets</b> moving forward at the wave speed. A short time later, the new wavefront is the surface that just touches (is tangent to) all those wavelets.</p>
<p>This simple geometric rule explains reflection, refraction and, later, diffraction. Using it, we can derive Snell's law directly from the change in wave speed.</p>`,
keys:[{t:"Snell's law from wave speeds",f:R`\frac{\sin\theta_a}{\sin\theta_b} = \frac{v_a}{v_b} = \frac{n_b}{n_a}`}],
deriv:[{h:"Deriving Snell's law with Huygens's principle",
fig:R`<svg viewBox="0 0 520 260" role="img" aria-label="A plane wavefront AB hits a boundary at an angle. While the end B travels v_a t to the surface at C, a wavelet from A travels v_b t into the slower medium. The new wavefront DC is tangent to that wavelet">
<rect width="520" height="260" rx="14" fill="var(--soft)"/>
<rect x="20" y="130" width="480" height="120" fill="#2448d8" fill-opacity=".14"/>
<line x1="20" y1="130" x2="500" y2="130" stroke="currentColor" stroke-width="2"/>
<line x1="140" y1="130" x2="230" y2="40" stroke="#ff5a36" stroke-width="3.5"/>
<line x1="230" y1="40" x2="320" y2="130" stroke="#ff5a36" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M55 130 A85 85 0 0 0 225 130" fill="none" stroke="#0f9d8a" stroke-width="2" stroke-dasharray="4 4"/>
<line x1="320" y1="130" x2="${140+85*85/180}" y2="${130+85*Math.sqrt(1-(85/180)**2)}" stroke="#2448d8" stroke-width="3.5"/>
<line x1="140" y1="130" x2="${140+85*85/180}" y2="${130+85*Math.sqrt(1-(85/180)**2)}" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="122" y="124" fill="currentColor">A</text><text x="232" y="34" fill="currentColor">B</text><text x="322" y="124" fill="currentColor">C</text><text x="${140+85*85/180-16}" y="${130+85*Math.sqrt(1-(85/180)**2)+20}" fill="currentColor">D</text><text x="284" y="76" fill="#ff5a36">v_a t</text><text x="130" y="180" fill="currentColor">v_b t</text><text x="60" y="236" fill="#0f9d8a">wavelet from A</text><text x="150" y="60" fill="#ff5a36">old front AB</text><text x="330" y="200" fill="#2448d8">new front DC</text><text x="30" y="118" fill="currentColor">fast, n_a</text><text x="30" y="150" fill="#2448d8">slow, n_b</text></g></svg>`,
cap:"While B reaches the surface at C, a wavelet from A spreads a shorter distance into the slow medium. The new front is tangent to it.",
given:[R`Wavefront AB meets the surface; A touches it first.`,R`B travels \(v_at\) to reach the surface at C. In the same time a wavelet from A grows to radius \(v_bt\) in medium b.`,R`\(\theta_a\) is the angle between the old front and the surface; \(\theta_b\) the angle between the new front and the surface (equal to the ray angles from the normal).`],
s:[R`<b>Triangle ABC.</b> AC is the hypotenuse; BC \(= v_at\) is opposite angle \(\theta_a\) at A: \(\sin\theta_a = \dfrac{v_at}{AC}\).`,R`<b>Triangle ADC.</b> The new front DC is tangent to the wavelet at D, so AD \(= v_bt\) is perpendicular to DC: \(\sin\theta_b = \dfrac{v_bt}{AC}\).`,R`<b>Divide.</b> AC and \(t\) cancel:\[\frac{\sin\theta_a}{\sin\theta_b} = \frac{v_a}{v_b}\]`,R`<b>Use v = c/n.</b> \(\dfrac{v_a}{v_b} = \dfrac{c/n_a}{c/n_b} = \dfrac{n_b}{n_a}\), so\[n_a\sin\theta_a = n_b\sin\theta_b\]`],
result:R`n_a\sin\theta_a = n_b\sin\theta_b`,rnote:"Snell's law is just geometry plus the fact that light slows down in denser materials. (Newton's particle theory predicted light would speed up, which Foucault disproved in 1850.)"}],
hist:R`<b>Christiaan Huygens</b> (1629–1695) presented his principle in <i>Traité de la Lumière</i> (<b>1690</b>). <b>Augustin-Jean Fresnel</b> (1788–1827) added interference between the wavelets in <b>1818</b>, which explained diffraction.`,
worked:[{q:"Use the speeds to find the refraction angle for light going from water (v = 2.26 × 10⁸ m/s) into glass (v = 1.97 × 10⁸ m/s) at 40°.",s:[R`\(\sin\theta_b = \sin40°\cdot\dfrac{v_b}{v_a} = (0.643)\dfrac{1.97}{2.26} = 0.560\).`,R`\(\theta_b = 34°\).`]}],
short:[{q:"State Huygens's principle.",a:"Every point on a wavefront acts as a source of secondary wavelets; the new wavefront is the surface tangent to these wavelets."},{q:"Why does a wave bend when it enters a slower medium at an angle?",a:"The part that enters first slows down while the rest keeps going faster, so the wavefront swings round."}],
mcq:[{q:"Huygens wavelets travel at…",o:["c always","the wave speed in that medium","zero","infinite speed"],a:1,s:"Local wave speed."},{q:"sin θ_a / sin θ_b equals…",o:["n_a/n_b","v_a/v_b","v_b/v_a","1"],a:1,s:"Derived above."},{q:"Huygens's principle explains…",o:["only reflection","reflection, refraction and diffraction","only polarisation","only dispersion"],a:1,s:"All wave propagation."}]}
]};
})();
