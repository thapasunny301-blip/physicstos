/* Physicstos · additions 2: new step-by-step derivations with figures. Original text written for Physicstos. */
(()=>{const R=String.raw,B=window.PT_CH,P=(n,i)=>B[n].topics[i-1];
const T=(x,y,t,c='currentColor',s=12,a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Inter,sans-serif" font-size="${s}" font-weight="700" fill="${c}">${t}</text>`;
const A=(x1,y1,x2,y2,c='currentColor',w=3)=>{const a=Math.atan2(y2-y1,x2-x1),h=11;return `<line x1="${x1}" y1="${y1}" x2="${(x2-Math.cos(a)*h*.7).toFixed(1)}" y2="${(y2-Math.sin(a)*h*.7).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2} L${(x2-h*Math.cos(a-.42)).toFixed(1)} ${(y2-h*Math.sin(a-.42)).toFixed(1)} L${(x2-h*Math.cos(a+.42)).toFixed(1)} ${(y2-h*Math.sin(a+.42)).toFixed(1)}Z" fill="${c}"/>`};
const box=(h=220)=>`<rect width="520" height="${h}" rx="16" fill="var(--soft)"/>`;
const svg=(lab,body,h=220)=>`<svg viewBox="0 0 520 ${h}" role="img" aria-label="${lab}">${box(h)}${body}</svg>`;
const curve=(f,x0,x1,X,Y,n=160)=>Array.from({length:n+1},(_,i)=>{const x=x0+(x1-x0)*i/n;return (i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}).join(' ');
const D=(n,i,d)=>{const t=P(n,i);(t.deriv=t.deriv||[]).push(d)};

D(3,5,{h:"Adding velocities between frames",
fig:svg("A boat heading straight across a river while the current carries it downstream; the boat's velocity relative to water and the water's velocity relative to the bank add to give the velocity relative to the bank",
`<rect x="20" y="40" width="480" height="140" fill="#bfe3ff" opacity=".5"/>${A(120,170,120,70,'#2448d8')}${A(120,70,240,70,'#0f9d8a')}${A(120,170,240,70,'#ff5a36',4)}${T(60,120,'v(B/W)','#2448d8')}${T(150,62,'v(W/E)','#0f9d8a')}${T(200,140,'v(B/E)','#ff5a36')}${T(300,100,'boat relative to Earth =')}${T(300,120,'boat relative to water')}${T(300,140,'+ water relative to Earth')}${T(260,205,'bank','currentColor',12,'middle')}${T(260,30,'bank','currentColor',12,'middle')}`),
cap:"The boat points across, but the current carries it downstream: the velocities add as vectors.",
given:[R`Boat B moves relative to water W; water moves relative to Earth E.`,R`Position of B from E = position of B from W + position of W from E.`],
s:[R`<b>Positions add.</b> \(\vec r_{B/E} = \vec r_{B/W} + \vec r_{W/E}\): to get from the bank to the boat, go to a point in the water, then from it to the boat.`,R`<b>Differentiate with time.</b> The rate of change of each position is a velocity: \(\dfrac{d\vec r_{B/E}}{dt} = \dfrac{d\vec r_{B/W}}{dt} + \dfrac{d\vec r_{W/E}}{dt}\).`,R`<b>So</b> \[\vec v_{B/E} = \vec v_{B/W} + \vec v_{W/E}\]`,R`<b>Reverse a velocity</b> by swapping letters and the sign: \(\vec v_{W/B} = -\vec v_{B/W}\).`],
result:R`\vec v_{A/C} = \vec v_{A/B} + \vec v_{B/C}`,rnote:"Read it like a chain: A relative to B, then B relative to C, gives A relative to C. (At speeds near light, relativity changes this.)"});

D(7,2,{h:"Energy stored in a stretched spring",
fig:svg("Graph of spring force against stretch: a straight line through the origin with slope k; the triangular area under it up to stretch x is shaded and equals one half k x squared",
`<line x1="60" y1="190" x2="480" y2="190" stroke="currentColor" stroke-width="2" opacity=".5"/><line x1="60" y1="190" x2="60" y2="20" stroke="currentColor" stroke-width="2" opacity=".5"/><path d="M60 190 L360 50 L360 190 Z" fill="#2448d8" opacity=".2"/><line x1="60" y1="190" x2="440" y2="13" stroke="#2448d8" stroke-width="3.5"/>${T(470,210,'x','currentColor',13,'end')}${T(20,30,'F = kx')}${T(360,210,'x','currentColor',12,'middle')}${T(366,50,'kx')}${T(230,165,'area = ½ (x)(kx)','#2448d8',13,'middle')}`),
cap:"The work to stretch a spring is the triangle under its force–stretch line.",
given:[R`Hooke's law: to hold a spring stretched by \(x\) you pull with \(F = kx\).`,R`Work done by a varying force: \(W = \int F\,dx\).`],
s:[R`<b>Stretch slowly from 0 to x.</b> At each stretch \(x'\) you pull with \(kx'\).`,R`<b>Work for a tiny extra stretch</b> \(dx'\): \(dW = kx'\,dx'\).`,R`<b>Add them up.</b> \(W = \int_0^x kx'\,dx' = k\left[\tfrac12x'^2\right]_0^x = \tfrac12kx^2\).`,R`<b>Same answer from the graph:</b> a triangle of base \(x\) and height \(kx\) has area \(\tfrac12(x)(kx)\).`,R`<b>Stored energy.</b> This work is stored in the spring and comes back when it is released: \(U_{\text{el}} = \tfrac12kx^2\). It works for compression too, since \(x^2\) is positive.`],
result:R`U_{\text{el}} = \tfrac12kx^2`,rnote:"Doubling the stretch stores four times the energy."});

D(8,4,{h:"The centre of mass moves as if all forces acted on one point",
fig:svg("A thrown spanner spinning through the air: its centre of mass, marked with a red dot, follows a smooth parabola while the ends twist around it",
`<path d="M40 190 Q260 -60 480 190" fill="none" stroke="#ff5a36" stroke-width="2" stroke-dasharray="6 6"/>${[0,1,2,3,4,5].map(k=>{const t=k/5,x=40+440*t,y=190-500*t*(1-t)*.5,a=k*1.1;return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a*57.3).toFixed(0)})"><rect x="-26" y="-4" width="52" height="8" rx="3" fill="#2448d8"/><circle cx="-26" cy="0" r="8" fill="none" stroke="#2448d8" stroke-width="4"/><circle r="4" fill="#ff5a36"/></g>`}).join('')}${T(260,210,'the red dot (centre of mass) follows a parabola','#ff5a36',12,'middle')}`),
cap:"However an object tumbles, its centre of mass moves as a simple particle would.",
given:[R`Particles of mass \(m_i\) at positions \(\vec r_i\); total mass \(M\).`,R`\(\vec r_{\text{cm}} = \dfrac{\sum m_i\vec r_i}{M}\).`],
s:[R`<b>Differentiate twice.</b> \(M\vec a_{\text{cm}} = \sum m_i\vec a_i\).`,R`<b>Newton's second law for each particle.</b> \(m_i\vec a_i\) = total force on particle i = outside forces + forces from other particles.`,R`<b>Internal forces cancel.</b> By Newton's third law, the force of particle 1 on 2 is equal and opposite to 2 on 1, so all internal forces add to zero.`,R`<b>Only outside forces remain.</b> \[\sum\vec F_{\text{ext}} = M\vec a_{\text{cm}}\]`],
result:R`\sum \vec F_{\text{ext}} = M\vec a_{\text{cm}}`,rnote:"So a thrown hammer's centre of mass follows the same parabola as a ball. If an exploding firework had no air resistance, its fragments' centre of mass would continue on the original path."});

D(10,4,{h:"Work and power for a torque",
fig:svg("A force F acts tangentially at the rim of a wheel of radius R; as the wheel turns through a small angle d theta, the point moves an arc length R d theta",
`<circle cx="180" cy="115" r="85" fill="none" stroke="currentColor" stroke-width="2.5" opacity=".6"/><circle cx="180" cy="115" r="4" fill="currentColor"/><line x1="180" y1="115" x2="265" y2="115" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>${A(265,115,265,40,'#ff5a36')}<path d="M265 115 A85 85 0 0 0 ${(180+85*Math.cos(-0.35)).toFixed(1)} ${(115+85*Math.sin(-0.35)).toFixed(1)}" fill="none" stroke="#0f9d8a" stroke-width="5"/>${T(272,62,'F','#ff5a36',14)}${T(220,108,'R')}${T(280,95,'ds = R dθ','#0f9d8a')}${T(330,160,'dW = F ds = F R dθ = τ dθ')}${T(330,185,'P = dW/dt = τ ω','#2448d8',14)}`),
cap:"A tangential force does work F·ds, where ds is the arc moved.",
given:[R`Tangential force \(F\) at radius \(R\); torque \(\tau = FR\).`,R`Work \(dW = F\,ds\) for a small displacement along the force.`],
s:[R`<b>Small rotation.</b> Turning through \(d\theta\) moves the point an arc \(ds = R\,d\theta\).`,R`<b>Work.</b> \(dW = F\,ds = FR\,d\theta = \tau\,d\theta\).`,R`<b>Total work.</b> \(W = \int_{\theta_1}^{\theta_2}\tau\,d\theta\), which is \(\tau\Delta\theta\) for a constant torque.`,R`<b>Power.</b> Divide by \(dt\): \(P = \tau\dfrac{d\theta}{dt} = \tau\omega\).`,R`<b>Check with energy.</b> \(\tau\,d\theta = I\alpha\,d\theta = I\dfrac{d\omega}{dt}\omega\,dt = d\!\left(\tfrac12I\omega^2\right)\): the work raises the rotational kinetic energy.`],
result:R`W = \int\tau\,d\theta, \qquad P = \tau\omega`,rnote:"A motor giving 200 N·m at 300 rad/s delivers 60 kW."});

D(10,5,{h:"Torque changes angular momentum",
fig:svg("A figure skater spinning with arms out (large moment of inertia, slow spin) and with arms in (small moment of inertia, fast spin); L stays the same",
`${[[140,1],[380,0]].map(([cx,out])=>`<circle cx="${cx}" cy="60" r="14" fill="#2448d8"/><line x1="${cx}" y1="74" x2="${cx}" y2="150" stroke="#2448d8" stroke-width="6"/><line x1="${cx}" y1="150" x2="${cx-14}" y2="195" stroke="#2448d8" stroke-width="5"/><line x1="${cx}" y1="150" x2="${cx+14}" y2="195" stroke="#2448d8" stroke-width="5"/>${out?`<line x1="${cx-80}" y1="95" x2="${cx+80}" y2="95" stroke="#2448d8" stroke-width="5"/>`:`<path d="M${cx} 90 L${cx-16} 110 L${cx} 122 M${cx} 90 L${cx+16} 110 L${cx} 122" fill="none" stroke="#2448d8" stroke-width="5"/>`}<ellipse cx="${cx}" cy="40" rx="${out?36:20}" ry="8" fill="none" stroke="#ff5a36" stroke-width="2.5"/>`).join('')}${T(140,215,'arms out: big I, slow ω','currentColor',12,'middle')}${T(380,215,'arms in: small I, fast ω','currentColor',12,'middle')}${T(260,120,'L = Iω same','#ff5a36',13,'middle')}`,230),
cap:"With no outside torque, pulling mass inward lowers I, so ω must rise.",
given:[R`For a particle, \(\vec L = \vec r\times\vec p\); for a rigid body turning about a fixed axis, \(L = I\omega\).`,R`Newton's second law: \(\vec F = d\vec p/dt\).`],
s:[R`<b>Differentiate L.</b> \(\dfrac{d\vec L}{dt} = \dfrac{d\vec r}{dt}\times\vec p + \vec r\times\dfrac{d\vec p}{dt}\).`,R`<b>First term vanishes.</b> \(d\vec r/dt = \vec v\) is parallel to \(\vec p = m\vec v\), and the cross product of parallel vectors is zero.`,R`<b>Second term is torque.</b> \(\vec r\times\vec F = \vec\tau\). So \(\dfrac{d\vec L}{dt} = \vec\tau\).`,R`<b>Many particles.</b> Internal torques cancel in pairs, leaving only outside torque: \(\sum\vec\tau_{\text{ext}} = d\vec L/dt\).`,R`<b>Conservation.</b> If \(\sum\vec\tau_{\text{ext}} = 0\), \(\vec L\) is constant, so \(I_1\omega_1 = I_2\omega_2\).`],
result:R`\sum\vec\tau_{\text{ext}} = \frac{d\vec L}{dt}`,rnote:"This is rotation's version of F = dp/dt."});

D(11,2,{h:"Why weight acts at the centre of mass",
fig:svg("An irregular object divided into small pieces, each with a weight arrow; the total weight acts at one point, the centre of gravity, which here coincides with the centre of mass",
`<path d="M80 80 Q160 20 260 60 Q360 30 420 90 Q440 160 330 170 Q220 200 120 160 Q50 130 80 80Z" fill="#2448d8" opacity=".18" stroke="#2448d8" stroke-width="2"/>${[[120,100],[180,80],[250,90],[330,80],[390,110],[160,140],[240,140],[320,140]].map(([x,y])=>A(x,y,x,y+28,'#7b2ff2',2)).join('')}<circle cx="250" cy="118" r="7" fill="#ff5a36"/>${A(250,118,250,200,'#ff5a36',4)}${T(262,190,'total weight Mg','#ff5a36',13)}${T(262,112,'cg','#ff5a36',13)}${T(30,30,'each piece: weight m_i g (purple)')}`),
cap:"Many small weights add up to one weight acting at the centre of gravity.",
given:[R`Small pieces of mass \(m_i\) at horizontal positions \(x_i\), all with the same \(g\).`,R`Torque of each weight about the origin: \(\tau_i = -x_im_ig\).`],
s:[R`<b>Total torque from gravity.</b> \(\tau = -\sum x_im_ig = -g\sum m_ix_i\) (taking \(g\) out because it is the same for every piece).`,R`<b>Use the centre of mass.</b> \(\sum m_ix_i = Mx_{\text{cm}}\).`,R`<b>So</b> \(\tau = -Mg\,x_{\text{cm}}\): exactly the torque of one weight \(Mg\) acting at \(x_{\text{cm}}\).`,R`<b>Conclusion.</b> When \(g\) is uniform, the centre of gravity is the centre of mass.`],
result:R`x_{\text{cg}} = x_{\text{cm}} = \frac{\sum m_ix_i}{M}\quad(\text{uniform } g)`,rnote:"An object balances when supported directly below (or above) this point; it topples once the point moves outside its base."});

D(11,3,{h:"A rod is a very stiff spring",
fig:svg("A rod of length L and cross-section area A is stretched by force F and lengthens by a small amount delta L",
`<rect x="40" y="90" width="340" height="40" fill="#9aa5c4"/><rect x="380" y="90" width="30" height="40" fill="#9aa5c4" opacity=".5"/><rect x="20" y="70" width="20" height="80" fill="currentColor" opacity=".5"/>${A(410,110,490,110,'#ff5a36')}${T(470,95,'F','#ff5a36',14)}${A(40,170,380,170,'currentColor',1.5)}${A(380,170,40,170,'currentColor',1.5)}${T(210,190,'L','currentColor',13,'middle')}${T(395,80,'ΔL','#0f9d8a',13,'middle')}${T(200,115,'area A','#fff',13,'middle')}${T(60,40,'stress F/A = Y × strain ΔL/L')}`),
cap:"Hooke's law for a rod follows from the definition of Young's modulus.",
given:[R`Young's modulus \(Y = \dfrac{\text{stress}}{\text{strain}} = \dfrac{F/A}{\Delta L/L}\).`],
s:[R`<b>Solve for F.</b> \(F = \dfrac{YA}{L}\,\Delta L\).`,R`<b>Compare with a spring</b>, \(F = kx\): the rod behaves like a spring with \(k = \dfrac{YA}{L}\).`,R`<b>Meaning.</b> Thicker (bigger A) or shorter (smaller L) rods are stiffer, and stiffer materials have bigger Y.`,R`<b>Example.</b> A steel rod (Y = 2.0 × 10¹¹ Pa), 1.0 m long, 1.0 cm² area: \(k = (2.0\times10^{11})(1.0\times10^{-4})/1.0 = 2.0\times10^7\ \text{N/m}\). A 1000 N load stretches it only 0.05 mm.`],
result:R`k_{\text{rod}} = \frac{YA}{L}`,rnote:"Every solid is a spring, just a very stiff one."});

D(13,1,{h:"Newton's 1/r² law from Kepler's third law",
fig:svg("A planet of mass m moving in a circular orbit of radius r around the Sun of mass M; the gravitational force points to the Sun and provides the centripetal force",
`<circle cx="200" cy="115" r="26" fill="#f2c200"/><circle cx="200" cy="115" r="90" fill="none" stroke="currentColor" stroke-dasharray="5 5" opacity=".5"/><circle cx="290" cy="115" r="10" fill="#2448d8"/>${A(278,115,232,115,'#ff5a36')}${A(290,105,290,40,'#0f9d8a')}${T(255,105,'F','#ff5a36',13)}${T(298,55,'v','#0f9d8a',13)}${T(240,135,'r')}${T(330,70,'Kepler: T² ∝ r³')}${T(330,100,'circular orbit: F = mv²/r')}${T(330,130,'v = 2πr/T')}${T(330,170,'→ F ∝ m/r²','#2448d8',14)}`),
cap:"Newton used planetary orbits to work out how gravity weakens with distance.",
given:[R`Circular orbit of radius \(r\), period \(T\).`,R`Kepler's third law: \(T^2 = Cr^3\) for every planet, with the same constant C.`],
s:[R`<b>Speed.</b> \(v = \dfrac{2\pi r}{T}\).`,R`<b>Needed force.</b> \(F = \dfrac{mv^2}{r} = \dfrac{4\pi^2mr}{T^2}\).`,R`<b>Use Kepler.</b> Replace \(T^2 = Cr^3\): \(F = \dfrac{4\pi^2m}{Cr^2}\). The force falls as \(1/r^2\) and is proportional to the planet's mass.`,R`<b>Make it symmetric.</b> By Newton's third law the planet pulls the Sun equally, so the force must also be proportional to M: \(F = \dfrac{GMm}{r^2}\).`],
result:R`F_g = \frac{Gm_1m_2}{r^2}`,rnote:"Newton checked it with the Moon: its orbital acceleration is 1/3600 of g, and it is 60 Earth-radii away (60² = 3600)."});

D(13,2,{h:"How g changes with height",
fig:svg("Earth of radius R and a person at height h above the surface; the distance from Earth's centre is R plus h",
`<circle cx="160" cy="250" r="190" fill="#2448d8" opacity=".25"/><circle cx="160" cy="250" r="3" fill="currentColor"/><circle cx="160" cy="38" r="7" fill="#ff5a36"/>${A(160,250,160,62,'currentColor',1.5)}${T(170,160,'R')}${T(170,52,'h','#ff5a36')}${T(320,70,'g(h) = GM / (R + h)²')}${T(320,100,'≈ g(1 − 2h/R) for h ≪ R')}${T(320,140,'ISS, h = 400 km: g ≈ 8.7 m/s²','#2448d8')}`),
cap:"Gravity weakens slowly with height; it's still strong where satellites orbit.",
given:[R`Weight = gravitational force: \(mg = \dfrac{GMm}{r^2}\).`,R`At the surface \(r = R\); at height h, \(r = R + h\).`],
s:[R`<b>At the surface.</b> Cancel m: \(g_0 = \dfrac{GM}{R^2}\).`,R`<b>At height h.</b> \(g(h) = \dfrac{GM}{(R + h)^2} = g_0\dfrac{R^2}{(R + h)^2} = \dfrac{g_0}{(1 + h/R)^2}\).`,R`<b>Small heights.</b> For \(x \ll 1\), \((1 + x)^{-2} \approx 1 - 2x\), so \(g(h) \approx g_0\left(1 - \dfrac{2h}{R}\right)\).`,R`<b>Example.</b> At 400 km: \(g = 9.80/(1 + 400/6370)^2 = 8.7\ \text{m/s}^2\).`],
result:R`g(h) = \frac{GM}{(R + h)^2} \approx g_0\left(1 - \frac{2h}{R}\right)`,rnote:"Astronauts float not because g is zero but because they are in free fall."});

D(13,5,{h:"Kepler's third law from Newton's gravity",
fig:svg("Two planets in circular orbits of radius r1 and r2 around the Sun; the outer one moves more slowly and has a much longer period",
`<circle cx="160" cy="115" r="20" fill="#f2c200"/><circle cx="160" cy="115" r="50" fill="none" stroke="currentColor" stroke-dasharray="4 4" opacity=".5"/><circle cx="160" cy="115" r="95" fill="none" stroke="currentColor" stroke-dasharray="4 4" opacity=".5"/><circle cx="210" cy="115" r="7" fill="#2448d8"/><circle cx="160" cy="20" r="9" fill="#0f9d8a"/>${T(300,60,'T² = (4π² / GM) r³')}${T(300,95,'Earth: r = 1 AU, T = 1 yr')}${T(300,120,'Mars: r = 1.52 AU, T = 1.88 yr')}${T(300,150,'(1.52³ = 3.51 = 1.88²)','#2448d8')}`),
cap:"Farther planets have longer years, exactly as T² ∝ r³ predicts.",
given:[R`Gravity supplies the centripetal force for a circular orbit: \(\dfrac{GMm}{r^2} = \dfrac{mv^2}{r}\).`,R`\(v = 2\pi r/T\).`],
s:[R`<b>Cancel m and one r.</b> \(v^2 = \dfrac{GM}{r}\).`,R`<b>Put in v.</b> \(\dfrac{4\pi^2r^2}{T^2} = \dfrac{GM}{r}\).`,R`<b>Rearrange.</b> \[T^2 = \frac{4\pi^2}{GM}r^3\]`,R`<b>Meaning.</b> The constant depends only on the Sun's mass, so all planets share it. For ellipses, r is replaced by the semi-major axis a.`,R`<b>Weighing the Sun.</b> Using Earth (r = 1.50 × 10¹¹ m, T = 3.156 × 10⁷ s): \(M = \dfrac{4\pi^2r^3}{GT^2} = 2.0\times10^{30}\ \text{kg}\).`],
result:R`T^2 = \frac{4\pi^2}{GM}\,a^3`,rnote:"This is how astronomers measure the masses of stars, planets and black holes."});

D(13,7,{h:"The Schwarzschild radius (a Newtonian estimate)",
fig:svg("A star of mass M compressed until its radius equals the Schwarzschild radius; the escape speed at its surface reaches the speed of light",
`<circle cx="130" cy="115" r="80" fill="#f2c200" opacity=".6"/>${A(220,115,280,115,'currentColor',2)}<circle cx="360" cy="115" r="22" fill="#111"/><circle cx="360" cy="115" r="40" fill="none" stroke="#7b2ff2" stroke-width="2" stroke-dasharray="5 4"/>${T(130,215,'normal star','currentColor',12,'middle')}${T(360,190,'R_S = 2GM/c²','#7b2ff2',13,'middle')}${T(360,210,'escape speed = c','currentColor',12,'middle')}`),
cap:"Squeeze any mass small enough and its escape speed reaches the speed of light.",
given:[R`Escape speed from radius R: \(v_{\text{esc}} = \sqrt{2GM/R}\).`],
s:[R`<b>Set escape speed to c.</b> \(c = \sqrt{\dfrac{2GM}{R}}\).`,R`<b>Square.</b> \(c^2 = \dfrac{2GM}{R}\).`,R`<b>Solve for R.</b> \[R_S = \frac{2GM}{c^2}\]`,R`<b>The Sun.</b> \(R_S = \dfrac{2(6.67\times10^{-11})(2.0\times10^{30})}{(3.0\times10^8)^2} = 3.0\ \text{km}\).`,R`<b>Honest note.</b> This Newtonian argument happens to give the right answer; the full result comes from Einstein's general relativity.`],
result:R`R_S = \frac{2GM}{c^2}`,rnote:"For Earth, R_S is only 9 mm."});

D(15,6,{h:"Adding two waves with a phase difference",
fig:svg("Two equal sine waves, one shifted by a phase phi, and their sum, whose amplitude is 2A cos(phi/2)",
`<line x1="20" y1="115" x2="500" y2="115" stroke="currentColor" opacity=".4"/><path d="${curve(x=>Math.sin(x),0,4*Math.PI,x=>20+x*38,y=>115-45*y)}" fill="none" stroke="#2448d8" stroke-width="2"/><path d="${curve(x=>Math.sin(x+1.2),0,4*Math.PI,x=>20+x*38,y=>115-45*y)}" fill="none" stroke="#0f9d8a" stroke-width="2"/><path d="${curve(x=>Math.sin(x)+Math.sin(x+1.2),0,4*Math.PI,x=>20+x*38,y=>115-45*y)}" fill="none" stroke="#ff5a36" stroke-width="3.5"/>${T(30,30,'wave 1','#2448d8')}${T(100,30,'wave 2 (shifted by φ)','#0f9d8a')}${T(270,30,'sum: amplitude 2A cos(φ/2)','#ff5a36')}`),
cap:"In step, the waves add to double; half a cycle out of step, they cancel.",
given:[R`\(y_1 = A\sin(kx - \omega t)\) and \(y_2 = A\sin(kx - \omega t + \phi)\).`,R`Identity: \(\sin P + \sin Q = 2\cos\dfrac{P - Q}{2}\sin\dfrac{P + Q}{2}\).`],
s:[R`<b>Superposition.</b> \(y = y_1 + y_2\).`,R`<b>Apply the identity</b> with \(P = kx - \omega t + \phi\), \(Q = kx - \omega t\): \(\dfrac{P - Q}{2} = \dfrac\phi2\), \(\dfrac{P + Q}{2} = kx - \omega t + \dfrac\phi2\).`,R`<b>Result.</b> \(y = \left[2A\cos\dfrac\phi2\right]\sin\!\left(kx - \omega t + \dfrac\phi2\right)\): a wave of the same frequency with amplitude \(2A\cos(\phi/2)\).`,R`<b>Constructive.</b> \(\phi = 0, 2\pi, \ldots\): amplitude \(2A\).`,R`<b>Destructive.</b> \(\phi = \pi, 3\pi, \ldots\): amplitude 0.`],
result:R`A_{\text{total}} = 2A\left|\cos\frac{\phi}{2}\right|`,rnote:"Path difference Δ gives φ = 2πΔ/λ, so Δ = λ is constructive and Δ = λ/2 destructive."});

D(19,3,{h:"Internal energy of an ideal monatomic gas",
fig:svg("Gas molecules moving randomly in a box; each has kinetic energy, and the average kinetic energy is three halves k T",
`<rect x="40" y="30" width="250" height="170" rx="8" fill="none" stroke="currentColor" stroke-width="3"/>${[[80,70,1,.5],[150,90,-1,.8],[220,60,.6,1],[110,160,1,-.4],[200,150,-.7,-.9],[250,110,-1,.2],[80,120,.4,-1]].map(([x,y,dx,dy])=>`<circle cx="${x}" cy="${y}" r="7" fill="#2448d8"/>${A(x,y,x+dx*30,y+dy*30,'#ff5a36',2)}`).join('')}${T(320,70,'each molecule: ½mv²')}${T(320,100,'average: (3/2) kT')}${T(320,130,'N molecules:')}${T(320,158,'U = (3/2) NkT = (3/2) nRT','#2448d8',13)}`),
cap:"For a monatomic ideal gas, all internal energy is the molecules' kinetic energy.",
given:[R`Kinetic theory: average translational kinetic energy per molecule \(= \tfrac32kT\).`,R`Monatomic ideal gas: no rotation or vibration, no forces between molecules (so no potential energy).`],
s:[R`<b>Internal energy is total kinetic energy.</b> \(U = N\times\tfrac32kT\).`,R`<b>Change to moles.</b> \(N = nN_A\) and \(N_Ak = R\), so \(U = \tfrac32nRT\).`,R`<b>Key fact.</b> U depends only on temperature, not on pressure or volume.`,R`<b>Link to heat capacity.</b> At constant volume no work is done, so \(Q = \Delta U = \tfrac32nR\Delta T\), giving \(C_V = \tfrac32R = 12.5\ \text{J/(mol K)}\), as measured for helium and argon.`],
result:R`U = \tfrac32nRT\quad(\text{monatomic ideal gas})`,rnote:"Diatomic gases can also rotate, giving U = (5/2)nRT at room temperature."});

D(20,3,{h:"The best possible refrigerator",
fig:svg("A refrigerator takes heat Q_C from the cold inside, uses work W, and delivers heat Q_H to the warm room",
`<rect x="190" y="20" width="140" height="36" rx="8" fill="#e8590c"/>${T(260,44,'hot room T_H','#fff',13,'middle')}<rect x="190" y="174" width="140" height="36" rx="8" fill="#2448d8"/>${T(260,198,'cold inside T_C','#fff',13,'middle')}<circle cx="260" cy="115" r="34" fill="none" stroke="currentColor" stroke-width="3"/>${T(260,120,'fridge','currentColor',12,'middle')}${A(260,172,260,151,'#2448d8',3)}${A(260,80,260,58,'#e8590c',4)}${A(120,115,224,115,'#ff5a36',3)}${T(272,165,'Q_C','#2448d8')}${T(272,72,'Q_H = Q_C + W','#e8590c')}${T(110,105,'W (electricity)','#ff5a36')}`),
cap:"A fridge is a heat engine run backwards.",
given:[R`Energy: \(Q_H = Q_C + W\).`,R`Coefficient of performance: \(K = \dfrac{Q_C}{W}\).`,R`For a reversible (Carnot) cycle, \(\dfrac{Q_C}{Q_H} = \dfrac{T_C}{T_H}\).`],
s:[R`<b>Write W.</b> \(W = Q_H - Q_C\), so \(K = \dfrac{Q_C}{Q_H - Q_C}\).`,R`<b>Divide top and bottom by \(Q_C\).</b> \(K = \dfrac{1}{Q_H/Q_C - 1}\).`,R`<b>Carnot ratio.</b> \(Q_H/Q_C = T_H/T_C\), so \(K_{\text{Carnot}} = \dfrac{1}{T_H/T_C - 1} = \dfrac{T_C}{T_H - T_C}\).`,R`<b>Example.</b> Inside 278 K (5 °C), room 298 K: \(K_{\max} = 278/20 = 13.9\). Real fridges reach about 3–5.`,R`<b>Heat pump.</b> Heating a house, what matters is \(Q_H/W = \dfrac{T_H}{T_H - T_C}\), always greater than 1.`],
result:R`K_{\text{Carnot}} = \frac{T_C}{T_H - T_C}`,rnote:"The smaller the temperature gap, the more heat each joule of work can move."});

D(22,1,{h:"Flux through a tilted surface",
fig:svg("A uniform electric field passing through a flat area A whose normal makes an angle phi with the field; the effective area facing the field is A cos phi",
`${[40,75,110,145,180].map(y=>A(20,y,480,y,'#2448d8',1.5)).join('')}<g transform="translate(260 110) rotate(-35)"><rect x="-6" y="-70" width="12" height="140" fill="#ff5a36" opacity=".7"/>${A(0,0,80,0,'#0f9d8a',3)}</g>${T(330,60,'normal n̂','#0f9d8a')}${T(230,210,'area A, tilted by φ','#ff5a36',12,'middle')}${T(20,212,'Φ = E A cos φ','currentColor',13)}`),
cap:"Tilt a surface and fewer field lines pass through it, just like rain through a tilted hoop.",
given:[R`Uniform field \(\vec E\); flat area \(A\) with unit normal \(\hat n\) at angle \(\phi\) to \(\vec E\).`,R`Flux is defined so that it counts field lines through the surface.`],
s:[R`<b>Facing the field.</b> If \(\phi = 0\), all lines pass through: \(\Phi = EA\).`,R`<b>Tilted.</b> The surface looks smaller from the field's direction: its projected area is \(A\cos\phi\).`,R`<b>So</b> \(\Phi = EA\cos\phi\).`,R`<b>Vector form.</b> Define \(\vec A = A\hat n\); then \(\Phi = \vec E\cdot\vec A\).`,R`<b>Special cases.</b> \(\phi = 90^\circ\): the field skims the surface, \(\Phi = 0\). \(\phi = 180^\circ\): \(\Phi = -EA\) (lines entering).`],
result:R`\Phi_E = \vec E\cdot\vec A = EA\cos\phi`,rnote:"For curved surfaces, add up E·dA over tiny flat pieces."});

D(25,2,{h:"Resistance from resistivity",
fig:svg("A uniform wire of length L and cross-section area A with a potential difference V across it; the field inside is E equals V over L and the current density is J equals I over A",
`<rect x="60" y="90" width="380" height="44" rx="22" fill="#e8590c" opacity=".6"/><ellipse cx="60" cy="112" rx="10" ry="22" fill="#e8590c"/>${A(120,112,380,112,'#2448d8',2.5)}${T(250,104,'E = V/L','#2448d8',13,'middle')}${A(60,170,440,170,'currentColor',1.5)}${A(440,170,60,170,'currentColor',1.5)}${T(250,190,'L','currentColor',13,'middle')}${T(30,80,'area A')}${T(400,70,'V','#ff5a36',14)}`),
cap:"A longer wire needs more voltage for the same current; a thicker one less.",
given:[R`Resistivity: \(\rho = \dfrac{E}{J}\), where \(J = I/A\) is current per area.`,R`Uniform field along the wire: \(E = V/L\).`],
s:[R`<b>Put in E and J.</b> \(\rho = \dfrac{V/L}{I/A} = \dfrac{VA}{IL}\).`,R`<b>Solve for V/I.</b> \(\dfrac{V}{I} = \dfrac{\rho L}{A}\).`,R`<b>Resistance is V/I.</b> \[R = \frac{\rho L}{A}\]`,R`<b>Example.</b> Copper (\(\rho = 1.72\times10^{-8}\ \Omega\text{ m}\)), 10 m long, 1.0 mm² area: \(R = \dfrac{(1.72\times10^{-8})(10)}{1.0\times10^{-6}} = 0.17\ \Omega\).`],
result:R`R = \frac{\rho L}{A}`,rnote:"Double the length, double the resistance; double the diameter, a quarter of the resistance."});

D(29,2,{h:"Why the induced current must oppose the change",
fig:svg("A bar magnet's north pole pushed toward a coil; the induced current makes the near face of the coil a north pole, which repels the approaching magnet",
`<rect x="30" y="95" width="120" height="40" fill="#e5383b"/><rect x="150" y="95" width="0" height="40"/><rect x="30" y="95" width="60" height="40" fill="#2448d8"/>${T(60,121,'S','#fff',14,'middle')}${T(120,121,'N','#fff',14,'middle')}${A(160,115,210,115,'currentColor',3)}${[0,1,2,3].map(k=>`<ellipse cx="${270+k*22}" cy="115" rx="12" ry="48" fill="none" stroke="#e8590c" stroke-width="4"/>`).join('')}${T(258,60,'N','#e5383b',14,'middle')}${T(330,190,'coil face becomes N: it repels','currentColor',12,'middle')}${T(330,208,'so you must do work to push','currentColor',12,'middle')}${T(170,95,'push','currentColor',11)}`),
cap:"If the induced current helped the change, you'd get energy for free.",
given:[R`Faraday: a changing flux induces an emf and a current.`,R`Energy is conserved.`],
s:[R`<b>Suppose the opposite.</b> Imagine the current made the coil attract the approaching magnet.`,R`<b>Then</b> the magnet would speed up, increasing the flux change faster, inducing more current, pulling harder: a runaway giving kinetic energy and heat from nothing.`,R`<b>That breaks energy conservation,</b> so it can't happen.`,R`<b>So the induced current opposes the change.</b> You must push the magnet in against a repulsion; your work becomes the electrical energy in the coil.`,R`<b>The minus sign.</b> This is the meaning of the minus in \(\varepsilon = -\dfrac{d\Phi_B}{dt}\).`],
result:R`\varepsilon = -\frac{d\Phi_B}{dt}`,rnote:"Lenz's law is energy conservation in disguise."});

D(32,3,{h:"Why E = cB in a light wave",
fig:svg("A plane electromagnetic wave: electric field oscillating vertically, magnetic field oscillating horizontally, both in phase, moving along x",
`<line x1="30" y1="115" x2="500" y2="115" stroke="currentColor" opacity=".5"/>${Array.from({length:19},(_,i)=>{const x=40+i*24,e=Math.sin(i*0.55);return A(x,115,x,115-70*e,'#2448d8',2)+`<line x1="${x}" y1="115" x2="${x+28*e}" y2="${115+22*e}" stroke="#ff5a36" stroke-width="2"/>`}).join('')}${T(40,30,'E (blue, vertical)','#2448d8')}${T(200,30,'B (red, into/out of page, drawn slanted)','#ff5a36')}${T(490,135,'x, c →','currentColor',12,'end')}`),
cap:"E and B rise and fall together, at right angles, as the wave travels.",
given:[R`Wave: \(E_y = E_{\max}\sin(kx - \omega t)\), \(B_z = B_{\max}\sin(kx - \omega t)\).`,R`Faraday's law in differential form for this geometry: \(\dfrac{\partial E_y}{\partial x} = -\dfrac{\partial B_z}{\partial t}\).`],
s:[R`<b>Left side.</b> \(\dfrac{\partial E_y}{\partial x} = kE_{\max}\cos(kx - \omega t)\).`,R`<b>Right side.</b> \(-\dfrac{\partial B_z}{\partial t} = \omega B_{\max}\cos(kx - \omega t)\).`,R`<b>Set equal.</b> \(kE_{\max} = \omega B_{\max}\).`,R`<b>Use</b> \(\omega/k = c\): \(E_{\max} = cB_{\max}\), and the same at every instant.`],
result:R`E = cB`,rnote:"Sunlight at Earth: E ≈ 1000 V/m gives B ≈ 3.4 μT, smaller than Earth's own field."});

D(32,5,{h:"Two opposite waves make a standing wave",
fig:svg("A standing electromagnetic wave between two mirrors: the electric field envelope has nodes at the mirrors and every half wavelength",
`<rect x="30" y="30" width="10" height="170" fill="#9aa5c4"/><rect x="480" y="30" width="10" height="170" fill="#9aa5c4"/><path d="${curve(x=>Math.sin(x),0,3*Math.PI,x=>40+x*440/(3*Math.PI),y=>115-70*y)}" fill="none" stroke="#2448d8" stroke-width="3"/><path d="${curve(x=>-Math.sin(x),0,3*Math.PI,x=>40+x*440/(3*Math.PI),y=>115-70*y)}" fill="none" stroke="#2448d8" stroke-width="3" stroke-dasharray="5 5"/>${[0,1,2,3].map(k=>`<circle cx="${40+k*440/3}" cy="115" r="5" fill="#ff5a36"/>`).join('')}${T(260,215,'nodes (red) every λ/2','#ff5a36',12,'middle')}`),
cap:"Light bouncing between mirrors can only form standing waves that fit: L = nλ/2.",
given:[R`Incident wave \(E_1 = -E_{\max}\cos(kx + \omega t)\) and reflected wave \(E_2 = E_{\max}\cos(kx - \omega t)\) (a perfect conductor at x = 0 forces E = 0 there).`,R`Identity: \(\cos(a - b) - \cos(a + b) = 2\sin a\sin b\).`],
s:[R`<b>Add.</b> \(E = E_{\max}[\cos(kx - \omega t) - \cos(kx + \omega t)]\).`,R`<b>Identity.</b> \(E = 2E_{\max}\sin kx\,\sin\omega t\).`,R`<b>Meaning.</b> Every point oscillates in time with amplitude \(2E_{\max}\sin kx\); the pattern doesn't travel.`,R`<b>Nodes.</b> \(\sin kx = 0\) at \(x = 0, \lambda/2, \lambda, \ldots\).`,R`<b>Between two mirrors</b> a distance L apart, E must vanish at both: \(L = n\lambda/2\).`],
result:R`E(x,t) = 2E_{\max}\sin kx\,\sin\omega t`,rnote:"This is why a laser cavity selects particular wavelengths, and why microwaves heat food unevenly."});

D(35,5,{h:"Counting fringes to measure distance",
fig:svg("A Michelson interferometer: a beam splitter sends light to a fixed mirror and a movable mirror; the returning beams combine at a detector",
`<rect x="30" y="100" width="40" height="30" fill="#e5383b"/>${A(70,115,180,115,'#e5383b',2)}<line x1="180" y1="90" x2="220" y2="140" stroke="#9aa5c4" stroke-width="6"/>${A(200,115,420,115,'#e5383b',2)}<rect x="420" y="85" width="10" height="60" fill="#2448d8"/>${A(200,115,200,30,'#e5383b',2)}<rect x="170" y="20" width="60" height="10" fill="#2448d8"/>${A(200,125,200,200,'#e5383b',2)}<rect x="185" y="200" width="30" height="14" fill="currentColor"/>${A(440,160,490,160,'#0f9d8a',2)}${T(420,185,'move d','#0f9d8a')}${T(240,40,'fixed mirror')}${T(230,210,'detector')}${T(240,80,'path changes by 2d')}`),
cap:"Moving one mirror by d lengthens that arm's round trip by 2d.",
given:[R`Light goes to the movable mirror and back, so moving it by \(d\) changes the path by \(2d\).`,R`One fringe passes the detector each time the path changes by one wavelength.`],
s:[R`<b>Path change.</b> \(\Delta = 2d\).`,R`<b>Fringes counted.</b> \(m = \dfrac{\Delta}{\lambda} = \dfrac{2d}{\lambda}\).`,R`<b>Solve.</b> \(d = \dfrac{m\lambda}{2}\).`,R`<b>Example.</b> Counting 1000 fringes with 633 nm light: \(d = 1000\times633/2\ \text{nm} = 0.317\ \text{mm}\).`],
result:R`d = \frac{m\lambda}{2}`,rnote:"Each fringe is a third of a micrometre of mirror movement, so the instrument measures far less than a hair's width."});

D(36,4,{h:"How sharply a grating separates two colours",
fig:svg("Two close wavelengths diffracted by a grating; in a higher order and with more lines their bright peaks become narrow enough to be told apart",
`<path d="${curve(x=>Math.exp(-(((x-200)/18)**2)),100,320,x=>x+20,y=>190-140*y)}" fill="none" stroke="#e8590c" stroke-width="3"/><path d="${curve(x=>Math.exp(-(((x-240)/18)**2)),140,360,x=>x+20,y=>190-140*y)}" fill="none" stroke="#e5383b" stroke-width="3"/><line x1="20" y1="190" x2="500" y2="190" stroke="currentColor" opacity=".5"/>${T(220,40,'λ','#e8590c',13,'middle')}${T(262,40,'λ + Δλ','#e5383b',13,'middle')}${T(390,80,'R = λ/Δλ = Nm')}${T(390,105,'N = lines lit')}${T(390,130,'m = order')}`),
cap:"More lines make sharper peaks, so closer colours can be separated.",
given:[R`Bright peaks at \(d\sin\theta = m\lambda\).`,R`With N slits, the first zero next to a peak is where the path difference across the whole grating changes by one extra wavelength.`],
s:[R`<b>Peak width.</b> The peak of order m reaches zero when \(Nd\sin\theta = Nm\lambda + \lambda\), i.e. at \(d\sin\theta = m\lambda + \lambda/N\).`,R`<b>Neighbouring colour.</b> The peak of \(\lambda + \Delta\lambda\) sits at \(d\sin\theta = m(\lambda + \Delta\lambda)\).`,R`<b>Just resolved (Rayleigh)</b> when that peak falls on the first zero of the other: \(m\Delta\lambda = \lambda/N\).`,R`<b>Resolving power.</b> \(R = \dfrac{\lambda}{\Delta\lambda} = Nm\).`,R`<b>Example.</b> The sodium lines 589.0 and 589.6 nm need \(R = 589.0/0.6 \approx 1000\): 1000 lines in first order, or 500 in second.`],
result:R`R = \frac{\lambda}{\Delta\lambda} = Nm`,rnote:"Astronomers use gratings with tens of thousands of lines to find planets by tiny Doppler shifts."});

D(38,2,{h:"The shortest X-ray wavelength",
fig:svg("X-ray spectrum: a continuous curve that starts at a sharp minimum wavelength, with two tall characteristic spikes on top",
`<line x1="40" y1="190" x2="490" y2="190" stroke="currentColor" opacity=".5"/><line x1="40" y1="190" x2="40" y2="20" stroke="currentColor" opacity=".5"/><path d="${curve(x=>x<1?0:(x-1)*Math.exp(-(x-1)/1.2),0,8,x=>40+x*55,y=>190-150*y)}" fill="none" stroke="#2448d8" stroke-width="3"/><line x1="235" y1="190" x2="235" y2="40" stroke="#e5383b" stroke-width="4"/><line x1="265" y1="190" x2="265" y2="70" stroke="#e5383b" stroke-width="4"/>${T(95,210,'λ_min','#ff5a36',12,'middle')}${A(95,180,95,140,'#ff5a36',2)}${T(250,30,'characteristic lines','#e5383b',12,'middle')}${T(480,210,'λ','currentColor',13,'end')}`),
cap:"No X-rays exist below λ_min: an electron can't give a photon more than all its energy.",
given:[R`Electrons are accelerated through voltage V, gaining kinetic energy \(eV\).`,R`Photon energy \(E = hc/\lambda\).`],
s:[R`<b>Most energetic photon.</b> At best, one electron gives all its energy to one photon: \(hf_{\max} = eV\).`,R`<b>Write in wavelength.</b> \(\dfrac{hc}{\lambda_{\min}} = eV\).`,R`<b>Solve.</b> \[\lambda_{\min} = \frac{hc}{eV}\]`,R`<b>Handy form.</b> \(hc = 1240\ \text{eV nm}\), so \(\lambda_{\min}(\text{nm}) = 1240/V\). At 50 kV: 0.025 nm.`],
result:R`\lambda_{\min} = \frac{hc}{eV}`,rnote:"This sharp cut-off (the Duane–Hunt law) was one of the first precise ways to measure h/e."});

D(38,4,{h:"Why pair production needs a nucleus",
fig:svg("A gamma-ray photon passing near a heavy nucleus turns into an electron and a positron that curve apart",
`${A(30,115,200,115,'#e8590c',3)}<circle cx="230" cy="150" r="22" fill="#9aa5c4"/>${T(230,155,'nucleus','#fff',10,'middle')}<path d="M210 115 Q330 60 480 40" fill="none" stroke="#2448d8" stroke-width="3"/><path d="M210 115 Q330 140 480 190" fill="none" stroke="#ff5a36" stroke-width="3"/>${T(60,100,'γ ≥ 1.022 MeV','#e8590c')}${T(440,32,'e⁻','#2448d8',14)}${T(440,210,'e⁺','#ff5a36',14)}`),
cap:"The nucleus takes up momentum so energy and momentum can both be conserved.",
given:[R`Photon: \(E = pc\). Particle: \(E^2 = (pc)^2 + (mc^2)^2\), so \(E \ge pc\), with equality only for zero mass.`],
s:[R`<b>Energy needed.</b> To make two particles of mass \(m_e\) needs at least \(2m_ec^2 = 1.022\ \text{MeV}\).`,R`<b>Try it in empty space.</b> Before: \(E = pc\). After: the pair has energy \(E\) and the same momentum p.`,R`<b>Contradiction.</b> For massive particles \(E > pc\) for the same total momentum, so \(E_{\text{after}} > pc = E_{\text{before}}\) can't both hold.`,R`<b>Fix.</b> A nearby heavy nucleus recoils, taking momentum but very little energy (because it's heavy).`,R`<b>Threshold.</b> So \(E_\gamma \ge 2m_ec^2 = 1.022\ \text{MeV}\) (just above, near a heavy nucleus).`],
result:R`E_\gamma \ge 2m_ec^2 = 1.022\ \text{MeV}`,rnote:"Above about 10 MeV in lead, pair production is the main way gamma rays are absorbed."});

D(39,2,{h:"Wavelength of an accelerated electron",
fig:svg("An electron gun: electrons accelerated through voltage V hit a thin crystal and produce rings on a screen",
`<rect x="30" y="95" width="50" height="40" fill="currentColor" opacity=".5"/>${T(55,155,'gun','currentColor',11,'middle')}${A(80,115,220,115,'#2448d8',3)}${T(150,105,'V','#ff5a36',14,'middle')}<rect x="220" y="80" width="10" height="70" fill="#9aa5c4"/>${[30,55,80].map(r=>`<ellipse cx="440" cy="115" rx="${r*.35}" ry="${r}" fill="none" stroke="#0f9d8a" stroke-width="3"/>`).join('')}${T(440,215,'rings','currentColor',12,'middle')}${T(260,195,'λ = h / √(2meV)','#2448d8',14)}`),
cap:"Electrons through a crystal make rings, just like X-rays: proof they are waves.",
given:[R`Accelerating through V gives \(K = eV\) (non-relativistic).`,R`\(K = \dfrac{p^2}{2m}\) and \(\lambda = h/p\).`],
s:[R`<b>Momentum from energy.</b> \(p = \sqrt{2mK} = \sqrt{2meV}\).`,R`<b>Wavelength.</b> \(\lambda = \dfrac{h}{\sqrt{2meV}}\).`,R`<b>Numbers.</b> \(\dfrac{h}{\sqrt{2me}} = \dfrac{6.626\times10^{-34}}{\sqrt{2(9.11\times10^{-31})(1.60\times10^{-19})}} = 1.226\times10^{-9}\ \text{m V}^{1/2}\).`,R`<b>Handy form.</b> \(\lambda \approx \dfrac{1.226\ \text{nm}}{\sqrt{V}}\). At 100 V: 0.123 nm, about the spacing of atoms in a crystal.`],
result:R`\lambda = \frac{h}{\sqrt{2meV}} \approx \frac{1.226\ \text{nm}}{\sqrt{V}}`,rnote:"Above about 50 kV, use relativistic momentum instead."});

D(39,6,{h:"Why an electron can't live in a nucleus",
fig:svg("A particle confined to a small region of width delta x; the narrower the region, the larger the spread of momentum and so the larger the minimum kinetic energy",
`<rect x="60" y="60" width="140" height="120" fill="#2448d8" opacity=".15" stroke="#2448d8"/><rect x="330" y="60" width="40" height="120" fill="#ff5a36" opacity=".2" stroke="#ff5a36"/>${T(130,200,'atom: Δx ≈ 0.1 nm','#2448d8',12,'middle')}${T(350,200,'nucleus: Δx ≈ 10 fm','#ff5a36',12,'middle')}${T(130,40,'K ≈ a few eV','#2448d8',12,'middle')}${T(350,40,'K ≈ 20 MeV!','#ff5a36',12,'middle')}`),
cap:"Squeezing a particle into a smaller space forces it to have more momentum.",
given:[R`\(\Delta x\,\Delta p \ge \hbar/2\).`,R`Electron rest energy 0.511 MeV; \(\hbar c = 197\ \text{MeV fm}\).`],
s:[R`<b>Confinement.</b> An electron inside a nucleus has \(\Delta x \approx 10\ \text{fm}\).`,R`<b>Minimum momentum spread.</b> \(\Delta p \ge \dfrac{\hbar}{2\Delta x}\), so \(p\) is at least about \(\hbar/(2\Delta x)\): \(pc \approx \dfrac{197}{2\times10} \approx 10\ \text{MeV}\).`,R`<b>Energy.</b> Since \(pc \gg m_ec^2\), \(E \approx pc \approx 10\text{–}20\ \text{MeV}\).`,R`<b>Compare.</b> Beta-decay electrons have only a few MeV, and the electric pull of the nucleus can't hold an electron with tens of MeV. So electrons aren't inside nuclei; they are created at the moment of decay.`],
result:R`K_{\min} \approx \frac{\hbar c}{2\Delta x} \approx 10\ \text{MeV for }\Delta x = 10\ \text{fm}`,rnote:"The same reasoning with Δx = 0.1 nm gives a few eV: exactly the energy scale of atoms."});

D(41,5,{h:"How many electrons fit in a shell",
fig:svg("Shells with n equals 1, 2 and 3 holding 2, 8 and 18 electrons; each shell is divided into subshells s, p, d holding 2, 6 and 10",
`${[[1,['s'],2],[2,['s','p'],8],[3,['s','p','d'],18]].map(([n,sub,tot],r)=>`${T(30,60+r*55,'n = '+n,'currentColor',13)}${sub.map((s,j)=>`<rect x="${100+j*120}" y="${42+r*55}" width="110" height="28" rx="6" fill="${['#2448d8','#0f9d8a','#7b2ff2'][j]}"/>${T(155+j*120,61+r*55,s+': '+(2*(2*j+1)),'#fff',12,'middle')}`).join('')}${T(470,60+r*55,'= '+tot,'#ff5a36',14)}`).join('')}${T(260,210,'shell n holds 2n² electrons','currentColor',13,'middle')}`),
cap:"Counting the allowed quantum numbers gives the shell capacities 2, 8, 18, 32.",
given:[R`For a given n: \(l = 0, 1, \ldots, n - 1\); for each l: \(m_l = -l, \ldots, +l\) (that's \(2l + 1\) values); each state takes 2 spins.`,R`Exclusion principle: one electron per complete set (n, l, m_l, m_s).`],
s:[R`<b>States in a subshell.</b> \(2(2l + 1)\): s holds 2, p 6, d 10, f 14.`,R`<b>Add over l.</b> \(N = \sum_{l=0}^{n-1}2(2l + 1) = 2\left[2\sum_{l=0}^{n-1}l + n\right]\).`,R`<b>Use</b> \(\sum_{l=0}^{n-1}l = \dfrac{n(n - 1)}{2}\): \(N = 2[n(n - 1) + n] = 2n^2\).`,R`<b>Check.</b> n = 1, 2, 3, 4 gives 2, 8, 18, 32.`],
result:R`N_{\text{shell}} = 2n^2`,rnote:"Rows of the periodic table have 2, 8, 8, 18, 18, 32 elements because subshells fill in energy order, not strictly by n."});

D(43,7,{h:"Where the 200 MeV of fission comes from",
fig:svg("Binding energy per nucleon: uranium at about 7.6 MeV and the two fission fragments near 8.5 MeV; the step up times 236 nucleons gives about 200 MeV",
`<line x1="40" y1="190" x2="490" y2="190" stroke="currentColor" opacity=".5"/><line x1="40" y1="190" x2="40" y2="20" stroke="currentColor" opacity=".5"/><rect x="380" y="${190-7.6*20}" width="60" height="${7.6*20}" fill="#9aa5c4"/><rect x="150" y="${190-8.5*20}" width="60" height="${8.5*20}" fill="#0f9d8a"/><rect x="230" y="${190-8.5*20}" width="60" height="${8.5*20}" fill="#0f9d8a"/>${T(410,205,'U-236','currentColor',11,'middle')}${T(220,205,'fragments','currentColor',11,'middle')}${T(410,190-7.6*20-6,'7.6','currentColor',12,'middle')}${T(220,190-8.5*20-6,'8.5 MeV/nucleon','currentColor',12,'middle')}${A(370,60,300,40,'#ff5a36',3)}${T(335,100,'+0.9 MeV','#ff5a36',11,'middle')}${T(335,114,'each','#ff5a36',11,'middle')}`),
cap:"Each nucleon becomes about 0.9 MeV more tightly bound: 236 × 0.9 ≈ 200 MeV.",
given:[R`Binding energy per nucleon: about 7.6 MeV for A ≈ 236, about 8.5 MeV for A ≈ 90–140.`],
s:[R`<b>Before.</b> Total binding of U-236: \(236\times7.6 \approx 1790\ \text{MeV}\).`,R`<b>After.</b> Fragments with the same 236 nucleons at 8.5 MeV each: \(236\times8.5 \approx 2010\ \text{MeV}\).`,R`<b>Released.</b> The products are more tightly bound by about \(2010 - 1790 \approx 210\ \text{MeV}\).`,R`<b>Where it goes.</b> About 170 MeV as kinetic energy of the fragments, the rest to neutrons, gamma rays and later decays.`],
result:R`Q \approx 236\times(8.5 - 7.6)\ \text{MeV} \approx 200\ \text{MeV}`,rnote:"A chemical reaction releases a few eV per atom; fission releases a hundred million times more."});
})();
