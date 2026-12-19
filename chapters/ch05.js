/* Physicstos · Chapter 5 · Using Newton's Laws. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[5]={
intro:R`Knowing Newton's laws is one thing; using them is another. This chapter is a workshop. We solve problems with objects at rest, objects that speed up, surfaces that rub, and things that go round in circles, always with the same reliable recipe.`,
topics:[

/* 5.1 */
{title:"Objects in equilibrium",
notes:R`<p>An object is in <b>equilibrium</b> when its acceleration is zero: it is at rest, or moving at constant velocity. Then the first law says the net force is zero, and that must be true in <b>every direction</b>.</p>
<p><b>The recipe for every force problem:</b></p>
<ol><li><b>Draw</b> a free-body diagram for each object.</li><li><b>Choose axes.</b> Put one axis along a surface or a rope if that makes things simpler.</li><li><b>Split</b> each force into components.</li><li><b>Write</b> \(\sum F_x = 0\) and \(\sum F_y = 0\) (or \(= ma\) if accelerating).</li><li><b>Solve</b> and check that the units and signs make sense.</li></ol>
<div class="note">Tension in a light rope is the same all along it. A rope can only <b>pull</b>, never push.</div>`,
keys:[{t:"Equilibrium conditions",f:R`\sum F_x = 0, \qquad \sum F_y = 0`}],
deriv:[{h:"A sign hanging from two cables",s:[R`A sign of weight \(w\) hangs from two cables, each at angle \(\theta\) above the horizontal, symmetrically. Find the tension \(T\) in each.`,R`x-direction: \(T\cos\theta - T\cos\theta = 0\). The horizontal pulls cancel automatically.`,R`y-direction: \(T\sin\theta + T\sin\theta - w = 0\), so \[T = \frac{w}{2\sin\theta}\]`,R`Notice: as the cables get flatter (\(\theta\to0\)), \(\sin\theta\to0\) and the tension grows huge. This is why you can never pull a washing line perfectly straight.`]}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A sign hanging from two cables at equal angles; each cable's tension has an upward part that together balance the weight">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<defs><marker id="m51" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker></defs>
<line x1="40" y1="30" x2="480" y2="30" stroke="currentColor" stroke-width="4"/>
<g stroke="currentColor" stroke-width="2.5"><line x1="80" y1="30" x2="230" y2="110"/><line x1="440" y1="30" x2="290" y2="110"/></g>
<rect x="210" y="110" width="100" height="56" rx="6" fill="#2448d8"/><text x="260" y="145" text-anchor="middle" font-family="Sora,sans-serif" font-weight="700" fill="#fff" font-size="16">OPEN</text>
<g stroke="#ff5a36" stroke-width="4" marker-end="url(#m51)"><line x1="230" y1="110" x2="170" y2="78"/><line x1="290" y1="110" x2="350" y2="78"/><line x1="260" y1="166" x2="260" y2="212"/></g>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700" fill="currentColor"><text x="150" y="72">T</text><text x="356" y="72">T</text><text x="270" y="208">w</text></g></svg>`,
cap:"The two tensions' sideways parts cancel; their upward parts hold up the weight.",
hist:R`<b>Simon Stevin</b> (1548–1620) solved equilibrium problems like this with his famous "wreath of spheres" argument (<b>1586</b>), showing why a chain draped over a slope does not slide on its own.`,
worked:[{q:R`A 20 kg sign hangs from two cables, each at 30° above horizontal. Find the tension in each cable.`,s:[R`Weight: \(w = (20)(9.80) = 196\ \text{N}\).`,R`\(T = \dfrac{w}{2\sin30^\circ} = \dfrac{196}{2(0.5)} = 196\ \text{N}\). Each cable carries as much as the whole weight!`]}],
short:[
 {q:"Can a moving object be in equilibrium?",a:"Yes, if it moves in a straight line at constant speed. Equilibrium means zero acceleration, not zero velocity."},
 {q:"Why does a rope's tension get very large when it is pulled nearly straight with a weight in the middle?",a:"Only the small vertical part of the tension holds up the weight. To make that small part big enough, the whole tension must be huge."}],
mcq:[
 {q:"A lamp hangs at rest from one vertical cord. The tension equals…",o:["zero","the lamp's weight","twice the weight","half the weight"],a:1,s:"ΣFᵧ = T − w = 0, so T = w."},
 {q:"For an object in equilibrium, which must be true?",o:["it is at rest","its speed is zero","the net force is zero","no forces act on it"],a:2,s:"Equilibrium needs zero net force. Forces can act; they just balance."},
 {q:"In the two-cable sign problem, if the angle increases from 30° to 60°, the tension…",o:["increases","decreases","stays the same","becomes zero"],a:1,s:"T = w/(2 sin θ). sin 60° > sin 30°, so T gets smaller."}]},

/* 5.2 */
{title:"Objects that accelerate",
notes:R`<p>When the net force is not zero, we use the full second law, \(\sum F_x = ma_x\) and \(\sum F_y = ma_y\). The recipe is the same as for equilibrium; only the right-hand side changes.</p>
<p>Often two or more objects are <b>connected</b> by a rope over a pulley. Then:</p>
<ul><li>Draw a <b>separate</b> free-body diagram for each object.</li><li>If the rope stays tight, all objects share the <b>same size of acceleration</b>.</li><li>Choose each object's positive direction so that they all speed up "together".</li></ul>`,
keys:[{t:"Second law in components",f:R`\sum F_x = ma_x, \qquad \sum F_y = ma_y`},{t:"Atwood machine (masses m₁ > m₂)",f:R`a = \frac{m_1 - m_2}{m_1 + m_2}\,g, \qquad T = \frac{2m_1m_2}{m_1 + m_2}\,g`}],
deriv:[{h:"The Atwood machine",s:[R`Two masses \(m_1 > m_2\) hang on either side of a light, frictionless pulley. \(m_1\) moves down, \(m_2\) moves up, both with acceleration \(a\).`,R`For \(m_1\) (taking down as +): \(m_1g - T = m_1a\).`,R`For \(m_2\) (taking up as +): \(T - m_2g = m_2a\).`,R`Add the two equations; \(T\) cancels: \((m_1 - m_2)g = (m_1 + m_2)a\), so \[a = \frac{m_1 - m_2}{m_1 + m_2}\,g\]`,R`Put \(a\) back into the second equation: \(T = m_2(g + a) = \dfrac{2m_1m_2}{m_1 + m_2}\,g\).`]}],
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Atwood machine: a pulley with a heavier mass on the left moving down and a lighter mass on the right moving up">
<rect width="520" height="240" rx="16" fill="var(--soft)"/>
<defs><marker id="m52" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0f9d8a"/></marker></defs>
<line x1="260" y1="14" x2="260" y2="40" stroke="currentColor" stroke-width="4"/>
<circle cx="260" cy="60" r="30" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="260" cy="60" r="5" fill="currentColor"/>
<g stroke="currentColor" stroke-width="2.5"><line x1="230" y1="60" x2="230" y2="150"/><line x1="290" y1="60" x2="290" y2="120"/></g>
<rect x="205" y="150" width="50" height="60" rx="6" fill="#2448d8"/><rect x="270" y="120" width="40" height="40" rx="6" fill="#ff5a36"/>
<g stroke="#0f9d8a" stroke-width="4" marker-end="url(#m52)"><line x1="180" y1="160" x2="180" y2="210"/><line x1="335" y1="160" x2="335" y2="112"/></g>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700"><text x="216" y="186" fill="#fff">m₁</text><text x="278" y="146" fill="#fff">m₂</text><text x="150" y="190" fill="#0f9d8a">a</text><text x="345" y="140" fill="#0f9d8a">a</text></g></svg>`,
cap:"The heavier side wins, but both masses must be accelerated, so a is less than g.",
hist:R`<b>George Atwood</b> (1745–1807), an English mathematician, built this machine in <b>1784</b> to slow down falling motion enough to measure it, and to test Newton's laws in the classroom.`,
worked:[{q:"An Atwood machine has masses of 5.0 kg and 3.0 kg. Find the acceleration and the rope tension.",s:[R`\(a = \dfrac{5.0 - 3.0}{5.0 + 3.0}(9.80) = 2.45\ \text{m/s}^2\).`,R`\(T = \dfrac{2(5.0)(3.0)}{8.0}(9.80) = 36.8\ \text{N}\). It lies between the two weights (29.4 N and 49 N), as it should.`]}],
short:[
 {q:"In an Atwood machine, why is the acceleration less than g?",a:"Only the difference in weights drives the motion, but the total mass of both objects has to be accelerated."},
 {q:"Why does the tension in the rope differ from both hanging weights?",a:"The heavier mass accelerates down, so T is less than its weight; the lighter mass accelerates up, so T is more than its weight."}],
mcq:[
 {q:"In an Atwood machine with equal masses, the acceleration is…",o:["g","g/2","zero","2g"],a:2,s:"(m₁ − m₂) = 0, so a = 0."},
 {q:"A 2.0 kg and a 6.0 kg mass hang over a pulley. Their acceleration is about…",o:["2.5 m/s²","4.9 m/s²","7.4 m/s²","9.8 m/s²"],a:1,s:"a = (6 − 2)/(6 + 2) × 9.8 = 4.9 m/s²."},
 {q:"Two connected boxes are pulled across a frictionless floor. Compared with pulling one box, the acceleration for the same force is…",o:["larger","the same","smaller","zero"],a:2,s:"More total mass with the same force gives less acceleration."}]},

/* 5.3 */
{title:"Friction",
notes:R`<p><b>Friction</b> is the force that resists sliding between two surfaces. It acts <b>along</b> the surface, opposite to the sliding (or attempted sliding).</p>
<p>There are two kinds:</p>
<ul><li><b>Static friction</b> \(f_s\) holds things still. It adjusts itself to whatever is needed, up to a maximum: \(f_s \le \mu_s n\).</li><li><b>Kinetic friction</b> \(f_k\) acts once sliding starts. It is roughly constant: \(f_k = \mu_k n\).</li></ul>
<p>\(\mu_s\) and \(\mu_k\) are the <b>coefficients of friction</b>, plain numbers that depend on the two materials. Usually \(\mu_k < \mu_s\): it is harder to <b>start</b> something sliding than to keep it going.</p>
<div class="note">Friction depends on the <b>normal force</b>, not on the contact area. A brick slides with the same friction whether it lies flat or on its edge.</div>`,
keys:[{t:"Static friction (up to a limit)",f:R`f_s \le \mu_s\,n`},{t:"Kinetic friction",f:R`f_k = \mu_k\,n`},{t:"Block on a ramp starts to slide when",f:R`\tan\theta > \mu_s`}],
deriv:[{h:"When does a block slide down a ramp?",s:[R`A block of mass \(m\) sits on a ramp at angle \(\theta\). Tilt the axes: x along the slope, y perpendicular to it.`,R`Weight splits into \(mg\sin\theta\) down the slope and \(mg\cos\theta\) into the slope.`,R`Perpendicular: \(n = mg\cos\theta\). Along the slope, static friction must balance \(mg\sin\theta\).`,R`It can, as long as \(mg\sin\theta \le \mu_s\,mg\cos\theta\), i.e. \(\tan\theta \le \mu_s\). Past that angle, the block slides. Notice the mass cancels out!`,R`Once sliding: \(ma = mg\sin\theta - \mu_k mg\cos\theta\), so \(a = g(\sin\theta - \mu_k\cos\theta)\).`]}],
anim:"incline",
hist:R`<b>Leonardo da Vinci</b> (1452–1519) found in the <b>1490s</b> that friction does not depend on contact area. <b>Guillaume Amontons</b> rediscovered the rules in <b>1699</b>, and <b>Charles-Augustin de Coulomb</b> separated static from kinetic friction in <b>1781</b>.`,
worked:[
 {q:"A 30 kg crate rests on a floor with μₛ = 0.50 and μₖ = 0.35. What horizontal push starts it moving, and what push keeps it moving at constant speed?",s:[R`\(n = mg = (30)(9.80) = 294\ \text{N}\).`,R`To start: \(F = \mu_s n = 0.50 \times 294 = 147\ \text{N}\).`,R`To keep moving steadily: \(F = \mu_k n = 0.35 \times 294 = 103\ \text{N}\).`]},
 {q:"A sled slides down a 20° snowy hill with μₖ = 0.10. Find its acceleration.",s:[R`\(a = g(\sin\theta - \mu_k\cos\theta) = 9.80(\sin20^\circ - 0.10\cos20^\circ)\).`,R`\(= 9.80(0.342 - 0.094) = 2.4\ \text{m/s}^2\) down the hill.`]}],
short:[
 {q:"Why is it harder to start pushing a heavy box than to keep it moving?",a:"Static friction can be larger than kinetic friction (μₛ > μₖ). Once the box slides, the resisting force drops."},
 {q:"Does a wider tyre have more friction with the road?",a:"Not according to the simple friction law, which depends only on the normal force and μ. (Real tyres are more complicated, but the area itself is not the key.)"}],
mcq:[
 {q:"A box with n = 100 N and μₖ = 0.4 slides. The kinetic friction is…",o:["0.4 N","40 N","100 N","250 N"],a:1,s:"fₖ = μₖn = 0.4 × 100 = 40 N."},
 {q:"A book sits at rest on a slightly tilted desk. The static friction on it is…",o:["zero","μₛn exactly","just enough to stop it sliding","larger than its weight"],a:2,s:"Static friction adjusts to whatever is needed, up to its maximum μₛn."},
 {q:"A block starts to slide when a ramp reaches 31°. Its μₛ is about…",o:["0.31","0.52","0.60","0.86"],a:2,s:"μₛ = tan 31° ≈ 0.60."},
 {q:"If you double the mass of a sliding box, the kinetic friction on it…",o:["halves","stays the same","doubles","quadruples"],a:2,s:"fₖ = μₖn = μₖmg, which doubles with m."}]},

/* 5.4 */
{title:"Circular motion dynamics",
notes:R`<p>In Chapter 3 we found that anything moving in a circle at constant speed has an acceleration \(v^2/R\) toward the centre. By Newton's second law, something must provide a <b>net force toward the centre</b>:</p>
\[\sum F_{\text{toward centre}} = \frac{mv^2}{R}\]
<p>This is not a new kind of force. It is whatever real forces happen to point inward: <b>tension</b> for a ball on a string, <b>friction</b> for a car on a flat curve, <b>gravity</b> for the Moon, the <b>normal force</b> for a rider on a loop.</p>
<div class="note"><b>There is no outward "centrifugal force"</b> in an inertial frame. When a car turns and you feel pushed outward, you are really just trying to keep going straight (inertia) while the car turns under you.</div>`,
keys:[{t:"Net inward force",f:R`F_{\text{net, in}} = \frac{mv^2}{R}`},{t:"Flat curve, held by friction",f:R`v_{\max} = \sqrt{\mu_s\,gR}`},{t:"Banked curve, no friction needed",f:R`\tan\beta = \frac{v^2}{gR}`}],
deriv:[
 {h:"Top speed on a flat curve",s:[R`On a flat road, only static friction can point toward the centre. So \(f_s = mv^2/R\).`,R`Friction can be at most \(\mu_s n = \mu_s mg\). So \(mv^2/R \le \mu_s mg\).`,R`Solve: \[v_{\max} = \sqrt{\mu_s gR}\] Again the mass cancels; a truck and a bike have the same top speed.`]},
 {h:"The ideal bank angle",s:[R`On a road banked at angle \(\beta\), the normal force tilts toward the centre. With no friction, it must do all the work.`,R`Vertical: \(n\cos\beta = mg\). Horizontal (toward centre): \(n\sin\beta = mv^2/R\).`,R`Divide the second by the first: \[\tan\beta = \frac{v^2}{gR}\]`]}],
anim:"circular",
hist:R`<b>Isaac Newton</b> used the idea of a centre-seeking force in <b>1666</b> to compare the Moon's orbit with a falling apple. He coined the word <i>centripetal</i> in the <i>Principia</i> (<b>1687</b>), in reply to Huygens's "centrifugal".`,
worked:[
 {q:"A 1500 kg car rounds a flat curve of radius 40 m. If μₛ = 0.80, what is the fastest it can go without skidding?",s:[R`\(v_{\max} = \sqrt{\mu_s gR} = \sqrt{0.80 \times 9.80 \times 40} = 17.7\ \text{m/s}\) (about 64 km/h).`,R`The car's mass does not matter.`]},
 {q:"A 0.20 kg ball on a 0.50 m string is swung in a horizontal circle at 4.0 m/s (ignore gravity's effect on the string angle). Find the tension.",s:[R`\(T = \dfrac{mv^2}{R} = \dfrac{(0.20)(4.0)^2}{0.50} = 6.4\ \text{N}\).`]}],
short:[
 {q:"What provides the centripetal force for a car turning on a flat road?",a:"Static friction between the tyres and the road, pointing toward the centre of the curve."},
 {q:"Why are highway curves banked?",a:"So that part of the normal force points toward the centre. Then the car can turn safely even when friction is low, such as on ice."}],
mcq:[
 {q:"A 2.0 kg object moves in a circle of radius 1.0 m at 3.0 m/s. The net inward force is…",o:["6 N","9 N","18 N","36 N"],a:2,s:"F = mv²/R = 2 × 9 / 1 = 18 N."},
 {q:"If a ball on a string is swung twice as fast in the same circle, the tension becomes…",o:["the same","twice","four times","half"],a:2,s:"T = mv²/R, so doubling v quadruples T."},
 {q:"The force that keeps the Moon in orbit around Earth is…",o:["centrifugal force","friction","Earth's gravity","tension"],a:2,s:"Gravity points toward Earth and provides the centripetal force."}]},

/* 5.5 */
{title:"The fundamental forces of nature",
notes:R`<p>We have met many forces: normal, friction, tension, weight. Underneath, physicists have found that <b>every force in the universe comes from just four fundamental interactions</b>:</p>
<ol><li><b>Gravity</b>: attracts all masses. The weakest by far, but it adds up over huge masses, so it rules planets, stars and galaxies.</li><li><b>Electromagnetism</b>: acts between electric charges. It is behind almost every everyday force: normal force, friction, tension and chemical bonds are all electric forces between atoms.</li><li><b>The strong nuclear force</b>: holds quarks together inside protons and neutrons, and binds the nucleus. The strongest, but it only reaches about \(10^{-15}\) m.</li><li><b>The weak nuclear force</b>: causes some radioactive decays and lets the Sun burn hydrogen. Very short range.</li></ol>
<p>Physicists showed in the 1970s that electromagnetism and the weak force are two sides of one <b>electroweak</b> force. Uniting all four is one of the great open problems of physics.</p>`,
fig:R`<svg viewBox="0 0 520 250" role="img" aria-label="Bar comparison of the relative strengths of the four fundamental forces, from strong to gravity">
<rect width="520" height="250" rx="16" fill="var(--soft)"/>
<g font-family="Inter,sans-serif" font-size="14" fill="currentColor">
<text x="20" y="50" font-weight="700">Strong</text><rect x="150" y="34" width="340" height="24" rx="6" fill="#ff5a36"/><text x="160" y="51" fill="#fff" font-weight="600">1 (strongest)</text>
<text x="20" y="100" font-weight="700">Electromagnetic</text><rect x="150" y="84" width="250" height="24" rx="6" fill="#7b2ff2"/><text x="160" y="101" fill="#fff" font-weight="600">about 1/137</text>
<text x="20" y="150" font-weight="700">Weak</text><rect x="150" y="134" width="120" height="24" rx="6" fill="#0f9d8a"/><text x="160" y="151" fill="#fff" font-weight="600">about 10⁻⁶</text>
<text x="20" y="200" font-weight="700">Gravity</text><rect x="150" y="184" width="16" height="24" rx="6" fill="#2448d8"/><text x="176" y="201" font-weight="600">about 10⁻³⁹ (weakest)</text>
<text x="20" y="235" opacity=".75">Bar lengths are on a squashed scale; the real gap to gravity is enormous.</text></g></svg>`,
cap:"Relative strengths at the scale of a proton. Gravity wins in space only because masses are huge and never cancel out.",
hist:R`<b>James Clerk Maxwell</b> united electricity and magnetism in <b>1865</b>. <b>Sheldon Glashow</b>, <b>Abdus Salam</b> and <b>Steven Weinberg</b> united the electromagnetic and weak forces in the <b>1960s</b>, winning the Nobel Prize in <b>1979</b>.`,
worked:[{q:"A tiny fridge magnet holds itself up against the pull of the whole Earth. How is that possible?",s:[R`Gravity is about \(10^{39}\) times weaker than electromagnetism at the atomic scale.`,R`Earth's gravity only feels strong because Earth's mass is enormous (\(6\times10^{24}\) kg). A tiny magnet's electromagnetic force still beats it.`]}],
short:[
 {q:"Which fundamental force is responsible for friction and the normal force?",a:"Electromagnetism: they come from electric forces between the atoms of the two surfaces."},
 {q:"If gravity is the weakest force, why does it control the motion of planets?",a:"Because it is always attractive and acts over long distances, so it adds up over the huge masses of planets and stars. Electric charges mostly cancel out."}],
mcq:[
 {q:"Which force holds the nucleus of an atom together?",o:["gravity","electromagnetism","the strong force","the weak force"],a:2,s:"The strong force binds protons and neutrons, overcoming the electric repulsion of the protons."},
 {q:"The tension in a rope is fundamentally…",o:["gravitational","electromagnetic","strong","weak"],a:1,s:"It comes from electric forces between the rope's molecules."},
 {q:"Which force is the weakest?",o:["strong","electromagnetic","weak","gravity"],a:3,s:"Gravity is around 10⁻³⁹ of the strong force."}]}
]};
})();
