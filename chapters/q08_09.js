/* Physicstos · Chapters 8–9: numerical problems, and short questions turned into option-based practice questions. Original. g = 9.80 m/s². */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};
M(8,1,[[0,["To jump higher next time","To make the stopping time longer, so the force is smaller","To reduce your momentum before landing","It makes no difference"],1],[1,["No, never","Yes, if the lighter one moves faster","Only if they have the same speed","Only if both are at rest"],1]]);
M(8,2,[[0,["No, energy is lost so momentum is too","Yes, during the brief collision the large forces are internal","Only if the cars bounce","Only if they stop"],1],[1,["The explosion pushes the air","Total momentum stays zero, so the gun moves back as the bullet moves forward","Gravity acts on the gun","Friction from the hand"],1]]);
M(8,3,[[0,["Inelastic","Perfectly inelastic","Elastic","All of them"],2],[1,["It is destroyed","Into heat, sound and deformation","Into momentum","Into gravitational energy"],1]]);
M(8,4,[[0,["Yes, always","No: a ring's centre of mass is in empty space","Only for solid spheres","Only for symmetric objects"],1],[1,["A straight line downward","A parabola, like a simple projectile","A spiral","It depends on how she twists"],1]]);
M(8,5,[[0,["It can't","It pushes on its own exhaust","It pushes against the vacuum","It uses gravity from the Sun"],1],[1,["To look impressive","Dropping empty tanks reduces the mass left to accelerate","To burn fuel faster","Because one stage would melt"],1]]);
M(9,1,[[0,["Degrees are too small","Because s = rθ and v = rω only work with radians","Radians are more accurate","It is just tradition"],1],[1,["No, outer points turn faster","Yes, every point turns through the same angle in the same time","Only at the rim","Only if it spins slowly"],1]]);
M(9,2,[[0,["v = v₀ + at","x = x₀ + v₀t + ½at²","v² = v₀² + 2a(x − x₀)","x − x₀ = ½(v₀ + v)t"],2],[1,["Positive","Negative (opposite to ω)","Zero","It depends on the radius"],1]]);
M(9,3,[[0,["Near the centre","At the edge","Both the same speed","Neither moves"],1],[1,["No, constant ω means no acceleration","Yes, the centripetal part ω²r toward the axis","Only tangential acceleration","Only if α ≠ 0"],1]]);
M(9,4,[[0,["Doubles","Quadruples","Halves","Stays the same"],1],[1,["The radius","The moment of inertia I","The angular velocity","The torque"],1]]);
M(9,5,[[0,["The hoop is heavier","All of the hoop's mass is at the full radius","The disk spins faster","They are the same"],1],[1,["Yes, one value","No, it depends on the axis","Only for spheres","Only if it is not moving"],1]]);
M(9,6,[[0,["An axis at the edge","An axis through the centre of mass","Any axis gives the same value","The axis farthest away"],1],[1,["Yes","No, only for parallel axes, one through the centre of mass","Only for rods","Only for spheres"],1]]);

N(8,1,[
S("Find the momentum of a 1500 kg car moving at 20 m/s.","30 000 kg·m/s",[R`\(p = mv = 1500\times20 = 3.0\times10^4\) kg·m/s.`]),
S("A 0.15 kg ball moving at 40 m/s is caught and stopped. What impulse does the glove give it?","6.0 N·s, opposite to its motion",[R`\(J = \Delta p = 0 - 0.15\times40 = -6.0\) N·s.`]),
S("A 500 N force acts for 0.020 s. What impulse does it give?","10 N·s",[R`\(J = F\Delta t = 500\times0.020 = 10\) N·s.`]),
S("A 0.40 kg ball hits a wall at 10 m/s and bounces back at 8.0 m/s. Contact lasts 0.030 s. Find the impulse and average force.","7.2 N·s; 240 N",[R`Take the rebound direction as +: \(\Delta p = 0.40(8.0) - 0.40(-10) = 7.2\) kg·m/s.`,R`\(F = 7.2/0.030 = 240\) N. A bounce needs more impulse than just stopping.`]),
L("A 70 kg person lands from a jump at 5.0 m/s. Compare the average force from the ground if she lands stiff-legged (stops in 0.050 s) or bends her knees (stops in 0.40 s).","About 7700 N stiff-legged versus 1560 N with bent knees",[R`Momentum to remove: \(70\times5.0 = 350\) kg·m/s.`,R`Stiff: stopping force \(350/0.050 = 7000\) N, plus her weight 686 N → about 7700 N.`,R`Bent: \(350/0.40 = 875\) N + 686 N → about 1560 N.`,R`Eight times the time, about a fifth of the force.`]),
L("A 75 kg passenger moving at 15 m/s is stopped by an airbag in 0.15 s, or by a dashboard in 0.010 s. Find the average force each time.","7500 N versus 112 500 N",[R`\(\Delta p = 75\times15 = 1125\) kg·m/s in both cases.`,R`Airbag: \(1125/0.15 = 7500\) N.`,R`Dashboard: \(1125/0.010 = 112\,500\) N, fifteen times more.`]),
L("A club hits a 45 g golf ball at rest. The force rises steadily to 1200 N in 2.0 ms, then falls steadily to zero in another 2.0 ms. Find the impulse and the ball's speed.","2.4 N·s; 53 m/s",[R`Impulse = area of the triangle under F–t: \(\tfrac12(0.0040)(1200) = 2.4\) N·s.`,R`\(v = J/m = 2.4/0.045 = 53\) m/s.`])]);
N(8,2,[
S("A 4.0 kg rifle fires a 10 g bullet at 400 m/s. Find the recoil speed.","1.0 m/s",[R`\(0 = 0.010(400) + 4.0v\) → \(v = -1.0\) m/s.`]),
S("A 60 kg skater at rest throws a 2.0 kg ball forward at 10 m/s. How fast does she move back?","0.33 m/s",[R`\(0 = 2.0(10) + 60v\) → \(v = -0.33\) m/s.`]),
S("A 50 kg boy jumps off a 100 kg boat at rest at 3.0 m/s. Find the boat's speed.","1.5 m/s the other way",[R`\(0 = 50(3.0) + 100v\) → \(v = -1.5\) m/s.`]),
L("An 80 kg astronaut floating at rest throws a 4.0 kg wrench at 5.0 m/s. How fast does she drift, and how long to drift 10 m back to her ship?","0.25 m/s; 40 s",[R`\(0 = 4.0(5.0) + 80v\) → \(v = -0.25\) m/s.`,R`\(t = 10/0.25 = 40\) s.`]),
L("A 20 t railway wagon moving at 3.0 m/s couples onto a 10 t wagon at rest. Find their common speed and the kinetic energy lost.","2.0 m/s; 30 kJ",[R`\(20\,000(3.0) = 30\,000v\) → \(v = 2.0\) m/s.`,R`KE before: \(\tfrac12(20\,000)(9.0) = 90\) kJ. After: \(\tfrac12(30\,000)(4.0) = 60\) kJ.`,R`Lost: 30 kJ (heat, sound, deformation of the couplings).`]),
L("A 3.0 kg shell at rest explodes into a 1.0 kg piece moving east at 30 m/s and a 2.0 kg piece. Find the second piece's velocity and the energy released.","15 m/s west; 675 J",[R`\(0 = 1.0(30) + 2.0v\) → \(v = -15\) m/s (west).`,R`Energy: \(\tfrac12(1.0)(900) + \tfrac12(2.0)(225) = 450 + 225 = 675\) J.`])]);
N(8,3,[
S("A 1000 kg car at 20 m/s hits a parked 1500 kg car and they lock together. Find their speed just after.","8.0 m/s",[R`\(1000(20) = 2500v\) → \(v = 8.0\) m/s.`]),
S("In a head-on elastic collision, a moving ball hits an identical ball at rest. What happens?","The first stops; the second moves off with the first's speed",[R`For equal masses, \(v_1 = \dfrac{m_1 - m_2}{m_1 + m_2}v = 0\) and \(v_2 = \dfrac{2m_1}{m_1 + m_2}v = v\).`]),
L("A 2.0 kg cart at 6.0 m/s collides elastically head-on with a 4.0 kg cart at rest. Find both velocities after, and check kinetic energy.","−2.0 m/s and +4.0 m/s; KE 36 J before and after",[R`\(v_1 = \dfrac{2 - 4}{6}(6.0) = -2.0\) m/s (bounces back).`,R`\(v_2 = \dfrac{2(2)}{6}(6.0) = 4.0\) m/s.`,R`Momentum: \(12 = 2(-2) + 4(4) = 12\) ✓.`,R`KE: \(36 = 4 + 32\) ✓.`]),
L("A 10 g bullet embeds in a 2.0 kg wooden block hanging as a pendulum. The block swings up 0.10 m. Find the bullet's speed.","281 m/s",[R`After impact, energy: \(v_b = \sqrt{2gh} = \sqrt{1.96} = 1.40\) m/s.`,R`During impact, momentum: \(0.010v = 2.010(1.40)\).`,R`\(v = 281\) m/s. (Energy is not conserved in the impact itself.)`]),
L("A 0.20 kg puck at 3.0 m/s east hits a 0.30 kg puck at rest. Afterwards the first moves north at 1.2 m/s. Find the second puck's velocity. Was the collision elastic?","2.15 m/s at 22° south of east; no (0.90 J → 0.84 J)",[R`Momentum before: \((0.60, 0)\) kg·m/s.`,R`First puck after: \((0, 0.24)\).`,R`Second: \((0.60, -0.24)\) → \(\vec v = (2.0, -0.80)\) m/s, 2.15 m/s at 22° south of east.`,R`KE before 0.90 J; after \(0.144 + 0.696 = 0.84\) J: slightly inelastic.`])]);
N(8,4,[
S("Masses of 2.0 kg at x = 0 and 3.0 kg at x = 5.0 m. Where is the centre of mass?","x = 3.0 m",[R`\(x_{\rm cm} = \dfrac{2(0) + 3(5.0)}{5.0} = 3.0\) m.`]),
S("Three 1.0 kg masses sit at (0, 0), (2, 0) and (0, 2) m. Find the centre of mass.","(0.67, 0.67) m",[R`\(x = (0 + 2 + 0)/3 = 0.67\); \(y = (0 + 0 + 2)/3 = 0.67\) m.`]),
L("Where is the centre of mass of the Earth–Moon system (M = 5.97 × 10²⁴ kg, m = 7.35 × 10²² kg, 3.84 × 10⁸ m apart)?",R`\(4.7\times10^6\) m from Earth's centre, inside Earth`,[R`\(x = \dfrac{m d}{M + m} = \dfrac{(7.35\times10^{22})(3.84\times10^8)}{6.04\times10^{24}} = 4.7\times10^6\) m.`,R`Earth's radius is 6.4 × 10⁶ m, so the point is about 1700 km below the surface.`]),
L("A 60 kg person walks from one end of a 3.0 m, 120 kg boat to the other (no water friction). How far does the boat move?","1.0 m the other way",[R`No outside horizontal force: the centre of mass stays put.`,R`Person moves 3.0 m relative to the boat; let the boat move d backward. Person's ground displacement: 3.0 − d.`,R`\(60(3.0 - d) = 120d\) → \(d = 1.0\) m.`]),
L("A 2.0 kg firework is launched at 50 m/s, 60° above level ground. At the top it bursts into two equal pieces that land at the same time; one lands 150 m from the launch point. Where does the other land?","292 m from the launch point",[R`Without the burst it would land at \(R = v^2\sin120^\circ/g = 2500(0.866)/9.8 = 221\) m.`,R`The centre of mass still lands there; equal pieces: \(221 = (150 + x)/2\).`,R`\(x = 292\) m.`])]);
N(8,5,[
S("A rocket ejects 10 kg of gas per second at 2500 m/s. Find the thrust.","25 000 N",[R`\(F = v_{\rm ex}\,|dm/dt| = 2500\times10 = 2.5\times10^4\) N.`]),
S("A rocket with exhaust speed 3000 m/s burns until its mass is a quarter of the start. Find its speed gain (no gravity).","4.2 km/s",[R`\(\Delta v = v_{\rm ex}\ln(m_0/m) = 3000\ln4 = 4160\) m/s.`]),
L("A 50 000 kg rocket, 30 000 kg of it fuel, has exhaust speed 3000 m/s and burns 300 kg/s while rising vertically. Find (a) the thrust, (b) the starting acceleration, (c) the speed gain at burnout ignoring gravity.","(a) 9.0 × 10⁵ N; (b) 8.2 m/s²; (c) 2.75 km/s",[R`(a) \(F = 3000\times300 = 9.0\times10^5\) N.`,R`(b) \(a = F/m - g = 18 - 9.8 = 8.2\) m/s².`,R`(c) \(\Delta v = 3000\ln(50/20) = 2750\) m/s.`]),
L("What mass ratio m₀/m does a single-stage rocket with exhaust speed 4.5 km/s need to gain 9.0 km/s?","7.4: over 86% of the launch mass must be fuel",[R`\(9.0 = 4.5\ln(m_0/m)\) → \(\ln(m_0/m) = 2\).`,R`\(m_0/m = e^2 = 7.4\).`,R`Fuel fraction \(1 - 1/7.4 = 0.86\). That is why rockets drop stages.`])]);

N(9,1,[
S("Convert 1200 rpm to rad/s.","126 rad/s",[R`\(1200\times2\pi/60 = 126\) rad/s.`]),
S("How many radians does a wheel turn in 3.0 revolutions?","18.8 rad",[R`\(3.0\times2\pi = 18.8\) rad.`]),
S(R`\(\theta = 2t^3\) rad. Find ω and α at t = 2.0 s.`,"24 rad/s; 24 rad/s²",[R`\(\omega = 6t^2 = 24\) rad/s.`,R`\(\alpha = 12t = 24\) rad/s².`]),
S("An arc of 30 cm on a circle of radius 0.50 m subtends what angle?","0.60 rad (34°)",[R`\(\theta = s/r = 0.30/0.50 = 0.60\) rad = 34°.`]),
L(R`A wheel's angle is \(\theta = 4t - 0.5t^2\) rad. When does it stop, through what angle has it turned, and what was its average angular velocity?`,"4.0 s; 8.0 rad; 2.0 rad/s",[R`\(\omega = 4 - t = 0\) at t = 4.0 s.`,R`\(\theta(4) = 16 - 8 = 8.0\) rad.`,R`Average: \(8.0/4.0 = 2.0\) rad/s.`])]);
N(9,2,[
S("A wheel starts from rest with α = 2.0 rad/s². Find ω and θ after 5.0 s.","10 rad/s; 25 rad",[R`\(\omega = \alpha t = 10\) rad/s.`,R`\(\theta = \tfrac12\alpha t^2 = 25\) rad.`]),
S("A fan at 300 rpm stops in 10 s at steady deceleration. Find α and the number of turns.","−3.1 rad/s²; 25 turns",[R`\(\omega_0 = 31.4\) rad/s → \(\alpha = -31.4/10 = -3.1\) rad/s².`,R`Average 150 rpm for 1/6 min: 25 turns.`]),
L("A drill reaches 2400 rpm from rest in 2.0 s. Find α and the number of turns made.","126 rad/s²; 40 turns",[R`\(\omega = 2400\times2\pi/60 = 251\) rad/s → \(\alpha = 126\) rad/s².`,R`\(\theta = \tfrac12(126)(2.0)^2 = 251\) rad = 40 turns.`]),
L("A wheel spinning at 20 rad/s slows at 4.0 rad/s². How long and through what angle until it stops?","5.0 s; 50 rad (8.0 turns)",[R`\(t = 20/4.0 = 5.0\) s.`,R`\(\theta = \omega_0^2/(2|\alpha|) = 400/8.0 = 50\) rad.`])]);
N(9,3,[
S("A point 0.30 m from the axis turns at 10 rad/s. Find its speed and centripetal acceleration.","3.0 m/s; 30 m/s²",[R`\(v = r\omega = 3.0\) m/s.`,R`\(a = \omega^2r = 30\) m/s².`]),
S("A bike wheel of radius 0.35 m rolls at 7.0 m/s. Find its angular velocity.","20 rad/s",[R`\(\omega = v/r = 7.0/0.35 = 20\) rad/s.`]),
L("A grinding wheel of radius 0.10 m starts from rest with α = 50 rad/s². At t = 1.0 s find ω, the rim speed, and the tangential and radial accelerations.","50 rad/s; 5.0 m/s; 5.0 m/s²; 250 m/s²",[R`\(\omega = 50\) rad/s; \(v = r\omega = 5.0\) m/s.`,R`\(a_{\rm tan} = r\alpha = 5.0\) m/s².`,R`\(a_{\rm rad} = \omega^2r = 250\) m/s²: by far the larger part.`]),
L("A car tyre of radius 0.30 m rolls at 108 km/h. Find its angular velocity, rpm, and the acceleration of a pebble stuck in the tread (relative to the axle).","100 rad/s; 955 rpm; 3000 m/s² (about 300 g)",[R`v = 30 m/s → \(\omega = 30/0.30 = 100\) rad/s.`,R`\(100\times60/2\pi = 955\) rpm.`,R`\(a = \omega^2r = 3000\) m/s².`])]);
N(9,4,[
S(R`A flywheel with I = 2.0 kg·m² spins at 100 rad/s. Find its kinetic energy.`,"10 kJ",[R`\(K = \tfrac12(2.0)(100)^2 = 1.0\times10^4\) J.`]),
L("A 50 kg solid-disk flywheel of radius 0.40 m spins at 3000 rpm. How much energy does it store?","197 kJ (about 0.055 kWh)",[R`\(I = \tfrac12MR^2 = \tfrac12(50)(0.16) = 4.0\) kg·m².`,R`\(\omega = 3000\times2\pi/60 = 314\) rad/s.`,R`\(K = \tfrac12(4.0)(314)^2 = 1.97\times10^5\) J.`]),
L(R`Estimate Earth's rotational kinetic energy (I ≈ 0.33MR², M = 5.97 × 10²⁴ kg, R = 6.37 × 10⁶ m).`,R`about \(2\times10^{29}\) J`,[R`\(I = 0.33(5.97\times10^{24})(6.37\times10^6)^2 = 8.0\times10^{37}\) kg·m².`,R`\(\omega = 2\pi/86\,164 = 7.29\times10^{-5}\) rad/s.`,R`\(K = \tfrac12I\omega^2 = 2.1\times10^{29}\) J.`])]);
N(9,5,[
S("Two 1.0 kg balls sit at the ends of a light 1.0 m rod. Find I about the rod's centre.","0.50 kg·m²",[R`Each is 0.50 m away: \(I = 2(1.0)(0.50)^2 = 0.50\) kg·m².`]),
S("Compare I for a 2.0 kg hoop and a 2.0 kg solid disk, both of radius 0.50 m, about their centres.","Hoop 0.50 kg·m²; disk 0.25 kg·m²",[R`Hoop: \(MR^2 = 0.50\). Disk: \(\tfrac12MR^2 = 0.25\) kg·m².`]),
L("Find I for a 3.0 kg, 1.2 m rod about its centre and about one end.","0.36 kg·m²; 1.44 kg·m²",[R`Centre: \(ML^2/12 = 3.0(1.44)/12 = 0.36\) kg·m².`,R`End: \(ML^2/3 = 1.44\) kg·m², four times larger.`]),
L("A wheel has a 4.0 kg rim of radius 0.40 m and six thin spokes, each 0.20 kg and 0.40 m long. Find its moment of inertia.","0.70 kg·m²",[R`Rim: \(MR^2 = 4.0(0.16) = 0.64\) kg·m².`,R`Each spoke (rod about its end): \(\tfrac13(0.20)(0.16) = 0.0107\).`,R`Six spokes: 0.064. Total 0.70 kg·m².`])]);
N(9,6,[
S("Find I for a 2.0 kg disk of radius 0.30 m about an axis through its rim, perpendicular to the disk.","0.27 kg·m²",[R`\(I = \tfrac12MR^2 + MR^2 = 1.5(2.0)(0.09) = 0.27\) kg·m².`]),
L("A 0.15 kg metre stick pivots at the 20 cm mark. Find its moment of inertia.","0.026 kg·m²",[R`About the centre: \(ML^2/12 = 0.15/12 = 0.0125\) kg·m².`,R`Pivot is d = 0.30 m from the centre.`,R`\(I = 0.0125 + 0.15(0.09) = 0.026\) kg·m².`])]);
})();
