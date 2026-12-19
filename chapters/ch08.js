/* Physicstos · Chapter 8 · Momentum and Collisions. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[8]={
intro:R`When two cars crash or two billiard balls collide, the forces are huge, brief and hard to measure. Yet we can still predict what happens next, thanks to a quantity called momentum. Like energy, it is conserved, and it gives us a shortcut through problems that Newton's laws alone would make very hard.`,
topics:[

/* 8.1 */
{title:"Momentum and impulse",
notes:R`<p>The <b>momentum</b> of an object is its mass times its velocity:</p>
\[\vec p = m\vec v\]
<p>Momentum is a <b>vector</b>, pointing the same way as the velocity. Its unit is kg·m/s. A slow truck and a fast bullet can have the same momentum.</p>
<p>Newton actually wrote his second law in terms of momentum: the net force equals the rate of change of momentum.</p>
<p>The <b>impulse</b> of a force is the force multiplied by the time it acts (or the integral, if the force changes). The <b>impulse–momentum theorem</b> says that impulse equals the change in momentum.</p>
<div class="note">This is why airbags, crumple zones and bending your knees when you land all save lives and joints: they stretch out the stopping <b>time</b>, so the same change in momentum needs a much <b>smaller force</b>.</div>`,
keys:[{t:"Momentum",f:R`\vec p = m\vec v`},{t:"Second law in momentum form",f:R`\sum\vec F = \frac{d\vec p}{dt}`},{t:"Impulse–momentum theorem",f:R`\vec J = \int_{t_1}^{t_2}\sum\vec F\,dt = \vec p_2 - \vec p_1`}],
deriv:[{h:"From F = ma to the impulse–momentum theorem",s:[R`For constant mass, \(\sum\vec F = m\vec a = m\dfrac{d\vec v}{dt} = \dfrac{d(m\vec v)}{dt} = \dfrac{d\vec p}{dt}\).`,R`Multiply by \(dt\): \(\sum\vec F\,dt = d\vec p\).`,R`Integrate from \(t_1\) to \(t_2\): \[\int_{t_1}^{t_2}\sum\vec F\,dt = \vec p_2 - \vec p_1\] The left side is the impulse \(\vec J\).`,R`For a constant force this is simply \(\vec J = \sum\vec F\,\Delta t\).`]}],
hist:R`<b>René Descartes</b> (1644) said the "quantity of motion" (size × speed) of the universe stays constant, but he ignored direction. <b>Christiaan Huygens</b> corrected this in <b>1669</b>, and Newton built it into his second law in <b>1687</b>.`,
worked:[
 {q:"A 0.15 kg baseball arrives at 40 m/s and leaves the bat at 50 m/s in the opposite direction. The contact lasts 0.0015 s. Find the impulse and the average force.",s:[R`Take the outgoing direction as +: \(p_1 = 0.15(-40) = -6.0\), \(p_2 = 0.15(50) = 7.5\) kg·m/s.`,R`Impulse: \(J = 7.5 - (-6.0) = 13.5\ \text{kg\,m/s}\).`,R`Average force: \(F = J/\Delta t = 13.5/0.0015 = 9000\ \text{N}\), about the weight of a small car.`]},
 {q:"A 70 kg person moving at 10 m/s is stopped by an airbag in 0.20 s, compared with 0.01 s by a dashboard. Compare the forces.",s:[R`Change in momentum: \(70 \times 10 = 700\ \text{kg\,m/s}\) either way.`,R`Airbag: \(F = 700/0.20 = 3500\ \text{N}\). Dashboard: \(F = 700/0.01 = 70\,000\ \text{N}\). The airbag cuts the force by a factor of 20.`]}],
short:[
 {q:"Why do you bend your knees when you jump down?",a:"It increases the time over which your body stops. The same change in momentum then needs a smaller force on your legs."},
 {q:"Can two objects with different masses have the same momentum?",a:"Yes, if the lighter one moves faster: p = mv, so a small mass at high speed can equal a large mass at low speed."}],
mcq:[
 {q:"The momentum of a 1000 kg car at 20 m/s is…",o:["50 kg·m/s","2 × 10⁴ kg·m/s","2 × 10⁵ kg·m/s","20 kg·m/s"],a:1,s:"p = 1000 × 20 = 20 000 kg·m/s."},
 {q:"Impulse has the same units as…",o:["force","energy","momentum","power"],a:2,s:"Impulse equals change in momentum: N·s = kg·m/s."},
 {q:"A 5 N force acts on a cart for 4 s. The cart's change in momentum is…",o:["1.25 kg·m/s","9 kg·m/s","20 kg·m/s","80 kg·m/s"],a:2,s:"J = FΔt = 5 × 4 = 20 kg·m/s."}]},

/* 8.2 */
{title:"Conservation of momentum",
notes:R`<p>When two objects interact, Newton's third law says they push on each other with equal and opposite forces, for exactly the same time. So their impulses are equal and opposite, and the momentum one gains, the other loses.</p>
<div class="note"><b>Conservation of momentum:</b> if the net <b>external</b> force on a system is zero, the <b>total momentum</b> of the system stays constant, no matter what happens inside it.</div>
<p>"Internal" forces (between parts of the system) can be huge, as in an explosion or a crash, but they always cancel in pairs. Only outside forces can change the total momentum.</p>
<p>Momentum is a vector, so in 2D it is conserved separately in x and in y.</p>`,
keys:[{t:"Conservation of momentum (no external force)",f:R`\vec P = \vec p_A + \vec p_B + \cdots = \text{constant}`},{t:"Two objects",f:R`m_A\vec v_{A1} + m_B\vec v_{B1} = m_A\vec v_{A2} + m_B\vec v_{B2}`}],
deriv:[{h:"Why internal forces can't change total momentum",s:[R`Two objects push on each other: \(\vec F_{B\text{ on }A} = -\vec F_{A\text{ on }B}\) (third law).`,R`Each changes momentum by its force: \(\dfrac{d\vec p_A}{dt} = \vec F_{B\text{ on }A}\), \(\dfrac{d\vec p_B}{dt} = \vec F_{A\text{ on }B}\).`,R`Add them: \(\dfrac{d}{dt}(\vec p_A + \vec p_B) = \vec F_{B\text{ on }A} + \vec F_{A\text{ on }B} = 0\).`,R`So the total momentum \(\vec p_A + \vec p_B\) never changes.`]}],
hist:R`<b>John Wallis</b>, <b>Christopher Wren</b> and <b>Christiaan Huygens</b> each sent papers on collisions to the Royal Society in London in <b>1668</b>. Together they established momentum conservation, which Newton then explained with his third law.`,
worked:[
 {q:"A 60 kg skater at rest throws a 3.0 kg ball forward at 10 m/s. How fast does the skater move?",s:[R`Before: total momentum = 0.`,R`After: \(0 = (3.0)(10) + (60)v\), so \(v = -0.50\ \text{m/s}\). She glides backward at 0.50 m/s.`]},
 {q:"A 4.0 kg rifle fires a 0.010 kg bullet at 600 m/s. What is the rifle's recoil speed?",s:[R`\(0 = (0.010)(600) + (4.0)v\), so \(v = -1.5\ \text{m/s}\). The rifle kicks back at 1.5 m/s.`]}],
short:[
 {q:"In a car crash, is momentum conserved even though the cars are badly damaged?",a:"Yes, during the brief collision. The huge forces are internal to the two-car system; friction from the road is small over that short time."},
 {q:"Why does a gun recoil?",a:"Before firing, the total momentum is zero. The bullet gains forward momentum, so the gun must gain an equal backward momentum."}],
mcq:[
 {q:"Momentum is conserved for a system when…",o:["no forces act at all","the net external force is zero","kinetic energy is conserved","the objects stick"],a:1,s:"Internal forces are allowed; only the net external force must be zero."},
 {q:"A 2 kg cart at 3 m/s hits a 1 kg cart at rest and they stick. Their speed is…",o:["1 m/s","1.5 m/s","2 m/s","3 m/s"],a:2,s:"2 × 3 = 3v → v = 2 m/s."},
 {q:"An astronaut floating in space throws a wrench away from herself. She…",o:["stays still","moves toward the wrench","moves away from the wrench","starts spinning only"],a:2,s:"Total momentum stays zero, so she moves opposite to the wrench."}]},

/* 8.3 */
{title:"Elastic and inelastic collisions",
notes:R`<p>In every collision with no external force, <b>momentum is conserved</b>. Kinetic energy is a different matter, and that is how we sort collisions:</p>
<ul><li><b>Elastic:</b> kinetic energy is also conserved. Objects bounce apart perfectly. Good examples: billiard balls, atoms in a gas.</li><li><b>Inelastic:</b> some kinetic energy turns into heat, sound or bending. Most real collisions.</li><li><b>Completely inelastic:</b> the objects <b>stick together</b> and move as one. This loses the most kinetic energy possible.</li></ul>
<div class="note">For a 1D elastic collision, there is a neat rule: the objects separate at the same relative speed they approached with. A ball hitting an identical ball at rest stops dead, and the other ball moves off with all the speed (try it in the animation).</div>`,
keys:[{t:"Completely inelastic (stick together)",f:R`v_2 = \frac{m_Av_{A1} + m_Bv_{B1}}{m_A + m_B}`},{t:"Elastic, B at rest (1D)",f:R`v_{A2} = \frac{m_A - m_B}{m_A + m_B}v_{A1}, \qquad v_{B2} = \frac{2m_A}{m_A + m_B}v_{A1}`}],
deriv:[{h:"Elastic collision with B initially at rest",s:[R`Momentum: \(m_Av_{A1} = m_Av_{A2} + m_Bv_{B2}\), so \(m_A(v_{A1} - v_{A2}) = m_Bv_{B2}\). (1)`,R`Kinetic energy: \(\tfrac12m_Av_{A1}^2 = \tfrac12m_Av_{A2}^2 + \tfrac12m_Bv_{B2}^2\), so \(m_A(v_{A1} - v_{A2})(v_{A1} + v_{A2}) = m_Bv_{B2}^2\). (2)`,R`Divide (2) by (1): \(v_{A1} + v_{A2} = v_{B2}\). (3)`,R`Put (3) into (1) and solve: \[v_{A2} = \frac{m_A - m_B}{m_A + m_B}v_{A1}, \qquad v_{B2} = \frac{2m_A}{m_A + m_B}v_{A1}\]`,R`Check: equal masses give \(v_{A2} = 0\) and \(v_{B2} = v_{A1}\). The first ball stops; the second takes over.`]}],
anim:"collision",
hist:R`<b>Christiaan Huygens</b> solved the elastic collision of hard balls in <b>1656</b> (published 1669) by imagining the collision from a moving boat, an early use of changing reference frames.`,
worked:[
 {q:"A 1200 kg car at 20 m/s rear-ends a 800 kg car at rest, and they lock together. Find their speed and the kinetic energy lost.",s:[R`\(v_2 = \dfrac{1200(20)}{1200 + 800} = 12\ \text{m/s}\).`,R`KE before: \(\tfrac12(1200)(20)^2 = 240\,000\ \text{J}\). After: \(\tfrac12(2000)(12)^2 = 144\,000\ \text{J}\).`,R`Lost: 96 000 J (40%), into crushed metal, heat and sound.`]},
 {q:"A 0.20 kg ball at 3.0 m/s hits a 0.60 kg ball at rest, elastically. Find both final velocities.",s:[R`\(v_{A2} = \dfrac{0.20 - 0.60}{0.80}(3.0) = -1.5\ \text{m/s}\) (bounces back).`,R`\(v_{B2} = \dfrac{2(0.20)}{0.80}(3.0) = 1.5\ \text{m/s}\) forward.`]}],
short:[
 {q:"In which type of collision is kinetic energy conserved?",a:"An elastic collision. Momentum is conserved in all of them (with no external force)."},
 {q:"Where does kinetic energy go in an inelastic collision?",a:"Into other forms: heat, sound, and permanent deformation of the objects."}],
mcq:[
 {q:"Two objects collide and stick together. This collision is…",o:["elastic","completely inelastic","explosive","impossible"],a:1,s:"Sticking together is the definition of completely inelastic."},
 {q:"A ball hits an identical ball at rest, head-on and elastically. Afterward…",o:["both move at half speed","the first stops and the second moves at the original speed","both stop","they bounce back equally"],a:1,s:"Equal masses swap velocities in a 1D elastic collision."},
 {q:"In every collision with no external force, which is always conserved?",o:["kinetic energy","momentum","speed","both momentum and kinetic energy"],a:1,s:"Momentum is always conserved; kinetic energy only in elastic collisions."}]},

/* 8.4 */
{title:"Centre of mass",
notes:R`<p>Every object or system has a special point called its <b>centre of mass</b>: the mass-weighted average position of all its parts. For a uniform, symmetric object (a ball, a ruler) it is at the geometric centre.</p>
<p>The centre of mass has a remarkable property: <b>it moves as if all the mass were concentrated there and all the external forces acted there</b>. A thrown hammer spins wildly, but its centre of mass follows a perfect parabola.</p>
<p>If no external force acts, the centre of mass moves at constant velocity, even during explosions or collisions inside the system. That is momentum conservation in another form.</p>`,
keys:[{t:"Centre of mass",f:R`x_{\text{cm}} = \frac{m_1x_1 + m_2x_2 + \cdots}{m_1 + m_2 + \cdots} = \frac{\sum m_ix_i}{M}`},{t:"Motion of the centre of mass",f:R`\vec P = M\vec v_{\text{cm}}, \qquad \sum\vec F_{\text{ext}} = M\vec a_{\text{cm}}`}],
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="A heavy ball and a light ball on a rod; the centre of mass sits closer to the heavier ball">
<rect width="520" height="200" rx="16" fill="var(--soft)"/>
<line x1="100" y1="100" x2="420" y2="100" stroke="currentColor" stroke-width="5"/>
<circle cx="100" cy="100" r="40" fill="#2448d8"/><circle cx="420" cy="100" r="20" fill="#ff5a36"/>
<polygon points="164,140 180,112 196,140" fill="#0f9d8a"/><circle cx="180" cy="100" r="7" fill="#0f9d8a"/>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700" fill="currentColor"><text x="80" y="162">3 kg</text><text x="404" y="140">1 kg</text><text x="150" y="70" fill="#0f9d8a">centre of mass</text><text x="100" y="190" font-size="13" font-weight="500" opacity=".75">x = 0</text><text x="408" y="190" font-size="13" font-weight="500" opacity=".75">x = 4 m</text></g></svg>`,
cap:"With 3 kg at x = 0 and 1 kg at x = 4 m, the centre of mass is at x = 1 m, much closer to the heavy ball.",
hist:R`<b>Archimedes</b> (c. 287–212 BC) found the centre of gravity of triangles, parabolic segments and other shapes in <i>On the Equilibrium of Planes</i>, one of the oldest physics books that survives.`,
worked:[{q:"Find the centre of mass of a 3.0 kg ball at x = 0 and a 1.0 kg ball at x = 4.0 m.",s:[R`\(x_{\text{cm}} = \dfrac{(3.0)(0) + (1.0)(4.0)}{3.0 + 1.0} = 1.0\ \text{m}\).`,R`It sits 1 m from the heavy ball and 3 m from the light one, in the inverse ratio of the masses.`]},
 {q:"A firework shell flying along a parabola explodes in mid-air. Where does the centre of mass of all the pieces go?",s:[R`The explosion forces are internal, and the only external force is still gravity.`,R`So the centre of mass keeps following the same parabola, as if nothing had happened (until pieces hit the ground).`]}],
short:[
 {q:"Must the centre of mass be inside the object?",a:"No. A ring, a boomerang or a doughnut has its centre of mass in the empty space at its middle."},
 {q:"A diver spins and twists during a dive. What path does her centre of mass follow?",a:"A parabola, just like a simple projectile, because gravity is the only external force."}],
mcq:[
 {q:"Two equal masses sit at x = 2 m and x = 6 m. Their centre of mass is at…",o:["2 m","3 m","4 m","8 m"],a:2,s:"Equal masses: the midpoint, x = 4 m."},
 {q:"A 4 kg mass is at x = 0 and a 1 kg mass at x = 5 m. The centre of mass is at…",o:["1 m","2.5 m","4 m","5 m"],a:0,s:"(4 × 0 + 1 × 5)/5 = 1 m."},
 {q:"If no external force acts on a system, its centre of mass…",o:["must be at rest","moves at constant velocity","accelerates","disappears"],a:1,s:"ΣF_ext = Ma_cm = 0, so v_cm is constant."}]},

/* 8.5 */
{title:"Rocket propulsion",
notes:R`<p>A rocket has nothing to push against in space. It moves forward by throwing mass <b>backward</b>: hot exhaust gas shoots out the nozzle at high speed, and by momentum conservation the rocket gains forward momentum.</p>
<p>The forward push, called <b>thrust</b>, depends on how fast the exhaust leaves (\(v_{\text{ex}}\)) and how quickly the fuel is burned:</p>
\[F_{\text{thrust}} = v_{\text{ex}}\left|\frac{dm}{dt}\right|\]
<p>As fuel burns, the rocket gets lighter, so the same thrust gives more and more acceleration. Adding up all the small speed gains gives the famous <b>rocket equation</b>.</p>
<div class="note">Because of the logarithm, doubling a rocket's speed needs far more than double the fuel. That is why rockets are built in <b>stages</b> and drop empty tanks on the way up.</div>`,
keys:[{t:"Thrust",f:R`F_{\text{thrust}} = v_{\text{ex}}\left|\frac{dm}{dt}\right|`},{t:"Rocket equation (no gravity)",f:R`v - v_0 = v_{\text{ex}}\ln\frac{m_0}{m}`}],
deriv:[{h:"The rocket equation",s:[R`At time \(t\) the rocket has mass \(m\) and speed \(v\). In time \(dt\) it ejects fuel of mass \(|dm|\) backward at speed \(v_{\text{ex}}\) relative to the rocket.`,R`Momentum conservation in the rocket's own frame: the rocket gains \(m\,dv\) forward while the fuel carries \(|dm|\,v_{\text{ex}}\) backward, so \(m\,dv = -v_{\text{ex}}\,dm\) (\(dm\) is negative because mass decreases).`,R`Rearrange: \(dv = -v_{\text{ex}}\dfrac{dm}{m}\).`,R`Integrate from \(m_0\) to \(m\): \[v - v_0 = v_{\text{ex}}\ln\frac{m_0}{m}\]`]}],
hist:R`The rocket equation was published by the Russian schoolteacher <b>Konstantin Tsiolkovsky</b> (1857–1935) in <b>1903</b>. <b>Robert Goddard</b> launched the first liquid-fuelled rocket in Massachusetts in <b>1926</b>.`,
worked:[{q:"A rocket's exhaust speed is 3000 m/s. It starts at rest with mass 100 000 kg and burns fuel until its mass is 25 000 kg. What speed does it reach (ignoring gravity and air)?",s:[R`\(v = v_{\text{ex}}\ln\dfrac{m_0}{m} = 3000\ln\dfrac{100\,000}{25\,000} = 3000\ln4\).`,R`\(\ln4 = 1.386\), so \(v = 4160\ \text{m/s}\). Even burning 75% of its mass, it does not reach the 7800 m/s needed for orbit, which is why rockets use stages.`]}],
short:[
 {q:"How can a rocket accelerate in empty space with nothing to push on?",a:"It pushes on its own exhaust. The gas is thrown backward, so by momentum conservation (or the third law) the rocket is pushed forward."},
 {q:"Why are rockets built in stages?",a:"Dropping empty tanks and engines reduces the mass that has to be accelerated, so the remaining fuel gives a much bigger speed gain."}],
mcq:[
 {q:"A rocket's thrust depends on…",o:["the air behind it","exhaust speed and fuel burn rate","its colour","only its mass"],a:1,s:"F = v_ex |dm/dt|."},
 {q:"As a rocket burns fuel with constant thrust, its acceleration…",o:["decreases","stays the same","increases","becomes zero"],a:2,s:"Same force, less mass, so more acceleration."},
 {q:"In the rocket equation, the speed gain depends on…",o:["m₀ − m","m₀/m","the logarithm of m₀/m","the square of m₀/m"],a:2,s:"Δv = v_ex ln(m₀/m)."}]}
]};
})();
