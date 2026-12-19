/* Physicstos · Chapter 10 · Torque and Angular Momentum. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[10]={
intro:R`Chapter 9 described rotation. Now we explain it. Force causes linear acceleration; its rotational twin, torque, causes angular acceleration. And momentum has a twin too, angular momentum, which explains spinning skaters, gyroscopes and why planets keep turning.`,
topics:[

{title:"Torque",
notes:R`<p>Push a door near the hinge and it barely moves; push at the handle and it swings easily. What matters for rotation is not just the force but <b>where</b> and <b>at what angle</b> it acts. That combination is the <b>torque</b>:</p>
\[\tau = rF\sin\phi = Fl\]
<p>\(r\) is the distance from the axis to where the force acts, and \(\phi\) is the angle between \(\vec r\) and \(\vec F\). The <b>lever arm</b> \(l = r\sin\phi\) is the perpendicular distance from the axis to the force's line of action.</p>
<p>Torque is a vector, \(\vec\tau = \vec r\times\vec F\), pointing along the axis (right-hand rule). Units: N·m (not joules, even though the units look the same).</p>`,
keys:[{t:"Torque",f:R`\tau = rF\sin\phi = Fl, \qquad \vec\tau = \vec r\times\vec F`}],
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="Wrench turning a bolt: a force at the end of the handle, the radius r, the angle phi and the perpendicular lever arm">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
<defs><marker id="m101" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker></defs>
<circle cx="90" cy="130" r="18" fill="currentColor" opacity=".7"/><rect x="90" y="122" width="300" height="16" rx="8" fill="#2448d8"/>
<line x1="380" y1="130" x2="440" y2="40" stroke="#ff5a36" stroke-width="5" marker-end="url(#m101)"/>
<line x1="90" y1="130" x2="214" y2="16" stroke="#0f9d8a" stroke-width="3" stroke-dasharray="6 5"/><line x1="380" y1="130" x2="320" y2="220" stroke="#ff5a36" stroke-width="2" stroke-dasharray="4 5" opacity=".6"/>
<path d="M420 130 A40 40 0 0 0 402 97" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700"><text x="230" y="160" fill="#2448d8">r</text><text x="448" y="42" fill="#ff5a36">F</text><text x="424" y="112" fill="currentColor">φ</text><text x="120" y="56" fill="#0f9d8a">lever arm l = r sin φ</text><text x="64" y="172" fill="currentColor">axis</text></g></svg>`,
cap:"Only the part of F perpendicular to the wrench turns the bolt. A longer wrench gives more torque.",
hist:R`<b>Archimedes</b> (c. 287–212 BC) stated the law of the lever, and reportedly said "Give me a place to stand and I will move the Earth." The word "torque" (from Latin <i>torquere</i>, to twist) was introduced by <b>James Thomson</b> in <b>1884</b>.`,
worked:[{q:"A plumber pushes with 80 N at the end of a 0.30 m wrench, at 60° to the handle. Find the torque.",s:[R`\(\tau = rF\sin\phi = (0.30)(80)\sin60^\circ = 20.8\ \text{N\,m}\).`]}],
short:[{q:"Why are door handles placed far from the hinges?",a:"A larger distance r gives a larger torque for the same force, so the door is easier to open."},{q:"When is the torque from a force zero?",a:"When the force points straight through the axis (φ = 0° or 180°) or acts at the axis itself (r = 0)."}],
mcq:[{q:"A 10 N force acts perpendicular at 0.5 m from an axis. The torque is…",o:["0.05 N·m","5 N·m","10 N·m","20 N·m"],a:1,s:"τ = rF = 0.5 × 10 = 5 N·m."},{q:"Pushing on a door straight toward the hinge produces…",o:["maximum torque","zero torque","negative torque","half torque"],a:1,s:"φ = 0, so sin φ = 0."},{q:"Torque is the rotational version of…",o:["mass","force","velocity","energy"],a:1,s:"Torque causes angular acceleration as force causes linear acceleration."}]},

{title:"Torque and angular acceleration",
notes:R`<p>Here is Newton's second law for rotation:</p>
\[\sum\tau = I\alpha\]
<p>Compare with \(\sum F = ma\): torque replaces force, moment of inertia replaces mass, angular acceleration replaces acceleration.</p>
<div class="note">Problems often mix both laws. A bucket hanging from a rope wound on a pulley: use \(\sum F = ma\) for the bucket, \(\sum\tau = I\alpha\) for the pulley, and link them with \(a = r\alpha\).</div>`,
keys:[{t:"Second law for rotation",f:R`\sum\tau_z = I\alpha_z`}],
deriv:[{h:"From F = ma to τ = Iα",s:[R`Particle \(i\) at radius \(r_i\) feels a tangential force \(F_i\): \(F_i = m_ia_{\tan,i} = m_ir_i\alpha\).`,R`Multiply by \(r_i\) to get its torque: \(\tau_i = m_ir_i^2\alpha\).`,R`Sum over all particles (internal torques cancel in pairs): \(\sum\tau = \left(\sum m_ir_i^2\right)\alpha = I\alpha\).`]}],
hist:R`<b>Leonhard Euler</b> wrote down \(\tau = I\alpha\) and its 3D generalisation, now called <b>Euler's equations</b>, in <b>1765</b>.`,
worked:[{q:"A cable pulls with 40 N tangentially on the rim of a 0.50 m radius pulley with I = 2.0 kg·m². Find α.",s:[R`\(\tau = rF = (0.50)(40) = 20\ \text{N\,m}\).`,R`\(\alpha = \tau/I = 20/2.0 = 10\ \text{rad/s}^2\).`]}],
short:[{q:"What plays the role of mass in τ = Iα?",a:"The moment of inertia I."},{q:"Why is it harder to spin up a bicycle wheel with weights near the rim?",a:"Mass near the rim raises I, so the same torque gives a smaller angular acceleration."}],
mcq:[{q:"A net torque of 12 N·m acts on a wheel with I = 3 kg·m². α is…",o:["0.25 rad/s²","4 rad/s²","9 rad/s²","36 rad/s²"],a:1,s:"α = 12/3 = 4 rad/s²."},{q:"If torque doubles and I stays the same, α…",o:["halves","doubles","quadruples","stays"],a:1,s:"α = τ/I."},{q:"In a pulley problem, the link between a and α is…",o:["a = α/r","a = rα","a = r²α","a = α"],a:1,s:"The rope moves with the rim: a = rα."}]},

{title:"Rolling without slipping",
notes:R`<p>A rolling ball or wheel both <b>moves</b> and <b>spins</b>. If it does not slip, the contact point is momentarily at rest, and the speed of the centre is tied to the spin:</p>
\[v_{\text{cm}} = R\omega\]
<p>The total kinetic energy is the sum of the two parts:</p>
\[K = \tfrac12Mv_{\text{cm}}^2 + \tfrac12I_{\text{cm}}\omega^2\]
<div class="note">Race a hoop, a disk and a solid sphere down a ramp. The <b>sphere wins</b>, then the disk, then the hoop. Mass and size don't matter, only how the mass is spread: objects with more of their energy in spinning have less left for moving forward.</div>`,
keys:[{t:"Rolling condition",f:R`v_{\text{cm}} = R\omega`},{t:"Kinetic energy of rolling",f:R`K = \tfrac12Mv_{\text{cm}}^2 + \tfrac12I_{\text{cm}}\omega^2`},{t:"Speed at the bottom of a ramp of height h",f:R`v = \sqrt{\frac{2gh}{1 + I_{\text{cm}}/MR^2}}`}],
deriv:[{h:"Speed after rolling down a height h",s:[R`Energy conservation (rolling without slipping does no friction work): \(Mgh = \tfrac12Mv^2 + \tfrac12I\omega^2\).`,R`Use \(\omega = v/R\): \(Mgh = \tfrac12Mv^2\left(1 + \dfrac{I}{MR^2}\right)\).`,R`Solve: \(v = \sqrt{\dfrac{2gh}{1 + I/MR^2}}\).`,R`Sphere (\(I/MR^2 = 2/5\)): \(v = \sqrt{10gh/7}\). Disk (1/2): \(\sqrt{4gh/3}\). Hoop (1): \(\sqrt{gh}\). The sphere is fastest.`]}],
hist:R`Galileo rolled balls down ramps (<b>1604</b>) to slow free fall, but did not know that spinning takes part of the energy. The correction was understood only after Euler's rigid-body theory (<b>1765</b>).`,
worked:[{q:"A solid ball rolls from rest down a 1.4 m high ramp. How fast is it going at the bottom?",s:[R`\(v = \sqrt{10gh/7} = \sqrt{10(9.80)(1.4)/7} = 4.4\ \text{m/s}\).`,R`A sliding (frictionless) block would reach \(\sqrt{2gh} = 5.2\) m/s; the ball is slower because some energy goes into spin.`]}],
short:[{q:"What is the velocity of the contact point of a wheel rolling without slipping?",a:"Zero, at that instant."},{q:"Does friction do work on an object rolling without slipping?",a:"No. Static friction acts at the contact point, which is not moving, so it does no work."}],
mcq:[{q:"A hoop and a solid disk race down a ramp. The winner is…",o:["the hoop","the disk","a tie","the heavier one"],a:1,s:"The disk has smaller I/MR², so more energy goes into forward motion."},{q:"A wheel of radius 0.4 m rolls at 8 m/s. Its ω is…",o:["3.2 rad/s","20 rad/s","32 rad/s","0.05 rad/s"],a:1,s:"ω = v/R = 8/0.4 = 20 rad/s."},{q:"For a rolling hoop, the fraction of its KE that is rotational is…",o:["0","1/3","1/2","2/3"],a:2,s:"For a hoop, ½Iω² = ½Mv², exactly equal to the translational part."}]},

{title:"Work and power in rotation",
notes:R`<p>A torque that turns something through an angle does work, just as a force that moves something through a distance does:</p>
\[W = \int\tau\,d\theta \quad(= \tau\,\Delta\theta \text{ for constant torque})\]
<p>The work–energy theorem becomes \(W_{\text{tot}} = \Delta(\tfrac12I\omega^2)\). And power, the rate of doing work, is:</p>
\[P = \tau\omega\]
<div class="note">This is why car engines are described by both torque and power. High torque gives strong pulling at low revs; power, \(P = \tau\omega\), tells you how much work the engine does per second.</div>`,
keys:[{t:"Work by a torque",f:R`W = \int_{\theta_1}^{\theta_2}\tau\,d\theta`},{t:"Rotational power",f:R`P = \tau\omega`}],
hist:R`<b>James Watt</b> measured engine power by its rotating output shaft, and in <b>1782</b> defined the horsepower from mill horses walking in a circle turning a shaft.`,
worked:[{q:"A car engine produces 300 N·m of torque at 4000 rev/min. What is its power?",s:[R`\(\omega = 4000 \times 2\pi/60 = 419\ \text{rad/s}\).`,R`\(P = \tau\omega = 300 \times 419 = 1.26\times10^5\ \text{W} = 126\ \text{kW}\) (about 168 hp).`]}],
short:[{q:"What is the rotational version of P = Fv?",a:"P = τω."},{q:"Does a torque do work on a wheel that doesn't turn?",a:"No. With Δθ = 0, W = τΔθ = 0."}],
mcq:[{q:"A 10 N·m torque turns a wheel through 5 rad. The work done is…",o:["2 J","15 J","50 J","500 J"],a:2,s:"W = τΔθ = 50 J."},{q:"A motor gives 20 N·m at 50 rad/s. Its power is…",o:["0.4 W","70 W","1000 W","2500 W"],a:2,s:"P = 20 × 50 = 1000 W."},{q:"Rotational work is measured in…",o:["N·m (joules)","rad","W","N/m"],a:0,s:"Work is energy: joules."}]},

{title:"Angular momentum and its conservation",
notes:R`<p>For a rotating rigid body, <b>angular momentum</b> is:</p>
\[L = I\omega\]
<p>Torque changes angular momentum, just as force changes linear momentum: \(\sum\tau = dL/dt\).</p>
<div class="note"><b>Conservation of angular momentum:</b> if the net external torque is zero, \(L\) stays constant. So if \(I\) decreases, \(\omega\) must increase.</div>
<p>A figure skater pulls her arms in: her \(I\) drops, so she spins much faster. A diver tucks to somersault quickly, then stretches out to slow down before entering the water. A collapsing star can shrink into a neutron star spinning hundreds of times per second.</p>`,
keys:[{t:"Angular momentum",f:R`L = I\omega, \qquad \vec L = \vec r\times\vec p \text{ (one particle)}`},{t:"Torque and conservation",f:R`\sum\vec\tau = \frac{d\vec L}{dt}, \qquad I_1\omega_1 = I_2\omega_2 \text{ if } \sum\tau = 0`}],
anim:"skater",
hist:R`<b>Johannes Kepler</b> found in <b>1609</b> that a planet sweeps out equal areas in equal times. Newton later showed this is exactly conservation of angular momentum for an orbit. The modern form was stated by <b>Euler</b> in <b>1775</b>.`,
worked:[{q:"A skater spins at 2.0 rev/s with I = 4.0 kg·m². She pulls her arms in, reducing I to 1.6 kg·m². How fast does she spin now?",s:[R`\(I_1\omega_1 = I_2\omega_2\): \(\omega_2 = \dfrac{4.0}{1.6}(2.0) = 5.0\ \text{rev/s}\).`,R`Her kinetic energy increases (from \(\tfrac12I\omega^2\)): the extra comes from the work her arms do pulling inward.`]}],
short:[{q:"Why does a skater spin faster when she pulls in her arms?",a:"No outside torque acts, so L = Iω is constant. Pulling in her arms lowers I, so ω must increase."},{q:"Is kinetic energy conserved when the skater pulls her arms in?",a:"No, it increases. Her muscles do work pulling her arms inward."}],
mcq:[{q:"A disk with I = 2 kg·m² spins at 3 rad/s. Its L is…",o:["1.5","5","6","18 kg·m²/s"],a:2,s:"L = Iω = 6 kg·m²/s."},{q:"If I halves with no external torque, ω…",o:["halves","doubles","stays","quadruples"],a:1,s:"Iω is constant."},{q:"Angular momentum changes only when there is…",o:["any force","a net external torque","friction","motion"],a:1,s:"ΣΤ = dL/dt."}]},

{title:"Gyroscopes and precession",
notes:R`<p>A spinning top that leans over does not simply fall. Instead, its axis slowly sweeps around in a circle. This is <b>precession</b>.</p>
<p>Gravity pulls the top down, which creates a torque. But torque changes the <b>direction</b> of the large angular momentum vector, not its size, and that change is <b>sideways</b>, so the axis swings around.</p>
<p>The faster the spin, the larger \(L\), and the slower the precession:</p>
\[\Omega = \frac{wr}{I\omega}\]
<div class="note">Gyroscopes keep their direction in space, so they are used in ship compasses, aircraft instruments, spacecraft and the motion sensors in your phone (tiny vibrating versions).</div>`,
keys:[{t:"Precession angular speed",f:R`\Omega = \frac{d\phi}{dt} = \frac{wr}{I\omega}`}],
deriv:[{h:"Precession rate",s:[R`Weight \(w\) acts at distance \(r\) from the pivot: torque \(\tau = wr\), horizontal and perpendicular to \(\vec L\).`,R`In time \(dt\), \(\vec L\) changes by \(d\vec L = \vec\tau\,dt\) sideways, so it turns through \(d\phi = dL/L = wr\,dt/(I\omega)\).`,R`Divide by \(dt\): \(\Omega = \dfrac{wr}{I\omega}\).`]}],
hist:R`<b>Léon Foucault</b> named the gyroscope in <b>1852</b> ("viewing the turning"), using one to show Earth's rotation. Earth itself precesses like a slow top, once every <b>26 000 years</b>, a fact discovered by <b>Hipparchus</b> around <b>130 BC</b>.`,
worked:[{q:"A gyroscope's rotor has I = 0.0040 kg·m² and spins at 200 rad/s. Its 2.0 N weight acts 0.050 m from the pivot. Find the precession rate.",s:[R`\(\Omega = \dfrac{wr}{I\omega} = \dfrac{(2.0)(0.050)}{(0.0040)(200)} = 0.125\ \text{rad/s}\).`,R`One full precession takes \(2\pi/0.125 = 50\ \text{s}\).`]}],
short:[{q:"Why doesn't a fast-spinning top fall over immediately?",a:"Gravity's torque changes the direction of its large angular momentum sideways, so the axis precesses instead of tipping."},{q:"What happens to the precession rate as the top slows down?",a:"It increases, since Ω = wr/(Iω) grows as ω falls, until the top wobbles and falls."}],
mcq:[{q:"Spinning a gyroscope faster makes its precession…",o:["faster","slower","stop entirely","reverse"],a:1,s:"Ω ∝ 1/ω."},{q:"In precession, gravity's torque mainly changes L's…",o:["size","direction","units","nothing"],a:1,s:"The torque is perpendicular to L."},{q:"Earth's axis precesses once in about…",o:["1 year","100 years","26 000 years","1 million years"],a:2,s:"About 26 000 years."}]}
]};
})();
