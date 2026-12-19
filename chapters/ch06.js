/* Physicstos · Chapter 6 · Work and Kinetic Energy. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[6]={
intro:R`Newton's laws work, but sometimes they are hard to use: forces can change along a curvy path. Energy gives us a second, often easier, way to solve the same problems. This chapter introduces the first two energy ideas: work and kinetic energy.`,
topics:[

/* 6.1 */
{title:"Work done by a force",
notes:R`<p>In physics, <b>work</b> has a precise meaning: a force does work on an object when the object <b>moves</b> and the force has a part <b>along</b> the motion.</p>
<p>For a constant force \(\vec F\) and a straight displacement \(\vec s\), the work is the dot product from Chapter 1:</p>
\[W = \vec F\cdot\vec s = Fs\cos\phi\]
<p>where \(\phi\) is the angle between the force and the displacement. Work is a <b>scalar</b>, measured in <b>joules</b>: \(1\ \text{J} = 1\ \text{N\,m}\).</p>
<ul><li>\(\phi < 90^\circ\): <b>positive</b> work (the force helps the motion).</li><li>\(\phi = 90^\circ\): <b>zero</b> work (the force is sideways to the motion).</li><li>\(\phi > 90^\circ\): <b>negative</b> work (the force opposes the motion, like friction).</li></ul>
<div class="note">Holding a heavy bag still for an hour makes you tired, but you do <b>zero work on the bag</b>, because it does not move. (Your muscles burn energy internally, which is a different story.)</div>
<p>When several forces act, the <b>total work</b> is the sum of the work done by each one, which equals the work done by the net force.</p>`,
keys:[{t:"Work by a constant force",f:R`W = \vec F\cdot\vec s = Fs\cos\phi`},{t:"Unit",f:R`1\ \text{J} = 1\ \text{N}\cdot\text{m} = 1\ \text{kg}\cdot\text{m}^2/\text{s}^2`}],
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="A force pulling a box at an angle phi to its displacement; only the part of the force along the motion does work">
<rect width="520" height="200" rx="16" fill="var(--soft)"/>
<defs><marker id="m61a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker><marker id="m61b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2448d8"/></marker><marker id="m61c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0f9d8a"/></marker></defs>
<rect x="0" y="150" width="520" height="50" fill="#0f9d8a" opacity=".18"/>
<rect x="110" y="100" width="70" height="50" rx="6" fill="#2448d8" opacity=".35"/><rect x="330" y="100" width="70" height="50" rx="6" fill="#2448d8"/>
<g stroke-width="4"><line x1="145" y1="175" x2="362" y2="175" stroke="#2448d8" marker-end="url(#m61b)"/><line x1="400" y1="125" x2="480" y2="60" stroke="#ff5a36" marker-end="url(#m61a)"/><line x1="400" y1="125" x2="476" y2="125" stroke="#0f9d8a" stroke-dasharray="5 4" marker-end="url(#m61c)"/></g>
<path d="M440 125 A40 40 0 0 0 432 100" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700"><text x="230" y="194" fill="#2448d8">displacement s</text><text x="486" y="60" fill="#ff5a36">F</text><text x="446" y="146" fill="#0f9d8a">F cos φ</text><text x="444" y="112" fill="currentColor">φ</text></g></svg>`,
cap:"Only the part of the force along the displacement, F cos φ, does work.",
hist:R`<b>Gaspard-Gustave Coriolis</b> (1792–1843) gave "work" its modern meaning in <b>1829</b>, while studying machines and water wheels. The joule is named after <b>James Prescott Joule</b> (1818–1889).`,
worked:[
 {q:"You pull a sled 50 m with a rope at 30° above horizontal, with 80 N of tension. How much work do you do?",s:[R`\(W = Fs\cos\phi = (80)(50)\cos30^\circ = 3460\ \text{J}\approx 3.5\ \text{kJ}\).`]},
 {q:"A 5.0 kg box slides 3.0 m across a floor with μₖ = 0.20. How much work does friction do?",s:[R`\(f_k = \mu_k mg = 0.20(5.0)(9.80) = 9.8\ \text{N}\), opposite to the motion (\(\phi = 180^\circ\)).`,R`\(W = (9.8)(3.0)\cos180^\circ = -29\ \text{J}\). Friction takes energy away.`]}],
short:[
 {q:"Does gravity do work on a satellite in a perfect circular orbit?",a:"No. Gravity points to the centre while the satellite moves along the circle, at 90° to the force, so the work is zero."},
 {q:"When is the work done by a force negative?",a:"When the force has a component opposite to the displacement (angle greater than 90°), such as friction on a sliding box."}],
mcq:[
 {q:"A 20 N force pushes a box 4 m in the same direction. The work done is…",o:["5 J","24 J","80 J","0"],a:2,s:"W = Fs = 20 × 4 = 80 J."},
 {q:"A waiter carries a tray horizontally at constant velocity. The work done by his upward hand force on the tray is…",o:["positive","negative","zero","equal to the tray's weight"],a:2,s:"The force is vertical; the motion is horizontal (φ = 90°), so W = 0."},
 {q:"The unit of work is equivalent to…",o:["N/m","N·m","N·s","kg·m/s"],a:1,s:"1 J = 1 N·m."}]},

/* 6.2 */
{title:"Kinetic energy and the work–energy theorem",
notes:R`<p>A moving object has energy simply because it moves. We call it <b>kinetic energy</b>:</p>
\[K = \tfrac12mv^2\]
<p>Kinetic energy is a scalar, never negative, measured in joules. Notice the \(v^2\): doubling the speed gives <b>four times</b> the kinetic energy.</p>
<p>Work and kinetic energy are tied together by one of the most useful results in mechanics, the <b>work–energy theorem</b>:</p>
<div class="note">The <b>total work</b> done on an object equals the <b>change in its kinetic energy</b>: \(W_{\text{tot}} = K_2 - K_1\). Positive total work speeds it up; negative total work slows it down.</div>`,
keys:[{t:"Kinetic energy",f:R`K = \tfrac12mv^2`},{t:"Work–energy theorem",f:R`W_{\text{tot}} = K_2 - K_1 = \Delta K`}],
deriv:[{h:"Deriving the work–energy theorem",s:[R`Let a constant net force \(F\) act on mass \(m\) along a straight line over distance \(s\). The second law gives \(a = F/m\).`,R`From Chapter 2: \(v_2^2 = v_1^2 + 2as\), so \(as = \tfrac12(v_2^2 - v_1^2)\).`,R`Multiply both sides by \(m\): \(mas = \tfrac12mv_2^2 - \tfrac12mv_1^2\).`,R`But \(ma = F\), and \(Fs\) is the total work: \[W_{\text{tot}} = \tfrac12mv_2^2 - \tfrac12mv_1^2 = K_2 - K_1\]`]}],
hist:R`<b>Gottfried Wilhelm Leibniz</b> argued in <b>1686</b> that \(mv^2\), which he called <i>vis viva</i> ("living force"), is what is conserved in collisions. The factor ½ and the name "kinetic energy" came later, from <b>Coriolis</b> (1829) and <b>William Thomson (Lord Kelvin)</b> (around 1849).`,
worked:[
 {q:"What is the kinetic energy of a 1000 kg car at 20 m/s? At 40 m/s?",s:[R`At 20 m/s: \(K = \tfrac12(1000)(20)^2 = 2.0\times10^5\ \text{J}\).`,R`At 40 m/s: \(K = \tfrac12(1000)(40)^2 = 8.0\times10^5\ \text{J}\). Four times as much, which is why high-speed crashes are so much worse.`]},
 {q:"A 0.15 kg ball is thrown at 30 m/s. How much work did the thrower's hand do?",s:[R`It started at rest, so \(W = \Delta K = \tfrac12(0.15)(30)^2 - 0 = 67.5\ \text{J}\).`]}],
short:[
 {q:"Can kinetic energy ever be negative?",a:"No. Mass is positive and v² is never negative, so K ≥ 0."},
 {q:"If the total work on an object is zero, what can you say about its speed?",a:"Its speed (and kinetic energy) at the end equals its speed at the start."}],
mcq:[
 {q:"A 2.0 kg ball moves at 3.0 m/s. Its kinetic energy is…",o:["3 J","6 J","9 J","18 J"],a:2,s:"K = ½ × 2.0 × 3.0² = 9 J."},
 {q:"If an object's speed triples, its kinetic energy becomes…",o:["3 times","6 times","9 times","27 times"],a:2,s:"K ∝ v², so 3² = 9."},
 {q:"A cart gains 50 J of kinetic energy. The total work done on it was…",o:["−50 J","0","50 J","100 J"],a:2,s:"Work–energy theorem: W_tot = ΔK = 50 J."},
 {q:"Brakes stop a car. The work done by the brakes is…",o:["positive","negative","zero","depends on the mass"],a:1,s:"The car loses kinetic energy, so the brakes did negative work."}]},

/* 6.3 */
{title:"Work by a varying force",
notes:R`<p>Many forces change as an object moves. The best example is a <b>spring</b>: the more you stretch it, the harder it pulls back. For most springs, the force is proportional to the stretch \(x\). This is <b>Hooke's law</b>:</p>
\[F_x = kx\]
<p>(this is the force <i>you</i> apply; the spring pulls back with \(-kx\)). The <b>spring constant</b> \(k\), in N/m, measures stiffness.</p>
<p>When the force changes, we cannot just multiply force × distance. Instead, the work is the <b>area under the force–position graph</b>, which is an integral:</p>
\[W = \int_{x_1}^{x_2} F_x\,dx\]`,
keys:[{t:"Hooke's law",f:R`F_x = kx`},{t:"Work by a varying force",f:R`W = \int_{x_1}^{x_2} F_x\,dx`},{t:"Work to stretch a spring from 0 to X",f:R`W = \tfrac12kX^2`}],
deriv:[{h:"Work to stretch a spring",s:[R`The force needed at stretch \(x\) is \(F_x = kx\), which grows steadily.`,R`Work from \(x = 0\) to \(x = X\): \(W = \displaystyle\int_0^X kx\,dx\).`,R`Integrate: \(W = \left[\tfrac12kx^2\right]_0^X = \tfrac12kX^2\).`,R`Check with the graph: the F–x graph is a straight line through the origin, so the area is a triangle: \(\tfrac12 \times X \times kX = \tfrac12kX^2\). The same answer.`]}],
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Force versus stretch for a spring: a straight line; the triangular area under it is the work done">
<rect width="520" height="240" rx="16" fill="var(--soft)"/>
<polygon points="80,200 380,200 380,60" fill="#ff5a36" opacity=".28"/>
<line x1="80" y1="200" x2="460" y2="200" stroke="currentColor" stroke-width="2"/><line x1="80" y1="200" x2="80" y2="30" stroke="currentColor" stroke-width="2"/>
<line x1="80" y1="200" x2="440" y2="32" stroke="#2448d8" stroke-width="4"/>
<line x1="380" y1="60" x2="380" y2="200" stroke="currentColor" stroke-dasharray="5 5"/>
<g font-family="Inter,sans-serif" font-size="15" fill="currentColor" font-weight="600"><text x="466" y="206">x</text><text x="56" y="34">F</text><text x="372" y="222">X</text><text x="388" y="64">kX</text><text x="250" y="180">W = ½kX²</text><text x="420" y="56" fill="#2448d8">F = kx</text></g></svg>`,
cap:"The work is the area under the F–x line: a triangle with base X and height kX.",
hist:R`<b>Robert Hooke</b> (1635–1703) published his law in <b>1676</b> as a Latin anagram, "ceiiinosssttuv", and revealed the answer in <b>1678</b>: <i>ut tensio, sic vis</i>, "as the extension, so the force".`,
worked:[{q:"A spring with k = 200 N/m is stretched 0.15 m. How much work did that take? How much more to stretch it to 0.30 m?",s:[R`To 0.15 m: \(W = \tfrac12(200)(0.15)^2 = 2.25\ \text{J}\).`,R`To 0.30 m: \(W = \tfrac12(200)(0.30)^2 = 9.0\ \text{J}\).`,R`So the second 0.15 m takes \(9.0 - 2.25 = 6.75\ \text{J}\), three times the first. Each extra centimetre is harder.`]}],
short:[
 {q:"How do you find the work done by a force that changes with position?",a:"Find the area under the force–position graph, i.e. integrate F dx between the start and end positions."},
 {q:"What does a large spring constant k mean?",a:"The spring is stiff: it takes a large force to stretch or compress it a little."}],
mcq:[
 {q:"A spring has k = 400 N/m. The force needed to stretch it 0.05 m is…",o:["2 N","8 N","20 N","8000 N"],a:2,s:"F = kx = 400 × 0.05 = 20 N."},
 {q:"Stretching a spring twice as far takes how much work?",o:["the same","twice as much","four times as much","half as much"],a:2,s:"W = ½kx², so doubling x quadruples W."},
 {q:"On an F–x graph, the work done is…",o:["the slope","the area under the curve","the y-intercept","the maximum force"],a:1,s:"W = ∫F dx, the area under the graph."}]},

/* 6.4 */
{title:"Power",
notes:R`<p>Two people can do the same work, but one does it faster. <b>Power</b> measures how quickly work is done (or energy is transferred):</p>
\[P = \frac{dW}{dt}\]
<p>The SI unit is the <b>watt</b>: \(1\ \text{W} = 1\ \text{J/s}\). An older unit, still used for engines, is the <b>horsepower</b>: 1 hp = 746 W.</p>
<p>For a force pushing an object at velocity \(\vec v\), the power is simply:</p>
\[P = \vec F\cdot\vec v\]
<div class="note">Your electricity bill charges for energy in <b>kilowatt-hours</b>. 1 kWh is 1000 W for one hour = 3.6 million joules. It is a unit of energy, not power.</div>`,
keys:[{t:"Average and instantaneous power",f:R`P_{\text{av}} = \frac{\Delta W}{\Delta t}, \qquad P = \frac{dW}{dt}`},{t:"Power from force and velocity",f:R`P = \vec F\cdot\vec v = Fv\cos\phi`},{t:"Units",f:R`1\ \text{W} = 1\ \text{J/s}, \qquad 1\ \text{hp} = 746\ \text{W}`}],
deriv:[{h:"Why P = Fv",s:[R`In a short time \(dt\), the object moves \(d\vec s = \vec v\,dt\).`,R`The work done in that time is \(dW = \vec F\cdot d\vec s = \vec F\cdot\vec v\,dt\).`,R`Divide by \(dt\): \[P = \frac{dW}{dt} = \vec F\cdot\vec v\]`]}],
hist:R`<b>James Watt</b> (1736–1819) defined the horsepower around <b>1782</b> to sell his improved steam engines, by comparing them to the work of mill horses. The SI unit of power was named after him in <b>1889</b>.`,
worked:[
 {q:"A 60 kg student runs up stairs 4.0 m high in 5.0 s. What is her average power?",s:[R`Work against gravity: \(W = mgh = (60)(9.80)(4.0) = 2352\ \text{J}\).`,R`\(P = W/t = 2352/5.0 = 470\ \text{W}\), about 0.63 hp.`]},
 {q:"A car's engine pushes it with 2000 N at a steady 25 m/s. What power does it deliver?",s:[R`\(P = Fv = (2000)(25) = 5.0\times10^4\ \text{W} = 50\ \text{kW}\), about 67 hp.`]}],
short:[
 {q:"Is a kilowatt-hour a unit of power or of energy?",a:"Energy. Power (kW) multiplied by time (h) gives energy: 1 kWh = 3.6 × 10⁶ J."},
 {q:"Why does a car need more power to go faster at the same driving force?",a:"Because P = Fv. For the same force, higher speed means more work every second."}],
mcq:[
 {q:"A motor does 3000 J of work in 10 s. Its power is…",o:["30 W","300 W","3000 W","30 000 W"],a:1,s:"P = 3000/10 = 300 W."},
 {q:"1 horsepower is about…",o:["100 W","500 W","746 W","1000 W"],a:2,s:"1 hp = 746 W."},
 {q:"A 100 W bulb left on for 10 hours uses…",o:["0.1 kWh","1 kWh","10 kWh","1000 kWh"],a:1,s:"0.1 kW × 10 h = 1 kWh."}]}
]};
})();
