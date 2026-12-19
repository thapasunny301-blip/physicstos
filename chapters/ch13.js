/* Physicstos · Chapter 13 · Gravitation. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[13]={
intro:R`The force that makes an apple fall is the same force that holds the Moon in orbit, steers comets, binds galaxies and shapes the whole universe. Newton's great insight was that gravity is universal. This chapter follows that idea from falling objects to orbits, escape speeds and black holes.`,
topics:[

{title:"Newton's law of gravitation",
notes:R`<p>Every particle in the universe attracts every other particle. The force is proportional to both masses and falls off with the <b>square</b> of the distance between them:</p>
\[F_g = \frac{Gm_1m_2}{r^2}\]
<p>\(G = 6.674\times10^{-11}\ \text{N\,m}^2/\text{kg}^2\) is the <b>gravitational constant</b>. It is tiny, which is why you do not feel a pull toward the person sitting next to you.</p>
<p>The forces on the two bodies are an action–reaction pair: equal in size, opposite in direction. Earth pulls you down with 700 N; you pull Earth up with 700 N too.</p>
<div class="note">For a spherical body (like a planet), the force outside it acts as if all its mass were at its centre. So we measure \(r\) from centre to centre.</div>`,
keys:[{t:"Universal gravitation",f:R`F_g = \frac{Gm_1m_2}{r^2}, \qquad G = 6.674\times10^{-11}\ \text{N\,m}^2/\text{kg}^2`}],
hist:R`<b>Isaac Newton</b> published the law in the <i>Principia</i> (<b>1687</b>). <b>Henry Cavendish</b> first measured \(G\) in <b>1798</b> with a delicate torsion balance, an experiment often called "weighing the Earth".`,
worked:[{q:"Find the gravitational force between two 70 kg people 1.0 m apart.",s:[R`\(F = \dfrac{(6.674\times10^{-11})(70)(70)}{(1.0)^2} = 3.3\times10^{-7}\ \text{N}\).`,R`That is about the weight of a few grains of dust, which is why we never notice it.`]}],
short:[{q:"If the distance between two masses doubles, how does the force change?",a:"It becomes 1/4 as large (inverse-square law)."},{q:"Does a falling apple pull on Earth?",a:"Yes, with exactly the same force Earth pulls on it. Earth's huge mass means its acceleration is unnoticeably small."}],
mcq:[{q:"If both masses double and the distance stays the same, the force…",o:["doubles","quadruples","halves","stays the same"],a:1,s:"F ∝ m₁m₂: 2 × 2 = 4."},{q:"If the distance triples, the force becomes…",o:["1/3","1/6","1/9","3 times"],a:2,s:"F ∝ 1/r², so 1/9."},{q:"G was first measured by…",o:["Newton","Kepler","Cavendish","Einstein"],a:2,s:"Henry Cavendish, 1798."}]},

{title:"Weight and gravity",
notes:R`<p>Your <b>weight</b> is Earth's gravitational pull on you. Using Newton's law with Earth's mass \(m_E\) and radius \(R_E\):</p>
\[g = \frac{Gm_E}{R_E^2} \approx 9.80\ \text{m/s}^2\]
<p>Higher up, at distance \(r\) from Earth's centre, the pull is weaker: \(g(r) = Gm_E/r^2\). On top of Mount Everest, \(g\) is only about 0.3% smaller. But at the Moon's distance, 60 Earth radii away, it is 3600 times weaker.</p>
<div class="note">Astronauts on the space station (400 km up) still feel about 89% of surface gravity. They float because they are in free fall around Earth, not because gravity is gone.</div>`,
keys:[{t:"Surface gravity",f:R`g = \frac{GM}{R^2}`},{t:"Gravity at distance r",f:R`g(r) = \frac{GM}{r^2}`}],
hist:R`Using Cavendish's value of \(G\) (<b>1798</b>) and \(g = GM/R^2\), physicists could finally calculate Earth's mass: about \(6\times10^{24}\) kg, and its average density, 5.5 times that of water.`,
worked:[{q:"Calculate g at Earth's surface from G, mₑ = 5.97 × 10²⁴ kg and Rₑ = 6.37 × 10⁶ m.",s:[R`\(g = \dfrac{(6.674\times10^{-11})(5.97\times10^{24})}{(6.37\times10^6)^2} = 9.82\ \text{m/s}^2\).`]},{q:"What is g at the height of the space station, 400 km above the surface?",s:[R`\(r = 6.37\times10^6 + 4.0\times10^5 = 6.77\times10^6\) m.`,R`\(g = 9.82 \times (6.37/6.77)^2 = 8.69\ \text{m/s}^2\), about 89% of surface value.`]}],
short:[{q:"Why do astronauts in orbit feel weightless if gravity still acts?",a:"They and the station are falling around Earth together, so nothing pushes on them. That is free fall, not zero gravity."},{q:"How does g change if you go twice as far from Earth's centre?",a:"It drops to 1/4 of its value, since g ∝ 1/r²."}],
mcq:[{q:"At a distance of 2Rₑ from Earth's centre, g is about…",o:["9.8","4.9","2.45","1.2 m/s²"],a:2,s:"9.8/4 ≈ 2.45 m/s²."},{q:"A planet with the same radius as Earth but twice the mass has surface g of…",o:["4.9","9.8","19.6","39.2 m/s²"],a:2,s:"g ∝ M."},{q:"On the space station, gravity is about…",o:["0%","10%","50%","90% of surface gravity"],a:3,s:"About 89%; astronauts float because they are in free fall."}]},

{title:"Gravitational potential energy",
notes:R`<p>Near the surface we used \(U = mgy\). For large distances, where \(g\) changes, we need the general form:</p>
\[U = -\frac{Gm_Em}{r}\]
<p>It is <b>negative</b> because we choose \(U = 0\) when the objects are infinitely far apart. As they get closer, gravity does positive work, so \(U\) drops below zero. Bound systems, like planets in orbit, have negative total energy.</p>
<p>Close to Earth's surface, this formula reduces to \(\Delta U = mg\,\Delta y\), as it should.</p>`,
keys:[{t:"Gravitational potential energy",f:R`U = -\frac{GMm}{r}`}],
deriv:[{h:"Work done by gravity from r₁ to r₂",s:[R`The radial gravity force is \(F_r = -GMm/r^2\) (pointing inward).`,R`Work: \(W = \displaystyle\int_{r_1}^{r_2}F_r\,dr = -GMm\int_{r_1}^{r_2}\frac{dr}{r^2} = GMm\left(\frac1{r_2} - \frac1{r_1}\right)\).`,R`Since \(W = U_1 - U_2\), we can write \(U = -GMm/r\).`]}],
hist:R`<b>Joseph-Louis Lagrange</b> (<b>1773</b>) and <b>Pierre-Simon Laplace</b> (<b>1782</b>) introduced the gravitational potential, which made planetary calculations far easier.`,
worked:[{q:"How much energy does it take to lift a 1000 kg satellite from Earth's surface to a height of one Earth radius?",s:[R`\(\Delta U = GMm\left(\dfrac1{R_E} - \dfrac1{2R_E}\right) = \dfrac{GMm}{2R_E}\).`,R`\(= \dfrac{(6.674\times10^{-11})(5.97\times10^{24})(1000)}{2(6.37\times10^6)} = 3.1\times10^{10}\ \text{J}\).`]}],
short:[{q:"Why is gravitational potential energy negative in this formula?",a:"Because we set U = 0 at infinite separation. Bringing masses closer releases energy, so U decreases below zero."},{q:"Does U = −GMm/r agree with mgy near Earth's surface?",a:"Yes. For small height changes, the difference in −GMm/r equals mg Δy."}],
mcq:[{q:"As two masses move closer, their gravitational PE…",o:["increases","decreases (more negative)","stays","becomes positive"],a:1,s:"U = −GMm/r becomes more negative as r shrinks."},{q:"At infinite separation, U is…",o:["infinite","zero","negative","mgh"],a:1,s:"That is our chosen zero."},{q:"Bound orbits have total energy that is…",o:["positive","zero","negative","infinite"],a:2,s:"The object cannot escape, so E < 0."}]},

{title:"Satellites and orbits",
notes:R`<p>Throw a ball sideways and it curves to the ground. Throw it faster and it lands farther away. Throw it fast enough and the ground curves away beneath it as fast as it falls: it is in <b>orbit</b>. A satellite is always falling, but always missing Earth.</p>
<p>For a circular orbit of radius \(r\), gravity provides exactly the centripetal force:</p>
\[\frac{GMm}{r^2} = \frac{mv^2}{r} \;\Rightarrow\; v = \sqrt{\frac{GM}{r}}\]
<p>Notice the satellite's mass cancels. Lower orbits are faster: the space station (400 km up) circles Earth in 92 minutes; the Moon takes 27 days.</p>
<p>A <b>geostationary</b> orbit, 35 800 km up, takes exactly one day, so the satellite hangs over the same spot. TV and weather satellites use it.</p>`,
keys:[{t:"Circular orbit",f:R`v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r^{3/2}}{\sqrt{GM}}`}],
deriv:[{h:"Orbital period",s:[R`Gravity supplies the centripetal force: \(\dfrac{GMm}{r^2} = \dfrac{mv^2}{r}\), so \(v = \sqrt{GM/r}\).`,R`One orbit covers \(2\pi r\) in time \(T\): \(T = \dfrac{2\pi r}{v} = 2\pi r\sqrt{\dfrac{r}{GM}}\).`,R`So \(T = \dfrac{2\pi r^{3/2}}{\sqrt{GM}}\): the period grows as \(r^{3/2}\).`]}],
anim:"orbit",
hist:R`Newton imagined a cannon on a mountain firing faster and faster balls until one circles the Earth (published <b>1728</b>). <b>Sputnik 1</b>, the first artificial satellite, did it for real on <b>4 October 1957</b>.`,
worked:[{q:"Find the speed and period of a satellite in a circular orbit 400 km above Earth.",s:[R`\(r = 6.77\times10^6\) m. \(v = \sqrt{\dfrac{(6.674\times10^{-11})(5.97\times10^{24})}{6.77\times10^6}} = 7670\ \text{m/s}\).`,R`\(T = 2\pi r/v = 2\pi(6.77\times10^6)/7670 = 5550\ \text{s} \approx 92\) minutes.`]}],
short:[{q:"Why doesn't a satellite in orbit fall to Earth?",a:"It does fall, constantly, but it moves sideways so fast that Earth's surface curves away as fast as it falls."},{q:"Does a heavier satellite need a different speed for the same orbit?",a:"No. v = √(GM/r) does not depend on the satellite's mass."}],
mcq:[{q:"A satellite in a higher circular orbit moves…",o:["faster","slower","at the same speed","backwards"],a:1,s:"v = √(GM/r) decreases as r grows."},{q:"The period of a geostationary satellite is…",o:["90 min","12 h","24 h","27 days"],a:2,s:"One day, matching Earth's rotation."},{q:"Orbital speed depends on the satellite's…",o:["mass","shape","orbit radius","colour"],a:2,s:"Only on r (and the planet's mass)."}]},

{title:"Kepler's laws",
notes:R`<p>Before Newton, <b>Johannes Kepler</b> analysed decades of careful planet observations and found three rules:</p>
<ol><li><b>Ellipses:</b> each planet moves in an ellipse with the Sun at one focus.</li><li><b>Equal areas:</b> a line from the Sun to a planet sweeps out equal areas in equal times. Planets move fastest when closest to the Sun.</li><li><b>Periods:</b> the square of the period is proportional to the cube of the orbit's size: \(T^2 \propto a^3\).</li></ol>
<p>Newton showed all three follow from his law of gravitation. The second law is just conservation of angular momentum (Chapter 10), and the third matches our orbit formula.</p>`,
keys:[{t:"Kepler's third law",f:R`T = \frac{2\pi a^{3/2}}{\sqrt{GM_{\text{Sun}}}} \quad\Rightarrow\quad T^2 \propto a^3`}],
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Elliptical orbit with the Sun at one focus; two shaded wedges of equal area, a long thin one far from the Sun and a short wide one near it">
<rect width="520" height="240" rx="16" fill="var(--soft)"/>
<ellipse cx="260" cy="120" rx="210" ry="95" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M170 120 L55 95 L52 145 Z" fill="#2448d8" opacity=".35"/><path d="M170 120 L440 55 L466 128 Z" fill="#ff5a36" opacity=".3"/>
<circle cx="170" cy="120" r="16" fill="#e8b84a"/>
<circle cx="52" cy="120" r="7" fill="#2448d8"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="currentColor"><text x="150" y="160">Sun (focus)</text><text x="34" y="80">fast near Sun</text><text x="380" y="40">slow far away</text><text x="200" y="230" font-weight="500" opacity=".75">the two wedges have equal area</text></g></svg>`,
cap:"Equal areas in equal times: the planet races near the Sun and crawls far away.",
hist:R`<b>Johannes Kepler</b> (1571–1630) published his first two laws in <i>Astronomia Nova</i> (<b>1609</b>) and the third in <i>Harmonices Mundi</i> (<b>1619</b>), using the precise observations of <b>Tycho Brahe</b> (1546–1601).`,
worked:[{q:"Mars is 1.52 times farther from the Sun than Earth. How long is a Martian year?",s:[R`\(T \propto a^{3/2}\): \(T_{\text{Mars}} = (1.52)^{3/2} \times 1\ \text{yr} = 1.87\) years.`]}],
short:[{q:"Where in its orbit does a planet move fastest?",a:"At its closest point to the Sun (perihelion), by Kepler's second law."},{q:"Which conservation law explains Kepler's second law?",a:"Conservation of angular momentum."}],
mcq:[{q:"Planets orbit the Sun in…",o:["perfect circles","ellipses","straight lines","spirals"],a:1,s:"Kepler's first law."},{q:"If a planet's orbit is 4 times larger, its period is…",o:["2×","4×","8×","16×"],a:2,s:"T ∝ a^(3/2): 4^1.5 = 8."},{q:"Kepler worked from the observations of…",o:["Galileo","Tycho Brahe","Newton","Copernicus"],a:1,s:"Tycho Brahe's naked-eye measurements."}]},

{title:"Escape speed",
notes:R`<p>Throw a ball up and it falls back. Throw it fast enough and it never returns: it escapes Earth's gravity completely. The minimum launch speed for that is the <b>escape speed</b>:</p>
\[v_{\text{esc}} = \sqrt{\frac{2GM}{R}}\]
<p>For Earth it is about 11.2 km/s (40 000 km/h). For the Moon, only 2.4 km/s, which is why the Moon has kept almost no atmosphere: gas molecules escape too easily.</p>`,
keys:[{t:"Escape speed",f:R`v_{\text{esc}} = \sqrt{\frac{2GM}{R}} = \sqrt2\,v_{\text{orbit at }R}`}],
deriv:[{h:"Energy just enough to reach infinity",s:[R`To barely escape, the object reaches \(r = \infty\) with zero speed, so total energy \(E = 0\).`,R`At launch: \(\tfrac12mv^2 - \dfrac{GMm}{R} = 0\).`,R`Solve: \(v_{\text{esc}} = \sqrt{2GM/R}\). The object's mass cancels.`]}],
hist:R`The idea was explored by <b>Isaac Newton</b> and later by <b>John Michell</b> in <b>1783</b>, who reasoned that a star massive enough would have an escape speed greater than light, a "dark star". This was the first idea of a black hole.`,
worked:[{q:"Calculate Earth's escape speed.",s:[R`\(v = \sqrt{\dfrac{2(6.674\times10^{-11})(5.97\times10^{24})}{6.37\times10^6}} = 1.12\times10^4\ \text{m/s} = 11.2\ \text{km/s}\).`]}],
short:[{q:"Does escape speed depend on the mass of the rocket?",a:"No. Both kinetic and potential energy are proportional to m, so it cancels."},{q:"Why does the Moon have almost no atmosphere?",a:"Its escape speed is low (2.4 km/s), so fast-moving gas molecules escape into space over time."}],
mcq:[{q:"Earth's escape speed is about…",o:["7.9 km/s","11.2 km/s","30 km/s","300 000 km/s"],a:1,s:"About 11.2 km/s."},{q:"A planet with 4 times Earth's mass and the same radius has escape speed…",o:["same","2×","4×","16×"],a:1,s:"v ∝ √M: √4 = 2."},{q:"Escape speed is how many times the circular orbit speed at the surface?",o:["1","√2","2","4"],a:1,s:"√(2GM/R) vs √(GM/R)."}]},

{title:"Black holes",
notes:R`<p>Squeeze a mass into a small enough ball and its escape speed reaches the speed of light, \(c\). Then nothing, not even light, can get out. That object is a <b>black hole</b>.</p>
<p>The boundary is called the <b>event horizon</b>. Its radius, the <b>Schwarzschild radius</b>, comes from setting \(v_{\text{esc}} = c\):</p>
\[R_S = \frac{2GM}{c^2}\]
<p>For the Sun it would be 3 km; for Earth, 9 mm. Black holes form when very massive stars collapse, and giant ones, millions to billions of times the Sun's mass, sit at the centres of galaxies, including our own.</p>
<div class="note">A full description needs Einstein's general relativity (gravity as curved spacetime), but the simple escape-speed picture gives exactly the right radius.</div>`,
keys:[{t:"Schwarzschild radius",f:R`R_S = \frac{2GM}{c^2}`}],
hist:R`<b>Karl Schwarzschild</b> found the radius in <b>1916</b>, months after Einstein published general relativity. In <b>2019</b> the Event Horizon Telescope released the first image of a black hole's shadow, in the galaxy M87.`,
worked:[{q:"What would the Sun's Schwarzschild radius be? (M = 1.99 × 10³⁰ kg)",s:[R`\(R_S = \dfrac{2(6.674\times10^{-11})(1.99\times10^{30})}{(3.00\times10^8)^2} = 2950\ \text{m} \approx 3\ \text{km}\).`,R`The real Sun (radius 700 000 km) is nowhere near small enough, so it will never become a black hole.`]}],
short:[{q:"What is the event horizon?",a:"The boundary around a black hole from inside which not even light can escape."},{q:"Would Earth's orbit change if the Sun became a black hole of the same mass?",a:"No. Outside the original Sun's radius, gravity depends only on the mass, which would be the same."}],
mcq:[{q:"An object is a black hole if its escape speed is at least…",o:["11.2 km/s","the speed of sound","the speed of light","infinite"],a:2,s:"Then even light cannot escape."},{q:"Doubling a black hole's mass makes R_S…",o:["half","the same","double","four times"],a:2,s:"R_S ∝ M."},{q:"The first image of a black hole's shadow was released in…",o:["1916","1969","2019","2025"],a:2,s:"2019, by the Event Horizon Telescope."}]}
]};
})();
