/* Physicstos · Chapter 14 · Oscillations. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[14]={
intro:R`A swinging pendulum, a guitar string, a car on its springs, the atoms in a crystal, your beating heart: all oscillate, moving back and forth around a resting point. This chapter studies the simplest and most important oscillation, simple harmonic motion, which shows up all over physics.`,
topics:[

{title:"Describing oscillation",
notes:R`<p>An <b>oscillation</b> is a motion that repeats around an <b>equilibrium</b> position. It needs a <b>restoring force</b> that always pulls back toward equilibrium.</p>
<ul><li><b>Amplitude</b> \(A\): the largest distance from equilibrium.</li><li><b>Period</b> \(T\): the time for one full cycle (s).</li><li><b>Frequency</b> \(f = 1/T\): cycles per second, in <b>hertz</b> (Hz).</li><li><b>Angular frequency</b> \(\omega = 2\pi f = 2\pi/T\), in rad/s.</li></ul>`,
keys:[{t:"Period, frequency and angular frequency",f:R`f = \frac1T, \qquad \omega = 2\pi f = \frac{2\pi}{T}`}],
hist:R`<b>Galileo Galilei</b> noticed around <b>1583</b>, timing a swinging lamp in Pisa cathedral against his pulse, that a pendulum's period hardly depends on how wide it swings. The hertz is named after <b>Heinrich Hertz</b> (1857–1894).`,
worked:[{q:"A guitar string vibrates 440 times per second. Find its period and angular frequency.",s:[R`\(T = 1/440 = 2.27\times10^{-3}\ \text{s}\).`,R`\(\omega = 2\pi(440) = 2760\ \text{rad/s}\).`]}],
short:[{q:"What is needed for something to oscillate?",a:"An equilibrium position and a restoring force that pulls the object back toward it."},{q:"How are period and frequency related?",a:"They are reciprocals: f = 1/T."}],
mcq:[{q:"A pendulum completes 10 swings in 20 s. Its period is…",o:["0.5 s","2 s","10 s","200 s"],a:1,s:"T = 20/10 = 2 s."},{q:"A frequency of 50 Hz means…",o:["50 cycles per minute","50 cycles per second","period of 50 s","amplitude of 50 m"],a:1,s:"Hz = cycles per second."},{q:"ω for T = 0.5 s is…",o:["0.5","2","4π","π rad/s"],a:2,s:"ω = 2π/0.5 = 4π rad/s."}]},

{title:"Simple harmonic motion",
notes:R`<p>When the restoring force is proportional to the displacement, \(F_x = -kx\) (an ideal spring), the result is <b>simple harmonic motion (SHM)</b>. The position follows a smooth cosine wave:</p>
\[x(t) = A\cos(\omega t + \phi)\]
<p>with angular frequency</p>
\[\omega = \sqrt{\frac km}\]
<div class="note">The period does <b>not</b> depend on the amplitude. A mass on a spring takes the same time per cycle whether it swings a little or a lot. That is what makes SHM so useful for clocks.</div>
<p>Stiffer spring (larger \(k\)): faster. Heavier mass (larger \(m\)): slower.</p>`,
keys:[{t:"SHM position",f:R`x = A\cos(\omega t + \phi)`},{t:"Mass on a spring",f:R`\omega = \sqrt{\frac km}, \qquad T = 2\pi\sqrt{\frac mk}`},{t:"Velocity and acceleration",f:R`v = -\omega A\sin(\omega t + \phi), \qquad a = -\omega^2x`}],
deriv:[{h:"Deriving the motion of a mass on a spring",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Block of mass m on a frictionless floor attached to a spring; equilibrium at x equals zero; when pulled to positive x the spring force points back toward zero">
<rect width="520" height="230" rx="14" fill="var(--soft)"/>
<defs><marker id="sh1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker></defs>
<rect x="30" y="60" width="14" height="110" fill="currentColor" opacity=".7"/><rect x="30" y="170" width="470" height="6" fill="currentColor" opacity=".4"/>
<path d="M44 130 l16 -16 l20 32 l20 -32 l20 32 l20 -32 l20 32 l20 -32 l20 32 l20 -32 l20 32 l16 -16" fill="none" stroke="#7b2ff2" stroke-width="4"/>
<rect x="280" y="100" width="70" height="70" rx="6" fill="#2448d8"/><text x="315" y="142" text-anchor="middle" font-family="Sora,sans-serif" font-weight="700" fill="#fff" font-size="18">m</text>
<line x1="230" y1="40" x2="230" y2="200" stroke="currentColor" stroke-dasharray="6 6" opacity=".5"/>
<line x1="315" y1="200" x2="315" y2="210" stroke="currentColor"/><line x1="230" y1="205" x2="315" y2="205" stroke="#2448d8" stroke-width="3"/>
<line x1="280" y1="80" x2="214" y2="80" stroke="#ff5a36" stroke-width="5" marker-end="url(#sh1)"/>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700"><text x="196" y="30" fill="currentColor">x = 0 (equilibrium)</text><text x="256" y="224" fill="#2448d8">x</text><text x="196" y="70" fill="#ff5a36">F = −kx</text><text x="380" y="120" fill="currentColor" font-weight="500" font-size="14">no friction</text></g></svg>`,
cap:"Pull the block a distance x to the right; the spring pulls it back to the left with force −kx.",
given:[R`A block of mass \(m\) slides on a frictionless floor, attached to a spring of spring constant \(k\).`,R`\(x\) is the block's distance from equilibrium (where the spring is relaxed).`,R`Hooke's law (Chapter 6): the spring force is \(F_x = -kx\).`,R`Newton's second law (Chapter 4): \(F_x = ma_x\), with \(a_x = \dfrac{d^2x}{dt^2}\).`],
s:[R`<b>Write Newton's second law for the block.</b> The only horizontal force is the spring, so\[ma_x = -kx\]`,
R`<b>Replace acceleration with a derivative.</b> Acceleration is the second derivative of position: \(a_x = \dfrac{d^2x}{dt^2}\). So\[m\frac{d^2x}{dt^2} = -kx\]`,
R`<b>Divide by \(m\).</b>\[\frac{d^2x}{dt^2} = -\frac{k}{m}\,x\]This says: <b>the acceleration is always proportional to the position, and opposite to it</b>. That is the definition of simple harmonic motion.`,
R`<b>What function does this?</b> We need a function that, differentiated twice, gives back itself times a negative number. Cosine does exactly that. So try\[x(t) = A\cos(\omega t + \phi)\]where \(A\) (amplitude), \(\omega\) (angular frequency) and \(\phi\) (starting phase) are constants to be found.`,
R`<b>Differentiate once to get velocity.</b> Using \(\dfrac{d}{dt}\cos(\omega t + \phi) = -\omega\sin(\omega t + \phi)\):\[v_x = \frac{dx}{dt} = -A\omega\sin(\omega t + \phi)\]`,
R`<b>Differentiate again to get acceleration.</b> Using \(\dfrac{d}{dt}\sin(\omega t + \phi) = \omega\cos(\omega t + \phi)\):\[\frac{d^2x}{dt^2} = -A\omega^2\cos(\omega t + \phi)\]`,
R`<b>Recognise \(x\) inside the answer.</b> The part \(A\cos(\omega t + \phi)\) is just \(x\) itself, so\[\frac{d^2x}{dt^2} = -\omega^2x\]`,
R`<b>Match with step 3.</b> Step 3 says \(\dfrac{d^2x}{dt^2} = -\dfrac{k}{m}x\). Step 7 says \(\dfrac{d^2x}{dt^2} = -\omega^2x\). Both are true only if\[\omega^2 = \frac{k}{m} \quad\Rightarrow\quad \omega = \sqrt{\frac{k}{m}}\]So our guess works, as long as \(\omega\) has this value.`,
R`<b>Find the period.</b> The cosine repeats when its angle grows by \(2\pi\). That happens after one period \(T\), so \(\omega T = 2\pi\):\[T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{m}{k}}\]`],
result:R`x = A\cos(\omega t + \phi), \qquad \omega = \sqrt{\frac{k}{m}}, \qquad T = 2\pi\sqrt{\frac{m}{k}}`,
rnote:"The amplitude A never appears in ω or T, so the period is the same for big or small oscillations. A heavier mass is slower; a stiffer spring is faster."}],
anim:"shm",
hist:R`<b>Christiaan Huygens</b> built the first accurate pendulum clock in <b>1656</b> and the first balance-spring watch in <b>1675</b>, both based on the fact that the period of SHM does not depend on amplitude.`,
worked:[{q:"A 0.50 kg mass hangs on a spring with k = 200 N/m. Find its period and frequency.",s:[R`\(T = 2\pi\sqrt{0.50/200} = 2\pi(0.050) = 0.314\ \text{s}\).`,R`\(f = 1/T = 3.18\ \text{Hz}\).`]}],
short:[{q:"Does the period of a mass on a spring depend on the amplitude?",a:"No, for ideal SHM the period depends only on m and k."},{q:"Where in SHM is the speed greatest?",a:"At the equilibrium position, x = 0. It is zero at the turning points x = ±A."}],
mcq:[{q:"If the mass on a spring is quadrupled, the period…",o:["halves","doubles","quadruples","stays"],a:1,s:"T ∝ √m."},{q:"In SHM, acceleration is greatest…",o:["at equilibrium","at the turning points","halfway","never"],a:1,s:"a = −ω²x is largest at x = ±A."},{q:"A spring with k = 100 N/m and m = 1 kg has ω of…",o:["1","10","100","0.1 rad/s"],a:1,s:"ω = √(100/1) = 10 rad/s."}]},

{title:"Energy in simple harmonic motion",
notes:R`<p>As a mass on a spring oscillates, energy swaps back and forth between <b>kinetic</b> (moving) and <b>elastic potential</b> (stretched spring). With no friction, the total stays constant:</p>
\[E = \tfrac12mv^2 + \tfrac12kx^2 = \tfrac12kA^2\]
<ul><li>At the turning points (\(x = \pm A\)): all potential, \(v = 0\).</li><li>At equilibrium (\(x = 0\)): all kinetic, maximum speed \(v_{\max} = \omega A\).</li></ul>`,
keys:[{t:"Total energy",f:R`E = \tfrac12kA^2`},{t:"Speed at position x",f:R`v = \sqrt{\frac km}\sqrt{A^2 - x^2}, \qquad v_{\max} = \omega A`}],
deriv:[{h:"Speed anywhere in the motion",s:[R`Total energy equals its value at the turning point: \(\tfrac12mv^2 + \tfrac12kx^2 = \tfrac12kA^2\).`,R`Solve for \(v\): \(v^2 = \dfrac km(A^2 - x^2)\), so \(v = \sqrt{k/m}\sqrt{A^2 - x^2}\).`,R`At \(x = 0\): \(v_{\max} = \sqrt{k/m}\,A = \omega A\).`]}],
hist:R`Treating SHM as an exchange between two energies became standard after <b>William Rankine</b> introduced "potential energy" in <b>1853</b>, linking Hooke's spring law to the conservation of energy.`,
worked:[{q:"A 0.20 kg mass on a spring (k = 80 N/m) oscillates with amplitude 0.10 m. Find the total energy and maximum speed.",s:[R`\(E = \tfrac12(80)(0.10)^2 = 0.40\ \text{J}\).`,R`\(v_{\max} = \omega A = \sqrt{80/0.20}(0.10) = 20(0.10) = 2.0\ \text{m/s}\).`]}],
short:[{q:"At what position is the kinetic energy equal to the potential energy?",a:"Where ½kx² = ½kA²/2, i.e. x = A/√2 ≈ 0.71A."},{q:"If the amplitude doubles, how does the total energy change?",a:"It becomes four times larger, since E = ½kA²."}],
mcq:[{q:"At the turning points of SHM, the energy is…",o:["all kinetic","all potential","half and half","zero"],a:1,s:"v = 0 there."},{q:"Total energy for k = 50 N/m, A = 0.2 m is…",o:["0.5","1","5","10 J"],a:1,s:"E = ½ × 50 × 0.04 = 1 J."},{q:"Maximum speed in SHM is…",o:["A/ω","ωA","ω²A","A"],a:1,s:"v_max = ωA."}]},

{title:"Simple and physical pendulums",
notes:R`<p>A <b>simple pendulum</b> is a small mass on a light string of length \(L\). For small swings (under about 15°), the restoring force is almost proportional to the displacement, so it moves in SHM with:</p>
\[T = 2\pi\sqrt{\frac Lg}\]
<p>The period depends only on the <b>length</b> and on \(g\), not on the mass and not on the (small) amplitude. A 1 m pendulum on Earth ticks with a period of about 2 s.</p>
<p>A <b>physical pendulum</b> is any rigid body swinging about a pivot, like a swinging leg or a bat. Its period depends on its moment of inertia \(I\) and the distance \(d\) from the pivot to its centre of mass.</p>`,
keys:[{t:"Simple pendulum (small angles)",f:R`T = 2\pi\sqrt{\frac Lg}`},{t:"Physical pendulum",f:R`T = 2\pi\sqrt{\frac{I}{mgd}}`}],
deriv:[{h:"Deriving the period of a simple pendulum",
fig:R`<svg viewBox="0 0 520 380" role="img" aria-label="Pendulum of length L pulled aside by angle theta; weight mg split into mg sin theta along the arc toward the bottom and mg cos theta along the string; tension T along the string; arc length x from the lowest point">
<rect width="520" height="380" rx="14" fill="var(--soft)"/>
<defs><marker id="pd1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#7b2ff2"/></marker><marker id="pd2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker><marker id="pd3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0f9d8a"/></marker></defs>
<rect x="150" y="22" width="120" height="8" fill="currentColor" opacity=".7"/>
<line x1="210" y1="30" x2="210" y2="300" stroke="currentColor" stroke-dasharray="6 6" opacity=".45"/>
<line x1="210" y1="30" x2="320" y2="262" stroke="currentColor" stroke-width="3"/>
<path d="M210 296 A266 266 0 0 0 320 262" fill="none" stroke="#2448d8" stroke-width="4"/>
<path d="M210 90 A60 60 0 0 0 236 84" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="320" cy="262" r="16" fill="#2448d8"/>
<line x1="320" y1="262" x2="320" y2="362" stroke="#7b2ff2" stroke-width="4" marker-end="url(#pd1)"/>
<line x1="320" y1="262" x2="278" y2="282" stroke="#ff5a36" stroke-width="4" marker-end="url(#pd2)"/>
<line x1="320" y1="262" x2="362" y2="351" stroke="#ff5a36" stroke-width="4" stroke-dasharray="6 4" marker-end="url(#pd2)"/>
<line x1="320" y1="262" x2="276" y2="170" stroke="#0f9d8a" stroke-width="4" marker-end="url(#pd3)"/>
<g font-family="Inter,sans-serif" font-size="15" font-weight="700">
<text x="218" y="78" fill="currentColor">θ</text><text x="270" y="150" fill="currentColor">L</text>
<text x="232" y="214" fill="#0f9d8a">T</text><text x="328" y="374" fill="#7b2ff2">mg</text>
<text x="196" y="276" fill="#ff5a36">mg sin θ</text><text x="368" y="340" fill="#ff5a36">mg cos θ</text>
<text x="226" y="330" fill="#2448d8">arc x = Lθ</text><text x="112" y="306" fill="currentColor" font-size="13">lowest point</text></g></svg>`,
cap:"Weight mg splits into two parts: mg cos θ along the string (balanced by the string) and mg sin θ along the arc, which pulls the bob back to the bottom.",
given:[R`A small bob of mass \(m\) hangs on a light string of length \(L\).`,R`It is pulled aside by an angle \(\theta\) (measured in <b>radians</b>) and let go.`,R`From Chapter 9: arc length = radius × angle, so the distance along the arc from the lowest point is \(x = L\theta\).`,R`From topic 14.2: anything with a restoring force \(F = -kx\) moves in SHM with \(\omega = \sqrt{k/m}\) and \(T = 2\pi/\omega\).`],
s:[R`<b>Name the forces on the bob.</b> Only two forces act: the <b>tension</b> \(T\) pulling along the string toward the pivot, and the <b>weight</b> \(mg\) pulling straight down (see the figure).`,
R`<b>Split the weight into two parts.</b> The bob moves along the arc, so we split \(mg\) into a part <b>along the string</b> and a part <b>along the arc</b> (perpendicular to the string). The angle between \(mg\) and the string is \(\theta\), so:<br>along the string: \(mg\cos\theta\) &nbsp;&nbsp; along the arc: \(mg\sin\theta\)`,
R`<b>Which part makes the bob swing back?</b> Along the string, the tension and \(mg\cos\theta\) act on the same line; the bob never moves along the string, so they do not speed it up or slow it along its path. Only \(mg\sin\theta\) acts along the path. It always points <b>back toward the lowest point</b>, so it is a restoring force:\[F = -mg\sin\theta\]The minus sign means "opposite to the displacement": pull the bob right and the force points left.`,
R`<b>Problem: this is not yet SHM.</b> SHM needs \(F\) proportional to \(\theta\) (or \(x\)). Here \(F\) depends on \(\sin\theta\), which is not proportional to \(\theta\) in general.`,
R`<b>Use the small-angle approximation.</b> For small angles in radians, \(\sin\theta\) is almost exactly \(\theta\):<br>at 5°: \(\theta = 0.0873\), \(\sin\theta = 0.0872\) (0.1% difference)<br>at 15°: \(\theta = 0.2618\), \(\sin\theta = 0.2588\) (1.2% difference)<br>So for small swings we can write \(\sin\theta \approx \theta\), and the force becomes\[F \approx -mg\,\theta\]`,
R`<b>Write the force in terms of the distance \(x\).</b> From \(x = L\theta\) we get \(\theta = \dfrac{x}{L}\). Substitute:\[F \approx -mg\left(\frac{x}{L}\right) = -\left(\frac{mg}{L}\right)x\]`,
R`<b>Compare with a spring.</b> A spring obeys \(F = -kx\). Our pendulum force has exactly the same form, with the role of the spring constant played by\[k_{\text{eff}} = \frac{mg}{L}\]So for small swings, <b>a pendulum behaves exactly like a mass on a spring</b>.`,
R`<b>Find the angular frequency.</b> For SHM, \(\omega = \sqrt{k/m}\). Put in \(k_{\text{eff}}\):\[\omega = \sqrt{\frac{k_{\text{eff}}}{m}} = \sqrt{\frac{mg/L}{m}}\]The \(m\) on top and bottom cancel:\[\omega = \sqrt{\frac{g}{L}}\]`,
R`<b>Find the period.</b> One full swing is one full cycle, which takes \(T = \dfrac{2\pi}{\omega}\). Substitute \(\omega\):\[T = \frac{2\pi}{\sqrt{g/L}} = 2\pi\sqrt{\frac{L}{g}}\]`],
result:R`T = 2\pi\sqrt{\frac{L}{g}}`,
rnote:"The period depends only on the length L and on g. It does not depend on the mass (it cancelled in step 8) or on the amplitude (as long as the swing is small)."}],
anim:"pendulum",
hist:R`In <b>1851</b>, <b>Léon Foucault</b> hung a 67 m pendulum in the Panthéon in Paris. Its swing slowly rotated during the day, the first direct proof that Earth spins.`,
worked:[{q:"How long must a pendulum be to have a period of exactly 2.00 s?",s:[R`\(L = g\left(\dfrac T{2\pi}\right)^2 = 9.80\left(\dfrac{2.00}{2\pi}\right)^2 = 0.993\ \text{m}\).`]},{q:"What would that pendulum's period be on the Moon (g = 1.62 m/s²)?",s:[R`\(T = 2\pi\sqrt{0.993/1.62} = 4.92\ \text{s}\), much slower.`]}],
short:[{q:"Does a heavier bob change a simple pendulum's period?",a:"No. T = 2π√(L/g) does not include the mass."},{q:"Why is the pendulum formula only valid for small swings?",a:"It uses sin θ ≈ θ, which is accurate only for small angles. Large swings take slightly longer."}],
mcq:[{q:"To double a pendulum's period, its length must be…",o:["doubled","halved","quadrupled","unchanged"],a:2,s:"T ∝ √L."},{q:"A pendulum clock taken up a high mountain (smaller g) will run…",o:["fast","slow","the same","backwards"],a:1,s:"Smaller g gives a longer period, so the clock ticks slower."},{q:"The period of a simple pendulum depends on…",o:["mass and length","length and g","amplitude and mass","only mass"],a:1,s:"T = 2π√(L/g)."}]},

{title:"Damped oscillations",
notes:R`<p>Real oscillations die away, because friction or air resistance drains their energy. This is <b>damping</b>. With a damping force proportional to speed, the amplitude shrinks exponentially:</p>
\[x(t) = Ae^{-(b/2m)t}\cos(\omega' t + \phi)\]
<ul><li><b>Underdamped</b> (light damping): it keeps oscillating with slowly shrinking swings.</li><li><b>Critically damped</b>: it returns to equilibrium as fast as possible without overshooting.</li><li><b>Overdamped</b> (heavy damping): it creeps back slowly with no swinging.</li></ul>
<div class="note">Car shock absorbers are designed to be close to critically damped, so the car settles after a bump without bouncing up and down.</div>`,
keys:[{t:"Damped oscillation",f:R`x = Ae^{-(b/2m)t}\cos(\omega' t + \phi), \qquad \omega' = \sqrt{\frac km - \frac{b^2}{4m^2}}`}],
hist:R`The mathematics of damped vibration was worked out by <b>Lord Rayleigh</b> (John William Strutt, 1842–1919) in <i>The Theory of Sound</i> (<b>1877</b>), still a classic of physics.`,
worked:[{q:R`A damped oscillator has \(b/2m = 0.10\ \text{s}^{-1}\). How long until its amplitude halves?`,s:[R`\(e^{-0.10t} = 0.5\), so \(t = \ln2/0.10 = 6.9\ \text{s}\).`]}],
short:[{q:"What happens to the energy of a damped oscillator?",a:"It is gradually converted into heat by the damping force (friction or air resistance)."},{q:"Why are car shock absorbers critically damped?",a:"So the car returns to level as quickly as possible after a bump without bouncing repeatedly."}],
mcq:[{q:"In a lightly damped oscillator, the amplitude…",o:["stays constant","grows","decreases exponentially","drops to zero instantly"],a:2,s:"A e^(−bt/2m)."},{q:"Returning to equilibrium fastest without overshooting is called…",o:["underdamped","critically damped","overdamped","resonance"],a:1,s:"Critical damping."},{q:"Damping turns mechanical energy into…",o:["potential energy","heat","mass","momentum"],a:1,s:"Mostly heat."}]},

{title:"Forced oscillations and resonance",
notes:R`<p>Push a swing in time with its natural rhythm and it goes higher and higher. Push at the wrong rhythm and it barely moves. When an outside force drives an oscillator at frequency \(\omega_d\), the amplitude is largest when \(\omega_d\) is close to the natural frequency \(\omega = \sqrt{k/m}\). This is <b>resonance</b>.</p>
<p>The less damping, the taller and sharper the resonance peak.</p>
<div class="note">Resonance can be useful (tuning a radio, musical instruments, MRI scanners) or dangerous (soldiers break step on bridges; buildings in earthquakes are designed so their natural frequency avoids the ground shaking).</div>`,
keys:[{t:"Driven amplitude",f:R`A = \frac{F_{\max}}{\sqrt{(k - m\omega_d^2)^2 + b^2\omega_d^2}}`},{t:"Resonance",f:R`\omega_d \approx \omega = \sqrt{\frac km} \;\Rightarrow\; A \text{ is largest}`}],
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Amplitude versus driving frequency for light and heavy damping, peaking sharply at the natural frequency for light damping">
<rect width="520" height="240" rx="16" fill="var(--soft)"/>
<line x1="60" y1="210" x2="490" y2="210" stroke="currentColor" stroke-width="2"/><line x1="60" y1="210" x2="60" y2="20" stroke="currentColor" stroke-width="2"/>
<path d="M60 190 C200 186 240 30 270 30 C300 30 330 180 480 200" fill="none" stroke="#ff5a36" stroke-width="4"/>
<path d="M60 192 C200 186 230 140 270 140 C310 140 340 186 480 202" fill="none" stroke="#2448d8" stroke-width="4"/>
<line x1="270" y1="210" x2="270" y2="25" stroke="currentColor" stroke-dasharray="5 5" opacity=".5"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="290" y="44" fill="#ff5a36">light damping</text><text x="300" y="140" fill="#2448d8">heavy damping</text><text x="236" y="228" fill="currentColor">ω_d = ω</text><text x="16" y="30" fill="currentColor">A</text><text x="440" y="228" fill="currentColor">ω_d</text></g></svg>`,
cap:"Driving near the natural frequency gives a huge response, especially when damping is small.",
hist:R`On <b>7 November 1940</b>, wind made the Tacoma Narrows Bridge in Washington State twist violently until it collapsed. The cause is usually described as a wind-driven oscillation called flutter, a close relative of resonance.`,
worked:[{q:"A 2.0 kg mass on a spring with k = 50 N/m is shaken by a motor. At what frequency will resonance occur?",s:[R`\(\omega = \sqrt{50/2.0} = 5.0\ \text{rad/s}\).`,R`\(f = \omega/2\pi = 0.80\ \text{Hz}\).`]}],
short:[{q:"What is resonance?",a:"A large-amplitude response when a system is driven at (or near) its natural frequency."},{q:"How does damping affect resonance?",a:"More damping lowers and broadens the resonance peak; less damping makes it tall and sharp."}],
mcq:[{q:"Resonance occurs when the driving frequency is…",o:["zero","much higher than natural","near the natural frequency","much lower than natural"],a:2,s:"That gives the biggest amplitude."},{q:"Pushing a child on a swing works best when pushes match the swing's…",o:["mass","natural frequency","colour","height"],a:1,s:"That is resonance."},{q:"Reducing damping makes the resonance peak…",o:["lower","taller and sharper","disappear","wider"],a:1,s:"Less energy is lost each cycle."}]}
]};
})();
