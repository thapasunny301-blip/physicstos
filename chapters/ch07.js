/* Physicstos · Chapter 7 · Potential Energy and Conservation of Energy. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[7]={
intro:R`Lift a book and you can get the energy back by letting it fall. Stretch a bow and it can launch an arrow. Energy can be <i>stored</i> by position, and then turned back into motion. That idea, potential energy, leads to one of the most powerful laws in all of physics: energy is conserved.`,
topics:[

/* 7.1 */
{title:"Gravitational potential energy",
notes:R`<p>When you lift an object, you do work against gravity. That work is not lost; it is stored as <b>gravitational potential energy</b>, which depends only on height:</p>
\[U_{\text{grav}} = mgy\]
<p>Here \(y\) is the height above a level you choose as zero. Only <b>changes</b> in \(U\) matter, so you can pick any zero you like: the floor, the table, the ground.</p>
<p>If gravity is the only force doing work, the <b>total mechanical energy</b> \(E = K + U\) stays constant. Energy just changes form: falling turns \(U\) into \(K\); rising turns \(K\) into \(U\).</p>
<div class="note">Gravity's work does not depend on the path. Slide down a straight slope or a curvy one from the same height and (with no friction) you arrive with the same speed.</div>`,
keys:[{t:"Gravitational potential energy",f:R`U_{\text{grav}} = mgy`},{t:"Conservation of mechanical energy (gravity only)",f:R`K_1 + U_1 = K_2 + U_2 \;\Rightarrow\; \tfrac12mv_1^2 + mgy_1 = \tfrac12mv_2^2 + mgy_2`}],
deriv:[{h:"Where U = mgy comes from",s:[R`An object moves from height \(y_1\) to \(y_2\). Gravity is \(mg\) downward and the vertical displacement is \(y_2 - y_1\) upward.`,R`Work done by gravity: \(W_{\text{grav}} = -mg(y_2 - y_1) = mgy_1 - mgy_2 = U_1 - U_2\).`,R`The work–energy theorem says \(W_{\text{grav}} = K_2 - K_1\).`,R`So \(K_2 - K_1 = U_1 - U_2\), which rearranges to \[K_1 + U_1 = K_2 + U_2\]`]}],
anim:"energy",
hist:R`The term <b>potential energy</b> was coined by the Scottish engineer <b>William Rankine</b> (1820–1872) in <b>1853</b>. The idea of a quantity conserved as things fall goes back to <b>Christiaan Huygens</b> and his study of pendulums (<b>1673</b>).`,
worked:[
 {q:"A 0.50 kg ball is dropped from 20 m. How fast is it going just before it hits the ground?",s:[R`Take the ground as \(y = 0\). Start: \(K_1 = 0\), \(U_1 = mg(20)\). End: \(U_2 = 0\).`,R`\(mg(20) = \tfrac12mv_2^2\). The mass cancels: \(v_2 = \sqrt{2(9.80)(20)} = 19.8\ \text{m/s}\).`]},
 {q:"A roller coaster starts from rest at the top of a 40 m hill. What is its speed at the bottom of a 10 m high dip? (No friction.)",s:[R`\(mg(40) = \tfrac12mv^2 + mg(10)\).`,R`\(v = \sqrt{2g(40-10)} = \sqrt{2(9.80)(30)} = 24.2\ \text{m/s}\).`]}],
short:[
 {q:"Does it matter where we put y = 0 for gravitational potential energy?",a:"No. Only differences in U matter, and those are the same wherever you put the zero."},
 {q:"Two balls of different mass are dropped from the same height. Which lands faster (no air)?",a:"Neither; they land at the same speed. In ½mv² = mgh the mass cancels."}],
mcq:[
 {q:"A 2.0 kg book on a 1.5 m shelf has gravitational PE (relative to the floor) of about…",o:["3 J","15 J","29 J","45 J"],a:2,s:"U = mgy = 2.0 × 9.8 × 1.5 ≈ 29 J."},
 {q:"A ball falls with no air resistance. As it falls…",o:["K and U both increase","K increases, U decreases, total stays the same","K decreases, U increases","total energy increases"],a:1,s:"Potential energy turns into kinetic energy; the sum is conserved."},
 {q:"A skateboarder rolls from rest down a 5.0 m frictionless ramp. Her speed at the bottom is about…",o:["5 m/s","7 m/s","10 m/s","49 m/s"],a:2,s:"v = √(2gh) = √(98) ≈ 9.9 m/s."}]},

/* 7.2 */
{title:"Elastic potential energy",
notes:R`<p>A stretched or squashed spring also stores energy, called <b>elastic potential energy</b>. In Chapter 6 we found that stretching a spring by \(x\) takes work \(\tfrac12kx^2\). That work is stored in the spring:</p>
\[U_{\text{el}} = \tfrac12kx^2\]
<p>Here \(x\) is the stretch or squash from the spring's relaxed length. Because of the \(x^2\), the energy is positive whether the spring is stretched or compressed.</p>
<p>With springs and gravity both acting, and no friction, mechanical energy is still conserved, now with both kinds of potential energy:</p>`,
keys:[{t:"Elastic potential energy",f:R`U_{\text{el}} = \tfrac12kx^2`},{t:"Energy conservation with a spring",f:R`K_1 + U_{\text{grav},1} + U_{\text{el},1} = K_2 + U_{\text{grav},2} + U_{\text{el},2}`}],
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="A compressed spring launching a block along a frictionless floor; spring energy becomes kinetic energy">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
<defs><marker id="m72" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker></defs>
<rect x="0" y="150" width="520" height="60" fill="#0f9d8a" opacity=".2"/><rect x="20" y="70" width="14" height="80" fill="currentColor" opacity=".6"/>
<path d="M34 120 l10 -18 l10 36 l10 -36 l10 36 l10 -36 l10 36 l10 -18" fill="none" stroke="#7b2ff2" stroke-width="4"/>
<rect x="114" y="98" width="52" height="52" rx="6" fill="#2448d8"/>
<path d="M300 120 l20 -18 l20 36 l20 -36 l20 36 l20 -36 l20 36 l20 -18" fill="none" stroke="#7b2ff2" stroke-width="4" opacity=".35"/>
<rect x="420" y="98" width="52" height="52" rx="6" fill="#2448d8"/><line x1="476" y1="124" x2="510" y2="124" stroke="#ff5a36" stroke-width="4" marker-end="url(#m72)"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="currentColor"><text x="40" y="60">squashed: U = ½kx²</text><text x="330" y="60">released: K = ½mv²</text></g></svg>`,
cap:"The spring's stored energy becomes the block's kinetic energy.",
hist:R`Spring energy was put to work long before it was understood: clockmakers used coiled mainsprings from the <b>1400s</b>. The formula ½kx² follows directly from <b>Hooke's law</b> (<b>1678</b>).`,
worked:[{q:"A spring (k = 800 N/m) is squashed 0.10 m and launches a 0.20 kg block on a frictionless floor. How fast does the block go?",s:[R`\(\tfrac12kx^2 = \tfrac12mv^2\).`,R`\(v = x\sqrt{k/m} = 0.10\sqrt{800/0.20} = 0.10 \times 63.2 = 6.3\ \text{m/s}\).`]}],
short:[
 {q:"Is elastic PE larger for a spring stretched 2 cm or compressed 2 cm?",a:"They are equal, because U = ½kx² depends on x², so the sign of x does not matter."},
 {q:"Where is the energy when a bungee jumper is at the lowest point?",a:"Almost all of it is elastic PE in the stretched cord; kinetic energy is zero at that instant, and gravitational PE is at its lowest."}],
mcq:[
 {q:"A spring with k = 100 N/m is stretched 0.20 m. Its stored energy is…",o:["2 J","4 J","10 J","20 J"],a:0,s:"U = ½ × 100 × 0.20² = 2 J."},
 {q:"If a spring's compression is tripled, its stored energy becomes…",o:["3 times","6 times","9 times","27 times"],a:2,s:"U ∝ x², so 3² = 9."},
 {q:"At the moment a block leaves a launching spring (no friction), its kinetic energy equals…",o:["zero","the spring's initial stored energy","mgh","kx"],a:1,s:"All of the spring's ½kx² has become ½mv²."}]},

/* 7.3 */
{title:"Conservative and nonconservative forces",
notes:R`<p>Gravity and spring forces share a special property: the work they do <b>does not depend on the path</b>, and the energy they take can always be given back. Forces like this are called <b>conservative</b>, and each one has a potential energy.</p>
<p><b>Friction</b> is different. Slide a box around a loop back to where it started and friction has done negative work the whole way; you never get that energy back as motion. Friction is a <b>nonconservative</b> (dissipative) force. It turns mechanical energy into <b>internal (thermal) energy</b>: the surfaces get warmer.</p>
<div class="note"><b>Total energy is always conserved.</b> Mechanical energy can be lost to friction, but it reappears as heat, sound or other forms. Energy is never created or destroyed. This is the <b>law of conservation of energy</b>.</div>`,
keys:[{t:"Energy with friction (work–energy, general form)",f:R`K_1 + U_1 + W_{\text{other}} = K_2 + U_2`},{t:"Conservation of total energy",f:R`\Delta K + \Delta U + \Delta U_{\text{int}} = 0`}],
deriv:[{h:"Adding friction to the energy equation",s:[R`Split the total work into work by conservative forces and "other" work: \(W_{\text{tot}} = W_{\text{cons}} + W_{\text{other}}\).`,R`Conservative work equals the drop in potential energy: \(W_{\text{cons}} = U_1 - U_2\).`,R`The work–energy theorem gives \(W_{\text{tot}} = K_2 - K_1\), so \(U_1 - U_2 + W_{\text{other}} = K_2 - K_1\).`,R`Rearrange: \[K_1 + U_1 + W_{\text{other}} = K_2 + U_2\] For friction, \(W_{\text{other}}\) is negative, so the final mechanical energy is less.`]}],
anim:"energy",
hist:R`The law of conservation of energy was found by several people at once in the <b>1840s</b>: <b>Julius Robert Mayer</b> (1842), <b>James Prescott Joule</b>, who measured how much heat a given amount of work produces (1843–1850), and <b>Hermann von Helmholtz</b> (1847).`,
worked:[{q:"A 40 kg child slides down a 3.0 m high slide and reaches the bottom at 6.0 m/s. How much energy went into heat?",s:[R`Start: \(U_1 = (40)(9.80)(3.0) = 1176\ \text{J}\), \(K_1 = 0\).`,R`End: \(K_2 = \tfrac12(40)(6.0)^2 = 720\ \text{J}\), \(U_2 = 0\).`,R`Friction's work: \(W_{\text{other}} = K_2 - (K_1 + U_1) = 720 - 1176 = -456\ \text{J}\). About 456 J became heat in the slide and her clothes.`]}],
short:[
 {q:"What makes a force conservative?",a:"Its work between two points does not depend on the path taken (equivalently, its work around any closed loop is zero), so it can be described by a potential energy."},
 {q:"If friction reduces mechanical energy, is energy still conserved?",a:"Yes. The lost mechanical energy becomes internal (thermal) energy. Total energy stays constant."}],
mcq:[
 {q:"Which force is nonconservative?",o:["gravity","spring force","kinetic friction","electric force"],a:2,s:"Friction's work depends on the path and turns energy into heat."},
 {q:"A box slides to a stop on a rough floor. Its kinetic energy has become mostly…",o:["gravitational PE","elastic PE","thermal energy","nothing; it vanished"],a:2,s:"Friction converts it into internal (thermal) energy."},
 {q:"The work done by gravity on a ball thrown up and caught at the same height is…",o:["positive","negative","zero","depends on air"],a:2,s:"Gravity is conservative; around a closed path its work is zero."}]},

/* 7.4 */
{title:"Force from potential energy",
notes:R`<p>If we know a conservative force, we can find its potential energy. It works the other way too: <b>potential energy tells us the force</b>.</p>
\[F_x = -\frac{dU}{dx}\]
<p>In words: the force is the <b>negative slope</b> of the \(U(x)\) graph. The force always pushes the object <b>toward lower potential energy</b>, like a ball rolling downhill.</p>
<p>Check with a spring: \(U = \tfrac12kx^2\) gives \(F_x = -kx\), the spring's restoring force. Check with gravity: \(U = mgy\) gives \(F_y = -mg\), pointing down.</p>`,
keys:[{t:"Force from potential energy",f:R`F_x = -\frac{dU}{dx}`},{t:"In three dimensions",f:R`\vec F = -\left(\frac{\partial U}{\partial x}\hat\imath + \frac{\partial U}{\partial y}\hat\jmath + \frac{\partial U}{\partial z}\hat k\right)`}],
deriv:[{h:"Why F = −dU/dx",s:[R`For a small move \(dx\), the work done by a conservative force is \(dW = F_x\,dx\).`,R`By definition, that work equals the drop in potential energy: \(dW = -dU\).`,R`So \(F_x\,dx = -dU\), and dividing by \(dx\): \[F_x = -\frac{dU}{dx}\]`]}],
hist:R`The idea of a "potential" function whose slope gives a force was developed for gravity by <b>Joseph-Louis Lagrange</b> (<b>1773</b>) and <b>Pierre-Simon Laplace</b> (<b>1782</b>). <b>George Green</b> named it "potential" in <b>1828</b>.`,
worked:[{q:R`A particle has \(U(x) = 3x^2 - 2x\) (U in J, x in m). Find the force at x = 2.0 m.`,s:[R`\(F_x = -\dfrac{dU}{dx} = -(6x - 2)\).`,R`At \(x = 2.0\): \(F_x = -(12 - 2) = -10\ \text{N}\), pointing toward −x (toward lower U).`]}],
short:[
 {q:"On a U(x) graph, where is the force zero?",a:"Wherever the graph is flat (slope zero): at the bottoms of valleys and tops of hills."},
 {q:"Which way does a conservative force push?",a:"Toward lower potential energy, opposite to the slope of U(x)."}],
mcq:[
 {q:"If U = 5x², then Fₓ is…",o:["5x","10x","−10x","−5x²"],a:2,s:"Fₓ = −dU/dx = −10x."},
 {q:"Where U(x) slopes upward to the right, the force points…",o:["right","left","up","nowhere"],a:1,s:"F = −dU/dx is negative, so it points left (downhill in U)."},
 {q:"At the bottom of a valley in U(x), the force is…",o:["maximum","zero","negative","infinite"],a:1,s:"The slope is zero there, so the force is zero: an equilibrium point."}]},

/* 7.5 */
{title:"Energy diagrams",
notes:R`<p>An <b>energy diagram</b> plots the potential energy \(U(x)\) and draws the total energy \(E\) as a flat line. It shows at a glance where a particle can go and how it moves.</p>
<ul><li>Since \(K = E - U\) and \(K\) can never be negative, the particle can only be where \(U \le E\).</li><li>Points where \(U = E\) are <b>turning points</b>: the particle stops and turns back.</li><li>A <b>valley</b> in \(U\) is a <b>stable equilibrium</b>: push the particle a little and it rolls back.</li><li>A <b>hill</b> in \(U\) is an <b>unstable equilibrium</b>: the slightest push sends it away.</li></ul>
<div class="note">Think of a marble on a curved track shaped like \(U(x)\), released from height \(E\). It can roll anywhere below that height, and turns round where the track reaches it.</div>`,
fig:R`<svg viewBox="0 0 520 250" role="img" aria-label="Potential energy curve with a valley and a hill; a horizontal total energy line marks turning points and the regions the particle can reach">
<rect width="520" height="250" rx="16" fill="var(--soft)"/>
<line x1="40" y1="220" x2="490" y2="220" stroke="currentColor" stroke-width="2"/><line x1="40" y1="220" x2="40" y2="20" stroke="currentColor" stroke-width="2"/>
<path d="M50 40 C110 240 170 240 230 130 S330 60 360 90 S430 200 480 160" fill="none" stroke="#2448d8" stroke-width="4"/>
<line x1="40" y1="110" x2="490" y2="110" stroke="#ff5a36" stroke-width="3" stroke-dasharray="7 5"/>
<g fill="#ff5a36"><circle cx="82" cy="110" r="6"/><circle cx="236" cy="110" r="6"/></g>
<circle cx="150" cy="205" r="7" fill="#12a150"/><circle cx="350" cy="77" r="7" fill="#e5383b"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="currentColor"><text x="448" y="104" fill="#ff5a36">E</text><text x="20" y="28">U</text><text x="492" y="236">x</text><text x="56" y="132">turning point</text><text x="242" y="134">turning point</text><text x="104" y="244" fill="#12a150">stable</text><text x="320" y="62" fill="#e5383b">unstable</text></g></svg>`,
cap:"With energy E, the particle is trapped between the two turning points and swings back and forth in the valley.",
hist:R`Energy diagrams became a standard tool through quantum and atomic physics in the <b>1920s</b>, where curves like the <b>Lennard-Jones potential</b> (<b>1924</b>) describe how two atoms attract, bond and repel.`,
worked:[{q:R`A 2.0 kg particle has \(U(x) = 4x^2\) J and total energy 16 J. Where are its turning points, and what is its top speed?`,s:[R`Turning points: \(U = E\), so \(4x^2 = 16\), \(x = \pm2.0\) m.`,R`Top speed where \(U\) is smallest (\(x = 0\), \(U = 0\)): \(K = 16\) J, so \(v = \sqrt{2K/m} = \sqrt{16} = 4.0\) m/s.`]}],
short:[
 {q:"What happens at a turning point?",a:"U = E, so K = 0: the particle stops for an instant and reverses direction."},
 {q:"How can you tell stable from unstable equilibrium on an energy diagram?",a:"Stable equilibrium is at a minimum (valley) of U; unstable is at a maximum (hill)."}],
mcq:[
 {q:"A particle can be found only where…",o:["U > E","U ≤ E","U = 0","K = 0"],a:1,s:"K = E − U must be zero or positive."},
 {q:"At the bottom of a potential valley, a particle has its…",o:["smallest speed","largest speed","largest U","zero energy"],a:1,s:"U is lowest there, so K = E − U is largest."},
 {q:"A ball balanced on top of a hill is in…",o:["stable equilibrium","unstable equilibrium","neutral equilibrium","not in equilibrium"],a:1,s:"A small nudge makes it roll away: unstable, a maximum of U."}]}
]};
})();
