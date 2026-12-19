/* Physicstos · Chapter 3 · Motion in a Plane and in Space. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[3]={
intro:R`Real motion rarely stays on one line. A basketball arcs toward the hoop, a car rounds a bend, a plane flies through a crosswind. Here we take the ideas of Chapter 2 and give them a direction in two and three dimensions, using the vectors from Chapter 1.`,
topics:[

/* 3.1 */
{title:'Position and velocity vectors',
notes:R`<p>In two or three dimensions, a particle's location is given by its <b>position vector</b> \(\vec r\), an arrow from the origin to the particle:</p>
\[\vec r = x\hat\imath + y\hat\jmath + z\hat k\]
<p>When the particle moves, its <b>displacement</b> is the change in the position vector, \(\Delta\vec r = \vec r_2 - \vec r_1\).</p>
<p>The <b>average velocity</b> is \(\Delta\vec r/\Delta t\), and the <b>instantaneous velocity</b> is the derivative \(d\vec r/dt\). Each component works on its own, exactly like Chapter 2: \(v_x = dx/dt\), \(v_y = dy/dt\), \(v_z = dz/dt\).</p>
<div class="note">The instantaneous velocity always points along the <b>tangent</b> to the path, in the direction of motion. Swing a ball on a string and let go: it flies off along the tangent.</div>`,
keys:[{t:'Position and velocity',f:R`\vec r = x\hat\imath + y\hat\jmath + z\hat k, \qquad \vec v = \frac{d\vec r}{dt} = v_x\hat\imath + v_y\hat\jmath + v_z\hat k`},{t:'Speed and direction in 2D',f:R`v = \sqrt{v_x^2 + v_y^2}, \qquad \tan\alpha = \frac{v_y}{v_x}`}],
fig:R`<svg viewBox="0 0 520 260" role="img" aria-label="Curved path with position vectors r1 and r2 from the origin, displacement delta r between them, and velocity tangent to the path">
<rect width="520" height="260" rx="16" fill="var(--soft)"/>
<defs><marker id="m31a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2448d8"/></marker><marker id="m31b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker><marker id="m31c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0f9d8a"/></marker></defs>
<g stroke="currentColor" stroke-width="1.5" opacity=".5"><line x1="50" y1="220" x2="490" y2="220"/><line x1="50" y1="220" x2="50" y2="20"/></g>
<path d="M120 200 C200 60 330 40 460 110" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 6"/>
<g stroke-width="4"><line x1="50" y1="220" x2="176" y2="103" stroke="#2448d8" marker-end="url(#m31a)"/><line x1="50" y1="220" x2="340" y2="62" stroke="#2448d8" marker-end="url(#m31a)"/>
<line x1="180" y1="100" x2="334" y2="64" stroke="#ff5a36" marker-end="url(#m31b)"/><line x1="340" y1="60" x2="420" y2="70" stroke="#0f9d8a" marker-end="url(#m31c)"/></g>
<g font-family="Inter,sans-serif" font-size="16" font-weight="700"><text x="96" y="150" fill="#2448d8">r₁</text><text x="190" y="170" fill="#2448d8">r₂</text><text x="230" y="70" fill="#ff5a36">Δr</text><text x="390" y="56" fill="#0f9d8a">v (tangent)</text><text x="30" y="236" fill="currentColor">O</text></g></svg>`,
cap:'Displacement Δr joins two positions. The velocity at any instant points along the tangent to the path.',
hist:R`The idea of describing a path by coordinates that change with time goes back to <b>Nicole Oresme</b> (c. 1320–1382), who drew graphs of changing quantities around <b>1350</b>, nearly 300 years before Descartes.`,
worked:[{q:R`A drone moves from \(\vec r_1 = (2.0\hat\imath + 1.0\hat\jmath)\) m to \(\vec r_2 = (8.0\hat\imath + 9.0\hat\jmath)\) m in 2.0 s. Find its average velocity and speed of that average.`,s:[R`\(\Delta\vec r = (8.0-2.0)\hat\imath + (9.0-1.0)\hat\jmath = 6.0\hat\imath + 8.0\hat\jmath\) m.`,R`\(\vec v_{\text{av}} = \Delta\vec r/\Delta t = 3.0\hat\imath + 4.0\hat\jmath\) m/s.`,R`Magnitude: \(\sqrt{3.0^2 + 4.0^2} = 5.0\) m/s, at \(\tan^{-1}(4/3) = 53^\circ\) above +x.`]}],
short:[
 {q:'In which direction does the instantaneous velocity point?',a:'Along the tangent to the path at that point, in the direction the particle is moving.'},
 {q:'Can the x- and y-components of velocity be found separately?',a:'Yes. Each is the derivative of its own coordinate: vₓ = dx/dt and vᵧ = dy/dt.'}],
mcq:[
 {q:'A particle has vₓ = 6 m/s and vᵧ = 8 m/s. Its speed is…',o:['2 m/s','10 m/s','14 m/s','48 m/s'],a:1,s:'√(6² + 8²) = 10 m/s.'},
 {q:R`If \(\vec r = 3t\hat\imath + t^2\hat\jmath\), the velocity at t = 2 s is…`,o:['3î + 4ĵ','3î + 2ĵ','6î + 4ĵ','3î + 8ĵ'],a:0,s:'v = dr/dt = 3î + 2tĵ. At t = 2: 3î + 4ĵ.'},
 {q:'A stone whirled on a string is released. It flies…',o:['straight outward from the centre','along the tangent to the circle','in a spiral','straight toward the centre'],a:1,s:'At release it keeps the velocity it had, which points along the tangent.'}]},

/* 3.2 */
{title:'The acceleration vector',
notes:R`<p><b>Acceleration</b> is the rate of change of the velocity <i>vector</i>. Velocity can change in two ways: its <b>size</b> (speeding up or slowing down) and its <b>direction</b> (turning). Either one means there is acceleration.</p>
\[\vec a = \frac{d\vec v}{dt} = a_x\hat\imath + a_y\hat\jmath + a_z\hat k\]
<p>It helps to split \(\vec a\) into two parts relative to the path:</p>
<ul><li>The <b>parallel</b> part (along \(\vec v\)) changes the <b>speed</b>.</li><li>The <b>perpendicular</b> part changes the <b>direction</b>, and always points toward the inside of the curve.</li></ul>
<div class="note">A car going round a bend at a steady 50 km/h <b>is accelerating</b>, because its direction is changing. Constant speed does not mean zero acceleration.</div>`,
keys:[{t:'Acceleration vector',f:R`\vec a = \frac{d\vec v}{dt} = \frac{d^2\vec r}{dt^2}`},{t:'Components',f:R`a_x = \frac{dv_x}{dt}, \quad a_y = \frac{dv_y}{dt}, \quad a_z = \frac{dv_z}{dt}`}],
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Curved path with velocity along the tangent and acceleration split into a parallel part along the velocity and a perpendicular part toward the inside of the curve">
<rect width="520" height="230" rx="16" fill="var(--soft)"/>
<defs><marker id="m32a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0f9d8a"/></marker><marker id="m32b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker><marker id="m32c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#7b2ff2"/></marker></defs>
<path d="M60 200 Q260 -20 460 200" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 6"/>
<circle cx="260" cy="90" r="8" fill="#2448d8"/>
<g stroke-width="4"><line x1="260" y1="90" x2="380" y2="90" stroke="#0f9d8a" marker-end="url(#m32a)"/><line x1="260" y1="90" x2="330" y2="170" stroke="#ff5a36" marker-end="url(#m32b)"/>
<line x1="260" y1="90" x2="328" y2="90" stroke="#7b2ff2" stroke-dasharray="5 4" marker-end="url(#m32c)" opacity=".85"/><line x1="260" y1="90" x2="260" y2="168" stroke="#7b2ff2" stroke-dasharray="5 4" marker-end="url(#m32c)" opacity=".85"/></g>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700"><text x="386" y="95" fill="#0f9d8a">v</text><text x="336" y="182" fill="#ff5a36">a</text><text x="168" y="150" fill="#7b2ff2">a⊥ turns</text><text x="290" y="78" fill="#7b2ff2">a∥ speeds up</text></g></svg>`,
cap:'The part of a along v changes the speed; the part across v bends the path.',
hist:R`<b>Christiaan Huygens</b> (1629–1695) was the first to work out the acceleration needed to keep something moving in a circle, in <i>De Vi Centrifuga</i> (written <b>1659</b>, published 1703).`,
worked:[{q:R`A particle's velocity is \(\vec v = (2t)\hat\imath + 5\hat\jmath\) m/s. Find its acceleration.`,s:[R`\(a_x = \frac{d}{dt}(2t) = 2\ \text{m/s}^2\), \(a_y = \frac{d}{dt}(5) = 0\).`,R`\(\vec a = 2\hat\imath\ \text{m/s}^2\), constant, pointing along +x.`]}],
short:[
 {q:'Can an object have constant speed but non-zero acceleration?',a:'Yes. If its direction changes, as in circular motion, its velocity vector changes, so it is accelerating.'},
 {q:'Which part of the acceleration changes the direction of motion?',a:'The part perpendicular to the velocity. It always points toward the inside of the curve.'}],
mcq:[
 {q:'A car drives round a circular track at a constant 20 m/s. Its acceleration is…',o:['zero','constant in direction','not zero, pointing toward the centre','pointing along the velocity'],a:2,s:'Its direction keeps changing, so it accelerates. For steady speed in a circle, the acceleration points to the centre.'},
 {q:'If the acceleration is always parallel to the velocity, the path is…',o:['a circle','a straight line','a parabola','a spiral'],a:1,s:'No sideways acceleration means the direction never changes, so the path is straight.'},
 {q:R`If \(\vec v = 3t^2\hat\imath\), then at t = 1 s, \(\vec a\) is…`,o:['3î','6î','9î','0'],a:1,s:'a = dv/dt = 6tî. At t = 1 s, a = 6î m/s².'}]},

/* 3.3 */
{title:'Projectile motion',
notes:R`<p>A <b>projectile</b> is any object that is launched and then moves only under gravity: a thrown ball, a kicked football, water from a hose. If we ignore air resistance, projectile motion has one beautiful secret:</p>
<div class="note"><b>The horizontal and vertical motions are independent.</b> Horizontally there is no force, so the velocity is constant. Vertically, gravity gives a constant downward acceleration \(g\), just like free fall.</div>
<p>Launch at speed \(v_0\) and angle \(\alpha_0\) above the horizontal. The starting components are \(v_{0x} = v_0\cos\alpha_0\) and \(v_{0y} = v_0\sin\alpha_0\). From there, x and y each follow the simple rules from Chapter 2.</p>
<p>The path is always a <b>parabola</b>. On level ground the <b>range</b> is largest at a 45° launch, and angles that add to 90° (like 30° and 60°) give the same range.</p>`,
keys:[{t:'Horizontal (no acceleration)',f:R`x = (v_0\cos\alpha_0)\,t, \qquad v_x = v_0\cos\alpha_0`},{t:'Vertical (acceleration −g)',f:R`y = (v_0\sin\alpha_0)\,t - \tfrac12gt^2, \qquad v_y = v_0\sin\alpha_0 - gt`},{t:'Level ground',f:R`h_{\max} = \frac{v_0^2\sin^2\alpha_0}{2g}, \qquad R = \frac{v_0^2\sin2\alpha_0}{g}`}],
deriv:[
 {h:'The path is a parabola',s:[R`From the horizontal equation, \(t = \dfrac{x}{v_0\cos\alpha_0}\).`,R`Put this into the vertical equation: \[y = (\tan\alpha_0)\,x - \frac{g}{2v_0^2\cos^2\alpha_0}\,x^2\]`,R`This has the form \(y = bx - cx^2\), which is a parabola.`]},
 {h:'Range on level ground',s:[R`The projectile lands when \(y = 0\) again: \(0 = t\,(v_0\sin\alpha_0 - \tfrac12gt)\).`,R`Ignoring \(t = 0\) (the launch), the flight time is \(T = \dfrac{2v_0\sin\alpha_0}{g}\).`,R`Range \(= v_x T = (v_0\cos\alpha_0)\dfrac{2v_0\sin\alpha_0}{g}\). Using \(2\sin\alpha\cos\alpha = \sin2\alpha\): \[R = \frac{v_0^2\sin2\alpha_0}{g}\]`,R`\(\sin2\alpha_0\) is largest (= 1) when \(2\alpha_0 = 90^\circ\), so the best angle is \(45^\circ\).`]},
 {h:'Maximum height',s:[R`At the top, \(v_y = 0\). Using \(v_y^2 = v_{0y}^2 - 2gy\): \(0 = v_0^2\sin^2\alpha_0 - 2g\,h_{\max}\).`,R`So \[h_{\max} = \frac{v_0^2\sin^2\alpha_0}{2g}\]`]}],
anim:'projectile',
hist:R`<b>Galileo Galilei</b> showed in <i>Two New Sciences</i> (<b>1638</b>) that a projectile's path is a parabola by treating the horizontal and vertical motions separately. Before him, people believed a cannonball flew straight, then dropped.`,
worked:[
 {q:'A ball is kicked at 20.0 m/s at 30.0° above level ground. Find its time of flight, range and maximum height.',s:[R`\(v_{0x} = 20.0\cos30^\circ = 17.3\) m/s, \(v_{0y} = 20.0\sin30^\circ = 10.0\) m/s.`,R`Time of flight: \(T = 2(10.0)/9.80 = 2.04\) s.`,R`Range: \(R = 17.3 \times 2.04 = 35.3\) m.`,R`Max height: \(h = (10.0)^2/(2\times9.80) = 5.10\) m.`]},
 {q:'A stone is thrown horizontally at 15 m/s from a 20 m high cliff. How far from the base does it land?',s:[R`Vertical: it starts with \(v_{0y} = 0\), so \(20 = \tfrac12(9.80)t^2\), giving \(t = 2.02\) s.`,R`Horizontal: \(x = 15 \times 2.02 = 30\) m from the base.`]}],
short:[
 {q:"At the highest point of a projectile's path, what is its velocity and acceleration?",a:'The vertical velocity is zero, but the horizontal velocity is still v₀ cos α₀. The acceleration is still g downward.'},
 {q:'A bullet is fired horizontally and another is dropped from the same height at the same time. Which lands first?',a:'They land together (ignoring air). Horizontal motion does not affect vertical motion.'}],
mcq:[
 {q:'On level ground, which launch angle gives the greatest range?',o:['30°','45°','60°','90°'],a:1,s:'R ∝ sin 2α, which is largest at 2α = 90°, so α = 45°.'},
 {q:'During flight (no air), the horizontal velocity of a projectile…',o:['increases','decreases','stays constant','becomes zero at the top'],a:2,s:'There is no horizontal force, so vₓ never changes.'},
 {q:'Launches at 25° and at 65° with the same speed on level ground give…',o:['the same range','the same max height','the same flight time','nothing in common'],a:0,s:'sin(50°) = sin(130°), so the ranges match. The 65° shot goes higher and stays up longer.'},
 {q:'A ball is thrown horizontally at 10 m/s from 5 m high. It is in the air for about…',o:['0.5 s','1.0 s','2.0 s','5.0 s'],a:1,s:'5 = ½(9.8)t² gives t ≈ 1.0 s. The 10 m/s does not matter for the time.'}]},

/* 3.4 */
{title:'Uniform circular motion',
notes:R`<p>When something moves in a circle at <b>constant speed</b>, we call it <b>uniform circular motion</b>. Examples: a point on a spinning fan blade, a satellite in a circular orbit, a car on a round track at steady speed.</p>
<p>The speed is constant but the direction keeps changing, so there is an acceleration. It always points to the <b>centre</b> of the circle. We call it <b>centripetal acceleration</b> ("centre-seeking").</p>
<p>The time for one full circle is the <b>period</b> \(T\). In one period the object travels the circumference \(2\pi R\), so \(v = 2\pi R/T\).</p>
<div class="note">The faster you go, or the tighter the turn, the bigger the acceleration. Doubling the speed makes it <b>four times</b> larger, because it depends on \(v^2\).</div>`,
keys:[{t:'Centripetal acceleration',f:R`a_{\text{rad}} = \frac{v^2}{R} = \frac{4\pi^2R}{T^2}`},{t:'Speed and period',f:R`v = \frac{2\pi R}{T}`}],
deriv:[{h:'Why the acceleration is v²/R',s:[R`In a short time \(\Delta t\), the object moves an arc of length \(v\,\Delta t\) and its velocity turns through a small angle \(\Delta\theta = v\,\Delta t/R\).`,R`Both velocity vectors have the same length \(v\). The change \(\Delta\vec v\) joins their tips, and for a small angle its size is \(|\Delta\vec v| \approx v\,\Delta\theta\).`,R`So \(|\Delta\vec v| \approx v\cdot\dfrac{v\,\Delta t}{R}\), and dividing by \(\Delta t\): \[a = \frac{|\Delta\vec v|}{\Delta t} = \frac{v^2}{R}\]`,R`As \(\Delta t \to 0\), \(\Delta\vec v\) points straight at the centre, so the acceleration does too.`]}],
anim:'circular',
hist:R`<b>Christiaan Huygens</b> found the \(v^2/R\) rule around <b>1659</b>. <b>Isaac Newton</b> found it independently and used it to show that the Moon's orbit and a falling apple obey the same law of gravity.`,
worked:[
 {q:'A car rounds a curve of radius 50 m at 15 m/s. Find its centripetal acceleration.',s:[R`\(a = v^2/R = (15)^2/50 = 4.5\ \text{m/s}^2\), toward the centre of the curve.`]},
 {q:R`The Moon orbits Earth at radius \(3.84\times10^8\) m with period 27.3 days. Find its acceleration.`,s:[R`\(T = 27.3 \times 86\,400 = 2.36\times10^6\) s.`,R`\(a = \dfrac{4\pi^2R}{T^2} = \dfrac{4\pi^2(3.84\times10^8)}{(2.36\times10^6)^2} = 2.72\times10^{-3}\ \text{m/s}^2\).`,R`That is about 1/3600 of \(g\). Newton noticed that the Moon is 60 Earth radii away and \(60^2 = 3600\), a key clue to his law of gravity.`]}],
short:[
 {q:'Where does the acceleration point in uniform circular motion?',a:'Toward the centre of the circle, at every moment.'},
 {q:'If you double the speed on the same circle, what happens to the centripetal acceleration?',a:'It becomes four times larger, because a = v²/R.'}],
mcq:[
 {q:'A runner on a circular track of radius 20 m at 5 m/s has acceleration…',o:['0.25 m/s²','1.25 m/s²','4 m/s²','100 m/s²'],a:1,s:'a = v²/R = 25/20 = 1.25 m/s².'},
 {q:'In uniform circular motion, the velocity and acceleration are…',o:['parallel','opposite','perpendicular','both zero'],a:2,s:'Velocity is along the tangent; acceleration points to the centre. They are at 90°.'},
 {q:'Halving the radius at the same speed makes the acceleration…',o:['half','the same','double','four times'],a:2,s:'a = v²/R, so halving R doubles a.'}]},

/* 3.5 */
{title:'Relative velocity',
notes:R`<p>Velocity always depends on <b>who is watching</b>. A passenger walking forward at 1 m/s on a train moving at 20 m/s is moving at 21 m/s relative to the ground. Each observer has their own <b>frame of reference</b>.</p>
<p>We write \(\vec v_{P/A}\) for "the velocity of P relative to A". The rule for combining them is a simple vector sum:</p>
\[\vec v_{P/A} = \vec v_{P/B} + \vec v_{B/A}\]
<p>A handy check: the inner letters (B and B) match and "cancel", leaving P/A.</p>
<div class="note">Swapping the order flips the sign: \(\vec v_{A/B} = -\vec v_{B/A}\). If the train moves east relative to you, you move west relative to the train.</div>`,
keys:[{t:'Relative velocity',f:R`\vec v_{P/A} = \vec v_{P/B} + \vec v_{B/A}, \qquad \vec v_{A/B} = -\vec v_{B/A}`}],
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="A boat heading straight across a river while the current carries it downstream; the ground velocity is the diagonal sum">
<rect width="520" height="240" rx="16" fill="var(--soft)"/>
<defs><marker id="m35a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2448d8"/></marker><marker id="m35b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0f9d8a"/></marker><marker id="m35c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker></defs>
<rect x="20" y="40" width="480" height="160" fill="#2448d8" opacity=".1"/>
<line x1="20" y1="40" x2="500" y2="40" stroke="#0f9d8a" stroke-width="4"/><line x1="20" y1="200" x2="500" y2="200" stroke="#0f9d8a" stroke-width="4"/>
<g stroke-width="4"><line x1="120" y1="190" x2="120" y2="60" stroke="#2448d8" marker-end="url(#m35a)"/><line x1="120" y1="190" x2="250" y2="190" stroke="#0f9d8a" marker-end="url(#m35b)"/><line x1="120" y1="190" x2="245" y2="62" stroke="#ff5a36" marker-end="url(#m35c)"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="30" y="120" fill="#2448d8">boat / water</text><text x="190" y="225" fill="#0f9d8a">water / ground</text><text x="250" y="110" fill="#ff5a36">boat / ground</text><text x="330" y="30" fill="currentColor">far bank</text></g></svg>`,
cap:'The boat points straight across, but the current drags it downstream. Its real path is the diagonal sum.',
hist:R`<b>Galileo Galilei</b> argued in his <i>Dialogue</i> (<b>1632</b>) that a person in a smoothly moving ship's cabin cannot tell they are moving. This "Galilean relativity" was the seed of Einstein's relativity (Chapter 37).`,
worked:[{q:"A boat heads straight across a river at 4.0 m/s relative to the water. The current flows at 3.0 m/s. Find the boat's velocity relative to the ground.",s:[R`The two velocities are perpendicular: \(v = \sqrt{4.0^2 + 3.0^2} = 5.0\) m/s.`,R`Direction: \(\tan^{-1}(3.0/4.0) = 37^\circ\) downstream from straight across.`]},
 {q:"Car A drives east at 25 m/s; car B drives west at 20 m/s. What is A's velocity relative to B?",s:[R`Take east as +: \(v_{A/G} = +25\), \(v_{B/G} = -20\), so \(v_{G/B} = +20\).`,R`\(v_{A/B} = v_{A/G} + v_{G/B} = 25 + 20 = +45\) m/s. To B, car A rushes toward it at 45 m/s.`]}],
short:[
 {q:'You walk at 1.5 m/s toward the back of a train moving forward at 30 m/s. What is your velocity relative to the ground?',a:'28.5 m/s forward (30 − 1.5).'},
 {q:'Why does rain that falls straight down seem to fall at a slant when you run?',a:'Relative to you, the rain has an extra horizontal velocity opposite to your motion, so its velocity relative to you is tilted.'}],
mcq:[
 {q:R`If \(v_{A/B} = 5\) m/s east, then \(v_{B/A}\) is…`,o:['5 m/s east','5 m/s west','0','10 m/s west'],a:1,s:'Swapping the order flips the direction.'},
 {q:'A plane flies north at 200 m/s relative to the air, in a wind blowing east at 50 m/s. Its ground speed is about…',o:['150 m/s','200 m/s','206 m/s','250 m/s'],a:2,s:'√(200² + 50²) ≈ 206 m/s.'},
 {q:'Two cars move the same way at 60 km/h and 70 km/h. Their relative speed is…',o:['10 km/h','65 km/h','130 km/h','0'],a:0,s:'70 − 60 = 10 km/h.'}]}
]};
})();
