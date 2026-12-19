/* Physicstos · Chapter 23 · Electric Potential. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[23]={
intro:R`A battery is labelled "1.5 V", a wall socket "230 V", a lightning bolt involves hundreds of millions of volts. Volts measure electric potential: the energy per unit charge at a point. Working with energy instead of force is often much easier, because energy is a plain number, not a vector.`,
topics:[

{title:"Electric potential energy",
notes:R`<p>The electric force is <b>conservative</b>, just like gravity: the work it does depends only on where a charge starts and ends, not on the path. So we can define an <b>electric potential energy</b> \(U\), with \(W_{a\to b} = U_a - U_b\).</p>
<ul><li><b>Uniform field</b> (like between parallel plates): \(U = q_0Ey\), just like \(mgy\) for gravity.</li><li><b>Two point charges</b>: \(U = k\dfrac{qq_0}{r}\), with \(U = 0\) when they are infinitely far apart.</li><li>Like charges: \(U > 0\), and it grows as they are pushed together. Unlike charges: \(U < 0\), and it gets more negative as they approach.</li><li>For several charges, add \(U\) for every pair.</li></ul>
<p>A handy energy unit in atomic physics is the <b>electron volt</b>: 1 eV = 1.602 × 10⁻¹⁹ J, the energy an electron gains moving through 1 volt.</p>`,
keys:[{t:"Two point charges",f:R`U = \frac{1}{4\pi\epsilon_0}\frac{qq_0}{r}`},{t:"Work and potential energy",f:R`W_{a\to b} = U_a - U_b = -\Delta U`}],
deriv:[{h:"Deriving U = kqq₀/r",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="A test charge q0 moves from distance r_a to distance r_b away from a fixed charge q, along a radial line; the Coulomb force does work on it">
<rect width="520" height="200" rx="14" fill="var(--soft)"/>
<circle cx="70" cy="100" r="16" fill="#ff5a36"/><text x="70" y="106" font-size="15" font-weight="700" fill="#fff" text-anchor="middle" font-family="Inter,sans-serif">q</text>
<line x1="86" y1="100" x2="490" y2="100" stroke="currentColor" stroke-width="2" opacity=".4"/>
<circle cx="200" cy="100" r="10" fill="#2448d8"/><circle cx="420" cy="100" r="10" fill="#2448d8" opacity=".45"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="214" y1="70" x2="400" y2="70"/><path d="M396 64 L406 70 L396 76z"/></g>
<g stroke="currentColor" stroke-width="2" fill="none"><line x1="70" y1="140" x2="200" y2="140"/><line x1="70" y1="170" x2="420" y2="170"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="190" y="128" fill="#2448d8">q₀ at a</text><text x="400" y="128" fill="#2448d8">at b</text><text x="120" y="158" fill="currentColor">r_a</text><text x="240" y="188" fill="currentColor">r_b</text><text x="270" y="60" fill="#0f9d8a">moves out, dr</text></g></svg>`,
cap:"The Coulomb force on q₀ points along the line, so only motion along r does work.",
given:[R`Force on \(q_0\): \(F_r = k\dfrac{qq_0}{r^2}\) along the radial line.`,R`Work: \(W = \int F_r\,dr\). Any sideways motion does no work, so only the change in \(r\) matters.`],
s:[R`<b>Work from a to b.</b>\[W_{a\to b} = \int_{r_a}^{r_b} k\frac{qq_0}{r^2}\,dr\]`,R`<b>Integrate.</b> \(\int r^{-2}\,dr = -\dfrac1r\):\[W_{a\to b} = kqq_0\left[-\frac1r\right]_{r_a}^{r_b} = kqq_0\left(\frac1{r_a} - \frac1{r_b}\right)\]`,R`<b>Compare with \(W = U_a - U_b\).</b> This has exactly that form if\[U = k\frac{qq_0}{r}\]`,R`<b>Zero point.</b> As \(r\to\infty\), \(U\to0\): zero energy means the charges are infinitely far apart.`],
result:R`U = \frac{1}{4\pi\epsilon_0}\frac{qq_0}{r}`,rnote:"Unlike gravity's mgh, this U carries its own sign: positive for like charges, negative for unlike."}],
hist:R`<b>Joseph-Louis Lagrange</b> introduced the potential function for gravity in <b>1773</b>; <b>Siméon Denis Poisson</b> applied it to electricity in <b>1813</b>.`,
worked:[{q:"Find the potential energy of the electron and proton in a hydrogen atom (r = 5.29 × 10⁻¹¹ m), in joules and electron volts.",s:[R`\(U = k\dfrac{(+e)(-e)}{r} = -\dfrac{(8.988\times10^9)(1.602\times10^{-19})^2}{5.29\times10^{-11}} = -4.36\times10^{-18}\ \text{J}\).`,R`In eV: \(-4.36\times10^{-18}/1.602\times10^{-19} = -27.2\ \text{eV}\).`]},
{q:"How much work must you do to bring a +2.0 nC charge from 0.50 m to 0.20 m from a fixed +4.0 nC charge?",s:[R`\(\Delta U = kqq_0\left(\dfrac1{0.20} - \dfrac1{0.50}\right) = (8.988\times10^9)(4.0\times10^{-9})(2.0\times10^{-9})(3.0)\).`,R`\(\Delta U = 2.2\times10^{-7}\ \text{J}\): this is the work you must do against the repulsion.`]}],
short:[{q:"Why can we define a potential energy for the electric force?",a:"It is conservative: the work it does depends only on the end points, not the path."},{q:"What does a negative U for two charges mean?",a:"They attract; you would need to do work to separate them to infinity."},{q:"What is an electron volt?",a:"The energy an electron gains moving through a potential difference of 1 V: 1.602 × 10⁻¹⁹ J."}],
mcq:[{q:"Two like charges are pushed closer. U…",o:["increases","decreases","stays the same","becomes zero"],a:0,s:"U = kqq₀/r grows as r shrinks."},{q:"1 eV equals…",o:["1 J","1.602 × 10⁻¹⁹ J","9.11 × 10⁻³¹ J","1 V"],a:1,s:"e × 1 V."},{q:"U for two point charges is zero when they are…",o:["touching","1 m apart","infinitely far apart","opposite"],a:2,s:"The chosen reference."}]},

{title:"Electric potential",
notes:R`<p><b>Electric potential</b> \(V\) is potential energy <b>per unit charge</b>:</p>
\[V = \frac{U}{q_0}\]
<p>Its unit is the <b>volt</b>: 1 V = 1 J/C. What really matters is the <b>potential difference</b> \(V_{ab} = V_a - V_b\) (the "voltage"). Moving a charge \(q\) through a potential difference changes its energy by \(q\Delta V\).</p>
<ul><li>Positive charges naturally move from <b>high to low</b> potential (like balls rolling downhill); negative charges move from low to high.</li><li>The field points in the direction of <b>decreasing</b> potential.</li><li>Potential difference from the field: \(V_a - V_b = \int_a^b \vec E\cdot d\vec l\).</li><li>In a uniform field: \(V = Ed\) across a distance \(d\). So field can be measured in V/m, the same as N/C.</li></ul>`,
keys:[{t:"Potential and potential difference",f:R`V = \frac{U}{q_0}, \qquad V_a - V_b = \int_a^b \vec E\cdot d\vec l`},{t:"Point charge",f:R`V = \frac{1}{4\pi\epsilon_0}\frac{q}{r}`},{t:"Uniform field",f:R`V = Ed`}],
deriv:[{h:"Speed of a charge accelerated through a potential difference",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="An electron starts at rest near the negative plate and accelerates towards the positive plate across a potential difference V">
<rect width="520" height="200" rx="14" fill="var(--soft)"/>
<rect x="80" y="30" width="12" height="140" fill="#2448d8"/><rect x="420" y="30" width="12" height="140" fill="#ff5a36"/>
${[60,100,140].map(y=>`<line x1="414" y1="${y}" x2="100" y2="${y}" stroke="#7b2ff2" stroke-width="1.5" opacity=".5"/><path d="M108 ${y-5} L98 ${y} L108 ${y+5}" fill="none" stroke="#7b2ff2" stroke-width="1.5" opacity=".6"/>`).join('')}
<circle cx="120" cy="100" r="9" fill="#2448d8"/>
<g stroke="#0f9d8a" stroke-width="3" fill="#0f9d8a"><line x1="134" y1="80" x2="380" y2="80"/><path d="M376 74 L386 80 L376 86z"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="60" y="24" fill="#2448d8">0 V</text><text x="406" y="24" fill="#ff5a36">+V</text><text x="104" y="126" fill="#2448d8">e⁻ at rest</text><text x="200" y="72" fill="#0f9d8a">speeds up</text><text x="220" y="188" fill="#7b2ff2">E points from + to −</text></g></svg>`,
cap:"The electron is pulled towards higher potential and gains kinetic energy eV.",
given:[R`Energy conservation: \(K_a + U_a = K_b + U_b\).`,R`\(U = qV\); electron charge \(-e\), mass \(m\), starts at rest.`],
s:[R`<b>Change in potential energy.</b> From 0 V to \(+V\): \(\Delta U = qV = (-e)(V) = -eV\). The electron loses potential energy.`,R`<b>Gain in kinetic energy.</b> \(\Delta K = -\Delta U = eV\).`,R`<b>Starting from rest.</b> \(\tfrac12mv^2 = eV\).`,R`<b>Solve for v.</b>\[v = \sqrt{\frac{2eV}{m}}\]`],
result:R`v = \sqrt{\frac{2|q|V}{m}}`,rnote:"This is how old TV tubes, X-ray tubes and particle accelerators speed up charges."}],
hist:R`The volt is named after <b>Alessandro Volta</b> (1745–1827), who built the first battery, the voltaic pile, in <b>1800</b>. The word "potential" was given its electrical meaning by <b>George Green</b> (1793–1841) in <b>1828</b>.`,
worked:[{q:"Find the potential 0.50 m from a +4.0 nC point charge.",s:[R`\(V = k\dfrac{q}{r} = \dfrac{(8.988\times10^9)(4.0\times10^{-9})}{0.50} = 72\ \text{V}\).`]},
{q:"An electron is accelerated from rest through 100 V. Find its kinetic energy and speed.",s:[R`\(K = eV = 100\ \text{eV} = 1.60\times10^{-17}\ \text{J}\).`,R`\(v = \sqrt{\dfrac{2(1.60\times10^{-17})}{9.11\times10^{-31}}} = 5.9\times10^6\ \text{m/s}\), about 2% of the speed of light.`]},
{q:"Two parallel plates 2.0 mm apart are connected to a 12 V battery. Find the field between them.",s:[R`\(E = \dfrac{V}{d} = \dfrac{12}{2.0\times10^{-3}} = 6.0\times10^3\ \text{V/m}\).`]}],
short:[{q:"What is the difference between electric potential and electric potential energy?",a:"Potential energy belongs to a charge at a point (J); potential is energy per unit charge, a property of the point itself (V = J/C)."},{q:"Which way does a positive charge move when released in a field?",a:"From higher to lower potential, along the field."},{q:"Why is V/m the same unit as N/C?",a:"1 V/m = 1 (J/C)/m = 1 (N·m/C)/m = 1 N/C."}],
mcq:[{q:"1 volt equals…",o:["1 J·C","1 J/C","1 C/J","1 N/C"],a:1,s:"Energy per charge."},{q:"A proton moves through a potential drop of 50 V. It gains…",o:["50 J","50 eV","−50 eV","8 × 10⁻²¹ J"],a:1,s:"ΔK = eΔV."},{q:"The electric field points towards…",o:["higher potential","lower potential","zero potential","the nearest charge"],a:1,s:"E points downhill in V."}]},

{title:"Calculating potential",
notes:R`<p>Because potential is a <b>scalar</b> (a plain number, no direction), adding up potentials is much easier than adding vector fields:</p>
\[V = \frac{1}{4\pi\epsilon_0}\sum_i\frac{q_i}{r_i} \qquad\text{or}\qquad V = \frac{1}{4\pi\epsilon_0}\int\frac{dq}{r}\]
<ul><li><b>Charged conducting sphere</b> (radius \(R\), charge \(Q\)): outside, \(V = kQ/r\) like a point charge; at and inside the surface, \(V = kQ/R\), the same everywhere (no field inside).</li><li><b>Parallel plates</b>: \(V = Ey\) from the negative plate.</li><li><b>Ring on its axis</b>: \(V = kQ/\sqrt{x^2+a^2}\).</li></ul>`,
keys:[{t:"Many charges",f:R`V = \frac{1}{4\pi\epsilon_0}\sum\frac{q_i}{r_i}`},{t:"Charged ring on its axis",f:R`V = \frac{1}{4\pi\epsilon_0}\frac{Q}{\sqrt{x^2+a^2}}`},{t:"Charged conducting sphere",f:R`V = \frac{1}{4\pi\epsilon_0}\frac{Q}{R}\ (r \le R)`}],
deriv:[{h:"Potential on the axis of a charged ring",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A ring of charge Q and radius a. Every piece dQ is the same distance square root of x squared plus a squared from point P on the axis">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<ellipse cx="130" cy="110" rx="24" ry="80" fill="none" stroke="#ff5a36" stroke-width="4"/>
<line x1="30" y1="110" x2="500" y2="110" stroke="currentColor" stroke-width="2" opacity=".4"/>
<circle cx="380" cy="110" r="6" fill="currentColor"/>
${[[130,30],[150,70],[150,150],[130,190],[108,150]].map(([x,y])=>`<line x1="${x}" y1="${y}" x2="380" y2="110" stroke="#2448d8" stroke-width="1.6" stroke-dasharray="5 4"/>`).join('')}
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="112" y="22" fill="#ff5a36">dQ</text><text x="374" y="96" fill="currentColor">P</text><text x="240" y="130" fill="currentColor">x</text><text x="250" y="60" fill="#2448d8">all at distance √(x² + a²)</text><text x="50" y="210" fill="#ff5a36">ring Q, radius a</text></g></svg>`,
cap:"Every piece of the ring is the same distance from P. No vector components needed.",
given:[R`\(dV = k\dfrac{dQ}{r}\) for each piece.`,R`Every piece is at \(r = \sqrt{x^2+a^2}\) from P.`],
s:[R`<b>Potential of one piece.</b> \(dV = \dfrac{k\,dQ}{\sqrt{x^2+a^2}}\).`,R`<b>Add all the pieces.</b> The denominator is the same for every piece, so it comes outside:\[V = \frac{k}{\sqrt{x^2+a^2}}\int dQ = \frac{kQ}{\sqrt{x^2+a^2}}\]`,R`<b>Compare with the field calculation</b> (Chapter 21): no cancelling of components was needed, because V has no direction.`],
result:R`V = \frac{1}{4\pi\epsilon_0}\frac{Q}{\sqrt{x^2+a^2}}`,rnote:"Far away (x ≫ a), V → kQ/x, the potential of a point charge."}],
anim:"potential",
hist:R`<b>George Green</b>, a self-taught miller's son from Nottingham, published his <i>Essay on the Application of Mathematical Analysis to the Theories of Electricity and Magnetism</i> in <b>1828</b>, introducing the potential function and powerful methods for calculating it.`,
worked:[{q:"A Van de Graaff generator's sphere has radius 0.15 m. Air breaks down at about 3.0 × 10⁶ V/m. What is the highest potential it can reach, and how much charge does that need?",s:[R`At the surface \(E = kQ/R^2\) and \(V = kQ/R\), so \(V = ER\).`,R`\(V_{\max} = (3.0\times10^6)(0.15) = 4.5\times10^5\ \text{V}\).`,R`\(Q = \dfrac{VR}{k} = \dfrac{(4.5\times10^5)(0.15)}{8.988\times10^9} = 7.5\times10^{-6}\ \text{C}\).`]},
{q:"A ring of radius 0.10 m carries 24 nC. Find the potential on its axis 0.20 m from the centre.",s:[R`\(V = \dfrac{kQ}{\sqrt{x^2+a^2}} = \dfrac{(8.988\times10^9)(24\times10^{-9})}{\sqrt{0.050}} = 965\ \text{V}\).`]},
{q:"In Rutherford's experiment a 5.0 MeV alpha particle (charge 2e) heads straight at a gold nucleus (charge 79e). How close does it get?",s:[R`At closest approach all kinetic energy has become potential energy: \(K = k\dfrac{(2e)(79e)}{r}\).`,R`\(r = \dfrac{k(2)(79)e^2}{K} = \dfrac{(8.988\times10^9)(158)(1.602\times10^{-19})^2}{(5.0\times10^6)(1.602\times10^{-19})} = 4.6\times10^{-14}\ \text{m}\).`]}],
short:[{q:"Why is it easier to add potentials than fields?",a:"Potentials are scalars and just add as numbers; fields are vectors and need components."},{q:"What is the potential inside a charged conducting sphere?",a:"Constant, equal to its surface value kQ/R, because the field inside is zero."},{q:"Can V be zero at a point where E is not zero?",a:"Yes, for example midway between equal and opposite charges."}],
mcq:[{q:"Potential 1 m from +1 nC is about…",o:["1 V","9 V","9 × 10⁹ V","0.9 V"],a:1,s:"kq/r ≈ 9 V."},{q:"The potential midway between +q and −q is…",o:["2kq/r","0","−kq/r","infinite"],a:1,s:"The two potentials cancel."},{q:"Inside a charged conducting sphere, V is…",o:["zero","constant","growing with r","negative"],a:1,s:"No field, so no change in V."}]},

{title:"Equipotential surfaces",
notes:R`<p>An <b>equipotential surface</b> is a surface on which the potential has the same value everywhere, like contour lines of equal height on a map.</p>
<ul><li>Moving a charge along an equipotential takes <b>no work</b>.</li><li>Field lines always cross equipotentials at <b>right angles</b>.</li><li>Around a point charge, equipotentials are <b>spheres</b>; in a uniform field, they are flat <b>planes</b>.</li><li>Where equipotentials (drawn at equal steps) are <b>close together</b>, the field is <b>strong</b>.</li><li>The surface of a conductor in equilibrium is an equipotential.</li></ul>`,
deriv:[{h:"Why field lines cross equipotentials at right angles",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Circular equipotentials around a positive charge, crossed at right angles by straight radial field lines">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
${[30,60,95,135].map((r,i)=>`<circle cx="160" cy="110" r="${r}" fill="none" stroke="#0f9d8a" stroke-width="2.5" stroke-dasharray="7 5"/>`).join('')}
${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<line x1="${160+14*Math.cos(a)}" y1="${110+14*Math.sin(a)}" x2="${160+150*Math.cos(a)}" y2="${110+150*Math.sin(a)}" stroke="#ff5a36" stroke-width="2"/>`}).join('')}
<circle cx="160" cy="110" r="12" fill="#ff5a36"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="330" y="70" fill="#0f9d8a">dashed: equipotentials</text><text x="330" y="96" fill="#ff5a36">solid: field lines</text><text x="330" y="130" fill="currentColor">they meet at 90°</text><text x="330" y="156" fill="currentColor" font-size="12">crowded near q: stronger E</text></g></svg>`,
cap:"Around a point charge, equipotentials are circles (spheres in 3D) and field lines are radial.",
given:[R`For a small step \(d\vec l\): \(dV = -\vec E\cdot d\vec l = -E\,dl\cos\theta\).`],
s:[R`<b>Step along an equipotential.</b> V does not change, so \(dV = 0\).`,R`<b>So</b> \(E\,dl\cos\theta = 0\). Since \(E \ne 0\) and \(dl \ne 0\), \(\cos\theta = 0\): \(\theta = 90°\).`,R`<b>Conclusion.</b> The field is perpendicular to every direction lying in the equipotential surface.`],
result:R`\vec E \perp \text{equipotential surfaces}`,rnote:"This also explains why the field at a conductor's surface is perpendicular to it: the surface is an equipotential."}],
hist:R`Contour maps of equal height were popularised by <b>Charles Hutton</b> in <b>1774</b>; physicists borrowed the idea for potential, and equipotentials have been drawn by hand on conducting paper in physics labs since the early <b>1900s</b>.`,
worked:[{q:"How much work does it take to move a 3.0 μC charge 0.40 m along an equipotential surface at 120 V?",s:[R`\(W = q\Delta V = q(0) = 0\). No work, however far it moves along the surface.`]},
{q:"Equipotential planes 1.0 cm apart differ by 5.0 V each. What is the field?",s:[R`Uniform field: \(E = \dfrac{\Delta V}{d} = \dfrac{5.0}{0.010} = 500\ \text{V/m}\), perpendicular to the planes, pointing towards lower V.`]}],
short:[{q:"Why is no work needed to move a charge along an equipotential?",a:"The potential, and so the potential energy, doesn't change."},{q:"Can two different equipotential surfaces cross?",a:"No; a point would then have two potentials at once."}],
mcq:[{q:"Equipotentials around a point charge are…",o:["planes","spheres","cylinders","straight lines"],a:1,s:"V = kq/r is constant at fixed r."},{q:"Field lines and equipotentials meet at…",o:["0°","45°","90°","any angle"],a:2,s:"Always perpendicular."},{q:"Closely spaced equipotentials (equal steps) mean…",o:["weak field","strong field","no field","zero potential"],a:1,s:"E = ΔV/Δd."}]},

{title:"Potential gradient",
notes:R`<p>If you know the potential everywhere, you can get the field from it: the field points in the direction in which V <b>drops fastest</b>, and its size is how fast V drops per metre.</p>
\[E_x = -\frac{\partial V}{\partial x}, \quad E_y = -\frac{\partial V}{\partial y}, \quad E_z = -\frac{\partial V}{\partial z} \qquad\Longleftrightarrow\qquad \vec E = -\vec\nabla V\]
<p>This is the <b>gradient</b> of V with a minus sign. It is often the easiest route to the field: find the scalar V first, then differentiate.</p>`,
keys:[{t:"Field from potential",f:R`\vec E = -\vec\nabla V = -\left(\hat\imath\frac{\partial V}{\partial x} + \hat\jmath\frac{\partial V}{\partial y} + \hat k\frac{\partial V}{\partial z}\right)`}],
deriv:[{h:"Getting the ring's field from its potential",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Graphs along the axis of a charged ring: the potential V peaks at the centre and falls off, while the field E is zero at the centre and equals minus the slope of V">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<line x1="30" y1="170" x2="500" y2="170" stroke="currentColor" stroke-width="2" opacity=".5"/><line x1="265" y1="20" x2="265" y2="200" stroke="currentColor" stroke-width="1.5" opacity=".3"/>
<path d="${Array.from({length:120},(_,i)=>{const x=-3+i*6/119;return (i?'L':'M')+(265+x*75).toFixed(1)+' '+(170-130/Math.sqrt(x*x+1)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3.5"/>
<path d="${Array.from({length:120},(_,i)=>{const x=-3+i*6/119;return (i?'L':'M')+(265+x*75).toFixed(1)+' '+(170-130*x/Math.pow(x*x+1,1.5)).toFixed(1)}).join(' ')}" fill="none" stroke="#ff5a36" stroke-width="3.5"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="280" y="34" fill="#2448d8">V(x): highest at the centre</text><text x="380" y="150" fill="#ff5a36">E_x = −dV/dx</text><text x="470" y="190" fill="currentColor">x</text></g></svg>`,
cap:"Where V is steepest, E is largest. At the top of the V hill (the centre), the slope and so E is zero.",
given:[R`\(V = \dfrac{kQ}{\sqrt{x^2+a^2}} = kQ(x^2+a^2)^{-1/2}\) on the axis.`,R`\(E_x = -\dfrac{dV}{dx}\).`],
s:[R`<b>Differentiate with the chain rule.</b>\[\frac{dV}{dx} = kQ\cdot\left(-\tfrac12\right)(x^2+a^2)^{-3/2}\cdot2x = -\frac{kQx}{(x^2+a^2)^{3/2}}\]`,R`<b>Add the minus sign.</b>\[E_x = -\frac{dV}{dx} = \frac{kQx}{(x^2+a^2)^{3/2}}\]`,R`<b>Compare.</b> This is exactly the field we found in Chapter 21 by adding vector components, here in two lines.`],
result:R`E_x = \frac{1}{4\pi\epsilon_0}\frac{Qx}{(x^2+a^2)^{3/2}}`,rnote:"Two routes, the same answer. The potential route is usually easier."}],
hist:R`<b>William Rowan Hamilton</b> introduced the ∇ ("nabla") symbol in <b>1837</b>, and <b>Peter Guthrie Tait</b> and <b>Josiah Willard Gibbs</b> developed vector calculus, including the gradient, in the <b>1870s–1880s</b>.`,
worked:[{q:"In a region V = (4.0 V/m²)x² − (2.0 V/m)y. Find the field at (x, y) = (1.0 m, 3.0 m).",s:[R`\(E_x = -\dfrac{\partial V}{\partial x} = -(8.0\ \text{V/m}^2)x = -8.0\ \text{V/m}\) at x = 1.0 m.`,R`\(E_y = -\dfrac{\partial V}{\partial y} = +2.0\ \text{V/m}\).`,R`\(E = \sqrt{8.0^2 + 2.0^2} = 8.2\ \text{V/m}\).`]},
{q:"Use E = −dV/dr on V = kq/r to recover the point-charge field.",s:[R`\(\dfrac{dV}{dr} = -\dfrac{kq}{r^2}\), so \(E_r = -\dfrac{dV}{dr} = \dfrac{kq}{r^2}\). ✓`]}],
short:[{q:"If V is constant throughout a region, what is E there?",a:"Zero, because all the derivatives of V are zero."},{q:"Why is there a minus sign in E = −∇V?",a:"The field points towards decreasing potential, opposite to the direction in which V increases."}],
mcq:[{q:"V = 5x (volts, x in m). E_x = …",o:["5 V/m","−5 V/m","0","5x V/m"],a:1,s:"E_x = −dV/dx."},{q:"At the centre of a charged ring, E is zero because…",o:["V is zero","V has a maximum (zero slope)","charge is zero there","of gravity"],a:1,s:"Zero slope means zero field."},{q:"E = −∇V means E points…",o:["uphill in V","downhill in V most steeply","along equipotentials","towards V = 0 always"],a:1,s:"Steepest descent."}]}
]};
})();
