/* Physicstos · Chapter 34 · Mirrors, Lenses and Images. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[34]={
intro:R`Your reflection in a mirror, the photo on your phone, the words you are reading through your own eye's lens: all are images formed by bending or bouncing light. With a few rays and one simple equation, we can predict exactly where any mirror or lens forms its image, and how big it will be.`,
topics:[

{title:"Plane mirrors",
notes:R`<p>An <b>image</b> forms where rays from a point on an object meet (a <b>real</b> image) or seem to come from (a <b>virtual</b> image).</p>
<p>For a flat (plane) mirror, rays from an object reflect and spread out as if they came from a point behind the mirror:</p>
<ul><li>The image is <b>virtual</b> (no light actually reaches behind the mirror), <b>upright</b> and the <b>same size</b> as the object.</li><li>It is as far <b>behind</b> the mirror as the object is in front.</li><li>It is <b>reversed front to back</b>: a right hand looks like a left hand.</li></ul>
<p><b>Sign rules</b> used through this chapter: object distance \(s\) is positive for a real object in front; image distance \(s'\) is positive for a real image (on the side where light ends up) and negative for a virtual image. Magnification \(m = y'/y\): positive means upright.</p>`,
keys:[{t:"Plane mirror",f:R`s' = -s, \qquad m = +1`}],
deriv:[{h:"Where a plane mirror's image is",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A point object P in front of a plane mirror. Two rays reflect and their extensions behind the mirror meet at the image point P', the same distance behind the mirror">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<rect x="256" y="20" width="8" height="180" fill="#2448d8"/>
<circle cx="120" cy="110" r="7" fill="#ff5a36"/><circle cx="400" cy="110" r="7" fill="none" stroke="#ff5a36" stroke-width="2.5"/>
<g stroke="#ff5a36" stroke-width="2.5" fill="none"><line x1="120" y1="110" x2="256" y2="60"/><line x1="256" y1="60" x2="140" y2="17"/><line x1="120" y1="110" x2="256" y2="160"/><line x1="256" y1="160" x2="140" y2="203"/></g>
<g stroke="#ff5a36" stroke-width="1.5" stroke-dasharray="5 4"><line x1="256" y1="60" x2="400" y2="110"/><line x1="256" y1="160" x2="400" y2="110"/></g>
<line x1="120" y1="110" x2="400" y2="110" stroke="currentColor" stroke-width="1.5" opacity=".4"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="100" y="100" fill="#ff5a36">P</text><text x="404" y="100" fill="#ff5a36">P′</text><text x="170" y="130" fill="currentColor">s</text><text x="320" y="130" fill="currentColor">|s′| = s</text><text x="276" y="210" fill="#2448d8">mirror</text></g></svg>`,
cap:"Reflected rays appear to come from P′ behind the mirror; nothing is really there.",
given:[R`Law of reflection: angle in = angle out.`,R`Object P at distance \(s\) in front of the mirror.`],
s:[R`<b>Ray along the normal.</b> A ray from P straight at the mirror reflects straight back. Extended behind, it lies on the line through P perpendicular to the mirror.`,R`<b>Any other ray.</b> It reflects with equal angles. Extended behind the mirror, it makes the same angle with the normal on the far side.`,R`<b>Congruent triangles.</b> The real ray and its extension form two triangles with a shared side (on the mirror) and equal angles, so the extension crosses the normal line a distance \(s\) behind the mirror.`,R`<b>Every ray does this</b>, so they all seem to come from one point P′ at distance \(s\) behind: \(s' = -s\) (negative: virtual).`],
result:R`s' = -s, \qquad m = +1`,rnote:"To see your whole body you need a mirror only half your height, wherever you stand."}],
hist:R`Polished obsidian mirrors from Anatolia date to about <b>6000 BC</b>. Glass mirrors backed with metal were made in Venice in the <b>1500s</b>; <b>Justus von Liebig</b> invented the modern silvered-glass process in <b>1835</b>.`,
worked:[{q:"How tall must a wall mirror be for a 1.80 m person to see their whole body?",s:[R`Light from your feet must reach your eyes after reflecting halfway between them in height; same for the top of your head.`,R`So the mirror needs to be half your height: \(0.90\ \text{m}\), whatever your distance from it.`]}],
short:[{q:"Is a plane mirror's image real or virtual? Why?",a:"Virtual: the reflected rays only appear to come from behind the mirror; no light is there."},{q:"Why does a plane mirror seem to swap left and right?",a:"It actually reverses front and back (along the line to the mirror); a front-to-back reversed right hand is a left hand."}],
mcq:[{q:"You stand 2 m from a plane mirror. Your image is… from you.",o:["2 m","3 m","4 m","1 m"],a:2,s:"2 m in front + 2 m behind."},{q:"A plane mirror's magnification is…",o:["−1","0","+1","2"],a:2,s:"Upright, same size."},{q:"A virtual image…",o:["can be shown on a screen","cannot be shown on a screen","is always inverted","is always smaller"],a:1,s:"No light actually converges there."}]},

{title:"Curved mirrors",
notes:R`<p>A <b>concave</b> mirror (caved in, like the inside of a spoon) brings parallel rays together at its <b>focal point</b> F. A <b>convex</b> mirror (bulging out) spreads them as if from a focal point behind it.</p>
<ul><li>For a spherical mirror of radius \(R\), the focal length is \(f = R/2\). Concave: \(f > 0\); convex: \(f < 0\).</li><li>The <b>mirror equation</b>: \(\dfrac1s + \dfrac1{s'} = \dfrac1f\).</li><li><b>Magnification</b>: \(m = -\dfrac{s'}{s}\). Negative means inverted.</li></ul>
<p>A concave mirror gives a real, inverted image for objects beyond F (telescopes, car headlight reflectors in reverse) and a virtual, upright, enlarged image for objects inside F (shaving mirrors). Convex mirrors always give small, upright, virtual images over a wide field of view (shop security mirrors, car wing mirrors: "objects are closer than they appear").</p>`,
keys:[{t:"Spherical mirror",f:R`\frac1s + \frac1{s'} = \frac1f, \qquad f = \frac R2, \qquad m = -\frac{s'}{s}`}],
deriv:[{h:"Deriving the mirror equation",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Concave mirror with centre of curvature C. A ray from object point P hits the mirror at B and reflects to image point P'; angles alpha, beta and phi are measured from the axis">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<path d="M420 20 Q470 120 420 220" fill="none" stroke="#2448d8" stroke-width="5"/>
<line x1="20" y1="160" x2="470" y2="160" stroke="currentColor" stroke-width="1.5" opacity=".5"/>
<circle cx="60" cy="160" r="5" fill="#ff5a36"/><circle cx="250" cy="160" r="5" fill="currentColor"/><circle cx="330" cy="160" r="5" fill="#0f9d8a"/>
<line x1="60" y1="160" x2="440" y2="70" stroke="#ff5a36" stroke-width="2.5"/><line x1="440" y1="70" x2="330" y2="160" stroke="#ff5a36" stroke-width="2.5"/>
<line x1="250" y1="160" x2="440" y2="70" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="440" y1="70" x2="440" y2="160" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="50" y="186" fill="#ff5a36">P</text><text x="244" y="186" fill="currentColor">C</text><text x="324" y="186" fill="#0f9d8a">P′</text><text x="446" y="64" fill="#2448d8">B</text><text x="100" y="150" fill="#ff5a36">α</text><text x="270" y="150" fill="currentColor">φ</text><text x="346" y="150" fill="#0f9d8a">β</text><text x="448" y="120" fill="currentColor">h</text><text x="452" y="176" fill="currentColor">V</text></g></svg>`,
cap:"The normal at B points to the centre C. The ray reflects with equal angles to that normal.",
given:[R`Object P on the axis at \(s\); image P′ at \(s'\); centre of curvature C at \(R\) from the vertex V.`,R`Small angles (rays near the axis): \(\tan\theta \approx \theta\), and the mirror's curve is nearly flat near V.`,R`Angle reflection: the incident and reflected rays make equal angles \(\theta\) with the normal CB.`],
s:[R`<b>Exterior-angle rule in triangle PBC.</b> \(\phi = \alpha + \theta\).`,R`<b>Same in triangle PBP′.</b> \(\beta = \alpha + 2\theta\).`,R`<b>Eliminate θ.</b> From the first, \(\theta = \phi - \alpha\). Then \(\beta = \alpha + 2(\phi - \alpha)\), so\[\alpha + \beta = 2\phi\]`,R`<b>Small angles in terms of distances.</b> With height \(h\) of B: \(\alpha \approx h/s\), \(\beta \approx h/s'\), \(\phi \approx h/R\).`,R`<b>Substitute and cancel h.</b>\[\frac1s + \frac1{s'} = \frac2R = \frac1f\]`],
result:R`\frac1s + \frac1{s'} = \frac1f, \qquad f = \frac R2`,rnote:"Only rays close to the axis meet at exactly the same point. Rays far from the axis focus slightly closer: spherical aberration."}],
hist:R`<b>Archimedes</b> is said to have used concave mirrors to set ships on fire at Syracuse (<b>212 BC</b>), probably a legend. <b>Isaac Newton</b> built the first reflecting telescope with a concave mirror in <b>1668</b>, avoiding the colour fringes of lenses.`,
worked:[{q:"An object is 60 cm from a concave mirror of radius 40 cm. Find the image and describe it.",s:[R`\(f = 20\ \text{cm}\). \(\dfrac1{s'} = \dfrac1{20} - \dfrac1{60} = \dfrac2{60}\), so \(s' = 30\ \text{cm}\).`,R`\(m = -30/60 = -0.50\): real, inverted, half size.`]},
{q:"Same mirror, object at 10 cm.",s:[R`\(\dfrac1{s'} = \dfrac1{20} - \dfrac1{10} = -\dfrac1{20}\), \(s' = -20\ \text{cm}\).`,R`\(m = +2.0\): virtual, upright, twice as big (a makeup mirror).`]},
{q:"A convex security mirror has R = −40 cm. Where is the image of a shopper 60 cm away?",s:[R`\(f = -20\ \text{cm}\). \(\dfrac1{s'} = -\dfrac1{20} - \dfrac1{60} = -\dfrac4{60}\), \(s' = -15\ \text{cm}\).`,R`\(m = +0.25\): virtual, upright, a quarter size.`]}],
short:[{q:"What kind of image does a convex mirror always form?",a:"Virtual, upright and smaller than the object."},{q:"Where must you place an object in front of a concave mirror to get an enlarged upright image?",a:"Between the focal point and the mirror."},{q:"What is spherical aberration?",a:"Rays far from the axis of a spherical mirror focus at slightly different points from those near the axis, blurring the image."}],
mcq:[{q:"A concave mirror has R = 30 cm. f = …",o:["60 cm","30 cm","15 cm","−15 cm"],a:2,s:"f = R/2."},{q:"m = −2 means the image is…",o:["upright, double size","inverted, double size","inverted, half size","virtual"],a:1,s:"Negative: inverted."},{q:"An object at the centre of curvature of a concave mirror gives an image…",o:["at infinity","at C, inverted, same size","at F","virtual"],a:1,s:"s = 2f gives s′ = 2f, m = −1."}]},

{title:"Refraction at a curved surface",
notes:R`<p>A curved boundary between two transparent materials also forms images. For a spherical surface of radius \(R\) separating material \(n_a\) (where the object is) from \(n_b\):</p>
\[\frac{n_a}{s} + \frac{n_b}{s'} = \frac{n_b - n_a}{R}\]
<ul><li>\(R\) is positive if the centre of curvature is on the outgoing (b) side.</li><li>A <b>flat</b> surface (\(R = \infty\)) gives \(s' = -\dfrac{n_b}{n_a}s\): this is why things under water look closer (<b>apparent depth</b>).</li><li>This formula is the building block for lenses, which have two such surfaces.</li></ul>`,
keys:[{t:"Spherical refracting surface",f:R`\frac{n_a}{s} + \frac{n_b}{s'} = \frac{n_b - n_a}{R}, \qquad m = -\frac{n_as'}{n_bs}`}],
deriv:[{h:"Deriving the refraction formula",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="A convex spherical surface separating air on the left from glass on the right. A ray from P bends at B toward the normal through C and meets the axis at P'">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<path d="M240 20 Q200 130 240 230 L500 230 L500 20 Z" fill="#2448d8" fill-opacity=".14"/>
<path d="M240 20 Q200 130 240 230" fill="none" stroke="#2448d8" stroke-width="3"/>
<line x1="20" y1="160" x2="500" y2="160" stroke="currentColor" stroke-width="1.5" opacity=".5"/>
<circle cx="60" cy="160" r="5" fill="#ff5a36"/><circle cx="340" cy="160" r="5" fill="currentColor"/><circle cx="440" cy="160" r="5" fill="#0f9d8a"/>
<line x1="60" y1="160" x2="214" y2="86" stroke="#ff5a36" stroke-width="2.5"/><line x1="214" y1="86" x2="440" y2="160" stroke="#ff5a36" stroke-width="2.5"/>
<line x1="150" y1="43" x2="340" y2="160" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="50" y="186" fill="#ff5a36">P</text><text x="334" y="186" fill="currentColor">C</text><text x="434" y="186" fill="#0f9d8a">P′</text><text x="200" y="80" fill="#2448d8">B</text><text x="40" y="40" fill="currentColor">n_a</text><text x="420" y="40" fill="#2448d8">n_b</text><text x="130" y="58" fill="currentColor" font-size="12">normal</text></g></svg>`,
cap:"The normal at B points through the centre C. The ray bends toward it entering the denser material.",
given:[R`Snell's law with small angles: \(n_a\theta_a = n_b\theta_b\).`,R`Angles with the axis: \(\alpha \approx h/s\), \(\beta \approx h/s'\), \(\phi \approx h/R\) (as for mirrors).`],
s:[R`<b>Exterior angles.</b> Triangle PBC: \(\theta_a = \alpha + \phi\). Triangle BCP′: \(\phi = \beta + \theta_b\).`,R`<b>Snell (small angles).</b> \(n_a(\alpha + \phi) = n_b(\phi - \beta)\).`,R`<b>Rearrange.</b> \(n_a\alpha + n_b\beta = (n_b - n_a)\phi\).`,R`<b>Put in distances and cancel h.</b>\[\frac{n_a}{s} + \frac{n_b}{s'} = \frac{n_b - n_a}{R}\]`],
result:R`\frac{n_a}{s} + \frac{n_b}{s'} = \frac{n_b - n_a}{R}`,rnote:"With R → ∞ (flat), s′ = −(n_b/n_a)s: the apparent-depth rule."}],
hist:R`<b>Johannes Kepler</b> analysed refraction by curved surfaces in his work on the eye in <b>1604</b>, showing that the eye's lens forms an inverted image on the retina.`,
worked:[{q:"A fish is 1.00 m below a flat water surface (n = 1.33). How deep does it look from directly above?",s:[R`Object in water: \(n_a = 1.33\), \(n_b = 1.00\), \(R = \infty\).`,R`\(s' = -\dfrac{n_b}{n_a}s = -\dfrac{1.00}{1.33}(1.00) = -0.75\ \text{m}\): it appears 75 cm deep.`]},
{q:"A glass rod (n = 1.52) has a convex end of radius 2.0 cm. An object in air is 8.0 cm from the end. Where is the image?",s:[R`\(\dfrac{1.00}{8.0} + \dfrac{1.52}{s'} = \dfrac{0.52}{2.0}\), so \(\dfrac{1.52}{s'} = 0.26 - 0.125 = 0.135\).`,R`\(s' = 11.3\ \text{cm}\) inside the glass: a real image.`]}],
short:[{q:"Why does a spear-fisher aim below where the fish appears?",a:"Refraction at the surface makes the fish look shallower than it is."},{q:"What happens to the refraction formula for a flat surface?",a:"R → ∞, so the right side is zero: n_a/s + n_b/s′ = 0."}],
mcq:[{q:"An object 2 m deep in water (n = 1.33) appears about… deep.",o:["1.0 m","1.5 m","2.0 m","2.7 m"],a:1,s:"2/1.33."},{q:"For refraction, R is positive when C is…",o:["on the incoming side","on the outgoing side","at infinity","at the object"],a:1,s:"Sign rule."},{q:"The eye's cornea mainly…",o:["reflects","refracts","polarises","diffracts"],a:1,s:"It's a curved refracting surface."}]},

{title:"Thin lenses",
notes:R`<p>A <b>lens</b> has two curved refracting surfaces. If it is thin compared with the distances involved, it behaves very simply:</p>
<ul><li><b>Converging</b> lens (thicker in the middle): parallel rays meet at the focal point; \(f > 0\).</li><li><b>Diverging</b> lens (thinner in the middle): parallel rays spread as if from a focal point; \(f < 0\).</li><li><b>Thin-lens equation</b>: \(\dfrac1s + \dfrac1{s'} = \dfrac1f\), the same as for mirrors, with \(m = -s'/s\).</li><li><b>Lensmaker's equation</b>: \(\dfrac1f = (n - 1)\left(\dfrac1{R_1} - \dfrac1{R_2}\right)\).</li></ul>
<p><b>Ray diagrams</b> use three easy rays: (1) parallel to the axis → through F′; (2) through the centre → straight on; (3) through F → leaves parallel.</p>
<p>Lens <b>power</b> in <b>diopters</b>: \(P = 1/f\) with \(f\) in metres.</p>`,
keys:[{t:"Thin lens",f:R`\frac1s + \frac1{s'} = \frac1f, \qquad m = -\frac{s'}{s}`},{t:"Lensmaker's equation",f:R`\frac1f = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`}],
deriv:[{h:"Deriving the lensmaker's and thin-lens equations",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A thin converging lens with two surfaces of radii R1 and R2. The first surface forms an intermediate image, which becomes the object for the second surface">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<path d="M250 20 Q290 110 250 200 Q210 110 250 20 Z" fill="#2448d8" fill-opacity=".2" stroke="#2448d8" stroke-width="3"/>
<line x1="20" y1="110" x2="500" y2="110" stroke="currentColor" stroke-width="1.5" opacity=".5"/>
<circle cx="70" cy="110" r="5" fill="#ff5a36"/><circle cx="440" cy="110" r="5" fill="#0f9d8a"/>
<line x1="70" y1="110" x2="237" y2="60" stroke="#ff5a36" stroke-width="2.5"/><line x1="237" y1="60" x2="263" y2="62" stroke="#ff5a36" stroke-width="2.5"/><line x1="263" y1="62" x2="440" y2="110" stroke="#ff5a36" stroke-width="2.5"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="60" y="136" fill="#ff5a36">object (s)</text><text x="410" y="136" fill="#0f9d8a">image (s′)</text><text x="196" y="34" fill="#2448d8">R₁</text><text x="276" y="34" fill="#2448d8">R₂</text><text x="230" y="214" fill="currentColor">index n</text></g></svg>`,
cap:"Light refracts twice. The image formed by the first surface acts as the object for the second.",
given:[R`Refraction formula \(\dfrac{n_a}{s} + \dfrac{n_b}{s'} = \dfrac{n_b - n_a}{R}\) for each surface.`,R`Lens of index \(n\) in air; thickness negligible.`],
s:[R`<b>First surface (air → glass, radius R₁).</b> Object at \(s\), intermediate image at \(s_1'\):\[\frac1s + \frac{n}{s_1'} = \frac{n - 1}{R_1}\]`,R`<b>Second surface (glass → air, radius R₂).</b> The intermediate image is its object. For a thin lens it lies on the far side, so the object distance is \(-s_1'\):\[\frac{n}{-s_1'} + \frac1{s'} = \frac{1 - n}{R_2}\]`,R`<b>Add the two equations.</b> The \(n/s_1'\) terms cancel:\[\frac1s + \frac1{s'} = (n - 1)\left(\frac1{R_1} - \frac1{R_2}\right)\]`,R`<b>Define f.</b> For a distant object (\(s\to\infty\)), the image is at the focal point: \(1/s' = 1/f\). So the right side is \(1/f\), giving both the lensmaker's equation and \(\dfrac1s + \dfrac1{s'} = \dfrac1f\).`],
result:R`\frac1s + \frac1{s'} = \frac1f, \qquad \frac1f = (n-1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`,rnote:"Flipping a lens over swaps R₁ and R₂ and changes both signs: f stays the same."}],
anim:"lens",
hist:R`Reading stones (lenses) were used in the <b>11th century</b>; spectacles appeared in Italy around <b>1286</b>. <b>Ibn al-Haytham</b>'s <i>Book of Optics</i> (<b>1021</b>) laid the groundwork for understanding lenses and vision.`,
worked:[{q:"A biconvex glass lens (n = 1.52) has R₁ = +20 cm and R₂ = −20 cm. Find f.",s:[R`\(\dfrac1f = 0.52\left(\dfrac1{20} + \dfrac1{20}\right) = 0.052\ \text{cm}^{-1}\).`,R`\(f = 19\ \text{cm}\) (power ≈ +5.2 D).`]},
{q:"An object is 50 cm from a converging lens with f = 20 cm. Find the image.",s:[R`\(\dfrac1{s'} = \dfrac1{20} - \dfrac1{50} = \dfrac3{100}\), \(s' = 33\ \text{cm}\).`,R`\(m = -33/50 = -0.67\): real, inverted, smaller (like a camera).`]},
{q:"The same lens with the object at 10 cm.",s:[R`\(\dfrac1{s'} = \dfrac1{20} - \dfrac1{10} = -\dfrac1{20}\), \(s' = -20\ \text{cm}\).`,R`\(m = +2.0\): virtual, upright, enlarged (a magnifying glass).`]}],
short:[{q:"Name the three principal rays for a converging lens.",a:"Parallel to the axis then through F′; through the centre undeviated; through F then parallel to the axis."},{q:"What kind of image does a diverging lens give of a real object?",a:"Always virtual, upright and smaller."},{q:"What is the power of a lens with f = 50 cm?",a:"P = 1/0.50 m = +2.0 diopters."}],
mcq:[{q:"Object at 2f from a converging lens gives an image at…",o:["f","2f","infinity","the lens"],a:1,s:"Same size, inverted."},{q:"A lens of −4 D has f = …",o:["4 m","−25 cm","25 cm","−4 cm"],a:1,s:"f = 1/P."},{q:"Object inside f of a converging lens: the image is…",o:["real, inverted","virtual, upright, enlarged","virtual, smaller","at infinity"],a:1,s:"Magnifying glass."}]},

{title:"Cameras and the eye",
notes:R`<p><b>Camera</b>: a converging lens forms a real, inverted, smaller image on a sensor. To focus on near or far objects, the lens moves slightly. The <b>f-number</b> (\(f/D\), lens focal length over aperture diameter) controls how much light gets in: a smaller f-number means a wider opening.</p>
<p><b>The eye</b> works like a camera. The cornea and lens focus light onto the <b>retina</b>. Instead of moving, the lens changes <b>shape</b> (accommodation): muscles squeeze it fatter for near objects.</p>
<ul><li><b>Near point</b>: closest clear distance, about 25 cm for young adults; it grows with age (presbyopia).</li><li><b>Myopia</b> (short sight): the eye focuses too strongly; distant objects blur. Fix: a <b>diverging</b> lens (negative power).</li><li><b>Hyperopia</b> (long sight): the eye focuses too weakly; near objects blur. Fix: a <b>converging</b> lens (positive power).</li></ul>`,
keys:[{t:"Lens power",f:R`P = \frac1f\ \text{(diopters, f in m)}`},{t:"f-number",f:R`f\text{-number} = \frac fD`}],
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Left: a myopic eye focuses distant light in front of the retina; a diverging lens fixes it. Right: a hyperopic eye focuses near light behind the retina; a converging lens fixes it">
<rect width="520" height="230" rx="16" fill="var(--soft)"/>
${[0,1].map(j=>{const x0=20+j*260;return `<ellipse cx="${x0+150}" cy="100" rx="70" ry="60" fill="#fff" fill-opacity=".5" stroke="currentColor" stroke-width="2"/><ellipse cx="${x0+90}" cy="100" rx="10" ry="30" fill="#2448d8" fill-opacity=".35" stroke="#2448d8" stroke-width="2"/>`}).join('')}
<g stroke="#ff5a36" stroke-width="2" fill="none"><path d="M20 70 L110 72 L190 100 L220 115 M20 130 L110 128 L190 100 L220 85"/><path d="M300 75 L370 75 L440 98 M300 125 L370 125 L440 102"/></g>
<circle cx="190" cy="100" r="4" fill="#ff5a36"/><circle cx="480" cy="100" r="4" fill="#ff5a36"/>
<line x1="440" y1="98" x2="480" y2="100" stroke="#ff5a36" stroke-width="1.5" stroke-dasharray="4 3"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="40" y="190" fill="currentColor">short sight: focus in front</text><text x="40" y="210" fill="#2448d8">fix: diverging lens (− D)</text><text x="300" y="190" fill="currentColor">long sight: focus behind</text><text x="300" y="210" fill="#2448d8">fix: converging lens (+ D)</text><text x="206" y="56" fill="currentColor">retina</text></g></svg>`,
cap:"Glasses move the focus back onto the retina.",
hist:R`The <b>camera obscura</b> (a dark room with a small hole forming an image) was described by <b>Mozi</b> in China around <b>400 BC</b> and by Ibn al-Haytham. <b>Joseph Nicéphore Niépce</b> took the first surviving photograph in <b>1826–1827</b>.`,
worked:[{q:"A short-sighted person's far point is 50 cm. What lens lets them see distant objects clearly?",s:[R`The lens must make a distant object (\(s = \infty\)) appear at 50 cm: \(s' = -50\ \text{cm}\) (virtual, same side).`,R`\(\dfrac1f = 0 + \dfrac1{-50}\), \(f = -50\ \text{cm}\): power \(-2.0\ \text{D}\).`]},
{q:"A long-sighted person's near point is 100 cm. What lens lets them read at 25 cm?",s:[R`Object at \(s = 25\ \text{cm}\) must appear at \(s' = -100\ \text{cm}\).`,R`\(\dfrac1f = \dfrac1{25} - \dfrac1{100} = \dfrac3{100}\), \(f = 33\ \text{cm}\): power \(+3.0\ \text{D}\).`]}],
short:[{q:"How does the eye focus on objects at different distances?",a:"Muscles change the shape (and so the focal length) of its lens: accommodation."},{q:"What type of lens corrects short sight?",a:"A diverging lens (negative power)."},{q:"What does a smaller f-number mean for a camera?",a:"A wider aperture, letting in more light."}],
mcq:[{q:"Myopia is corrected with…",o:["converging lenses","diverging lenses","prisms","mirrors"],a:1,s:"Negative power."},{q:"The normal near point is about…",o:["2.5 cm","25 cm","2.5 m","infinity"],a:1,s:"For young adults."},{q:"The image on the retina is…",o:["upright and real","inverted and real","virtual","enlarged"],a:1,s:"Like a camera."}]},

{title:"Magnifiers, microscopes and telescopes",
notes:R`<p>How big something looks depends on the <b>angle</b> it fills at your eye. Optical instruments increase that angle.</p>
<ul><li><b>Simple magnifier</b>: a converging lens with the object just inside its focal point. Angular magnification \(M = \dfrac{25\ \text{cm}}{f}\).</li><li><b>Compound microscope</b>: an <b>objective</b> lens (short \(f_1\)) makes a real, enlarged image; an <b>eyepiece</b> (focal length \(f_2\)) magnifies that further: \(M = m_1M_2 = -\dfrac{s_1'}{s_1}\cdot\dfrac{25\ \text{cm}}{f_2}\).</li><li><b>Refracting telescope</b>: an objective of long \(f_1\) makes an image of a distant object at its focal point; the eyepiece magnifies it: \(M = -\dfrac{f_1}{f_2}\).</li><li><b>Reflecting telescopes</b> use a concave mirror as objective: no colour fringes, and mirrors can be made much larger than lenses (the James Webb Space Telescope's is 6.5 m).</li></ul>`,
keys:[{t:"Simple magnifier",f:R`M = \frac{25\ \text{cm}}{f}`},{t:"Microscope",f:R`M \approx -\frac{s_1'}{f_1}\cdot\frac{25\ \text{cm}}{f_2}`},{t:"Telescope",f:R`M = -\frac{f_1}{f_2}`}],
deriv:[{h:"Deriving the telescope's angular magnification",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Astronomical telescope: parallel rays at angle theta from a distant object pass through the objective and form an image at the shared focal point; the eyepiece sends them out at a larger angle theta prime">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<line x1="20" y1="110" x2="500" y2="110" stroke="currentColor" stroke-width="1.5" opacity=".5"/>
<ellipse cx="120" cy="110" rx="10" ry="80" fill="#2448d8" fill-opacity=".25" stroke="#2448d8" stroke-width="2.5"/>
<ellipse cx="400" cy="110" rx="8" ry="45" fill="#2448d8" fill-opacity=".25" stroke="#2448d8" stroke-width="2.5"/>
<g stroke="#ff5a36" stroke-width="2.2"><line x1="20" y1="78" x2="120" y2="110"/><line x1="120" y1="110" x2="330" y2="177"/><line x1="330" y1="177" x2="400" y2="110"/><line x1="400" y1="110" x2="480" y2="35"/></g>
<line x1="330" y1="110" x2="330" y2="177" stroke="#0f9d8a" stroke-width="3"/>
<g stroke="currentColor" stroke-width="1.5" fill="none"><line x1="120" y1="200" x2="330" y2="200"/><line x1="330" y1="200" x2="400" y2="200"/></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="60" y="76" fill="#ff5a36">θ</text><text x="436" y="80" fill="#ff5a36">θ′</text><text x="200" y="216" fill="currentColor">f₁</text><text x="356" y="216" fill="currentColor">f₂</text><text x="340" y="150" fill="#0f9d8a">y′</text><text x="80" y="30" fill="#2448d8">objective</text><text x="380" y="30" fill="#2448d8">eyepiece</text></g></svg>`,
cap:"The objective's image (height y′) sits at both focal points. The eyepiece turns it into rays at a bigger angle.",
given:[R`Distant object: its rays arrive at angle \(\theta\). The objective forms an image of height \(y'\) at its focal point, distance \(f_1\) behind it.`,R`That image is also at the eyepiece's focal point, distance \(f_2\) in front of it, so rays leave the eyepiece parallel, at angle \(\theta'\).`,R`Small angles.`],
s:[R`<b>Angle into the objective.</b> The ray through the centre goes straight: \(\theta \approx -\dfrac{y'}{f_1}\) (y′ is below the axis, negative).`,R`<b>Angle out of the eyepiece.</b> \(\theta' \approx \dfrac{y'}{f_2}\).`,R`<b>Angular magnification.</b>\[M = \frac{\theta'}{\theta} = \frac{y'/f_2}{-y'/f_1} = -\frac{f_1}{f_2}\]`],
result:R`M = -\frac{f_1}{f_2}`,rnote:"A long-focus objective and a short-focus eyepiece give big magnification. The minus sign: the image is upside down (fine for stars)."}],
hist:R`<b>Hans Lipperhey</b> applied for a telescope patent in <b>1608</b>; <b>Galileo Galilei</b> built his own in <b>1609</b> and discovered Jupiter's moons. <b>Antonie van Leeuwenhoek</b> saw bacteria with his tiny single-lens microscopes in the <b>1670s</b>, and <b>Robert Hooke</b> named "cells" in <i>Micrographia</i> (<b>1665</b>).`,
worked:[{q:"What is the angular magnification of a magnifying glass with f = 5.0 cm?",s:[R`\(M = 25/5.0 = 5.0\times\).`]},
{q:"A telescope has an objective with f₁ = 1.00 m and an eyepiece with f₂ = 2.5 cm. Find M and the tube length.",s:[R`\(M = -\dfrac{100}{2.5} = -40\).`,R`Length ≈ \(f_1 + f_2 = 1.025\ \text{m}\).`]},
{q:"A microscope objective (f₁ = 0.50 cm) forms its image 16 cm away; the eyepiece has f₂ = 2.5 cm. Estimate the total magnification.",s:[R`\(m_1 \approx -s_1'/f_1 = -16/0.50 = -32\).`,R`\(M_2 = 25/2.5 = 10\).`,R`\(M = (-32)(10) = -320\).`]}],
short:[{q:"Why does a magnifying glass make things look bigger?",a:"It lets you hold the object closer than your near point and still see it clearly, so it fills a larger angle at your eye."},{q:"Why are the largest telescopes reflectors rather than refractors?",a:"Large mirrors can be supported from behind and have no chromatic aberration; large lenses sag and absorb light."}],
mcq:[{q:"A magnifier of f = 10 cm gives M ≈…",o:["0.4×","2.5×","10×","25×"],a:1,s:"25/10."},{q:"Telescope: f₁ = 2 m, f₂ = 4 cm. |M| = …",o:["8","50","200","0.02"],a:1,s:"200/4."},{q:"In a microscope, the objective has…",o:["a long focal length","a short focal length","no focal length","negative f"],a:1,s:"Short f, close to the specimen."}]}
]};
})();
