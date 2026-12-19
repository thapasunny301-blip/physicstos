/* Physicstos · Chapter 37 · Special Relativity. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[37]={
intro:R`In 1905 a 26-year-old patent clerk named Albert Einstein took two simple ideas seriously and overturned our notions of space and time. Moving clocks run slow, moving rulers shrink, "at the same time" depends on who is watching, and mass is a form of energy. These are not illusions: GPS satellites, particle accelerators and nuclear power all depend on them.`,
topics:[

{title:"Same laws for every observer",
notes:R`<p>An <b>inertial frame of reference</b> is one that is not accelerating: a train gliding smoothly at constant velocity, a spacecraft drifting with its engines off. Einstein built special relativity on two <b>postulates</b>:</p>
<ol><li><b>The principle of relativity</b>: the laws of physics are the same in every inertial frame. No experiment done inside a smoothly moving train can tell you it is moving.</li><li><b>The speed of light in vacuum is the same, c = 3.00 × 10⁸ m/s, for every inertial observer</b>, no matter how fast the source or the observer is moving.</li></ol>
<p>The second postulate sounds harmless but is extraordinary. If you chase a light beam at 0.9c, you still measure it moving away from you at c, not 0.1c. Everything else in this chapter follows from taking it seriously.</p>
<div class="note">Everyday speeds are tiny compared with c, which is why relativistic effects seem strange: we never notice them in daily life.</div>`,
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="A spaceship moving at 0.9c fires a light beam forward. Both the ship's crew and an observer on a planet measure the light's speed as c">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
<path d="M60 80 L150 80 L180 100 L150 120 L60 120 Z" fill="#2448d8"/>
<g stroke="currentColor" stroke-width="3" fill="currentColor"><line x1="60" y1="140" x2="130" y2="140"/><path d="M126 134 L136 140 L126 146z"/></g>
<g stroke="#f2d000" stroke-width="4"><line x1="190" y1="100" x2="440" y2="100"/></g><path d="M436 92 L450 100 L436 108z" fill="#f2d000"/>
<circle cx="330" cy="180" r="18" fill="#0f9d8a"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="60" y="164" fill="currentColor">ship at 0.9c</text><text x="250" y="88" fill="#e8590c">light</text><text x="210" y="40" fill="currentColor">crew measures: c</text><text x="360" y="184" fill="#0f9d8a">planet measures: c</text></g></svg>`,
cap:"Not 1.9c, not 0.1c: every inertial observer measures exactly c.",
hist:R`<b>Galileo</b> stated the principle of relativity for mechanics in <b>1632</b>, using a ship's cabin. The <b>Michelson–Morley</b> experiment (<b>1887</b>) found no change in light's speed with Earth's motion. <b>Albert Einstein</b> (1879–1955) published "On the Electrodynamics of Moving Bodies" in <b>June 1905</b>.`,
short:[{q:"What is an inertial frame?",a:"A frame of reference that is not accelerating, in which Newton's first law holds."},{q:"State Einstein's two postulates.",a:"The laws of physics are the same in all inertial frames, and the speed of light in vacuum is the same for all inertial observers."},{q:"Can an experiment in a sealed, smoothly moving train reveal its speed?",a:"No. That is the principle of relativity."}],
mcq:[{q:"A car moving at 0.5c turns on its headlights. Light leaves at… relative to the road.",o:["0.5c","c","1.5c","2c"],a:1,s:"Second postulate."},{q:"Special relativity applies to frames that are…",o:["accelerating","rotating","moving at constant velocity","at rest only"],a:2,s:"Inertial frames."},{q:"Special relativity was published in…",o:["1687","1865","1905","1915"],a:2,s:"Einstein's miracle year."}]},

{title:"Simultaneity is relative",
notes:R`<p>Two events that happen at the same time for one observer may happen at <b>different</b> times for another observer moving relative to the first. There is no universal "now".</p>
<p>Einstein's thought experiment: lightning strikes both ends of a moving train. An observer on the ground, midway between the strikes, sees both flashes arrive together and says the strikes were simultaneous. An observer in the middle of the train is moving towards the front flash, so it reaches her first. Since light travels at c in her frame too, and she is midway between the ends of <b>her</b> train, she concludes the front strike happened first.</p>
<p>Both are right in their own frames. Disagreement about simultaneity is what leads to time dilation and length contraction.</p>`,
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="A train moving right with lightning striking both ends. The ground observer is midway and sees both flashes together. The train observer, moving toward the front flash, sees it first">
<rect width="520" height="230" rx="16" fill="var(--soft)"/>
<line x1="20" y1="170" x2="500" y2="170" stroke="currentColor" stroke-width="3"/>
<rect x="100" y="110" width="320" height="50" rx="8" fill="#2448d8" fill-opacity=".3" stroke="#2448d8" stroke-width="2.5"/>
<path d="M100 20 L88 60 L104 60 L92 108" fill="none" stroke="#f2d000" stroke-width="4"/><path d="M420 20 L408 60 L424 60 L412 108" fill="none" stroke="#f2d000" stroke-width="4"/>
<circle cx="260" cy="190" r="10" fill="#0f9d8a"/><circle cx="260" cy="135" r="10" fill="#ff5a36"/>
<g stroke="currentColor" stroke-width="3" fill="currentColor"><line x1="440" y1="135" x2="490" y2="135"/><path d="M486 129 L496 135 L486 141z"/></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="276" y="210" fill="#0f9d8a">ground: both together</text><text x="276" y="132" fill="#ff5a36">train: front first</text><text x="440" y="124" fill="currentColor">v</text></g></svg>`,
cap:"Same two lightning strikes; two observers disagree on which came first. Both are correct in their own frame.",
hist:R`Einstein used the train-and-lightning example in his popular book <i>Relativity: The Special and the General Theory</i> (<b>1916</b>). The relativity of simultaneity was the key idea that let him drop absolute time in <b>1905</b>.`,
short:[{q:"Is 'at the same time' an absolute idea in relativity?",a:"No. Events simultaneous in one frame need not be simultaneous in another moving frame."},{q:"Why does the train observer conclude the front strike happened first?",a:"The front flash reaches her first, light moves at c in her frame, and she is equidistant from both ends of her train."}],
mcq:[{q:"Two events simultaneous in one frame are, in a moving frame,…",o:["always simultaneous","generally not simultaneous","always reversed","impossible"],a:1,s:"Relativity of simultaneity."},{q:"In the train example, who is right?",o:["the ground observer","the train observer","both, in their own frames","neither"],a:2,s:"No preferred frame."},{q:"The relativity of simultaneity follows from…",o:["Newton's laws","constancy of c","gravity","friction"],a:1,s:"Second postulate."}]},

{title:"Time dilation",
notes:R`<p>A clock that moves relative to you ticks <b>slower</b> than an identical clock at rest beside you.</p>
\[\Delta t = \gamma\,\Delta t_0, \qquad \gamma = \frac{1}{\sqrt{1 - v^2/c^2}}\]
<ul><li>\(\Delta t_0\) is the <b>proper time</b>: the time between two events measured by a clock present at both (at rest relative to them).</li><li>\(\gamma\) (the <b>Lorentz factor</b>) is 1 at low speed and grows without limit as \(v\to c\). At 0.6c, γ = 1.25; at 0.8c, 1.67; at 0.99c, 7.1.</li><li>It is real: muons made high in the atmosphere live long enough to reach the ground only because of time dilation, and GPS satellite clocks must be corrected for it.</li></ul>`,
keys:[{t:"Time dilation",f:R`\Delta t = \gamma\Delta t_0 = \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}}`}],
deriv:[{h:"Deriving time dilation with a light clock",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Left: a light clock at rest, light bounces straight up and down a distance d. Right: the same clock moving to the right; light travels a longer diagonal path to keep up with the mirror">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<rect x="60" y="40" width="80" height="8" fill="currentColor"/><rect x="60" y="190" width="80" height="8" fill="currentColor"/>
<line x1="100" y1="190" x2="100" y2="48" stroke="#f2d000" stroke-width="4"/>
${[0,1,2].map(i=>`<rect x="${240+i*110}" y="40" width="60" height="8" fill="currentColor" opacity="${.3+i*.35}"/><rect x="${240+i*110}" y="190" width="60" height="8" fill="currentColor" opacity="${.3+i*.35}"/>`).join('')}
<path d="M270 190 L325 48 L380 190 L435 48 L490 190" fill="none" stroke="#f2d000" stroke-width="4"/>
<line x1="325" y1="48" x2="325" y2="190" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="270" y1="214" x2="325" y2="214" stroke="#0f9d8a" stroke-width="2.5"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="108" y="124" fill="currentColor">d</text><text x="50" y="226" fill="currentColor">at rest: Δt₀ = 2d/c</text><text x="332" y="124" fill="currentColor">d</text><text x="262" y="110" fill="#e8590c">c Δt/2</text><text x="272" y="232" fill="#0f9d8a">v Δt/2</text><text x="420" y="30" fill="currentColor">moving at v →</text></g></svg>`,
cap:"Seen from the ground, the light in the moving clock travels a longer, slanted path at the same speed c, so each tick takes longer.",
given:[R`Light clock: light bounces between mirrors a distance \(d\) apart. One tick = up and back.`,R`Light travels at \(c\) in every frame.`],
s:[R`<b>In the clock's own frame.</b> The light goes straight up and down: \(\Delta t_0 = \dfrac{2d}{c}\).`,R`<b>From the ground.</b> The clock moves at \(v\). In half a tick (\(\Delta t/2\)) the light goes along a slant of length \(c\Delta t/2\) while the mirror moves sideways \(v\Delta t/2\).`,R`<b>Pythagoras.</b>\[\left(\frac{c\Delta t}{2}\right)^2 = d^2 + \left(\frac{v\Delta t}{2}\right)^2\]`,R`<b>Solve for Δt.</b> \(\dfrac{\Delta t^2}{4}(c^2 - v^2) = d^2\), so \(\Delta t = \dfrac{2d}{\sqrt{c^2 - v^2}} = \dfrac{2d/c}{\sqrt{1 - v^2/c^2}}\).`,R`<b>Recognise Δt₀ = 2d/c.</b>\[\Delta t = \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} = \gamma\Delta t_0\]`],
result:R`\Delta t = \gamma\,\Delta t_0, \qquad \gamma = \frac{1}{\sqrt{1 - v^2/c^2}}`,rnote:"Since γ ≥ 1, the moving clock's ticks take longer as seen from the ground. Every kind of clock, including biological ones, behaves the same way."}],
anim:"lightclock",
hist:R`<b>Bruno Rossi</b> and <b>David Hall</b> confirmed time dilation with cosmic-ray muons in <b>1941</b>. <b>Joseph Hafele</b> and <b>Richard Keating</b> flew atomic clocks around the world on airliners in <b>1971</b> and measured the predicted time differences.`,
worked:[{q:"Muons have a proper lifetime of 2.2 μs. Made in the upper atmosphere at 0.998c, how long do they live as seen from Earth, and how far can they travel?",s:[R`\(\gamma = \dfrac1{\sqrt{1 - 0.998^2}} = 15.8\).`,R`\(\Delta t = \gamma\Delta t_0 = (15.8)(2.2\ \mu\text{s}) = 35\ \mu\text{s}\).`,R`Distance: \(v\Delta t = (0.998)(3.00\times10^8)(35\times10^{-6}) = 10\ \text{km}\). Without time dilation they'd go only 660 m, and almost none would reach the ground.`]},
{q:"An astronaut travels at 0.80c for what her clock says is 6.0 years. How long passes on Earth?",s:[R`\(\gamma = 1/\sqrt{1 - 0.64} = 1.67\).`,R`\(\Delta t = (1.67)(6.0) = 10\ \text{years}\).`]}],
short:[{q:"What is proper time?",a:"The time between two events measured by a clock at rest relative to the events (present at both)."},{q:"Why don't we notice time dilation in everyday life?",a:"At everyday speeds v ≪ c, so γ is extremely close to 1."},{q:"What is the twin paradox?",a:"A twin who travels fast and returns is younger than the stay-at-home twin. It's not a contradiction: the traveller accelerates (changes frames), so the situation isn't symmetric."}],
mcq:[{q:"At v = 0.6c, γ = …",o:["0.8","1.25","1.6","2.0"],a:1,s:"1/√(1 − 0.36)."},{q:"A moving clock, seen by you, runs…",o:["fast","slow","normally","backwards"],a:1,s:"Time dilation."},{q:"As v → c, γ…",o:["→ 0","→ 1","→ ∞","→ 2"],a:2,s:"Without limit."}]},

{title:"Length contraction",
notes:R`<p>An object moving relative to you is <b>shorter</b> along its direction of motion than when it is at rest:</p>
\[l = \frac{l_0}{\gamma} = l_0\sqrt{1 - v^2/c^2}\]
<ul><li>\(l_0\) is the <b>proper length</b>, measured in the object's own rest frame. It is the longest length anyone measures.</li><li>Only lengths <b>along</b> the motion shrink; sideways dimensions are unchanged.</li><li>From the muon's point of view, its lifetime is normal, but the atmosphere rushing past is contracted to a fraction of its thickness, so it reaches the ground. Both descriptions agree on what happens.</li></ul>`,
keys:[{t:"Length contraction",f:R`l = \frac{l_0}{\gamma} = l_0\sqrt{1 - \frac{v^2}{c^2}}`}],
deriv:[{h:"Deriving length contraction",
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="A ruler of proper length l0 moves past an observer at speed v. The observer times how long the ruler takes to pass; in the ruler's frame the observer moves past it">
<rect width="520" height="210" rx="14" fill="var(--soft)"/>
<rect x="60" y="50" width="300" height="30" rx="4" fill="#e8590c" opacity=".8"/>
<rect x="60" y="130" width="180" height="30" rx="4" fill="#e8590c" opacity=".8"/>
<g stroke="currentColor" stroke-width="3" fill="currentColor"><line x1="260" y1="145" x2="310" y2="145"/><path d="M306 139 L316 145 L306 151z"/></g>
<circle cx="400" cy="145" r="12" fill="#0f9d8a"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="60" y="40" fill="currentColor">at rest: proper length l₀</text><text x="60" y="186" fill="currentColor">moving at v: l = l₀/γ</text><text x="420" y="150" fill="#0f9d8a">observer</text></g></svg>`,
cap:"The moving ruler is measured shorter by the observer it passes.",
given:[R`A ruler of proper length \(l_0\) moves at speed \(v\) past an observer.`,R`Time dilation: \(\Delta t = \gamma\Delta t_0\).`],
s:[R`<b>Observer's measurement.</b> She times how long it takes the ruler to pass her. She is present at both events (front passes, back passes), so her time is the proper time \(\Delta t_0\). She computes \(l = v\Delta t_0\).`,R`<b>Ruler's frame.</b> The observer moves past the ruler at speed \(v\), covering the full proper length \(l_0\) in time \(\Delta t = l_0/v\).`,R`<b>Relate the times.</b> In the ruler's frame the observer's clock is moving, so \(\Delta t = \gamma\Delta t_0\).`,R`<b>Combine.</b> \(l_0 = v\Delta t = v\gamma\Delta t_0 = \gamma l\), so\[l = \frac{l_0}{\gamma}\]`],
result:R`l = \frac{l_0}{\gamma}`,rnote:"Length contraction and time dilation are two sides of the same fact; you can't have one without the other."}],
hist:R`<b>George FitzGerald</b> (<b>1889</b>) and <b>Hendrik Lorentz</b> (<b>1892</b>) proposed that objects shrink in their direction of motion to explain the Michelson–Morley result, but thought it was a physical squeezing. Einstein showed in <b>1905</b> it is a property of space and time itself.`,
worked:[{q:"A 100 m spaceship flies past at 0.80c. How long is it as measured from Earth?",s:[R`\(\gamma = 1.67\); \(l = l_0/\gamma = 100/1.67 = 60\ \text{m}\).`]},
{q:"From the muon's frame (0.998c), how thick does a 10 km layer of atmosphere appear?",s:[R`\(\gamma = 15.8\): \(l = 10\ \text{km}/15.8 = 0.63\ \text{km}\), which it crosses in about 2.1 μs, within its normal lifetime.`]}],
short:[{q:"What is proper length?",a:"The length of an object measured in the frame where it is at rest."},{q:"Does a fast-moving ball look flattened sideways too?",a:"No. Only lengths parallel to the motion contract."}],
mcq:[{q:"A 10 m rod moving at 0.6c along its length measures…",o:["6 m","8 m","10 m","12.5 m"],a:1,s:"10/1.25."},{q:"The proper length is…",o:["the shortest length","the longest length measured","always zero","measured in a moving frame"],a:1,s:"l = l₀/γ ≤ l₀."},{q:"Length contraction happens…",o:["in all directions","only along the motion","only sideways","never"],a:1,s:"Parallel to v."}]},

{title:"Lorentz transformations",
notes:R`<p>To convert positions and times between two frames (S, and S′ moving at \(v\) along x), Newton used \(x' = x - vt\), \(t' = t\). Einstein's postulates demand the <b>Lorentz transformations</b> instead:</p>
\[x' = \gamma(x - vt), \qquad t' = \gamma\left(t - \frac{vx}{c^2}\right), \qquad y' = y, \quad z' = z\]
<p>They contain time dilation, length contraction and the relativity of simultaneity (the \(vx/c^2\) term), and reduce to Newton's formulas when \(v \ll c\).</p>
<p><b>Velocity addition</b>: an object moving at \(u'\) in S′ has velocity in S of</p>
\[u = \frac{u' + v}{1 + u'v/c^2}\]
<p>Two speeds below c never add up to more than c. If \(u' = c\), then \(u = c\) too: the second postulate, built in.</p>`,
keys:[{t:"Lorentz transformations",f:R`x' = \gamma(x - vt), \qquad t' = \gamma\left(t - \frac{vx}{c^2}\right)`},{t:"Relativistic velocity addition",f:R`u = \frac{u' + v}{1 + u'v/c^2}`}],
deriv:[{h:"Deriving the velocity-addition formula",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="Frame S' moves at v relative to frame S. A rocket fired inside S' moves at u' relative to S'. Its speed in S is u, which is less than u' plus v">
<rect width="520" height="200" rx="14" fill="var(--soft)"/>
<rect x="40" y="70" width="240" height="60" rx="10" fill="#2448d8" fill-opacity=".25" stroke="#2448d8" stroke-width="2.5"/>
<g stroke="#2448d8" stroke-width="3" fill="#2448d8"><line x1="120" y1="150" x2="200" y2="150"/><path d="M196 144 L206 150 L196 156z"/></g>
<path d="M240 90 L290 100 L240 110 Z" fill="#ff5a36"/>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="300" y1="100" x2="380" y2="100"/><path d="M376 94 L386 100 L376 106z"/></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="60" y="60" fill="#2448d8">frame S′ (ship)</text><text x="140" y="176" fill="#2448d8">v</text><text x="320" y="88" fill="#ff5a36">u′ (in S′)</text><text x="300" y="140" fill="currentColor">u in S = (u′ + v)/(1 + u′v/c²)</text></g></svg>`,
cap:"A rocket fired forward from a moving ship. Its speed seen from the ground is not simply u′ + v.",
given:[R`Inverse Lorentz transformations: \(x = \gamma(x' + vt')\), \(t = \gamma\left(t' + \dfrac{vx'}{c^2}\right)\).`,R`In S′ the object moves with \(dx'/dt' = u'\).`],
s:[R`<b>Small changes.</b> \(dx = \gamma(dx' + v\,dt')\) and \(dt = \gamma\left(dt' + \dfrac{v}{c^2}dx'\right)\).`,R`<b>Divide to get the velocity in S.</b>\[u = \frac{dx}{dt} = \frac{dx' + v\,dt'}{dt' + (v/c^2)dx'}\]`,R`<b>Divide top and bottom by dt'.</b>\[u = \frac{u' + v}{1 + u'v/c^2}\]`,R`<b>Check with light.</b> \(u' = c\): \(u = \dfrac{c + v}{1 + v/c} = c\). ✓`],
result:R`u = \frac{u' + v}{1 + u'v/c^2}`,rnote:"For everyday speeds the denominator is almost exactly 1, and we recover u = u′ + v."}],
hist:R`<b>Hendrik Lorentz</b> wrote down the transformations in <b>1904</b> (as did <b>Joseph Larmor</b> in 1897), and <b>Henri Poincaré</b> named them. Einstein derived them from his two postulates in <b>1905</b>.`,
worked:[{q:"A spaceship moving at 0.80c relative to Earth fires a probe forward at 0.60c relative to the ship. How fast is the probe relative to Earth?",s:[R`\(u = \dfrac{0.60c + 0.80c}{1 + (0.60)(0.80)} = \dfrac{1.40c}{1.48} = 0.946c\).`,R`Not 1.4c: still below c.`]}],
short:[{q:"Why can't adding two speeds below c give more than c?",a:"The denominator 1 + u′v/c² grows enough to keep the result below c."},{q:"When do the Lorentz transformations reduce to Newton's?",a:"When v ≪ c, so γ ≈ 1 and vx/c² ≈ 0."}],
mcq:[{q:"0.5c + 0.5c relativistically gives…",o:["c","0.8c","0.5c","0.25c"],a:1,s:"1.0/1.25."},{q:"In the Lorentz transformation, the term vx/c² describes…",o:["length contraction","relativity of simultaneity","mass increase","gravity"],a:1,s:"Time depends on position."},{q:"An observer moving at 0.9c measures light's speed as…",o:["0.1c","c","1.9c","0.9c"],a:1,s:"Always c."}]},

{title:"Relativistic momentum and energy",
notes:R`<p>Newton's \(p = mv\) and \(K = \tfrac12mv^2\) fail at high speed. The versions that keep momentum and energy conserved in every frame are:</p>
\[\vec p = \gamma m\vec v, \qquad E = \gamma mc^2, \qquad K = (\gamma - 1)mc^2\]
<ul><li>Even at rest a particle has <b>rest energy</b> \(E_0 = mc^2\). Mass is a concentrated form of energy: the most famous equation in physics.</li><li>Energy and momentum are linked: \(E^2 = (pc)^2 + (mc^2)^2\). For a massless particle (a photon), \(E = pc\).</li><li>As \(v\to c\), \(\gamma\to\infty\), so the energy needed grows without limit: no object with mass can reach c.</li><li>Nuclear reactions and the Sun's light turn a small amount of mass into a huge amount of energy.</li></ul>`,
keys:[{t:"Relativistic momentum and energy",f:R`p = \gamma mv, \qquad E = \gamma mc^2, \qquad K = (\gamma - 1)mc^2`},{t:"Rest energy; energy–momentum relation",f:R`E_0 = mc^2, \qquad E^2 = (pc)^2 + (mc^2)^2`}],
deriv:[{h:"Kinetic energy, and why it becomes ½mv² at low speed",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Graph of kinetic energy against speed: the Newtonian curve one half m v squared reaches finite values at c, while the relativistic curve shoots to infinity as v approaches c">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="50" y1="190" x2="480" y2="190"/><line x1="50" y1="190" x2="50" y2="20"/></g>
<line x1="450" y1="20" x2="450" y2="190" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<path d="${Array.from({length:100},(_,i)=>{const b=i/100;return (i?'L':'M')+(50+b*400).toFixed(1)+' '+(190-40*0.5*b*b).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3"/>
<path d="${Array.from({length:97},(_,i)=>{const b=i/100,K=1/Math.sqrt(1-b*b)-1;return (i?'L':'M')+(50+b*400).toFixed(1)+' '+Math.max(15,190-40*K).toFixed(1)}).join(' ')}" fill="none" stroke="#ff5a36" stroke-width="3"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="440" y="208" fill="currentColor">c</text><text x="300" y="160" fill="#2448d8">Newton: ½mv²</text><text x="300" y="50" fill="#ff5a36">relativity: (γ − 1)mc²</text><text x="20" y="30" fill="currentColor">K</text></g></svg>`,
cap:"The two agree at low speed, but relativity says it would take infinite energy to reach c.",
given:[R`Total energy \(E = \gamma mc^2\); rest energy \(mc^2\).`,R`Binomial approximation: \((1 - x)^{-1/2} \approx 1 + \tfrac12x\) for small \(x\).`],
s:[R`<b>Kinetic energy</b> is the extra energy due to motion: \(K = E - mc^2 = (\gamma - 1)mc^2\).`,R`<b>Low speed.</b> With \(x = v^2/c^2\) small: \(\gamma = (1 - v^2/c^2)^{-1/2} \approx 1 + \dfrac{v^2}{2c^2}\).`,R`<b>Substitute.</b>\[K \approx \left(1 + \frac{v^2}{2c^2} - 1\right)mc^2 = \tfrac12mv^2\]`,R`<b>Energy–momentum relation.</b> \(E^2 - (pc)^2 = \gamma^2m^2c^4 - \gamma^2m^2v^2c^2 = \gamma^2m^2c^4(1 - v^2/c^2) = (mc^2)^2\).`],
result:R`K = (\gamma - 1)mc^2 \;\xrightarrow{v\,\ll\,c}\; \tfrac12mv^2, \qquad E^2 = (pc)^2 + (mc^2)^2`,rnote:"Newton's formula is the low-speed limit of Einstein's, just as it should be."}],
hist:R`Einstein published E = mc² in a three-page paper in <b>September 1905</b>. <b>John Cockcroft</b> and <b>Ernest Walton</b> confirmed it in <b>1932</b> by splitting lithium nuclei and measuring the released energy against the lost mass.`,
worked:[{q:"How much energy is locked up in 1.0 g of mass?",s:[R`\(E = mc^2 = (1.0\times10^{-3})(3.00\times10^8)^2 = 9.0\times10^{13}\ \text{J}\), about the energy of a 21-kiloton explosion.`]},
{q:"A proton (rest energy 938 MeV) is accelerated to a kinetic energy of 1000 MeV. Find γ and its speed.",s:[R`\(\gamma = 1 + K/mc^2 = 1 + 1000/938 = 2.07\).`,R`\(v = c\sqrt{1 - 1/\gamma^2} = 0.875c\).`]},
{q:"Compare Newtonian and relativistic kinetic energy of a proton at 0.60c.",s:[R`\(\gamma = 1.25\): \(K = 0.25(938\ \text{MeV}) = 235\ \text{MeV}\).`,R`Newton: \(\tfrac12mv^2 = \tfrac12(938)(0.36) = 169\ \text{MeV}\). Newton underestimates by about 28%.`]}],
short:[{q:"What does E = mc² mean?",a:"Mass is a form of energy; a body at rest has energy mc² just by having mass."},{q:"Why can't a massive object reach the speed of light?",a:"Its energy (γmc²) would become infinite."},{q:"What is the relation between energy and momentum for a photon?",a:"E = pc, since its mass is zero."}],
mcq:[{q:"The rest energy of an electron (9.11 × 10⁻³¹ kg) is about…",o:["0.511 MeV","938 MeV","1 eV","13.6 eV"],a:0,s:"mc²."},{q:"Relativistic momentum is…",o:["mv","γmv","mv/γ","γ²mv"],a:1,s:"p = γmv."},{q:"At low speeds, (γ − 1)mc² ≈ …",o:["mc²","½mv²","mv","0"],a:1,s:"Binomial approximation."}]}
]};
})();
