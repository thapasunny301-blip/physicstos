/* Physicstos · Chapter 4 · Newton's Laws of Motion. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[4]={
intro:R`Chapters 2 and 3 described <i>how</i> things move. Now we ask <i>why</i>. The answer is force. Three short laws, written down by Isaac Newton in 1687, explain the motion of everything from a football to a planet, as long as it is not too small or too fast.`,
topics:[

/* 4.1 */
{title:"Force and interactions",
notes:R`<p>A <b>force</b> is a push or a pull. Every force is an <b>interaction between two objects</b>: your hand pushes a door, Earth pulls a ball, a rope pulls a box.</p>
<p>Forces come in two families:</p>
<ul><li><b>Contact forces</b> need touching: the <b>normal force</b> from a surface (perpendicular to it), <b>friction</b> (along the surface), <b>tension</b> in a rope, and pushes.</li><li><b>Long-range forces</b> act across empty space: <b>gravity</b>, and electric and magnetic forces.</li></ul>
<p>Force is a <b>vector</b>: it has a size and a direction. Its SI unit is the <b>newton (N)</b>. One newton is about the weight of a small apple.</p>
<p>When several forces act, only their vector sum matters. We call it the <b>net force</b> or <b>resultant</b>:</p>`,
keys:[{t:"Net force (superposition)",f:R`\sum\vec F = \vec F_1 + \vec F_2 + \vec F_3 + \cdots`},{t:"In components",f:R`\sum F_x = F_{1x} + F_{2x} + \cdots, \qquad \sum F_y = F_{1y} + F_{2y} + \cdots`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A box with four forces: weight down, normal force up, push to the right and friction to the left">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<defs><marker id="m41" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker></defs>
<rect x="0" y="170" width="520" height="50" fill="#0f9d8a" opacity=".2"/>
<rect x="215" y="110" width="90" height="60" rx="6" fill="#2448d8"/>
<g stroke="#ff5a36" stroke-width="5" marker-end="url(#m41)"><line x1="260" y1="140" x2="260" y2="210"/><line x1="260" y1="140" x2="260" y2="60"/><line x1="140" y1="140" x2="212" y2="140"/><line x1="305" y1="160" x2="365" y2="160"/></g>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700" fill="currentColor"><text x="270" y="206">weight w</text><text x="270" y="70">normal force n</text><text x="100" y="130">push F</text><text x="372" y="165">friction f</text></g></svg>`,
cap:"Four forces on one box. Two are contact forces from the floor (n and f), one from a hand (F), and one long-range (weight).",
hist:R`The word "force" was used loosely for centuries. <b>Isaac Newton</b> (1643–1727) gave it its exact meaning in the <i>Philosophiæ Naturalis Principia Mathematica</i> (<b>1687</b>). The SI unit was named after him in <b>1948</b>.`,
worked:[{q:R`Two forces act on a box: \(\vec F_1 = 30\ \text{N}\) east and \(\vec F_2 = 40\ \text{N}\) north. Find the net force.`,s:[R`They are perpendicular: \(|\sum\vec F| = \sqrt{30^2 + 40^2} = 50\ \text{N}\).`,R`Direction: \(\tan^{-1}(40/30) = 53^\circ\) north of east.`]}],
short:[
 {q:"Give two examples of contact forces and one long-range force.",a:"Contact: normal force, friction, tension. Long-range: gravity (also electric and magnetic forces)."},
 {q:"Why is force a vector?",a:"Because its effect depends on its direction as well as its size. Pushing a door at the hinge or at the handle, inward or outward, gives very different results."}],
mcq:[
 {q:"The SI unit of force is the…",o:["joule","watt","newton","pascal"],a:2,s:"1 N = 1 kg·m/s²."},
 {q:"Forces of 6 N and 8 N act on an object at right angles. The net force is…",o:["2 N","10 N","14 N","48 N"],a:1,s:"√(6² + 8²) = 10 N."},
 {q:"Which force acts at a distance, without contact?",o:["friction","tension","gravity","normal force"],a:2,s:"Gravity acts across empty space."}]},

/* 4.2 */
{title:"First law and inertia",
notes:R`<p><b>Newton's first law:</b> an object keeps moving at constant velocity (which includes staying at rest) <b>unless a net force acts on it</b>.</p>
<p>This sounds surprising because on Earth, moving things seem to stop on their own. They do not: <b>friction</b> and air resistance are forces that slow them. On ice, a puck glides much farther. In space, a probe keeps coasting for billions of kilometres.</p>
<p>The tendency of an object to keep doing what it is doing is called <b>inertia</b>. The more mass, the more inertia: a loaded truck is harder to start and to stop than a bicycle.</p>
<div class="note"><b>Equilibrium</b> means the net force is zero. An object in equilibrium is either at rest or moving in a straight line at constant speed. Both are the same state as far as forces are concerned.</div>
<p>The first law only holds in an <b>inertial frame of reference</b>, one that is not accelerating. A car braking hard is not inertial: you lurch forward even though nothing pushes you.</p>`,
keys:[{t:"First law (equilibrium)",f:R`\sum\vec F = 0 \iff \vec v = \text{constant}`}],
hist:R`<b>Aristotle</b> (384–322 BC) believed a force was needed just to keep something moving. <b>Galileo Galilei</b> (1564–1642) realised that motion continues unless something stops it, and <b>René Descartes</b> (1644) and Newton (<b>1687</b>) turned this into a law.`,
worked:[{q:"A hockey puck slides across ice at a steady 8 m/s. What is the net force on it?",s:[R`Constant velocity means zero acceleration, so by the first law \(\sum\vec F = 0\).`,R`Its weight is balanced by the normal force from the ice, and friction is so small we can ignore it.`]}],
short:[
 {q:"Why do passengers lurch forward when a bus brakes suddenly?",a:"Their bodies tend to keep moving forward at the old speed (inertia). The bus slows down under them; it takes a force from the seat belt or seat to slow them too."},
 {q:"Is a car moving at a steady 100 km/h on a straight road in equilibrium?",a:"Yes. Its velocity is constant, so the net force is zero: the engine's driving force balances air drag and rolling friction."}],
mcq:[
 {q:"An object moves at constant velocity. The net force on it is…",o:["in the direction of motion","opposite to the motion","zero","equal to its weight"],a:2,s:"Constant velocity means no acceleration, so zero net force."},
 {q:"Inertia depends on an object's…",o:["speed","mass","shape","colour"],a:1,s:"More mass means more resistance to changes in motion."},
 {q:"A space probe far from any star switches off its engines. It will…",o:["slow down and stop","keep moving at constant velocity","fall toward the Sun","speed up"],a:1,s:"With no net force, it keeps its velocity forever (first law)."}]},

/* 4.3 */
{title:"Second law",
notes:R`<p>If the net force is <b>not</b> zero, the object accelerates. <b>Newton's second law</b> tells us exactly how much:</p>
\[\sum\vec F = m\vec a\]
<p>Three things to notice:</p>
<ul><li>The acceleration is in the <b>same direction</b> as the net force.</li><li>Double the force, double the acceleration.</li><li>Double the mass, half the acceleration. Mass measures how hard it is to accelerate something.</li></ul>
<p>This is a vector equation, so it holds separately for each component: \(\sum F_x = ma_x\) and \(\sum F_y = ma_y\).</p>
<div class="note">This law also defines the newton: <b>1 N</b> is the net force that gives a 1 kg mass an acceleration of 1 m/s².</div>`,
keys:[{t:"Newton's second law",f:R`\sum\vec F = m\vec a`},{t:"In components",f:R`\sum F_x = ma_x, \qquad \sum F_y = ma_y`},{t:"Unit",f:R`1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2`}],
anim:"newton2",
hist:R`Newton actually wrote the second law in terms of momentum: force equals the rate of change of "quantity of motion" (Principia, <b>1687</b>). The familiar form \(F = ma\) was written down by <b>Leonhard Euler</b> (1707–1783) in <b>1750</b>.`,
worked:[
 {q:"A 1200 kg car accelerates at 3.0 m/s². What net force acts on it?",s:[R`\(\sum F = ma = (1200)(3.0) = 3600\ \text{N}\) in the direction of the acceleration.`]},
 {q:"A 50 N net force acts on a 20 kg crate initially at rest. How fast is it moving after 4.0 s?",s:[R`\(a = F/m = 50/20 = 2.5\ \text{m/s}^2\).`,R`\(v = v_0 + at = 0 + (2.5)(4.0) = 10\ \text{m/s}\).`]}],
short:[
 {q:"If the net force on an object doubles, what happens to its acceleration?",a:"The acceleration doubles (a = F/m with m unchanged)."},
 {q:"Does the acceleration always point in the direction of the velocity?",a:"No. It points in the direction of the net force. A thrown ball moves upward while its acceleration points down."}],
mcq:[
 {q:"A 4.0 kg object has a net force of 12 N on it. Its acceleration is…",o:["3.0 m/s²","8.0 m/s²","16 m/s²","48 m/s²"],a:0,s:"a = F/m = 12/4.0 = 3.0 m/s²."},
 {q:"The same force acts on masses m and 3m. The acceleration of 3m is…",o:["three times as big","the same","one third as big","nine times smaller"],a:2,s:"a = F/m, so tripling m makes a one third."},
 {q:"Which is equivalent to 1 N?",o:["1 kg·m/s","1 kg·m/s²","1 kg·m²/s²","1 kg/s²"],a:1,s:"F = ma: kg × m/s²."},
 {q:"A box moves right but slows down. The net force on it points…",o:["right","left","up","nowhere; it is zero"],a:1,s:"Slowing while moving right means acceleration to the left, so the net force is to the left."}]},

/* 4.4 */
{title:"Mass and weight",
notes:R`<p><b>Mass</b> and <b>weight</b> are different things, though in everyday talk they get mixed up.</p>
<ul><li><b>Mass</b> (kg) measures how much inertia an object has. It is the same everywhere: on Earth, on the Moon, in space.</li><li><b>Weight</b> (N) is the <b>gravitational force</b> on the object. It depends on where you are.</li></ul>
<p>For an object in free fall, the only force is its weight \(w\), and its acceleration is \(g\). The second law then gives the link:</p>
\[w = mg\]
<p>On the Moon, \(g\) is about 1/6 of Earth's, so you would weigh 1/6 as much, but your mass would not change at all.</p>
<div class="note">A bathroom scale actually measures the <b>normal force</b> pushing up on you. In an elevator speeding up, it reads more than your weight; speeding down, it reads less.</div>`,
keys:[{t:"Weight",f:R`w = mg \qquad (g = 9.80\ \text{m/s}^2 \text{ on Earth})`},{t:"Apparent weight in an elevator (a up)",f:R`n = m(g + a)`}],
deriv:[{h:"Apparent weight in an accelerating elevator",s:[R`Two forces act on you: the scale pushes up with \(n\), gravity pulls down with \(mg\). Take +y as up.`,R`Second law: \(\sum F_y = n - mg = ma_y\).`,R`So \[n = m(g + a_y)\]`,R`If the elevator accelerates up (\(a_y > 0\)), the scale reads more than \(mg\). If it falls freely (\(a_y = -g\)), the scale reads zero: you feel "weightless".`]}],
hist:R`<b>Galileo Galilei</b> showed that all objects fall with the same acceleration, which means weight is exactly proportional to mass. In <b>1971</b>, Apollo 15 astronaut David Scott confirmed it on the Moon with a hammer and a feather.`,
worked:[
 {q:"What is the weight of a 70 kg person on Earth, and on the Moon (g = 1.62 m/s²)?",s:[R`Earth: \(w = (70)(9.80) = 686\ \text{N}\).`,R`Moon: \(w = (70)(1.62) = 113\ \text{N}\). The mass is still 70 kg.`]},
 {q:"A 60 kg student stands on a scale in an elevator accelerating upward at 2.0 m/s². What does the scale read?",s:[R`\(n = m(g + a) = 60(9.80 + 2.0) = 708\ \text{N}\).`,R`Her true weight is 588 N, so she feels heavier.`]}],
short:[
 {q:"An astronaut has a mass of 80 kg on Earth. What is her mass on the Moon?",a:"Still 80 kg. Mass does not depend on location; only weight changes."},
 {q:"Why do astronauts in orbit feel weightless?",a:"They and their spacecraft are both in free fall around Earth, so nothing pushes on them. Gravity still acts; they just fall together."}],
mcq:[
 {q:"The weight of a 5.0 kg bag on Earth is about…",o:["5.0 N","9.8 N","49 N","0.5 N"],a:2,s:"w = mg = 5.0 × 9.8 = 49 N."},
 {q:"On the Moon, compared with Earth, an object's mass is…",o:["1/6 as big","the same","6 times bigger","zero"],a:1,s:"Mass does not change with location."},
 {q:"In an elevator accelerating downward, a scale reads…",o:["more than your weight","your weight","less than your weight","zero always"],a:2,s:"n = m(g + a) with a negative, so n < mg."}]},

/* 4.5 */
{title:"Third law",
notes:R`<p><b>Newton's third law:</b> if object A pushes on object B, then B pushes back on A with a force of <b>equal size</b> and <b>opposite direction</b>.</p>
\[\vec F_{A\text{ on }B} = -\vec F_{B\text{ on }A}\]
<p>The two forces form an <b>action–reaction pair</b>. They always:</p>
<ul><li>act on <b>different</b> objects,</li><li>are the <b>same type</b> of force (both contact, or both gravity),</li><li>appear and disappear together.</li></ul>
<div class="note">Because the pair acts on <b>different</b> objects, they never cancel each other. A horse pulls a cart and the cart pulls back on the horse, but the horse still moves forward because the <b>ground</b> pushes the horse forward harder than the cart pulls it back.</div>
<p>Walking works by the third law: your foot pushes back on the ground, so the ground pushes you forward. A rocket pushes gas backward; the gas pushes the rocket forward.</p>`,
keys:[{t:"Third law",f:R`\vec F_{A\text{ on }B} = -\,\vec F_{B\text{ on }A}`}],
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="Two skaters push off each other: equal and opposite forces act on each skater">
<rect width="520" height="200" rx="16" fill="var(--soft)"/>
<defs><marker id="m45a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker><marker id="m45b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2448d8"/></marker></defs>
<circle cx="200" cy="70" r="22" fill="#2448d8"/><rect x="180" y="95" width="40" height="70" rx="12" fill="#2448d8"/>
<circle cx="320" cy="70" r="22" fill="#ff5a36"/><rect x="300" y="95" width="40" height="70" rx="12" fill="#ff5a36"/>
<g stroke-width="5"><line x1="180" y1="130" x2="80" y2="130" stroke="#ff5a36" marker-end="url(#m45a)"/><line x1="340" y1="130" x2="440" y2="130" stroke="#2448d8" marker-end="url(#m45b)"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="40" y="120" fill="#ff5a36">force of B on A</text><text x="370" y="120" fill="#2448d8">force of A on B</text><text x="186" y="190" fill="currentColor">A</text><text x="314" y="190" fill="currentColor">B</text></g></svg>`,
cap:"Each skater feels a push of the same size, in opposite directions. The lighter skater speeds away faster.",
hist:R`Newton tested the third law with colliding pendulums, building on experiments by <b>Christopher Wren</b>, <b>John Wallis</b> and <b>Christiaan Huygens</b>, who all reported on collisions to the Royal Society in <b>1668</b>.`,
worked:[{q:"A 50 kg skater and an 80 kg skater push off each other with a 200 N force. Find each one's acceleration.",s:[R`Each feels 200 N (third law), in opposite directions.`,R`Lighter skater: \(a = 200/50 = 4.0\ \text{m/s}^2\). Heavier skater: \(a = 200/80 = 2.5\ \text{m/s}^2\).`]}],
short:[
 {q:"If action and reaction are equal and opposite, why don't they cancel?",a:"They act on different objects. Forces only cancel when they act on the same object."},
 {q:"When you jump, what pushes you upward?",a:"The ground. Your legs push down on the ground, and by the third law the ground pushes up on you with an equal force."}],
mcq:[
 {q:"A truck hits a small car. During the crash, the force on the car is…",o:["larger than on the truck","smaller than on the truck","equal to the force on the truck","zero"],a:2,s:"Third law: equal and opposite. The car accelerates more only because its mass is smaller."},
 {q:"The reaction to Earth pulling a book down is…",o:["the table pushing the book up","the book pulling Earth up","the book pushing the table down","friction"],a:1,s:"The pair must be the same kind of force between the same two objects: gravity between book and Earth."},
 {q:"A rocket in space moves forward because…",o:["exhaust pushes on the air","exhaust gas pushes the rocket forward","gravity pushes it","nothing; it can't"],a:1,s:"The rocket pushes gas backward; the gas pushes the rocket forward. No air is needed."}]},

/* 4.6 */
{title:"Free-body diagrams",
notes:R`<p>A <b>free-body diagram</b> is the most useful drawing in mechanics. It shows <b>one object by itself</b> with <b>every force acting on it</b>, and nothing else.</p>
<p><b>How to draw one:</b></p>
<ol><li>Pick one object. Draw it as a simple box or dot.</li><li>Draw <b>weight</b> \(mg\) straight down.</li><li>Look at everything <b>touching</b> the object. Each contact gives a force: normal force (perpendicular to the surface), friction (along the surface), tension (along a rope, pulling away).</li><li>Add any other long-range forces.</li><li>Choose axes, ideally with one axis along the acceleration.</li></ol>
<div class="note"><b>Common mistakes:</b> do not include forces the object exerts on other things, do not include "ma" as a force, and do not invent a "force of motion". If nothing is touching it or pulling at a distance, there is no force.</div>`,
deriv:[{h:"From diagram to equations: box pulled by a rope",s:[R`A box of mass \(m\) on a frictionless floor is pulled by a rope with tension \(T\) at angle \(\theta\) above the horizontal.`,R`Forces: weight \(mg\) down, normal force \(n\) up, tension \(T\) along the rope.`,R`x-direction: \(\sum F_x = T\cos\theta = ma_x\), so \(a_x = \dfrac{T\cos\theta}{m}\).`,R`y-direction (no vertical acceleration): \(n + T\sin\theta - mg = 0\), so \(n = mg - T\sin\theta\). The rope lifts a little, so the floor pushes less.`]}],
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Free-body diagram of a box pulled by a rope at an angle: weight down, normal force up, tension up and to the right">
<rect width="520" height="240" rx="16" fill="var(--soft)"/>
<defs><marker id="m46" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker></defs>
<g stroke="currentColor" opacity=".35" stroke-dasharray="4 5"><line x1="120" y1="130" x2="420" y2="130"/><line x1="260" y1="20" x2="260" y2="225"/></g>
<rect x="238" y="108" width="44" height="44" rx="4" fill="#2448d8"/>
<g stroke="#ff5a36" stroke-width="5" marker-end="url(#m46)"><line x1="260" y1="130" x2="260" y2="222"/><line x1="260" y1="130" x2="260" y2="52"/><line x1="260" y1="130" x2="380" y2="62"/></g>
<path d="M310 130 A50 50 0 0 0 304 104" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700" fill="currentColor"><text x="270" y="218">mg</text><text x="270" y="58">n</text><text x="386" y="62">T</text><text x="318" y="122">θ</text><text x="425" y="135">x</text><text x="252" y="16">y</text></g></svg>`,
cap:"Only forces ON the box. Tilted axes or not, the box is shown alone.",
hist:R`Free-body diagrams became a standard teaching tool in the <b>20th century</b>. Engineers such as <b>Stephen Timoshenko</b> (1878–1972) used them throughout their textbooks on mechanics from the <b>1920s</b> onward.`,
worked:[{q:"A 10 kg box on a frictionless floor is pulled by a rope at 30° with tension 40 N. Find its acceleration and the normal force.",s:[R`\(a_x = \dfrac{T\cos\theta}{m} = \dfrac{40\cos30^\circ}{10} = 3.5\ \text{m/s}^2\).`,R`\(n = mg - T\sin\theta = (10)(9.80) - 40\sin30^\circ = 98 - 20 = 78\ \text{N}\).`]}],
short:[
 {q:"Should a free-body diagram of a falling ball include the ball's pull on Earth?",a:"No. Only forces acting ON the ball go in its diagram. The ball's pull on Earth acts on Earth."},
 {q:"Why is 'ma' never drawn as a force?",a:"Because ma is the result of the forces, not a force itself. It goes on the other side of the equation ΣF = ma."}],
mcq:[
 {q:"A book rests on a table. Its free-body diagram should show…",o:["weight only","weight and normal force","weight, normal force and the book's push on the table","normal force only"],a:1,s:"Two forces act on the book: gravity down and the table's push up."},
 {q:"A ball has been thrown upward and is still rising. Ignoring air, the forces on it are…",o:["an upward throwing force and gravity","gravity only","an upward force only","no forces"],a:1,s:"Once the ball leaves the hand, the only force is gravity. The upward motion is inertia, not a force."},
 {q:"A rope pulls a box with tension T at angle θ above horizontal. The horizontal part of the tension is…",o:["T sin θ","T cos θ","T tan θ","T"],a:1,s:"The horizontal component is adjacent to θ: T cos θ."}]}
]};
})();
