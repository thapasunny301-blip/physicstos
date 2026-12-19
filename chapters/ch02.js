/* Physicstos · Chapter 2 · Motion in a Straight Line. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[2]={
intro:R`The simplest motion is along a straight line: a car on a straight road, a ball dropped from a window, a train leaving a station. Here we learn to describe that motion exactly, with position, velocity and acceleration, and we derive the four equations that solve almost every straight-line problem.`,
topics:[

/* 2.1 */
{title:'Displacement and average velocity',
notes:R`<p>To describe motion along a line, we lay an <b>x-axis</b> along the path and choose an origin. The particle's <b>position</b> is its coordinate \(x\), which can be positive or negative.</p>
<p>When the particle moves from \(x_1\) to \(x_2\), its <b>displacement</b> is the change in position. The Greek letter Δ (delta) means "change in":</p>
\[\Delta x = x_2 - x_1\]
<p>Displacement has a <b>sign</b>. Positive means it moved toward +x. Negative means it moved toward −x. It is different from the <b>distance</b> travelled: run 100 m out and 100 m back and your distance is 200 m, but your displacement is zero.</p>
<p><b>Average velocity</b> is displacement divided by the time taken. On a position–time (x–t) graph, it is the <b>slope</b> of the straight line joining the start and end points.</p>`,
keys:[{t:'Displacement',f:R`\Delta x = x_2 - x_1`},{t:'Average velocity',f:R`v_{\text{av},x} = \frac{\Delta x}{\Delta t} = \frac{x_2 - x_1}{t_2 - t_1}`}],
fig:R`<svg viewBox="0 0 520 170" role="img" aria-label="Number line with a car moving from x1 equals 20 metres to x2 equals 80 metres; displacement arrow of 60 metres">
<rect width="520" height="170" rx="16" fill="var(--soft)"/>
<defs><marker id="ah21" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker></defs>
<line x1="30" y1="110" x2="490" y2="110" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="13" fill="currentColor" text-anchor="middle">
<g stroke="currentColor"><line x1="60" y1="104" x2="60" y2="116"/><line x1="160" y1="104" x2="160" y2="116"/><line x1="260" y1="104" x2="260" y2="116"/><line x1="360" y1="104" x2="360" y2="116"/><line x1="460" y1="104" x2="460" y2="116"/></g>
<text x="60" y="134">0</text><text x="160" y="134">20 m</text><text x="260" y="134">40 m</text><text x="360" y="134">60 m</text><text x="460" y="134">80 m</text><text x="500" y="114">x</text>
<rect x="140" y="80" width="40" height="20" rx="6" fill="#2448d8" opacity=".5"/><rect x="440" y="80" width="40" height="20" rx="6" fill="#2448d8"/>
<text x="160" y="72">t₁ = 1 s</text><text x="460" y="72">t₂ = 4 s</text>
<line x1="160" y1="40" x2="455" y2="40" stroke="#ff5a36" stroke-width="4" marker-end="url(#ah21)"/>
<text x="310" y="32" fill="#ff5a36" font-weight="600">Δx = +60 m</text></g></svg>`,
cap:'The car moves from 20 m to 80 m in 3 s. Its displacement is +60 m and its average velocity is +20 m/s.',
hist:R`Before calculus, <b>Galileo Galilei</b> (1564–1642) measured motion by rolling balls down ramps and timing them with a water clock, comparing distances covered in equal times (<b>1604</b>).`,
worked:[{q:'A car is at x = 20 m at t = 1.0 s and at x = 80 m at t = 4.0 s. Find its average velocity.',s:[R`\(\Delta x = 80 - 20 = 60\ \text{m}\), \(\Delta t = 4.0 - 1.0 = 3.0\ \text{s}\).`,R`\(v_{\text{av}} = \dfrac{60}{3.0} = 20\ \text{m/s}\) in the +x direction.`]},
 {q:'A runner goes from x = 50 m to x = 10 m in 8.0 s. Find the average velocity.',s:[R`\(\Delta x = 10 - 50 = -40\ \text{m}\).`,R`\(v_{\text{av}} = -40/8.0 = -5.0\ \text{m/s}\). The minus sign means toward −x.`]}],
short:[
 {q:'What is the difference between distance and displacement?',a:'Distance is the total length of the path and is never negative. Displacement is the change in position, x₂ − x₁, and has a sign that shows direction.'},
 {q:'On an x–t graph, what does the slope of a straight line between two points tell you?',a:'The average velocity between those two times.'}],
mcq:[
 {q:'A dog runs from x = 5 m to x = −3 m. Its displacement is…',o:['8 m','−8 m','2 m','−2 m'],a:1,s:'Δx = x₂ − x₁ = −3 − 5 = −8 m.'},
 {q:'A runner completes one full lap of a 400 m track in 80 s. Her average velocity is…',o:['5 m/s','0 m/s','80 m/s','400 m/s'],a:1,s:'She ends where she started, so displacement is 0 and average velocity is 0. (Her average speed is 5 m/s.)'},
 {q:'Average velocity is the slope of which graph?',o:['velocity–time','acceleration–time','position–time','position–velocity'],a:2,s:'Slope of x–t = Δx/Δt = average velocity.'}]},

/* 2.2 */
{title:'Instantaneous velocity',
notes:R`<p>A speedometer shows your velocity <b>right now</b>, not averaged over a trip. That is the <b>instantaneous velocity</b>.</p>
<p>To get it, take the average velocity over a smaller and smaller time interval. As \(\Delta t\) shrinks toward zero, the average settles on one value. In calculus that limit is the <b>derivative</b> of position with respect to time.</p>
<p>On an x–t graph, the instantaneous velocity at a moment is the slope of the <b>tangent line</b> at that point. Try the animation: as the time gap shrinks, the purple line through two points turns into the tangent.</p>
<p><b>Speed</b> is the size of the velocity, with no sign. A car going −15 m/s has speed 15 m/s.</p>`,
keys:[{t:'Instantaneous velocity',f:R`v_x = \lim_{\Delta t\to0}\frac{\Delta x}{\Delta t} = \frac{dx}{dt}`}],
deriv:[{h:'Velocity from a position formula',s:[R`Suppose \(x(t) = t^2\). Average velocity from \(t\) to \(t+\Delta t\): \[\frac{(t+\Delta t)^2 - t^2}{\Delta t} = \frac{2t\,\Delta t + (\Delta t)^2}{\Delta t}\]`,R`Cancel \(\Delta t\): \(= 2t + \Delta t\).`,R`Now let \(\Delta t \to 0\): the extra \(\Delta t\) vanishes, so \(v = 2t\). This is exactly the derivative rule \(\frac{d}{dt}t^2 = 2t\).`]}],
anim:'tangent',
hist:R`The idea of an instantaneous rate of change is the heart of calculus, invented independently by <b>Isaac Newton</b> (1665–1666, his "method of fluxions") and <b>Gottfried Wilhelm Leibniz</b> (published <b>1684</b>). We still use Leibniz's notation \(dx/dt\).`,
worked:[{q:R`A particle moves with \(x = 2t^2 + 3t\) (x in metres, t in seconds). Find its velocity at t = 2.0 s.`,s:[R`Differentiate: \(v = \dfrac{dx}{dt} = 4t + 3\).`,R`At \(t = 2.0\ \text{s}\): \(v = 4(2.0) + 3 = 11\ \text{m/s}\).`]}],
short:[
 {q:'What is the difference between speed and velocity?',a:'Velocity has a direction (a sign in 1D). Speed is the magnitude of velocity and is never negative.'},
 {q:'If an x–t graph has a flat (horizontal) tangent at some moment, what is the velocity then?',a:'Zero. The object is momentarily at rest, for example at the top of a throw.'}],
mcq:[
 {q:'Instantaneous velocity is the slope of the…',o:['tangent to the x–t graph','tangent to the v–t graph','area under the x–t graph','area under the v–t graph'],a:0,s:'v = dx/dt, the slope of the tangent to the position–time graph.'},
 {q:'If x = 5t³, the velocity at t = 1 s is…',o:['5 m/s','10 m/s','15 m/s','30 m/s'],a:2,s:'v = dx/dt = 15t². At t = 1 s, v = 15 m/s.'},
 {q:'A car has velocity −20 m/s. Its speed is…',o:['−20 m/s','0','20 m/s','400 m/s'],a:2,s:'Speed is the magnitude: 20 m/s.'}]},

/* 2.3 */
{title:'Acceleration',
notes:R`<p><b>Acceleration</b> tells how quickly velocity changes. It is defined exactly like velocity, but one level up: velocity is the rate of change of position, and acceleration is the rate of change of velocity.</p>
<p><b>Average acceleration</b> is \(\Delta v/\Delta t\), the slope of a line on a v–t graph. <b>Instantaneous acceleration</b> is the slope of the tangent to the v–t graph.</p>
<div class="note"><b>Speeding up or slowing down?</b> If \(v\) and \(a\) have the <b>same sign</b>, the object speeds up. If they have <b>opposite signs</b>, it slows down. So a negative acceleration does not always mean slowing down. A car moving in −x and speeding up has negative acceleration.</div>`,
keys:[{t:'Average acceleration',f:R`a_{\text{av},x} = \frac{\Delta v_x}{\Delta t}`},{t:'Instantaneous acceleration',f:R`a_x = \frac{dv_x}{dt} = \frac{d^2x}{dt^2}`}],
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="Four cases of velocity and acceleration arrows showing when an object speeds up or slows down">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
<defs><marker id="m23a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2448d8"/></marker><marker id="m23b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker></defs>
<g font-family="Inter,sans-serif" font-size="13" fill="currentColor">
<text x="20" y="30" font-weight="600">v</text><text x="20" y="52" font-weight="600" fill="#ff5a36">a</text>
<g stroke-width="4"><line x1="50" y1="26" x2="130" y2="26" stroke="#2448d8" marker-end="url(#m23a)"/><line x1="50" y1="48" x2="110" y2="48" stroke="#ff5a36" marker-end="url(#m23b)"/>
<line x1="300" y1="26" x2="380" y2="26" stroke="#2448d8" marker-end="url(#m23a)"/><line x1="360" y1="48" x2="300" y2="48" stroke="#ff5a36" marker-end="url(#m23b)"/>
<line x1="130" y1="126" x2="50" y2="126" stroke="#2448d8" marker-end="url(#m23a)"/><line x1="110" y1="148" x2="50" y2="148" stroke="#ff5a36" marker-end="url(#m23b)"/>
<line x1="380" y1="126" x2="300" y2="126" stroke="#2448d8" marker-end="url(#m23a)"/><line x1="300" y1="148" x2="360" y2="148" stroke="#ff5a36" marker-end="url(#m23b)"/></g>
<text x="150" y="42" font-weight="600" fill="#12a150">same sign: speeding up</text><text x="400" y="42" font-weight="600" fill="#e5383b">opposite: slowing</text>
<text x="150" y="142" font-weight="600" fill="#12a150">same sign: speeding up</text><text x="400" y="142" font-weight="600" fill="#e5383b">opposite: slowing</text>
<text x="20" y="190" opacity=".75">Blue = velocity, orange = acceleration. Compare directions, not just signs.</text></g></svg>`,
cap:'Whether an object speeds up depends on whether v and a point the same way.',
hist:R`Medieval scholars at Merton College, Oxford, including <b>William Heytesbury</b> (c. 1313–1372), were among the first to define uniformly changing ("uniformly difform") velocity, around <b>1335</b>.`,
worked:[{q:'A car speeds up from 5.0 m/s to 25.0 m/s in 4.0 s. Find its average acceleration.',s:[R`\(a_{\text{av}} = \dfrac{25.0 - 5.0}{4.0} = 5.0\ \text{m/s}^2\).`,R`This means the velocity grows by 5.0 m/s every second.`]},
 {q:'A cyclist moving at −8.0 m/s brakes to −2.0 m/s in 3.0 s. Find the acceleration and say if she is slowing.',s:[R`\(a = \dfrac{-2.0 - (-8.0)}{3.0} = +2.0\ \text{m/s}^2\).`,R`\(v\) is negative and \(a\) is positive (opposite signs), so she is slowing down.`]}],
short:[
 {q:'Can an object have zero velocity and non-zero acceleration at the same moment?',a:'Yes. A ball thrown upward has zero velocity at its highest point, but its acceleration is still g downward.'},
 {q:'Does negative acceleration always mean slowing down?',a:'No. It means slowing down only if the velocity is positive. If the velocity is also negative, the object speeds up in the −x direction.'}],
mcq:[
 {q:'The unit of acceleration is…',o:['m/s','m/s²','m²/s','s/m'],a:1,s:'(m/s) per second = m/s².'},
 {q:'A train slows from 30 m/s to 10 m/s in 8.0 s. Its acceleration is…',o:['2.5 m/s²','−2.5 m/s²','5.0 m/s²','−5.0 m/s²'],a:1,s:'a = (10 − 30)/8.0 = −2.5 m/s².'},
 {q:'An object has v = −4 m/s and a = −2 m/s². It is…',o:['speeding up','slowing down','at rest','moving at constant speed'],a:0,s:'Same signs mean speeding up (in the −x direction).'},
 {q:'Acceleration is the slope of the…',o:['x–t graph','v–t graph','a–t graph','none of these'],a:1,s:'a = dv/dt, the slope of the velocity–time graph.'}]},

/* 2.4 */
{title:'Motion with constant acceleration',
notes:R`<p>Many real motions have a nearly <b>constant acceleration</b>: a car pulling away at steady throttle, a ball in free fall, a plane on its take-off run. For these, the v–t graph is a <b>straight line</b>, and four simple equations describe everything.</p>
<p>We use \(x_0\) and \(v_0\) for the position and velocity at \(t = 0\), and \(x\) and \(v\) at a later time \(t\). Each equation leaves out one quantity, so you pick the one that skips what you do not know.</p>
<div class="note"><b>How to choose:</b> list what you know and what you want. If time is not given and not asked for, use equation 3. If acceleration is unknown, use equation 4.</div>`,
fig:R`<svg viewBox="0 0 520 280" role="img" aria-label="Velocity–time graph for constant acceleration; the shaded area under the line, a rectangle plus a triangle, equals the displacement">
<rect width="520" height="280" rx="16" fill="var(--soft)"/>
<polygon points="70,190 430,70 430,190" fill="#2448d8" opacity=".22"/>
<rect x="70" y="190" width="360" height="40" fill="#ff5a36" opacity=".3"/>
<line x1="70" y1="230" x2="480" y2="230" stroke="currentColor" stroke-width="2"/>
<line x1="70" y1="230" x2="70" y2="30" stroke="currentColor" stroke-width="2"/>
<line x1="70" y1="190" x2="430" y2="70" stroke="#2448d8" stroke-width="4"/>
<line x1="430" y1="70" x2="430" y2="230" stroke="currentColor" stroke-dasharray="5 5"/>
<g font-family="Inter,sans-serif" font-size="15" fill="currentColor"><text x="486" y="236">t</text><text x="48" y="34">v</text><text x="34" y="195">v₀</text><text x="440" y="74">v = v₀ + at</text><text x="222" y="216">v₀t</text><text x="300" y="170">½ at²</text><text x="425" y="252">t</text>
<text x="150" y="272" font-size="13" opacity=".75">total shaded area = displacement x − x₀</text></g></svg>`,
cap:'The area under the v–t line is the displacement: a rectangle (v₀t) plus a triangle (½at²).',
deriv:[
 {h:'Equation 1: velocity after time t',s:[R`When acceleration is constant, its average equals its instant value: \(a = \dfrac{v - v_0}{t - 0}\).`,R`Multiply by \(t\) and rearrange: \[v = v_0 + at\]`]},
 {h:'Equation 2: position after time t',s:[R`The displacement is the area under the v–t graph (see the figure).`,R`Rectangle: height \(v_0\), width \(t\), area \(v_0t\). Triangle: height \(at\), width \(t\), area \(\tfrac12(at)(t) = \tfrac12at^2\).`,R`Add them: \[x = x_0 + v_0t + \tfrac12at^2\]`]},
 {h:'Equation 3: velocity without time',s:[R`From equation 1, \(t = \dfrac{v - v_0}{a}\).`,R`Put this into equation 2: \(x - x_0 = v_0\!\left(\dfrac{v - v_0}{a}\right) + \tfrac12a\!\left(\dfrac{v - v_0}{a}\right)^2\).`,R`Multiply both sides by \(2a\): \(2a(x - x_0) = 2v_0v - 2v_0^2 + v^2 - 2vv_0 + v_0^2 = v^2 - v_0^2\).`,R`So \[v^2 = v_0^2 + 2a(x - x_0)\]`]},
 {h:'Equation 4: position without acceleration',s:[R`Because \(v\) grows in a straight line, the average velocity is halfway between start and end: \(v_{\text{av}} = \tfrac12(v_0 + v)\).`,R`Displacement = average velocity × time: \[x - x_0 = \tfrac12(v_0 + v)\,t\]`]}],
keys:[{t:'The four constant-acceleration equations',f:R`\begin{aligned} v &= v_0 + at \\ x &= x_0 + v_0t + \tfrac12at^2 \\ v^2 &= v_0^2 + 2a(x - x_0) \\ x - x_0 &= \tfrac12(v_0 + v)\,t \end{aligned}`}],
anim:'motion',
hist:R`<b>Galileo Galilei</b> proved these relations with geometry in <i>Two New Sciences</i> (<b>1638</b>), using balls on inclined planes. The "mean speed" idea behind equation 4 was already stated by the Oxford Calculators around <b>1335</b>.`,
worked:[
 {q:'A car starts at 15 m/s and accelerates at a steady 4.0 m/s² for 6.0 s. Find its final speed and the distance covered.',s:[R`Final speed (equation 1): \(v = 15 + (4.0)(6.0) = 39\ \text{m/s}\).`,R`Distance (equation 2): \(x - x_0 = (15)(6.0) + \tfrac12(4.0)(6.0)^2 = 90 + 72 = 162\ \text{m}\).`]},
 {q:'A plane must reach 70 m/s to take off and accelerates at 3.5 m/s² from rest. What is the shortest runway it can use?',s:[R`Time is not given, so use equation 3: \(v^2 = v_0^2 + 2a\,\Delta x\).`,R`\(70^2 = 0 + 2(3.5)\Delta x\), so \(\Delta x = \dfrac{4900}{7.0} = 700\ \text{m}\).`]}],
short:[
 {q:'Which equation would you use if you know v₀, v and a, but not t?',a:'Equation 3: v² = v₀² + 2a(x − x₀). It does not contain t.'},
 {q:'What shape is the x–t graph for constant, non-zero acceleration?',a:'A parabola, because x depends on t².'}],
mcq:[
 {q:'A bike starts from rest and accelerates at 2.0 m/s² for 5.0 s. Its final speed is…',o:['2.5 m/s','7.0 m/s','10 m/s','25 m/s'],a:2,s:'v = 0 + (2.0)(5.0) = 10 m/s.'},
 {q:'The same bike covers how far in those 5.0 s?',o:['10 m','12.5 m','25 m','50 m'],a:2,s:'x = ½(2.0)(5.0)² = 25 m.'},
 {q:'A car at 20 m/s brakes at −5.0 m/s². How far does it travel before stopping?',o:['20 m','40 m','80 m','100 m'],a:1,s:'0 = 20² + 2(−5.0)Δx → Δx = 400/10 = 40 m.'},
 {q:'If the starting speed doubles, the braking distance (same deceleration) becomes…',o:['the same','twice as long','four times as long','half as long'],a:2,s:'From v² = v₀² + 2aΔx with v = 0, Δx ∝ v₀². Doubling v₀ makes it 4 times longer. This is why speeding is so dangerous.'}]},

/* 2.5 */
{title:'Free fall',
notes:R`<p>Drop anything near Earth's surface and, if air resistance is small, it speeds up downward at the same constant rate. This is <b>free fall</b>, and the acceleration is called \(g\):</p>
\[g \approx 9.80\ \text{m/s}^2\]
<p>The value changes a little with location: about 9.78 m/s² at the equator and 9.83 m/s² at the poles. On the Moon it is only 1.62 m/s².</p>
<p>Free fall is just constant-acceleration motion along a <b>vertical y-axis</b>. If we choose +y upward, then \(a_y = -g\) and all four equations from the last topic work with \(x\) replaced by \(y\).</p>
<div class="note">Mass does not matter. A heavy hammer and a light feather fall together when there is no air. Astronaut <b>David Scott</b> showed this live on the Moon in <b>1971</b>.</div>`,
keys:[{t:'Free fall (+y up)',f:R`a_y = -g = -9.80\ \text{m/s}^2`},{t:'Time to the top of a throw',f:R`t_{\text{top}} = \frac{v_0}{g}, \qquad h_{\max} = \frac{v_0^2}{2g}`}],
deriv:[{h:'Maximum height of a ball thrown straight up',s:[R`At the highest point the ball stops for an instant: \(v_y = 0\).`,R`Use equation 3 with \(a = -g\): \(0 = v_0^2 - 2g\,h\).`,R`Solve: \[h_{\max} = \frac{v_0^2}{2g}\]`,R`Time to get there, from equation 1: \(0 = v_0 - g\,t\), so \(t_{\text{top}} = v_0/g\).`]}],
anim:'freefall',
hist:R`<b>Aristotle</b> (384–322 BC) taught that heavy objects fall faster than light ones. Nearly 2000 years later, <b>Galileo Galilei</b> (1564–1642) showed with inclined-plane experiments that all bodies fall with the same acceleration if air is ignored.`,
worked:[
 {q:'A ball is thrown straight up at 20.0 m/s. How high does it rise and how long does it take to reach the top?',s:[R`\(h_{\max} = \dfrac{(20.0)^2}{2(9.80)} = 20.4\ \text{m}\).`,R`\(t_{\text{top}} = \dfrac{20.0}{9.80} = 2.04\ \text{s}\).`]},
 {q:'A stone is dropped from rest off a 45.0 m cliff. How long until it lands, and how fast is it going?',s:[R`Take +y down here (simpler, since everything moves down): \(45.0 = \tfrac12(9.80)t^2\), so \(t = 3.03\ \text{s}\).`,R`\(v = g t = (9.80)(3.03) = 29.7\ \text{m/s}\).`]}],
short:[
 {q:"At the top of its path, what is a thrown ball's velocity and acceleration?",a:'Velocity is zero for an instant. Acceleration is still g = 9.80 m/s² downward; gravity never switches off.'},
 {q:'Why does a feather fall more slowly than a hammer on Earth?',a:'Because of air resistance, which affects the light, spread-out feather much more. In a vacuum they fall together.'}],
mcq:[
 {q:'Ignoring air, a 10 kg ball and a 1 kg ball dropped together…',o:['the 10 kg ball lands first','the 1 kg ball lands first','they land together','it depends on their size'],a:2,s:'All objects in free fall have the same acceleration g.'},
 {q:'A ball thrown up at 9.8 m/s reaches its highest point after…',o:['0.5 s','1.0 s','2.0 s','9.8 s'],a:1,s:'t = v₀/g = 9.8/9.8 = 1.0 s.'},
 {q:'How far does an object fall from rest in its first 2.0 s?',o:['9.8 m','19.6 m','39.2 m','4.9 m'],a:1,s:'y = ½gt² = ½(9.8)(2.0)² = 19.6 m.'},
 {q:'A ball is thrown up and caught at the same height. Compared with the throw speed, the catch speed is…',o:['smaller','larger','the same','zero'],a:2,s:'Without air, the motion is symmetric: it returns with the same speed, now moving down.'}]},

/* 2.6 */
{title:'Velocity and position by integration',
notes:R`<p>What if the acceleration is <b>not</b> constant? Then we run the derivatives backwards. Since \(a = dv/dt\), the change in velocity is the <b>area under the a–t graph</b>, which is an integral. In the same way, the change in position is the area under the v–t graph.</p>
<p>These general formulas always work, constant acceleration or not. When \(a\) is constant, they give back the equations from topic 2.4.</p>`,
keys:[{t:'General relations',f:R`v_x = v_{0x} + \int_0^t a_x\,dt, \qquad x = x_0 + \int_0^t v_x\,dt`}],
deriv:[
 {h:'From acceleration to velocity',s:[R`Start from \(a_x = \dfrac{dv_x}{dt}\), so \(dv_x = a_x\,dt\).`,R`Add up (integrate) all the small changes from time 0 to \(t\): \(\displaystyle\int_{v_{0x}}^{v_x} dv_x = \int_0^t a_x\,dt\).`,R`The left side is just \(v_x - v_{0x}\), so \[v_x = v_{0x} + \int_0^t a_x\,dt\]`]},
 {h:'Check: constant acceleration',s:[R`If \(a_x\) is constant, \(\int_0^t a_x\,dt = a_xt\), so \(v_x = v_{0x} + a_xt\). That is equation 1.`,R`Then \(x = x_0 + \int_0^t (v_{0x} + a_xt)\,dt = x_0 + v_{0x}t + \tfrac12a_xt^2\). That is equation 2.`]}],
hist:R`The link between rates and areas is the <b>fundamental theorem of calculus</b>. <b>Isaac Barrow</b> (1630–1677), Newton's teacher at Cambridge, gave an early geometric form of it in <b>1670</b>.`,
worked:[{q:R`A rocket sled starts from rest at x = 0 with acceleration \(a = 6t\) (m/s²). Find v and x at t = 2.0 s.`,s:[R`\(v = 0 + \int_0^t 6t\,dt = 3t^2\). At 2.0 s: \(v = 3(2.0)^2 = 12\ \text{m/s}\).`,R`\(x = 0 + \int_0^t 3t^2\,dt = t^3\). At 2.0 s: \(x = (2.0)^3 = 8.0\ \text{m}\).`]}],
short:[
 {q:'What does the area under an a–t graph represent?',a:'The change in velocity over that time interval.'},
 {q:'Can you use v = v₀ + at when acceleration changes with time?',a:'No. That equation assumes constant acceleration. Use the integral v = v₀ + ∫a dt instead.'}],
mcq:[
 {q:'The area under a velocity–time graph gives…',o:['acceleration','displacement','speed','jerk'],a:1,s:'x − x₀ = ∫v dt, the area under the v–t graph.'},
 {q:'If a = 4t and the object starts from rest, its velocity at t = 3 s is…',o:['12 m/s','18 m/s','36 m/s','6 m/s'],a:1,s:'v = ∫4t dt = 2t². At t = 3 s, v = 18 m/s.'},
 {q:'An a–t graph shows a constant 2 m/s² from t = 0 to t = 5 s. The change in velocity is…',o:['2 m/s','5 m/s','10 m/s','25 m/s'],a:2,s:'Area = 2 × 5 = 10 m/s.'}]}
]};
})();
