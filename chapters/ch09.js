/* Physicstos · Chapter 9 · Rotational Motion. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[9]={
intro:R`Wheels, fans, planets, figure skaters, hard drives: the world is full of things that spin. This chapter describes rotation with the same care we used for straight-line motion. You will see that every idea from Chapter 2 has a rotational twin.`,
topics:[

{title:"Angular position, velocity and acceleration",
notes:R`<p>A <b>rigid body</b> keeps its shape as it moves. When it spins about a fixed axis, every point moves in a circle, and one angle \(\theta\) describes the whole body.</p>
<p>We measure angles in <b>radians</b>: \(\theta = s/r\), arc length over radius. One full turn is \(2\pi\) rad \(= 360^\circ\), so 1 rad ≈ 57.3°.</p>
<ul><li><b>Angular velocity</b> \(\omega = d\theta/dt\) (rad/s): how fast it turns.</li><li><b>Angular acceleration</b> \(\alpha = d\omega/dt\) (rad/s²): how fast the turning speeds up or slows down.</li></ul>
<p>By convention, counterclockwise rotation is positive. Engines are often rated in rev/min (rpm): 1 rev/min = \(2\pi/60\) rad/s.</p>`,
keys:[{t:"Definitions",f:R`\theta = \frac{s}{r}, \qquad \omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt}`},{t:"Conversions",f:R`2\pi\ \text{rad} = 360^\circ = 1\ \text{rev}`}],
hist:R`The radian was first described by <b>Roger Cotes</b> (1682–1716) in <b>1714</b>. The name "radian" first appeared in print in <b>1873</b>, in exam questions by <b>James Thomson</b> at Queen's College, Belfast.`,
worked:[{q:"A fan spins at 1200 rev/min. What is its angular velocity in rad/s?",s:[R`\(\omega = 1200 \times \dfrac{2\pi}{60} = 126\ \text{rad/s}\).`]},{q:R`A wheel's angle is \(\theta = 2t^3\) rad. Find \(\omega\) and \(\alpha\) at t = 2.0 s.`,s:[R`\(\omega = d\theta/dt = 6t^2 = 24\ \text{rad/s}\).`,R`\(\alpha = d\omega/dt = 12t = 24\ \text{rad/s}^2\).`]}],
short:[{q:"Why do we use radians instead of degrees in rotation formulas?",a:"Because the radian is defined as arc length over radius, formulas like s = rθ and v = rω only work when θ is in radians."},{q:"Do all points on a spinning wheel have the same angular velocity?",a:"Yes. Every point on a rigid body turns through the same angle in the same time."}],
mcq:[{q:"One revolution equals…",o:["π rad","2π rad","360 rad","57.3 rad"],a:1,s:"A full circle is 2π radians."},{q:"A disk turns 30 rad in 5.0 s at steady speed. Its ω is…",o:["6 rad/s","150 rad/s","0.17 rad/s","35 rad/s"],a:0,s:"ω = 30/5.0 = 6 rad/s."},{q:"The unit of angular acceleration is…",o:["rad","rad/s","rad/s²","m/s²"],a:2,s:"α = dω/dt, so rad/s per s."}]},

{title:"Constant angular acceleration",
notes:R`<p>When \(\alpha\) is constant, the equations are <b>exact copies</b> of the straight-line equations from Chapter 2, with \(x\to\theta\), \(v\to\omega\) and \(a\to\alpha\).</p>
<div class="note">Learn the four linear equations once and you get the rotational ones for free. The derivations are identical, step by step.</div>`,
keys:[{t:"Rotation with constant α",f:R`\begin{aligned}\omega &= \omega_0 + \alpha t\\ \theta &= \theta_0 + \omega_0t + \tfrac12\alpha t^2\\ \omega^2 &= \omega_0^2 + 2\alpha(\theta - \theta_0)\\ \theta - \theta_0 &= \tfrac12(\omega_0 + \omega)t\end{aligned}`}],
deriv:[{h:"Same steps as Chapter 2",s:[R`Constant \(\alpha\) means \(\alpha = \dfrac{\omega - \omega_0}{t}\), so \(\omega = \omega_0 + \alpha t\).`,R`The area under the \(\omega\)–\(t\) graph is a rectangle \(\omega_0t\) plus a triangle \(\tfrac12\alpha t^2\), so \(\theta = \theta_0 + \omega_0t + \tfrac12\alpha t^2\).`,R`Eliminate \(t\) between the two to get \(\omega^2 = \omega_0^2 + 2\alpha(\theta - \theta_0)\).`]}],
hist:R`The "same equations for rotation" idea was made systematic by <b>Leonhard Euler</b> (1707–1783), whose <i>Theoria motus corporum solidorum</i> (<b>1765</b>) founded rigid-body dynamics.`,
worked:[{q:"A drill bit speeds up from rest to 300 rad/s in 2.0 s. Find α and the number of turns.",s:[R`\(\alpha = 300/2.0 = 150\ \text{rad/s}^2\).`,R`\(\theta = \tfrac12(150)(2.0)^2 = 300\ \text{rad} = 300/2\pi = 47.7\) turns.`]}],
short:[{q:"Which linear equation matches ω² = ω₀² + 2α(θ − θ₀)?",a:"v² = v₀² + 2a(x − x₀)."},{q:"A wheel slowing down has ω positive. What is the sign of α?",a:"Negative, opposite to ω."}],
mcq:[{q:"A wheel starts at 10 rad/s with α = 2 rad/s². After 5 s, ω is…",o:["10 rad/s","15 rad/s","20 rad/s","30 rad/s"],a:2,s:"ω = 10 + 2 × 5 = 20 rad/s."},{q:"A disk spins down from 40 rad/s to rest with α = −4 rad/s². It turns through…",o:["100 rad","200 rad","400 rad","160 rad"],a:1,s:"0 = 1600 + 2(−4)θ → θ = 200 rad."},{q:"Starting from rest with α = 3 rad/s², the angle after 4 s is…",o:["6 rad","12 rad","24 rad","48 rad"],a:2,s:"θ = ½ × 3 × 16 = 24 rad."}]},

{title:"Linking linear and angular quantities",
notes:R`<p>A point at distance \(r\) from the axis travels a bigger circle than a point near the centre. So although every point shares the same \(\omega\), their <b>linear speeds</b> differ:</p>
\[v = r\omega\]
<p>Its acceleration has two parts: a <b>tangential</b> part \(a_{\tan} = r\alpha\) (speeding up along the circle) and a <b>radial</b> (centripetal) part \(a_{\text{rad}} = v^2/r = \omega^2r\) (pointing to the axis).</p>
<div class="note">This only works with angles in <b>radians</b>. On a merry-go-round, the rider at the edge moves fastest even though everyone turns at the same rate.</div>`,
keys:[{t:"Linear and angular",f:R`s = r\theta, \qquad v = r\omega, \qquad a_{\tan} = r\alpha, \qquad a_{\text{rad}} = \omega^2r`}],
deriv:[{h:"From s = rθ to v = rω",s:[R`The arc travelled is \(s = r\theta\), with \(r\) fixed.`,R`Differentiate: \(v = \dfrac{ds}{dt} = r\dfrac{d\theta}{dt} = r\omega\).`,R`Differentiate again: \(a_{\tan} = \dfrac{dv}{dt} = r\alpha\).`,R`Centripetal part from Chapter 3: \(a_{\text{rad}} = \dfrac{v^2}{r} = \dfrac{(r\omega)^2}{r} = \omega^2r\).`]}],
anim:"circular",
hist:R`Chain-and-gear drives use \(v = r\omega\): a bike's chain moves at one speed, so small gears spin faster. The modern safety bicycle with a chain drive was built by <b>John Kemp Starley</b> in <b>1885</b>.`,
worked:[{q:"A 0.30 m radius bike wheel turns at 20 rad/s. How fast is the bike moving, and what is the centripetal acceleration of a point on the rim?",s:[R`\(v = r\omega = 0.30 \times 20 = 6.0\ \text{m/s}\).`,R`\(a_{\text{rad}} = \omega^2r = 400 \times 0.30 = 120\ \text{m/s}^2\), about 12 g.`]}],
short:[{q:"On a spinning record, which moves faster: a point near the centre or at the edge?",a:"The edge. Both share ω, but v = rω grows with r."},{q:"Can a point on a wheel spinning at constant ω have acceleration?",a:"Yes, the centripetal part ω²r toward the axis. Only the tangential part is zero."}],
mcq:[{q:"A point 0.5 m from the axis on a wheel at 10 rad/s moves at…",o:["0.05 m/s","5 m/s","20 m/s","50 m/s"],a:1,s:"v = rω = 0.5 × 10 = 5 m/s."},{q:"Doubling ω makes the centripetal acceleration…",o:["double","four times","half","the same"],a:1,s:"a_rad = ω²r."},{q:"Tangential acceleration is zero when…",o:["ω is zero","α is zero","r is large","the wheel is heavy"],a:1,s:"a_tan = rα."}]},

{title:"Rotational kinetic energy",
notes:R`<p>A spinning object has kinetic energy even if its centre stays put, because every particle in it is moving. Adding \(\tfrac12mv^2\) for every particle gives:</p>
\[K = \tfrac12I\omega^2\]
<p>where \(I\) is the <b>moment of inertia</b> (next topic). It plays the role of mass for rotation: \(\tfrac12mv^2\) becomes \(\tfrac12I\omega^2\).</p>
<div class="note">Flywheels store energy this way. Some buses and racing cars capture braking energy by spinning up a heavy flywheel, then use it to accelerate again.</div>`,
keys:[{t:"Rotational kinetic energy",f:R`K = \tfrac12I\omega^2`}],
deriv:[{h:"Adding up the particles",s:[R`Particle \(i\) has mass \(m_i\) at distance \(r_i\), so its speed is \(v_i = r_i\omega\).`,R`Its kinetic energy: \(\tfrac12m_iv_i^2 = \tfrac12m_ir_i^2\omega^2\).`,R`Sum over all particles: \(K = \tfrac12\left(\sum m_ir_i^2\right)\omega^2\).`,R`Call the bracket \(I\), the moment of inertia: \(K = \tfrac12I\omega^2\).`]}],
hist:R`Flywheels are ancient: the <b>potter's wheel</b>, used in Mesopotamia around <b>3500 BC</b>, kept spinning between kicks because of its rotational kinetic energy.`,
worked:[{q:R`A flywheel with \(I = 2.0\ \text{kg\,m}^2\) spins at 300 rad/s. How much energy does it store?`,s:[R`\(K = \tfrac12(2.0)(300)^2 = 90\,000\ \text{J} = 90\ \text{kJ}\).`]}],
short:[{q:"If a wheel spins twice as fast, how does its kinetic energy change?",a:"It becomes four times larger, since K = ½Iω²."},{q:"What plays the role of mass in rotational kinetic energy?",a:"The moment of inertia I."}],
mcq:[{q:"A disk with I = 4 kg·m² spins at 5 rad/s. Its KE is…",o:["10 J","20 J","50 J","100 J"],a:2,s:"K = ½ × 4 × 25 = 50 J."},{q:"Rotational KE depends on…",o:["only mass","I and ω","only ω","only radius"],a:1,s:"K = ½Iω²."},{q:"Two wheels have the same ω; wheel A has twice the I of B. A's KE is…",o:["half","the same","twice","four times"],a:2,s:"K ∝ I at fixed ω."}]},

{title:"Moment of inertia",
notes:R`<p>The <b>moment of inertia</b> measures how hard it is to change an object's rotation:</p>
\[I = \sum m_ir_i^2 = \int r^2\,dm\]
<p>It depends not just on mass but on <b>where the mass is</b>. Mass far from the axis counts much more, because of the \(r^2\).</p>
<ul><li>Thin hoop (all mass at the rim): \(I = MR^2\)</li><li>Solid disk or cylinder: \(I = \tfrac12MR^2\)</li><li>Solid sphere: \(I = \tfrac25MR^2\)</li><li>Thin rod about its centre: \(I = \tfrac1{12}ML^2\); about one end: \(I = \tfrac13ML^2\)</li></ul>
<div class="note">A tightrope walker carries a long pole to raise her moment of inertia, so she rotates (and tips) more slowly, giving her time to correct her balance.</div>`,
keys:[{t:"Definition",f:R`I = \sum m_ir_i^2 = \int r^2\,dm`},{t:"Common shapes",f:R`I_{\text{hoop}} = MR^2,\quad I_{\text{disk}} = \tfrac12MR^2,\quad I_{\text{sphere}} = \tfrac25MR^2,\quad I_{\text{rod, centre}} = \tfrac1{12}ML^2`}],
deriv:[{h:"Moment of inertia of a thin rod about one end",s:[R`A rod of mass \(M\), length \(L\). A slice of length \(dx\) at distance \(x\) has mass \(dm = (M/L)\,dx\).`,R`\(I = \displaystyle\int_0^L x^2\frac{M}{L}\,dx = \frac{M}{L}\cdot\frac{L^3}{3}\).`,R`So \(I = \tfrac13ML^2\).`]}],
fig:R`<svg viewBox="0 0 520 190" role="img" aria-label="Hoop, solid disk and solid sphere of the same mass and radius, with moments of inertia MR squared, one half MR squared and two fifths MR squared">
<rect width="520" height="190" rx="16" fill="var(--soft)"/>
<circle cx="95" cy="85" r="50" fill="none" stroke="#2448d8" stroke-width="10"/><circle cx="260" cy="85" r="50" fill="#0f9d8a"/><circle cx="425" cy="85" r="50" fill="#ff5a36"/><ellipse cx="425" cy="85" rx="50" ry="14" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700" fill="currentColor" text-anchor="middle"><text x="95" y="166">hoop: MR²</text><text x="260" y="166">disk: ½MR²</text><text x="425" y="166">sphere: ⅖MR²</text></g></svg>`,
cap:"Same mass, same radius, different I: the more mass near the rim, the harder to spin.",
hist:R`<b>Leonhard Euler</b> introduced the term <i>moment of inertia</i> in <b>1765</b>. <b>Christiaan Huygens</b> had already used the same sum \(\sum mr^2\) in <b>1673</b> to work out the period of swinging pendulums.`,
worked:[{q:"Find I for a 2.0 kg solid disk of radius 0.25 m, and for a 2.0 kg hoop of the same radius.",s:[R`Disk: \(I = \tfrac12(2.0)(0.25)^2 = 0.0625\ \text{kg\,m}^2\).`,R`Hoop: \(I = (2.0)(0.25)^2 = 0.125\ \text{kg\,m}^2\), twice as much.`]}],
short:[{q:"Why does a hoop have a larger moment of inertia than a disk of the same mass and radius?",a:"All of the hoop's mass is at the maximum distance R, while much of the disk's mass is closer to the axis."},{q:"Does an object have one fixed moment of inertia?",a:"No. It depends on which axis it rotates about."}],
mcq:[{q:"Which has the largest I (same M and R)?",o:["solid sphere","solid disk","hoop","they are equal"],a:2,s:"Hoop: MR², the largest."},{q:"A 3 kg rod, 2 m long, spins about its centre. I is…",o:["1 kg·m²","2 kg·m²","4 kg·m²","12 kg·m²"],a:0,s:"I = (1/12)(3)(4) = 1 kg·m²."},{q:"Moving mass farther from the axis makes I…",o:["smaller","larger","unchanged","zero"],a:1,s:"I grows with r²."}]},

{title:"Parallel-axis theorem",
notes:R`<p>Tables usually give \(I\) about an axis through the <b>centre of mass</b>. To rotate about any other axis <b>parallel</b> to it, a distance \(d\) away, just add \(Md^2\):</p>
\[I_P = I_{\text{cm}} + Md^2\]
<p>This tells us something useful: the moment of inertia is always <b>smallest</b> about an axis through the centre of mass.</p>`,
keys:[{t:"Parallel-axis theorem",f:R`I_P = I_{\text{cm}} + Md^2`}],
deriv:[{h:"Check with a rod",s:[R`About its centre, a rod has \(I_{\text{cm}} = \tfrac1{12}ML^2\).`,R`Its end is \(d = L/2\) from the centre: \(I_{\text{end}} = \tfrac1{12}ML^2 + M\left(\tfrac L2\right)^2 = \tfrac1{12}ML^2 + \tfrac14ML^2\).`,R`\(= \tfrac13ML^2\), exactly what we found by integration in the previous topic.`]}],
hist:R`This result is often called <b>Steiner's theorem</b> after the Swiss mathematician <b>Jakob Steiner</b> (1796–1863), though <b>Christiaan Huygens</b> used it for pendulums in <b>1673</b>.`,
worked:[{q:"A 1.0 kg solid disk of radius 0.20 m spins about an axis through its rim, parallel to its central axis. Find I.",s:[R`\(I_{\text{cm}} = \tfrac12(1.0)(0.20)^2 = 0.020\ \text{kg\,m}^2\), \(d = 0.20\) m.`,R`\(I_P = 0.020 + (1.0)(0.20)^2 = 0.060\ \text{kg\,m}^2\).`]}],
short:[{q:"About which axis is an object's moment of inertia smallest?",a:"An axis through its centre of mass (among all parallel axes)."},{q:"Can you use the parallel-axis theorem between two axes that are not parallel?",a:"No. It only works for parallel axes, one of which passes through the centre of mass."}],
mcq:[{q:"I_cm = 2 kg·m², M = 4 kg, d = 1 m. I about the new axis is…",o:["2 kg·m²","4 kg·m²","6 kg·m²","8 kg·m²"],a:2,s:"2 + 4 × 1² = 6 kg·m²."},{q:"The parallel-axis theorem adds…",o:["Md","Md²","½Md²","M/d²"],a:1,s:"I_P = I_cm + Md²."},{q:"Spinning a bat about its handle end, rather than its middle, makes I…",o:["smaller","larger","the same","zero"],a:1,s:"Any axis away from the centre of mass adds Md²."}]}
]};
})();
