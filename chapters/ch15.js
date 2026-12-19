/* Physicstos · Chapter 15 · Mechanical Waves. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[15]={
intro:R`Drop a stone in a pond and ripples spread out. Pluck a guitar string and it shimmers. Shout, and sound reaches across a room. These are all waves: a disturbance that travels, carrying energy from place to place, while the material itself only wiggles back and forth.`,
topics:[

{title:"Kinds of waves",
notes:R`<p>A <b>mechanical wave</b> is a disturbance that travels through a material, called the <b>medium</b> (water, a string, air). The medium's particles move only a little around their resting positions; it is the <b>pattern</b> and the <b>energy</b> that travel.</p>
<ul><li><b>Transverse wave:</b> particles move <b>perpendicular</b> to the direction the wave travels. Example: a wave on a rope.</li><li><b>Longitudinal wave:</b> particles move <b>back and forth along</b> the direction of travel, making squeezed regions (compressions) and stretched regions (rarefactions). Example: sound.</li><li>Some waves are both: water surface waves make particles move in small circles.</li></ul>
<div class="note">A stadium "wave" is a perfect example: the wave races around the stadium, but each fan just stands up and sits down in place.</div>`,
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Top: transverse wave on a rope with particles moving up and down while the wave moves right. Bottom: longitudinal wave in a spring with compressions and rarefactions, particles moving left and right">
<rect width="520" height="240" rx="16" fill="var(--soft)"/>
<path d="M30 70 Q70 20 110 70 T190 70 T270 70 T350 70 T430 70" fill="none" stroke="#2448d8" stroke-width="4"/>
<g stroke="#ff5a36" stroke-width="3"><line x1="150" y1="58" x2="150" y2="40"/><line x1="150" y1="82" x2="150" y2="100"/></g>
<g fill="#ff5a36"><path d="M144 44 L150 34 L156 44z"/><path d="M144 96 L150 106 L156 96z"/></g>
<line x1="440" y1="70" x2="495" y2="70" stroke="currentColor" stroke-width="3"/><path d="M490 64 L500 70 L490 76z" fill="currentColor"/>
<g stroke="#0f9d8a" stroke-width="3">${[40,48,56,64,72,110,130,150,170,190,230,238,246,254,262,300,320,340,360,380,420,428,436,444].map(x=>`<line x1="${x}" y1="160" x2="${x}" y2="200"/>`).join('')}</g>
<line x1="440" y1="180" x2="495" y2="180" stroke="currentColor" stroke-width="3"/><path d="M490 174 L500 180 L490 186z" fill="currentColor"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="currentColor"><text x="30" y="122">transverse: particles move up and down</text><text x="166" y="54" fill="#ff5a36">particle</text><text x="30" y="228">longitudinal: compressions and rarefactions</text><text x="26" y="152" font-size="12">compression</text><text x="120" y="152" font-size="12">rarefaction</text></g></svg>`,
cap:"In both kinds, the wave moves to the right, but each bit of the medium only moves a little and comes back.",
anim:"wave",
hist:R`<b>Christiaan Huygens</b> treated light as a wave in <b>1678</b>, and <b>Isaac Newton</b> calculated the speed of sound as a pressure wave in the <i>Principia</i> (<b>1687</b>), one of the first wave calculations ever made.`,
short:[{q:"What travels in a wave: the material or the energy?",a:"The energy and the pattern. The material only oscillates around its resting position."},{q:"Is sound in air transverse or longitudinal?",a:"Longitudinal: the air molecules move back and forth along the direction the sound travels."}],
mcq:[{q:"In a transverse wave, particles move…",o:["along the wave direction","perpendicular to it","in circles only","not at all"],a:1,s:"Transverse means at right angles to the travel direction."},{q:"Sound waves in air are…",o:["transverse","longitudinal","electromagnetic","not waves"],a:1,s:"Air is squeezed and stretched along the direction of travel."},{q:"A wave carries…",o:["matter from place to place","energy from place to place","neither","only mass"],a:1,s:"Energy travels; matter stays (on average) where it is."}]},

{title:"Periodic waves",
notes:R`<p>If the source shakes in simple harmonic motion, it makes a <b>periodic wave</b>, a repeating pattern of crests and troughs.</p>
<ul><li><b>Wavelength</b> \(\lambda\): the distance from one crest to the next (m).</li><li><b>Period</b> \(T\) and <b>frequency</b> \(f = 1/T\): set by the source.</li><li><b>Amplitude</b> \(A\): the largest displacement from rest.</li><li><b>Wave speed</b> \(v\): how fast the pattern moves. It is set by the <b>medium</b>, not the source.</li></ul>`,
keys:[{t:"Wave speed",f:R`v = \lambda f = \frac{\lambda}{T}`}],
deriv:[{h:"Deriving v = λf",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="A wave at time zero and the same wave one period later, shifted right by exactly one wavelength">
<rect width="520" height="200" rx="14" fill="var(--soft)"/>
<line x1="20" y1="100" x2="500" y2="100" stroke="currentColor" opacity=".35"/>
<path d="M20 100 Q60 40 100 100 T180 100 T260 100 T340 100 T420 100 T500 100" fill="none" stroke="#2448d8" stroke-width="3" opacity=".45"/>
<path d="M20 100 Q60 160 100 100 T180 100 T260 100" fill="none" stroke="#ff5a36" stroke-width="0" />
<circle cx="60" cy="70" r="6" fill="#2448d8"/><circle cx="220" cy="70" r="6" fill="#ff5a36"/>
<line x1="60" y1="40" x2="220" y2="40" stroke="currentColor" stroke-width="2"/><path d="M214 34 L224 40 L214 46z" fill="currentColor"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="100" y="30" fill="currentColor">moves one wavelength λ</text><text x="30" y="150" fill="#2448d8">crest at t = 0</text><text x="190" y="150" fill="#ff5a36">same crest at t = T</text></g></svg>`,
cap:"In one period, every crest moves forward to where the next crest was: one full wavelength.",
given:[R`Speed is distance divided by time.`,R`The period \(T\) is the time for one full oscillation of any point.`,R`Frequency is \(f = 1/T\).`],
s:[R`<b>Follow one crest.</b> Watch a single crest of the wave as time passes (blue dot in the figure).`,R`<b>How far does it go in one period?</b> After one period \(T\), every point of the medium has made one full oscillation and the pattern looks exactly the same again. So the crest has moved forward to where the <b>next</b> crest was: a distance of exactly one wavelength \(\lambda\).`,R`<b>Divide distance by time.</b>\[v = \frac{\text{distance}}{\text{time}} = \frac{\lambda}{T}\]`,R`<b>Use frequency instead of period.</b> Since \(f = 1/T\), dividing by \(T\) is the same as multiplying by \(f\):\[v = \lambda f\]`],
result:R`v = \lambda f`,rnote:"For a given medium v is fixed, so a higher frequency means a shorter wavelength."}],
hist:R`The idea that wave speed is set by the medium was shown experimentally for sound by <b>Marin Mersenne</b> (1636), who timed echoes and cannon flashes, and measured about 450 m/s (the modern value is 343 m/s).`,
worked:[{q:"A sound wave in air (v = 343 m/s) has frequency 440 Hz. Find its wavelength.",s:[R`\(\lambda = v/f = 343/440 = 0.78\ \text{m}\).`]}],
short:[{q:"What sets the speed of a wave: the source or the medium?",a:"The medium. The source sets the frequency."},{q:"If frequency doubles in the same medium, what happens to wavelength?",a:"It halves, because v = λf stays the same."}],
mcq:[{q:"A wave with λ = 2 m and f = 5 Hz moves at…",o:["0.4 m/s","2.5 m/s","7 m/s","10 m/s"],a:3,s:"v = λf = 10 m/s."},{q:"The distance between two neighbouring crests is the…",o:["amplitude","period","wavelength","frequency"],a:2,s:"That is λ."},{q:"A wave of period 0.25 s has frequency…",o:["0.25 Hz","2.5 Hz","4 Hz","25 Hz"],a:2,s:"f = 1/T = 4 Hz."}]},

{title:"The wave function",
notes:R`<p>To describe a wave completely we need the displacement \(y\) of <b>every point</b> \(x\) at <b>every time</b> \(t\). This is the <b>wave function</b> \(y(x,t)\). For a sinusoidal wave moving in the +x direction:</p>
\[y(x,t) = A\cos(kx - \omega t)\]
<p>with <b>wave number</b> \(k = 2\pi/\lambda\) and angular frequency \(\omega = 2\pi f\). For a wave moving in −x, the minus sign becomes a plus: \(\cos(kx + \omega t)\).</p>`,
keys:[{t:"Sinusoidal wave moving in +x",f:R`y(x,t) = A\cos(kx - \omega t), \qquad k = \frac{2\pi}{\lambda}, \quad \omega = 2\pi f, \quad v = \frac{\omega}{k}`}],
deriv:[{h:"Building the wave function",
given:[R`At \(x = 0\) the source moves in SHM: \(y(0,t) = A\cos\omega t\) (Chapter 14).`,R`The wave travels in +x at speed \(v\).`],
s:[R`<b>Delay for a point farther along.</b> A point at position \(x\) does exactly what the source did, but later, because the wave takes time \(x/v\) to get there.`,R`<b>Write that delay into the motion.</b> Replace \(t\) by \(t - x/v\):\[y(x,t) = A\cos\!\left[\omega\left(t - \frac{x}{v}\right)\right]\]`,R`<b>Expand the bracket.</b> \(\omega(t - x/v) = \omega t - \dfrac{\omega}{v}x\).`,R`<b>Simplify \(\omega/v\).</b> Using \(\omega = 2\pi f\) and \(v = \lambda f\): \(\dfrac{\omega}{v} = \dfrac{2\pi f}{\lambda f} = \dfrac{2\pi}{\lambda} = k\).`,R`<b>Put it together.</b> \(y = A\cos(\omega t - kx)\). Because cosine is symmetric (\(\cos(-a) = \cos a\)), this is the same as\[y(x,t) = A\cos(kx - \omega t)\]`],
result:R`y(x,t) = A\cos(kx - \omega t)`,rnote:"Set t fixed to get a snapshot of the wave's shape; set x fixed to get the SHM of one point."}],
hist:R`<b>Jean le Rond d'Alembert</b> (1717–1783) wrote down the wave equation for a vibrating string in <b>1747</b> and showed its solutions are shapes that move without changing, exactly what \(y(x - vt)\) describes.`,
worked:[{q:R`A wave is \(y = 0.020\cos(3.0x - 12t)\) (SI units). Find A, λ, f and v.`,s:[R`\(A = 0.020\ \text{m}\).`,R`\(\lambda = 2\pi/k = 2\pi/3.0 = 2.09\ \text{m}\).`,R`\(f = \omega/2\pi = 12/2\pi = 1.91\ \text{Hz}\).`,R`\(v = \omega/k = 12/3.0 = 4.0\ \text{m/s}\), moving in +x.`]}],
short:[{q:"What does the sign inside cos(kx ± ωt) tell you?",a:"The direction: minus means the wave moves toward +x, plus means toward −x."},{q:"What is the wave number k?",a:"k = 2π/λ, the number of radians of phase per metre."}],
mcq:[{q:"For y = A cos(4x − 8t), the wave speed is…",o:["0.5","2","4","32 m/s"],a:1,s:"v = ω/k = 8/4 = 2 m/s."},{q:"y = A cos(kx + ωt) moves toward…",o:["+x","−x","+y","nowhere"],a:1,s:"A plus sign means −x."},{q:"If λ = π m, then k is…",o:["1","2","π","2π rad/m"],a:1,s:"k = 2π/λ = 2 rad/m."}]},

{title:"Wave speed on a string",
notes:R`<p>How fast does a wave run along a stretched string? It depends on two things:</p>
<ul><li>The <b>tension</b> \(F\): a tighter string snaps back faster, so waves go <b>faster</b>.</li><li>The <b>mass per unit length</b> \(\mu\) (kg/m): a heavier string has more inertia, so waves go <b>slower</b>.</li></ul>
\[v = \sqrt{\frac{F}{\mu}}\]
<div class="note">This is how you tune a guitar: tightening a string raises \(F\), so waves move faster and the note goes up. The thick bass strings have large \(\mu\), so they play low notes.</div>`,
keys:[{t:"Wave speed on a string",f:R`v = \sqrt{\frac{F}{\mu}}`}],
deriv:[{h:"Deriving v = √(F/μ) from a moving pulse",
fig:R`<svg viewBox="0 0 520 250" role="img" aria-label="A small curved piece of string at the top of a pulse, seen in the frame moving with the pulse; tension pulls along the string at both ends, angled slightly downward, giving a net downward force toward the centre of curvature">
<rect width="520" height="250" rx="14" fill="var(--soft)"/>
<defs><marker id="wv1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker></defs>
<path d="M150 110 A200 200 0 0 1 370 110" fill="none" stroke="#2448d8" stroke-width="6"/>
<circle cx="260" cy="250" r="4" fill="currentColor"/>
<line x1="260" y1="246" x2="260" y2="62" stroke="currentColor" stroke-dasharray="5 5" opacity=".5"/>
<line x1="260" y1="246" x2="150" y2="110" stroke="currentColor" stroke-dasharray="5 5" opacity=".5"/><line x1="260" y1="246" x2="370" y2="110" stroke="currentColor" stroke-dasharray="5 5" opacity=".5"/>
<g stroke="#ff5a36" stroke-width="4"><line x1="150" y1="110" x2="80" y2="166" marker-end="url(#wv1)"/><line x1="370" y1="110" x2="440" y2="166" marker-end="url(#wv1)"/></g>
<line x1="400" y1="48" x2="340" y2="48" stroke="#0f9d8a" stroke-width="4"/><path d="M344 42 L334 48 L344 54z" fill="#0f9d8a"/>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700"><text x="60" y="186" fill="#ff5a36">F</text><text x="448" y="186" fill="#ff5a36">F</text><text x="240" y="54" fill="#2448d8">Δs</text><text x="268" y="200" fill="currentColor">R</text><text x="210" y="150" fill="currentColor">θ</text><text x="320" y="30" fill="#0f9d8a">string flows past at v</text></g></svg>`,
cap:"Ride along with the pulse: the string flows through the curved top at speed v, like an object moving in a circle of radius R.",
given:[R`A string with tension \(F\) and mass per length \(\mu\) carries a pulse moving at speed \(v\).`,R`Newton's second law and the centripetal acceleration \(v^2/R\) (Chapters 3 and 5).`,R`For a small angle, \(\sin\theta \approx \theta\).`],
s:[R`<b>Ride along with the pulse.</b> Move with the pulse at speed \(v\). In this frame the pulse stands still and the string <b>flows through it</b> at speed \(v\), to the left.`,R`<b>Zoom in on the top of the pulse.</b> A tiny piece of string of length \(\Delta s\) at the top follows a small arc of a circle of radius \(R\) (figure). Its mass is \(\Delta m = \mu\,\Delta s\).`,R`<b>Find the force toward the centre.</b> The tension \(F\) pulls along the string at each end. Each end tilts down by a small angle \(\theta\), so each gives a downward part \(F\sin\theta\approx F\theta\). Total: \(2F\theta\). The sideways parts cancel.`,R`<b>Connect \(\theta\) to the arc.</b> The arc spans angle \(2\theta\) at the centre, so \(\Delta s = R(2\theta)\), giving \(2\theta = \Delta s/R\). The net inward force is\[F_{\text{net}} = F\cdot\frac{\Delta s}{R}\]`,R`<b>Apply Newton's second law for circular motion.</b> The piece moves at speed \(v\) on a circle of radius \(R\), so \(F_{\text{net}} = \Delta m\,\dfrac{v^2}{R}\):\[F\frac{\Delta s}{R} = (\mu\,\Delta s)\frac{v^2}{R}\]`,R`<b>Cancel.</b> \(\Delta s\) and \(R\) appear on both sides. They cancel, leaving \(F = \mu v^2\).`,R`<b>Solve for \(v\).</b>\[v^2 = \frac{F}{\mu} \quad\Rightarrow\quad v = \sqrt{\frac{F}{\mu}}\]`],
result:R`v = \sqrt{\frac{F}{\mu}}`,rnote:"The pulse's size and shape cancelled out: every small wave on the string travels at the same speed."}],
hist:R`<b>Marin Mersenne</b> found the rules for vibrating strings by experiment in <b>1636</b> (frequency ∝ √tension). The formula was derived from Newton's laws by <b>Brook Taylor</b> in <b>1713</b>.`,
worked:[{q:"A guitar string has μ = 0.0050 kg/m and tension 80 N. How fast do waves travel on it?",s:[R`\(v = \sqrt{80/0.0050} = \sqrt{16\,000} = 126\ \text{m/s}\).`]}],
short:[{q:"How does tightening a string change the wave speed?",a:"It increases it, since v = √(F/μ) grows with tension."},{q:"Why do thicker strings play lower notes?",a:"They have larger μ, so waves move slower and, for the same length, the frequency is lower."}],
mcq:[{q:"To double the wave speed on a string, the tension must be…",o:["doubled","halved","quadrupled","unchanged"],a:2,s:"v ∝ √F."},{q:"A string with F = 100 N and μ = 0.01 kg/m has wave speed…",o:["10","100","1000","10 000 m/s"],a:1,s:"√(100/0.01) = √10 000 = 100 m/s."},{q:"A heavier string at the same tension carries waves…",o:["faster","slower","at the same speed","not at all"],a:1,s:"Larger μ means smaller v."}]},

{title:"Energy carried by waves",
notes:R`<p>A wave carries energy without carrying matter. On a string, each bit has kinetic energy (moving) and elastic energy (stretched). The <b>average power</b> a sinusoidal wave delivers along a string is:</p>
\[P_{\text{av}} = \tfrac12\sqrt{\mu F}\,\omega^2A^2\]
<p>Two features matter most: power grows with the <b>square of the amplitude</b> and the <b>square of the frequency</b>.</p>
<p>For waves spreading out in 3D (sound from a speaker, light from a bulb), the power spreads over a bigger and bigger sphere, so the <b>intensity</b> (power per area) falls as \(1/r^2\).</p>`,
keys:[{t:"Power on a string",f:R`P_{\text{av}} = \tfrac12\sqrt{\mu F}\,\omega^2A^2`},{t:"Intensity from a point source",f:R`I = \frac{P}{4\pi r^2}, \qquad \frac{I_1}{I_2} = \frac{r_2^2}{r_1^2}`}],
deriv:[{h:"Why intensity falls as 1/r²",given:[R`A small source sends out power \(P\) equally in all directions.`,R`Intensity means power per unit area (W/m²).`],s:[R`<b>Draw a sphere around the source.</b> At distance \(r\), all the power \(P\) must pass through a sphere of radius \(r\), whose area is \(4\pi r^2\).`,R`<b>Divide power by area.</b>\[I = \frac{P}{4\pi r^2}\]`,R`<b>Compare two distances.</b> \(I_1 = P/4\pi r_1^2\) and \(I_2 = P/4\pi r_2^2\). Divide them: \(P\) and \(4\pi\) cancel, giving \(\dfrac{I_1}{I_2} = \dfrac{r_2^2}{r_1^2}\).`],result:R`I = \frac{P}{4\pi r^2}`,rnote:"Twice as far away means one quarter of the intensity."}],
hist:R`The inverse-square law for light was stated by <b>Johannes Kepler</b> in <b>1604</b>, long before anyone knew light was a wave.`,
worked:[{q:"A speaker gives 1.0 × 10⁻³ W/m² at 2.0 m. What is the intensity at 8.0 m?",s:[R`\(I_2 = I_1\dfrac{r_1^2}{r_2^2} = (1.0\times10^{-3})\dfrac{4}{64} = 6.3\times10^{-5}\ \text{W/m}^2\).`]}],
short:[{q:"If a wave's amplitude doubles, how does its power change?",a:"It becomes four times larger (P ∝ A²)."},{q:"Why is a sound quieter farther away?",a:"Its power spreads over a larger area (4πr²), so less reaches each square metre."}],
mcq:[{q:"Tripling the amplitude multiplies the power by…",o:["3","6","9","27"],a:2,s:"P ∝ A²."},{q:"Moving 3 times farther from a point source makes intensity…",o:["1/3","1/6","1/9","3 times"],a:2,s:"I ∝ 1/r²."},{q:"Intensity is measured in…",o:["W","W/m","W/m²","J"],a:2,s:"Power per area."}]},

{title:"Superposition and interference",
notes:R`<p>When two waves meet, they simply <b>add</b>: the total displacement at any point is the sum of the two waves' displacements. This is the <b>principle of superposition</b>. After passing through each other, each wave carries on unchanged.</p>
<ul><li><b>Constructive interference:</b> crest meets crest. The waves add up to a bigger wave.</li><li><b>Destructive interference:</b> crest meets trough. They cancel, partly or completely.</li></ul>
<div class="note">Noise-cancelling headphones use destructive interference: they play a sound wave that is the exact opposite of the outside noise, so the two cancel in your ear.</div>`,
keys:[{t:"Superposition",f:R`y_{\text{total}}(x,t) = y_1(x,t) + y_2(x,t)`}],
anim:"wave",
hist:R`<b>Thomas Young</b> used superposition to explain interference of light in <b>1801</b>. The principle itself follows from the fact that the wave equation (d'Alembert, <b>1747</b>) is linear.`,
worked:[{q:"Two pulses of height +3 cm and −2 cm overlap at one point. What is the displacement there?",s:[R`\(y = 3 + (-2) = 1\ \text{cm}\), partly destructive interference.`]}],
short:[{q:"Do two waves bounce off each other when they meet?",a:"No. They pass through each other; while overlapping their displacements add, and afterwards each continues unchanged."},{q:"What is needed for complete destructive interference?",a:"Two waves of equal amplitude meeting exactly out of step (crest on trough)."}],
mcq:[{q:"Crest meets crest of equal amplitude A. The result has amplitude…",o:["0","A","2A","A²"],a:2,s:"They add: A + A = 2A."},{q:"Crest meets trough of equal amplitude. The result is…",o:["2A","A","0","A/2"],a:2,s:"Complete cancellation."},{q:"After two pulses pass through each other, they…",o:["are destroyed","merge forever","continue unchanged","reverse"],a:2,s:"Superposition: each continues as before."}]},

{title:"Standing waves and normal modes",
notes:R`<p>When a wave on a string tied at both ends reflects back and forth, the waves going each way interfere. At certain frequencies the result is a <b>standing wave</b>: a pattern that vibrates in place without moving along the string.</p>
<ul><li><b>Nodes</b>: points that never move (including both fixed ends).</li><li><b>Antinodes</b>: points that vibrate the most, halfway between nodes.</li></ul>
<p>Because both ends must be nodes, only certain wavelengths fit on a string of length \(L\): a whole number of half-wavelengths. Each allowed pattern is a <b>normal mode</b>. The lowest is the <b>fundamental</b>; the others are <b>harmonics</b> (whole-number multiples of it).</p>`,
keys:[{t:"Allowed wavelengths and frequencies (string fixed at both ends)",f:R`\lambda_n = \frac{2L}{n}, \qquad f_n = \frac{nv}{2L} = \frac{n}{2L}\sqrt{\frac{F}{\mu}}, \qquad n = 1, 2, 3, \ldots`}],
deriv:[{h:"Which frequencies can a string play?",
fig:R`<svg viewBox="0 0 520 260" role="img" aria-label="First three normal modes of a string fixed at both ends: one, two and three half-wavelengths fit in length L, with nodes marked">
<rect width="520" height="260" rx="14" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="4"><line x1="60" y1="20" x2="60" y2="240"/><line x1="460" y1="20" x2="460" y2="240"/></g>
<g fill="none" stroke-width="3.5"><path d="M60 50 Q260 -10 460 50" stroke="#2448d8"/><path d="M60 50 Q260 110 460 50" stroke="#2448d8" opacity=".35"/>
<path d="M60 130 Q160 90 260 130 T460 130" stroke="#0f9d8a"/><path d="M60 130 Q160 170 260 130 T460 130" stroke="#0f9d8a" opacity=".35"/>
<path d="M60 210 Q127 175 193 210 T327 210 T460 210" stroke="#ff5a36"/><path d="M60 210 Q127 245 193 210 T327 210 T460 210" stroke="#ff5a36" opacity=".35"/></g>
<g fill="currentColor"><circle cx="260" cy="130" r="5"/><circle cx="193" cy="210" r="5"/><circle cx="327" cy="210" r="5"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="470" y="55" fill="#2448d8">n = 1: L = λ/2</text><text x="470" y="135" fill="#0f9d8a">n = 2: L = λ</text><text x="470" y="215" fill="#ff5a36">n = 3</text><text x="230" y="158" fill="currentColor" font-size="12">node</text></g></svg>`,
cap:"Only patterns with nodes at both ends survive: 1, 2, 3, … half-wavelengths across the string.",
given:[R`The string has length \(L\) and is fixed at both ends, so both ends must be nodes.`,R`Neighbouring nodes are half a wavelength apart, \(\lambda/2\).`,R`\(v = \lambda f\) and \(v = \sqrt{F/\mu}\) (earlier topics).`],
s:[R`<b>Fit half-wavelengths on the string.</b> Since the ends are nodes and nodes are \(\lambda/2\) apart, the length must hold a whole number \(n\) of half-wavelengths:\[L = n\frac{\lambda}{2}, \quad n = 1, 2, 3, \ldots\]`,R`<b>Solve for the allowed wavelengths.</b>\[\lambda_n = \frac{2L}{n}\]`,R`<b>Turn wavelength into frequency.</b> From \(v = \lambda f\), \(f = v/\lambda\). Substitute \(\lambda_n\):\[f_n = \frac{v}{2L/n} = \frac{nv}{2L}\]`,R`<b>Put in the wave speed.</b> With \(v = \sqrt{F/\mu}\):\[f_n = \frac{n}{2L}\sqrt{\frac{F}{\mu}}\]`,R`<b>The fundamental.</b> \(n = 1\) gives the lowest frequency \(f_1 = \dfrac{1}{2L}\sqrt{\dfrac{F}{\mu}}\). Every other mode is a whole-number multiple: \(f_n = nf_1\).`],
result:R`f_n = \frac{n}{2L}\sqrt{\frac{F}{\mu}}, \quad n = 1, 2, 3, \ldots`,rnote:"Shorter, tighter or lighter strings play higher notes. Pressing a guitar string on a fret shortens L and raises the pitch."}],
hist:R`<b>Pythagoras</b> (c. 570–495 BC) found that strings whose lengths are in simple ratios (2:1, 3:2) sound pleasant together. <b>Joseph Sauveur</b> named nodes, antinodes and harmonics around <b>1701</b>.`,
worked:[{q:"A 0.65 m guitar string has wave speed 286 m/s. Find its fundamental frequency and the next two harmonics.",s:[R`\(f_1 = \dfrac{v}{2L} = \dfrac{286}{1.30} = 220\ \text{Hz}\) (the note A).`,R`\(f_2 = 440\ \text{Hz}\), \(f_3 = 660\ \text{Hz}\).`]}],
short:[{q:"What is a node?",a:"A point on a standing wave that stays at rest all the time."},{q:"Why does pressing a guitar string against a fret raise the note?",a:"It shortens the vibrating length L, and f₁ = v/2L increases."}],
mcq:[{q:"Neighbouring nodes are separated by…",o:["λ/4","λ/2","λ","2λ"],a:1,s:"Half a wavelength."},{q:"A string's fundamental is 100 Hz. Its third harmonic is…",o:["33 Hz","103 Hz","300 Hz","900 Hz"],a:2,s:"f₃ = 3f₁."},{q:"For the fundamental mode, the string length equals…",o:["λ/4","λ/2","λ","2λ"],a:1,s:"One half-wavelength fits."}]}
]};
})();
