/* Physicstos · Chapter 11 · Equilibrium and Elasticity. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[11]={
intro:R`Bridges, ladders, cranes and human bones must stay put under heavy loads, and not snap. This chapter answers two questions engineers ask every day: what keeps a structure from moving, and how much does a material stretch before it breaks?`,
topics:[

{title:"Conditions for equilibrium",
notes:R`<p>For a rigid body to stay completely at rest, two things must be true:</p>
<ol><li><b>No net force</b>, so its centre of mass does not accelerate: \(\sum\vec F = 0\).</li><li><b>No net torque</b> about <i>any</i> point, so it does not start to rotate: \(\sum\vec\tau = 0\).</li></ol>
<div class="note"><b>Smart trick:</b> you may take torques about <b>any</b> point you like. Choose a point where an unknown force acts. That force then has zero lever arm and drops out of the torque equation.</div>`,
keys:[{t:"First condition",f:R`\sum F_x = 0, \qquad \sum F_y = 0`},{t:"Second condition",f:R`\sum\tau = 0 \text{ about any point}`}],
deriv:[{h:"Seesaw balance",s:[R`A 30 kg child sits 2.0 m from the pivot of a seesaw. Where must a 40 kg child sit to balance it?`,R`Take torques about the pivot (the pivot force drops out): \((30g)(2.0) = (40g)\,x\).`,R`\(x = \dfrac{30 \times 2.0}{40} = 1.5\ \text{m}\). The heavier child sits closer.`]}],
fig:R`<svg viewBox="0 0 520 190" role="img" aria-label="Seesaw balanced with a lighter child far from the pivot and a heavier child closer">
<rect width="520" height="190" rx="16" fill="var(--soft)"/>
<rect x="60" y="112" width="400" height="10" rx="5" fill="#2448d8"/><polygon points="240,122 260,170 280,122" fill="currentColor" opacity=".7"/>
<circle cx="100" cy="88" r="20" fill="#ff5a36"/><circle cx="395" cy="84" r="24" fill="#0f9d8a"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="currentColor"><text x="80" y="150">30 kg</text><text x="372" y="150">40 kg</text><text x="140" y="104">2.0 m</text><text x="310" y="104">1.5 m</text></g></svg>`,
cap:"Equal and opposite torques about the pivot: 30 × 2.0 = 40 × 1.5.",
hist:R`<b>Archimedes</b> proved the law of the lever in <i>On the Equilibrium of Planes</i> (c. <b>250 BC</b>): weights balance at distances inversely proportional to their sizes.`,
worked:[{q:"A uniform 4.0 m, 20 kg plank rests on supports at each end. A 60 kg person stands 1.0 m from the left end. Find the force from each support.",s:[R`Torques about the left support: \(F_R(4.0) = (20g)(2.0) + (60g)(1.0)\), so \(F_R = 25g = 245\ \text{N}\).`,R`Forces: \(F_L + F_R = 80g = 784\ \text{N}\), so \(F_L = 539\ \text{N}\). The left support carries more because the person is nearer to it.`]}],
short:[{q:"Is zero net force enough for a body to stay at rest?",a:"No. Two equal, opposite forces along different lines (a couple) give zero net force but a net torque that spins the body."},{q:"Why choose the pivot point where an unknown force acts?",a:"That force has zero lever arm there, so it disappears from the torque equation, leaving fewer unknowns."}],
mcq:[{q:"A rigid body is in equilibrium when…",o:["ΣF = 0 only","Στ = 0 only","both ΣF = 0 and Στ = 0","it is moving"],a:2,s:"Both conditions are needed."},{q:"A 50 N weight 3 m from a pivot is balanced by a weight 2 m on the other side. That weight is…",o:["33 N","50 N","75 N","100 N"],a:2,s:"50 × 3 = W × 2 → W = 75 N."},{q:"Torques for an equilibrium problem may be taken about…",o:["the centre of mass only","the pivot only","any point","no point"],a:2,s:"If the body is in equilibrium, Στ = 0 about every point."}]},

{title:"Centre of gravity",
notes:R`<p>Gravity pulls on every particle of a body, but for torque purposes we can pretend the whole weight acts at one point: the <b>centre of gravity</b>. Near Earth's surface, where \(g\) is the same everywhere, it is the same as the centre of mass.</p>
<p>A body resting on a base is <b>stable</b> as long as its centre of gravity is above the base. Tip it so the centre of gravity passes beyond the edge, and it falls over.</p>
<div class="note">Racing cars are low and wide; toddlers wobble because their heads are big and high. A low centre of gravity and a wide base make things hard to tip.</div>`,
keys:[{t:"Centre of gravity (uniform g)",f:R`x_{\text{cg}} = x_{\text{cm}} = \frac{\sum m_ix_i}{\sum m_i}`}],
hist:R`The Leaning Tower of Pisa (tilt began in <b>1178</b>) stands because its centre of gravity is still above its base. Engineers reduced its lean by about 45 cm between <b>1990 and 2001</b> to keep it that way.`,
worked:[{q:"A 1.0 m rod of mass 2.0 kg has a 1.0 kg ball fixed to one end. Where is the centre of gravity?",s:[R`Rod's centre at 0.50 m, ball at 1.0 m: \(x = \dfrac{2.0(0.50) + 1.0(1.0)}{3.0} = 0.67\ \text{m}\) from the empty end.`]}],
short:[{q:"When will a box on a tilted surface tip over?",a:"When the vertical line through its centre of gravity falls outside the edge of its base."},{q:"When does the centre of gravity differ from the centre of mass?",a:"Only when g varies noticeably across the object, for example a very tall structure or a moon close to a planet."}],
mcq:[{q:"Which makes an object more stable?",o:["higher centre of gravity","narrower base","lower centre of gravity","more height"],a:2,s:"A low centre of gravity has to be raised a lot before it passes the edge."},{q:"The centre of gravity of a uniform ruler is…",o:["at one end","at its midpoint","outside the ruler","nowhere"],a:1,s:"Symmetry puts it at the middle."},{q:"A body tips over when its centre of gravity…",o:["is above the base","moves outside the base","drops lower","stays still"],a:1,s:"Then gravity's torque rotates it further."}]},

{title:"Stress, strain and elastic moduli",
notes:R`<p>Real objects are not perfectly rigid. Pull a wire and it stretches a little. To compare materials fairly we use:</p>
<ul><li><b>Stress</b> = force per area, \(F_\perp/A\), in pascals (1 Pa = 1 N/m²).</li><li><b>Strain</b> = fractional change in shape, e.g. \(\Delta l/l_0\) (no units).</li></ul>
<p>For small deformations, stress is proportional to strain (Hooke's law again). The constant is an <b>elastic modulus</b>, a property of the material:</p>
<ul><li><b>Young's modulus</b> \(Y\): stretching or squashing along one direction.</li><li><b>Bulk modulus</b> \(B\): squeezing from all sides (pressure).</li><li><b>Shear modulus</b> \(S\): sideways sliding of layers.</li></ul>
<p>Steel has \(Y \approx 2\times10^{11}\) Pa; rubber only about \(10^6\) Pa.</p>`,
keys:[{t:"Young's modulus",f:R`Y = \frac{\text{tensile stress}}{\text{tensile strain}} = \frac{F_\perp/A}{\Delta l/l_0}`},{t:"Bulk modulus",f:R`B = -\frac{\Delta p}{\Delta V/V_0}`},{t:"Shear modulus",f:R`S = \frac{F_\parallel/A}{x/h}`}],
hist:R`<b>Thomas Young</b> (1773–1829), who also proved light is a wave, described the modulus that bears his name in <b>1807</b>. The idea had been used earlier by <b>Leonhard Euler</b> (1727) and <b>Giordano Riccati</b> (1782).`,
worked:[{q:"A 2.0 m steel wire (Y = 2.0 × 10¹¹ Pa) with cross-section 1.0 × 10⁻⁶ m² holds a 50 kg mass. How much does it stretch?",s:[R`Stress: \(F/A = (50)(9.80)/1.0\times10^{-6} = 4.9\times10^8\ \text{Pa}\).`,R`Strain: \(4.9\times10^8/2.0\times10^{11} = 2.45\times10^{-3}\).`,R`Stretch: \(\Delta l = (2.45\times10^{-3})(2.0) = 4.9\times10^{-3}\ \text{m} \approx 5\ \text{mm}\).`]}],
short:[{q:"Why is strain unitless?",a:"It is a length (or volume) change divided by the original length (or volume), so the units cancel."},{q:"Which has the larger Young's modulus, steel or rubber?",a:"Steel, by about 100 000 times. It is far stiffer."}],
mcq:[{q:"Stress is measured in…",o:["N","Pa","m","no units"],a:1,s:"Force per area: N/m² = Pa."},{q:"A wire is stretched by 1 mm from 1 m. The strain is…",o:["1","0.1","0.001","1000"],a:2,s:"Δl/l₀ = 0.001/1 = 0.001."},{q:"Squeezing an object equally from all sides is described by the…",o:["Young's modulus","shear modulus","bulk modulus","spring constant"],a:2,s:"Bulk modulus relates pressure to volume change."}]},

{title:"Elastic and plastic behaviour",
notes:R`<p>Hooke's law only works up to a point. A typical stress–strain curve for a metal shows:</p>
<ul><li><b>Elastic region:</b> stress ∝ strain. Remove the load and the material returns to its original shape.</li><li><b>Yield point:</b> beyond this, the material starts to deform <b>permanently</b> (plastic behaviour). A bent paper clip stays bent.</li><li><b>Breaking point (ultimate strength):</b> the material snaps.</li></ul>
<p><b>Ductile</b> materials (copper, gold) stretch a lot before breaking. <b>Brittle</b> materials (glass, cast iron) break with little plastic stretching.</p>`,
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Stress–strain curve: straight elastic region, then the yield point, plastic region and breaking point">
<rect width="520" height="240" rx="16" fill="var(--soft)"/>
<line x1="60" y1="210" x2="490" y2="210" stroke="currentColor" stroke-width="2"/><line x1="60" y1="210" x2="60" y2="20" stroke="currentColor" stroke-width="2"/>
<path d="M60 210 L150 80 Q190 60 260 55 Q380 50 430 80" fill="none" stroke="#2448d8" stroke-width="4"/>
<circle cx="150" cy="80" r="6" fill="#ff5a36"/><circle cx="430" cy="80" r="6" fill="#e5383b"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="currentColor"><text x="74" y="140">elastic</text><text x="120" y="70" fill="#ff5a36">yield point</text><text x="250" y="90">plastic</text><text x="400" y="110" fill="#e5383b">breaks</text><text x="440" y="228">strain</text><text x="20" y="30">stress</text></g></svg>`,
cap:"Only the straight part obeys Hooke's law; past the yield point, the change is permanent.",
hist:R`Systematic tensile testing of materials began with <b>Robert Hooke</b> (1678) and grew into a science in the <b>1800s</b> with steam engines, railways and iron bridges, many of which failed until engineers understood yield and fatigue.`,
worked:[{q:"Steel's ultimate strength is about 5 × 10⁸ Pa. What is the heaviest load a cable of cross-section 2.0 × 10⁻⁴ m² can hold before snapping?",s:[R`\(F = (\text{stress})(A) = (5\times10^8)(2.0\times10^{-4}) = 1.0\times10^5\ \text{N}\), about 10 tonnes.`,R`Engineers use a safety factor, so in practice they would load it far less.`]}],
short:[{q:"What is the difference between elastic and plastic deformation?",a:"Elastic deformation disappears when the load is removed; plastic deformation is permanent."},{q:"Give one ductile and one brittle material.",a:"Ductile: copper (or gold, aluminium). Brittle: glass (or ceramic, cast iron)."}],
mcq:[{q:"A bent paper clip stays bent because it was pushed past its…",o:["breaking point","yield point","centre of gravity","Young's modulus"],a:1,s:"Beyond the yield point, deformation is permanent."},{q:"Hooke's law holds in the…",o:["elastic region","plastic region","breaking point","all regions"],a:0,s:"Only where stress ∝ strain."},{q:"Glass is…",o:["ductile","brittle","plastic","elastic only"],a:1,s:"It breaks with almost no plastic stretch."}]}
]};
})();
