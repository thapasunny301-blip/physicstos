/* Physicstos · Chapter 31 · Alternating Current. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[31]={
intro:R`The electricity in your wall socket doesn't flow steadily one way. It swings back and forth 50 or 60 times every second. This alternating current is easy to generate, and easy to step up and down in voltage with transformers, which is why the whole world's power grids use it. Here we learn how resistors, inductors and capacitors behave when the current keeps reversing.`,
topics:[

{title:"Phasors",
notes:R`<p>An <b>alternating current</b> (AC) varies like a sine wave: \(i = I\cos\omega t\), with amplitude \(I\) and angular frequency \(\omega = 2\pi f\). Mains power is 60 Hz in North America and 50 Hz in most other countries.</p>
<p>A <b>phasor</b> is a handy picture: an arrow of length \(I\) spinning anticlockwise at angular speed \(\omega\). Its shadow on the horizontal axis is the actual current at each moment. Adding AC quantities with different phases becomes simple <b>vector addition</b> of phasors.</p>
<p>Because the current averages to zero, we describe its size by the <b>root-mean-square</b> (rms) value:</p>
\[I_{\text{rms}} = \frac{I}{\sqrt2}, \qquad V_{\text{rms}} = \frac{V}{\sqrt2}\]
<p>"120 V" or "230 V" mains are rms values; the peaks are 170 V and 325 V.</p>`,
keys:[{t:"rms values of a sinusoid",f:R`I_{\text{rms}} = \frac{I}{\sqrt2}, \qquad V_{\text{rms}} = \frac{V}{\sqrt2}`}],
deriv:[{h:"Deriving I_rms = I/√2",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A rotating phasor whose horizontal projection gives the current, next to graphs of i and i squared; the average of i squared is half its peak">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<circle cx="100" cy="110" r="70" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".4"/>
<line x1="20" y1="110" x2="180" y2="110" stroke="currentColor" stroke-width="1.5" opacity=".5"/>
<g stroke="#2448d8" stroke-width="4" fill="#2448d8"><line x1="100" y1="110" x2="149" y2="60"/><path d="M140 60 L153 56 L150 69z"/></g>
<line x1="149" y1="60" x2="149" y2="110" stroke="#2448d8" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="149" cy="110" r="5" fill="#ff5a36"/>
<g stroke="currentColor" stroke-width="1.5" opacity=".5"><line x1="230" y1="110" x2="500" y2="110"/></g>
<path d="${Array.from({length:131},(_,i)=>{const t=i/130*4*Math.PI;return (i?'L':'M')+(230+i*2).toFixed(1)+' '+(110-60*Math.cos(t)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="2.5"/>
<path d="${Array.from({length:131},(_,i)=>{const t=i/130*4*Math.PI;return (i?'L':'M')+(230+i*2).toFixed(1)+' '+(170-60*Math.cos(t)**2).toFixed(1)}).join(' ')}" fill="none" stroke="#ff5a36" stroke-width="2.5"/>
<line x1="230" y1="140" x2="490" y2="140" stroke="#ff5a36" stroke-width="1.5" stroke-dasharray="5 4"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="130" y="48" fill="#2448d8">I</text><text x="88" y="200" fill="currentColor">ωt</text><text x="440" y="40" fill="#2448d8">i</text><text x="490" y="168" fill="#ff5a36">i²</text><text x="250" y="212" fill="#ff5a36">dashed: average of i² = I²/2</text></g></svg>`,
cap:"The phasor's shadow gives i. Squared, the current is always positive and averages to half its peak.",
given:[R`\(i = I\cos\omega t\).`,R`Identity: \(\cos^2\theta = \tfrac12(1 + \cos2\theta)\); \(\cos2\theta\) averages to zero.`],
s:[R`<b>Square.</b> \(i^2 = I^2\cos^2\omega t = \tfrac12I^2(1 + \cos2\omega t)\).`,R`<b>Average over a cycle.</b> The \(\cos2\omega t\) part averages to zero: \((i^2)_{\text{av}} = \tfrac12I^2\).`,R`<b>Root of the mean square.</b>\[I_{\text{rms}} = \sqrt{(i^2)_{\text{av}}} = \frac{I}{\sqrt2}\]`],
result:R`I_{\text{rms}} = \frac{I}{\sqrt{2}}`,rnote:"An AC current of rms value I_rms heats a resistor exactly as much as a steady DC current of the same size."}],
hist:R`<b>Nikola Tesla</b> and <b>George Westinghouse</b> championed AC against <b>Thomas Edison</b>'s DC in the "War of the Currents" of the <b>1880s–1890s</b>. AC won after lighting the <b>1893</b> Chicago World's Fair and powering the Niagara Falls plant in <b>1896</b>. <b>Charles Steinmetz</b> introduced phasor methods in <b>1893</b>.`,
worked:[{q:"Mains in North America is 120 V rms. What is the peak voltage? And for 230 V rms?",s:[R`\(V = \sqrt2V_{\text{rms}} = 1.414\times120 = 170\ \text{V}\).`,R`For 230 V rms: \(325\ \text{V}\) peak.`]}],
short:[{q:"Why use rms values for AC?",a:"The plain average of a sine wave is zero; the rms value gives the same heating effect as a DC current of that size."},{q:"What is a phasor?",a:"A rotating arrow whose length is the amplitude and whose horizontal projection gives the instantaneous value."}],
mcq:[{q:"A sinusoidal current with peak 10 A has rms value…",o:["5 A","7.1 A","10 A","14.1 A"],a:1,s:"10/√2."},{q:"The average of a full sine-wave current is…",o:["I","I/√2","I/2","0"],a:3,s:"It is positive half the time and negative half."},{q:"Phasors rotate at…",o:["f","ω","1/T²","c"],a:1,s:"Angular frequency ω."}]},

{title:"Resistance and reactance",
notes:R`<p>Each circuit element responds to AC differently:</p>
<ul><li><b>Resistor</b>: \(V_R = IR\). Voltage and current are <b>in phase</b>.</li><li><b>Inductor</b>: \(V_L = IX_L\), with <b>inductive reactance</b> \(X_L = \omega L\). The voltage <b>leads</b> the current by 90°. High frequencies are blocked more.</li><li><b>Capacitor</b>: \(V_C = IX_C\), with <b>capacitive reactance</b> \(X_C = \dfrac1{\omega C}\). The voltage <b>lags</b> the current by 90°. Low frequencies are blocked more (DC not at all passed).</li></ul>
<p>Reactance is measured in ohms, like resistance, but it does not turn energy into heat: inductors and capacitors store energy and give it back each cycle.</p>
<div class="note">Hi-fi speaker "crossovers" use this: a capacitor sends high notes to the small tweeter, an inductor sends low notes to the big woofer.</div>`,
keys:[{t:"Reactances",f:R`X_L = \omega L, \qquad X_C = \frac{1}{\omega C}`},{t:"Amplitudes",f:R`V_R = IR, \quad V_L = IX_L, \quad V_C = IX_C`}],
deriv:[{h:"Deriving the inductive and capacitive reactances",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Graphs of current and voltage for an inductor (voltage peaks a quarter cycle before the current) and for a capacitor (voltage peaks a quarter cycle after the current)">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
${[0,1].map(j=>{const x0=20+j*255;return `<line x1="${x0}" y1="110" x2="${x0+230}" y2="110" stroke="currentColor" stroke-width="1.5" opacity=".5"/><path d="${Array.from({length:116},(_,i)=>{const t=i/115*4*Math.PI;return (i?'L':'M')+(x0+i*2).toFixed(1)+' '+(110-50*Math.cos(t)).toFixed(1)}).join(' ')}" fill="none" stroke="#0f9d8a" stroke-width="2.5"/><path d="${Array.from({length:116},(_,i)=>{const t=i/115*4*Math.PI;return (i?'L':'M')+(x0+i*2).toFixed(1)+' '+(110-70*Math.cos(t+(j?-1:1)*Math.PI/2)).toFixed(1)}).join(' ')}" fill="none" stroke="${j?'#2448d8':'#7b2ff2'}" stroke-width="2.5" stroke-dasharray="6 4"/>`}).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="40" y="206" fill="#7b2ff2">inductor: v_L leads i by 90°</text><text x="290" y="206" fill="#2448d8">capacitor: v_C lags i by 90°</text><text x="30" y="26" fill="#0f9d8a">solid: current i</text><text x="300" y="26" fill="currentColor">dashed: voltage</text></g></svg>`,
cap:"Inductor voltage peaks a quarter cycle before the current; capacitor voltage peaks a quarter cycle after.",
given:[R`Current \(i = I\cos\omega t\) through each element.`,R`Inductor: \(v_L = L\,di/dt\). Capacitor: \(v_C = q/C\) with \(i = dq/dt\).`],
s:[R`<b>Inductor.</b> \(v_L = L\dfrac{d}{dt}(I\cos\omega t) = -I\omega L\sin\omega t = I\omega L\cos(\omega t + 90°)\).`,R`<b>Read off.</b> Amplitude \(V_L = I(\omega L)\), so \(X_L = \omega L\). The voltage is 90° ahead of the current.`,R`<b>Capacitor charge.</b> Integrate the current: \(q = \dfrac{I}{\omega}\sin\omega t\).`,R`<b>Capacitor voltage.</b> \(v_C = \dfrac qC = \dfrac{I}{\omega C}\sin\omega t = \dfrac{I}{\omega C}\cos(\omega t - 90°)\).`,R`<b>Read off.</b> \(V_C = I\cdot\dfrac{1}{\omega C}\), so \(X_C = \dfrac1{\omega C}\). The voltage is 90° behind the current.`],
result:R`X_L = \omega L, \qquad X_C = \frac{1}{\omega C}`,rnote:"Memory aid: ELI the ICE man. In an inductor (L), E (voltage) comes before I; in a capacitor (C), I comes before E."}],
hist:R`<b>Oliver Heaviside</b> coined the words <b>reactance</b> (<b>1886</b>) and <b>impedance</b> (<b>1886</b>), along with inductance and many other terms still used today.`,
worked:[{q:"Find X_L for a 60 mH inductor and X_C for a 0.50 μF capacitor at ω = 1.0 × 10⁴ rad/s.",s:[R`\(X_L = \omega L = (1.0\times10^4)(0.060) = 600\ \Omega\).`,R`\(X_C = \dfrac{1}{\omega C} = \dfrac{1}{(1.0\times10^4)(0.50\times10^{-6})} = 200\ \Omega\).`]},
{q:"What happens to each reactance if the frequency is doubled?",s:[R`\(X_L\) doubles to 1200 Ω; \(X_C\) halves to 100 Ω.`]}],
short:[{q:"Why does a capacitor block DC but pass high-frequency AC?",a:"X_C = 1/ωC is infinite at ω = 0 and becomes small at high ω."},{q:"Does reactance dissipate energy like resistance does?",a:"No. Inductors and capacitors store energy and return it each cycle; only resistance turns it into heat."}],
mcq:[{q:"X_L = …",o:["1/ωL","ωL","ω/L","L/ω"],a:1,s:"Grows with frequency."},{q:"In a capacitor, the voltage…",o:["leads i by 90°","lags i by 90°","is in phase with i","is zero"],a:1,s:"ICE: I before E."},{q:"Doubling f makes X_C…",o:["double","half","quadruple","unchanged"],a:1,s:"X_C ∝ 1/f."}]},

{title:"The series L–R–C circuit",
notes:R`<p>Put a resistor, inductor and capacitor in series with an AC source. The <b>same current</b> flows through all three, but their voltages are out of step: \(V_R\) is in phase with \(i\), \(V_L\) is 90° ahead, \(V_C\) is 90° behind. Add them as phasors:</p>
\[V = I\sqrt{R^2 + (X_L - X_C)^2} = IZ\]
<ul><li>\(Z\) is the <b>impedance</b>, the AC version of resistance.</li><li>The <b>phase angle</b> \(\phi\) of the source voltage relative to the current: \(\tan\phi = \dfrac{X_L - X_C}{R}\).</li><li>The rms voltages across the parts don't simply add up to the source voltage, because they peak at different moments.</li></ul>`,
keys:[{t:"Impedance",f:R`Z = \sqrt{R^2 + (X_L - X_C)^2}, \qquad V = IZ`},{t:"Phase angle",f:R`\tan\phi = \frac{X_L - X_C}{R}`}],
deriv:[{h:"Deriving the impedance with a phasor diagram",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Phasor diagram: V_R along the current, V_L pointing up, V_C pointing down; V_L minus V_C combined with V_R gives the source voltage V at angle phi">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<g stroke-width="4"><line x1="120" y1="150" x2="270" y2="150" stroke="#2448d8"/><line x1="120" y1="150" x2="120" y2="30" stroke="#7b2ff2"/><line x1="120" y1="150" x2="120" y2="190" stroke="#e8590c"/><line x1="270" y1="150" x2="270" y2="70" stroke="#7b2ff2" stroke-dasharray="6 4" stroke-width="2.5"/><line x1="120" y1="150" x2="270" y2="70" stroke="#ff5a36"/></g>
<path d="M262 142 L274 150 L262 158" fill="none" stroke="#2448d8" stroke-width="3"/><path d="M114 40 L120 28 L126 40" fill="none" stroke="#7b2ff2" stroke-width="3"/><path d="M114 180 L120 192 L126 180" fill="none" stroke="#e8590c" stroke-width="3"/><path d="M256 70 L272 69 L264 82" fill="none" stroke="#ff5a36" stroke-width="3"/>
<path d="M170 150 A50 50 0 0 0 164 127" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="170" y="172" fill="#2448d8">V_R = IR</text><text x="40" y="44" fill="#7b2ff2">V_L = IX_L</text><text x="40" y="200" fill="#e8590c">V_C = IX_C</text><text x="284" y="110" fill="#7b2ff2">V_L − V_C</text><text x="180" y="96" fill="#ff5a36">V = IZ</text><text x="176" y="140" fill="currentColor">φ</text><text x="330" y="200" fill="currentColor">current i along →</text></g></svg>`,
cap:"V_L and V_C point in opposite directions, so they partly cancel. The source voltage is the hypotenuse.",
given:[R`Same current amplitude \(I\) through all three; take its phasor along the horizontal.`,R`\(V_R = IR\) along \(I\); \(V_L = IX_L\) 90° ahead (up); \(V_C = IX_C\) 90° behind (down).`],
s:[R`<b>Combine the vertical phasors.</b> \(V_L\) and \(V_C\) are opposite: their sum is \(I(X_L - X_C)\), upwards if \(X_L > X_C\).`,R`<b>Add to V_R with Pythagoras.</b>\[V^2 = (IR)^2 + \left[I(X_L - X_C)\right]^2\]`,R`<b>Take the square root.</b>\[V = I\sqrt{R^2 + (X_L - X_C)^2} = IZ\]`,R`<b>Phase angle.</b> From the right triangle: \(\tan\phi = \dfrac{I(X_L - X_C)}{IR} = \dfrac{X_L - X_C}{R}\).`],
result:R`Z = \sqrt{R^2 + (X_L - X_C)^2}, \qquad \tan\phi = \frac{X_L - X_C}{R}`,rnote:"If X_L > X_C the circuit is inductive (V leads i); if X_C > X_L it is capacitive (V lags i)."}],
anim:"acrlc",
hist:R`<b>Arthur Kennelly</b> (<b>1893</b>) and <b>Charles Steinmetz</b> introduced complex numbers and phasor diagrams for AC circuits, turning hard differential equations into simple algebra and geometry.`,
worked:[{q:"A series circuit has R = 300 Ω, L = 60 mH, C = 0.50 μF, and a source of amplitude 50 V at ω = 1.0 × 10⁴ rad/s. Find Z, I, φ and the voltage amplitude across each element.",s:[R`\(X_L = 600\ \Omega\), \(X_C = 200\ \Omega\) (topic 31.2).`,R`\(Z = \sqrt{300^2 + (600-200)^2} = \sqrt{90\,000 + 160\,000} = 500\ \Omega\).`,R`\(I = V/Z = 50/500 = 0.10\ \text{A}\).`,R`\(\tan\phi = 400/300\), \(\phi = 53°\) (voltage leads: inductive).`,R`\(V_R = 30\ \text{V}\), \(V_L = 60\ \text{V}\), \(V_C = 20\ \text{V}\). Note 30 + 60 + 20 ≠ 50: they peak at different times.`]}],
short:[{q:"Why don't the voltage amplitudes across R, L and C add up to the source amplitude?",a:"They reach their peaks at different times (different phases), so they must be added as phasors."},{q:"What does a positive phase angle mean?",a:"X_L > X_C: the circuit is inductive and the voltage leads the current."}],
mcq:[{q:"R = 30 Ω, X_L = 50 Ω, X_C = 10 Ω. Z = …",o:["50 Ω","70 Ω","90 Ω","40 Ω"],a:0,s:"√(900 + 1600)."},{q:"Impedance is measured in…",o:["henry","farad","ohm","siemens"],a:2,s:"Like resistance."},{q:"In a purely resistive AC circuit, φ = …",o:["0","45°","90°","180°"],a:0,s:"In phase."}]},

{title:"Power in AC circuits",
notes:R`<p>Only the resistor in an AC circuit uses energy on average; inductors and capacitors just borrow it and return it. The average power delivered by the source is</p>
\[P_{\text{av}} = \tfrac12VI\cos\phi = V_{\text{rms}}I_{\text{rms}}\cos\phi\]
<ul><li>\(\cos\phi\) is the <b>power factor</b>. It is 1 for a pure resistor and 0 for a pure inductor or capacitor.</li><li>A low power factor means large currents flow back and forth doing no useful work, but still heating the supply cables. Factories with many motors (inductive) add capacitors to correct their power factor back towards 1.</li></ul>`,
keys:[{t:"Average power",f:R`P_{\text{av}} = V_{\text{rms}}I_{\text{rms}}\cos\phi = I_{\text{rms}}^2R`},{t:"Power factor",f:R`\cos\phi = \frac{R}{Z}`}],
deriv:[{h:"Deriving P_av = ½VI cos φ",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Graphs of current, voltage shifted by phi, and their product power, which is partly negative; its average is one half V I cos phi">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<line x1="30" y1="110" x2="500" y2="110" stroke="currentColor" stroke-width="1.5" opacity=".5"/>
<path d="${Array.from({length:236},(_,i)=>{const t=i/235*4*Math.PI;return (i?'L':'M')+(30+i*2).toFixed(1)+' '+(110-40*Math.cos(t)).toFixed(1)}).join(' ')}" fill="none" stroke="#0f9d8a" stroke-width="2"/>
<path d="${Array.from({length:236},(_,i)=>{const t=i/235*4*Math.PI;return (i?'L':'M')+(30+i*2).toFixed(1)+' '+(110-55*Math.cos(t+1)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="2" stroke-dasharray="5 4"/>
<path d="${Array.from({length:236},(_,i)=>{const t=i/235*4*Math.PI;return (i?'L':'M')+(30+i*2).toFixed(1)+' '+(110-70*Math.cos(t)*Math.cos(t+1)).toFixed(1)}).join(' ')}" fill="#ff5a36" fill-opacity=".15" stroke="#ff5a36" stroke-width="3"/>
<line x1="30" y1="${110-35*Math.cos(1)}" x2="500" y2="${110-35*Math.cos(1)}" stroke="#ff5a36" stroke-width="1.5" stroke-dasharray="6 4"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="36" y="24" fill="#0f9d8a">i</text><text x="60" y="24" fill="#2448d8">v (shifted by φ)</text><text x="200" y="24" fill="#ff5a36">p = vi</text><text x="250" y="206" fill="#ff5a36">dashed orange: average = ½VI cos φ</text></g></svg>`,
cap:"When v and i are out of step, the power is sometimes negative (energy flows back to the source). The average is ½VI cos φ.",
given:[R`\(i = I\cos\omega t\), \(v = V\cos(\omega t + \phi)\).`,R`Identity: \(\cos(A + B) = \cos A\cos B - \sin A\sin B\). Averages over a cycle: \(\overline{\cos^2} = \tfrac12\), \(\overline{\cos\cdot\sin} = 0\).`],
s:[R`<b>Instantaneous power.</b> \(p = vi = VI\cos(\omega t + \phi)\cos\omega t\).`,R`<b>Expand.</b> \(p = VI\left[\cos\phi\cos^2\omega t - \sin\phi\sin\omega t\cos\omega t\right]\).`,R`<b>Average over a cycle.</b> The first term averages to \(\tfrac12\cos\phi\); the second to zero:\[P_{\text{av}} = \tfrac12VI\cos\phi\]`,R`<b>rms form.</b> \(\tfrac12VI = \dfrac{V}{\sqrt2}\dfrac{I}{\sqrt2} = V_{\text{rms}}I_{\text{rms}}\).`,R`<b>Power factor.</b> From the phasor triangle \(\cos\phi = R/Z\), so \(P_{\text{av}} = I_{\text{rms}}(I_{\text{rms}}Z)\dfrac RZ = I_{\text{rms}}^2R\): only R uses power.`],
result:R`P_{\text{av}} = V_{\text{rms}} I_{\text{rms}}\cos\phi`,rnote:"At φ = 90° (pure L or C) the average power is zero, even though current flows."}],
hist:R`<b>Galileo Ferraris</b> and <b>Nikola Tesla</b> developed the AC induction motor in <b>1885–1888</b>. The power factor became a key concept as factories filled with these inductive motors.`,
worked:[{q:"For the circuit in topic 31.3 (V = 50 V, I = 0.10 A, φ = 53°), find the average power.",s:[R`\(\cos\phi = R/Z = 300/500 = 0.60\).`,R`\(P_{\text{av}} = \tfrac12(50)(0.10)(0.60) = 1.5\ \text{W}\).`,R`Check: \(I_{\text{rms}}^2R = (0.10/\sqrt2)^2(300) = 1.5\ \text{W}\) ✓.`]}],
short:[{q:"Why do inductors and capacitors use no average power?",a:"They store energy for part of each cycle and return all of it during the rest."},{q:"Why do power companies care about the power factor?",a:"A low power factor means more current for the same useful power, which wastes energy as heat in the cables."}],
mcq:[{q:"The power factor of a pure resistor is…",o:["0","0.5","1","−1"],a:2,s:"φ = 0."},{q:"V_rms = 100 V, I_rms = 2 A, cos φ = 0.5. P_av = …",o:["50 W","100 W","200 W","400 W"],a:1,s:"100 × 2 × 0.5."},{q:"Which element uses energy on average?",o:["inductor","capacitor","resistor","all equally"],a:2,s:"Only R."}]},

{title:"Resonance",
notes:R`<p>In a series L–R–C circuit, \(X_L\) grows with frequency and \(X_C\) shrinks. At one special frequency they are <b>equal</b> and cancel:</p>
\[\omega_0 = \frac{1}{\sqrt{LC}}\]
<ul><li>At this <b>resonance</b> frequency \(Z = R\), its smallest value, and the current is largest: \(I = V/R\).</li><li>The voltage and current are in phase (φ = 0, power factor 1).</li><li>The smaller \(R\) is, the taller and sharper the resonance peak.</li></ul>
<p>Radio and TV tuners, mobile phones and Wi-Fi all use resonant circuits to pick one frequency out of the crowd.</p>`,
keys:[{t:"Resonance angular frequency",f:R`\omega_0 = \frac{1}{\sqrt{LC}}`},{t:"Current at resonance",f:R`I_{\max} = \frac{V}{R}`}],
deriv:[{h:"Deriving the resonance frequency",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Current amplitude against angular frequency for small and large resistance: both peak at omega zero, the small-resistance curve higher and narrower">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="50" y1="190" x2="500" y2="190"/><line x1="50" y1="190" x2="50" y2="20"/></g>
${[[0.15,'#ff5a36'],[0.45,'#2448d8']].map(([r,c])=>`<path d="${Array.from({length:200},(_,i)=>{const w=0.05+i*2.5/199,y=1/Math.sqrt(r*r+(w-1/w)**2);return (i?'L':'M')+(50+w*170).toFixed(1)+' '+(190-y*24).toFixed(1)}).join(' ')}" fill="none" stroke="${c}" stroke-width="3"/>`).join('')}
<line x1="220" y1="190" x2="220" y2="20" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="230" y="34" fill="#ff5a36">small R: tall, sharp</text><text x="300" y="150" fill="#2448d8">larger R: low, wide</text><text x="212" y="208" fill="currentColor">ω₀</text><text x="470" y="208" fill="currentColor">ω</text><text x="34" y="28" fill="currentColor">I</text></g></svg>`,
cap:"The current peaks where X_L = X_C. Less resistance gives a sharper, taller peak.",
given:[R`\(I = \dfrac{V}{\sqrt{R^2 + (X_L - X_C)^2}}\).`,R`\(X_L = \omega L\), \(X_C = 1/\omega C\).`],
s:[R`<b>When is I largest?</b> When the denominator is smallest, i.e. when \(X_L - X_C = 0\).`,R`<b>Set them equal.</b> \(\omega L = \dfrac1{\omega C}\).`,R`<b>Solve.</b> \(\omega^2 = \dfrac1{LC}\), so\[\omega_0 = \frac{1}{\sqrt{LC}}\]`,R`<b>At resonance.</b> \(Z = R\), \(I = V/R\), \(\phi = 0\).`],
result:R`\omega_0 = \frac{1}{\sqrt{LC}}`,rnote:"The same frequency as the natural oscillation of an L–C circuit (Chapter 30): driving a system at its natural frequency gives resonance."}],
hist:R`<b>Oliver Lodge</b> patented the tuned circuit ("syntonic" tuning) for radio in <b>1897</b>, letting receivers select one transmitter. <b>Guglielmo Marconi</b> used tuned circuits for his transatlantic radio message in <b>1901</b>.`,
worked:[{q:"For L = 60 mH, C = 0.50 μF, R = 300 Ω and V = 50 V, find ω₀ and the current amplitude at resonance.",s:[R`\(\omega_0 = \dfrac1{\sqrt{(0.060)(0.50\times10^{-6})}} = 5.8\times10^3\ \text{rad/s}\).`,R`\(I = V/R = 50/300 = 0.17\ \text{A}\), compared with 0.10 A at ω = 1.0 × 10⁴ rad/s.`]}],
short:[{q:"What happens to the impedance at resonance?",a:"X_L and X_C cancel, so Z = R, its minimum."},{q:"How does reducing R affect the resonance curve?",a:"The peak becomes taller and narrower: the circuit is more selective."}],
mcq:[{q:"At resonance in a series L–R–C circuit…",o:["X_L = X_C","R = 0","Z is maximum","φ = 90°"],a:0,s:"They cancel."},{q:"Quadrupling L changes ω₀ by a factor of…",o:["4","2","½","¼"],a:2,s:"ω₀ ∝ 1/√L."},{q:"At resonance the power factor is…",o:["0","0.5","1","depends on L"],a:2,s:"φ = 0."}]},

{title:"Transformers",
notes:R`<p>A <b>transformer</b> has two coils wound on the same iron core. AC in the <b>primary</b> coil makes a changing flux in the core, which induces an emf in the <b>secondary</b> coil (mutual inductance). Since the same flux passes through every turn of both coils:</p>
\[\frac{V_2}{V_1} = \frac{N_2}{N_1}\]
<ul><li><b>Step-up</b> (N₂ > N₁): higher voltage out. <b>Step-down</b> (N₂ < N₁): lower voltage out.</li><li>An ideal transformer wastes no energy: \(V_1I_1 = V_2I_2\). Step the voltage up and the current goes down by the same factor.</li><li>Power grids step voltages up to hundreds of kilovolts for long-distance lines (small current, small I²R loss), then step them down for homes.</li><li>Transformers need <b>changing</b> flux: they do not work with steady DC. This was the decisive advantage of AC.</li></ul>`,
keys:[{t:"Ideal transformer",f:R`\frac{V_2}{V_1} = \frac{N_2}{N_1}, \qquad V_1I_1 = V_2I_2`}],
deriv:[{h:"Deriving the transformer equation",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="An iron core shaped like a rectangle with a primary coil of N1 turns on the left and a secondary coil of N2 turns on the right; the same changing flux passes through both">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<path d="M140 40 H380 V180 H140 Z M170 70 H350 V150 H170 Z" fill="#9aa5c4" fill-opacity=".6" fill-rule="evenodd" stroke="currentColor" stroke-width="2"/>
${Array.from({length:5},(_,i)=>`<ellipse cx="155" cy="${80+i*15}" rx="24" ry="6" fill="none" stroke="#ff5a36" stroke-width="3"/>`).join('')}
${Array.from({length:9},(_,i)=>`<ellipse cx="365" cy="${66+i*11}" rx="24" ry="5" fill="none" stroke="#2448d8" stroke-width="3"/>`).join('')}
<path d="M155 52 H260" fill="none" stroke="#7b2ff2" stroke-width="2.5" stroke-dasharray="6 4"/><path d="M254 46 L264 52 L254 58" fill="none" stroke="#7b2ff2" stroke-width="2.5"/>
<path d="M131 80 H60 M131 140 H60" stroke="#ff5a36" stroke-width="3"/><path d="M389 66 H460 M389 154 H460" stroke="#2448d8" stroke-width="3"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="40" y="114" fill="#ff5a36">V₁</text><text x="470" y="114" fill="#2448d8">V₂</text><text x="100" y="200" fill="#ff5a36">primary, N₁</text><text x="330" y="200" fill="#2448d8">secondary, N₂</text><text x="200" y="30" fill="#7b2ff2">same flux Φ_B</text></g></svg>`,
cap:"The iron core channels the same changing flux through both coils.",
given:[R`Same flux \(\Phi_B\) through each turn of both coils.`,R`Faraday's law: \(\mathcal E = -N\,d\Phi_B/dt\). Ideal coils: terminal voltage = emf.`,R`No energy loss.`],
s:[R`<b>Primary.</b> \(V_1 = N_1\dfrac{d\Phi_B}{dt}\).`,R`<b>Secondary.</b> \(V_2 = N_2\dfrac{d\Phi_B}{dt}\).`,R`<b>Divide.</b> The same \(d\Phi_B/dt\) cancels:\[\frac{V_2}{V_1} = \frac{N_2}{N_1}\]`,R`<b>Energy conservation.</b> Power in = power out: \(V_1I_1 = V_2I_2\), so \(\dfrac{I_2}{I_1} = \dfrac{N_1}{N_2}\).`],
result:R`\frac{V_2}{V_1} = \frac{N_2}{N_1} = \frac{I_1}{I_2}`,rnote:"Real transformers are 95–99% efficient; losses come from coil resistance, eddy currents and hysteresis in the core."}],
hist:R`<b>Lucien Gaulard</b> and <b>John Gibbs</b> showed a transformer in London in <b>1882</b>; <b>Ottó Bláthy</b>, <b>Miksa Déri</b> and <b>Károly Zipernowsky</b> in Budapest built the efficient closed-core design in <b>1885</b> that is still used today. <b>William Stanley</b> built the first AC distribution system with transformers in <b>1886</b>.`,
worked:[{q:"A phone charger steps 120 V down to 9.0 V. Its primary has 400 turns. How many turns on the secondary? If the phone draws 1.0 A, what current does the primary draw?",s:[R`\(N_2 = N_1\dfrac{V_2}{V_1} = 400\times\dfrac{9.0}{120} = 30\ \text{turns}\).`,R`\(I_1 = I_2\dfrac{N_2}{N_1} = 1.0\times\dfrac{30}{400} = 0.075\ \text{A}\).`]},
{q:"A power station sends 100 MW through lines of total resistance 10 Ω. Compare the losses at 500 kV and at 10 kV.",s:[R`At 500 kV: \(I = P/V = 200\ \text{A}\); loss \(I^2R = (200)^2(10) = 0.40\ \text{MW}\), 0.4%.`,R`At 10 kV: \(I = 10\,000\ \text{A}\); loss \(= 1.0\times10^9\ \text{W}\), more than the power sent! High voltage is essential.`]}],
short:[{q:"Why doesn't a transformer work with DC?",a:"Steady DC gives a steady flux, and only a changing flux induces an emf in the secondary."},{q:"If a transformer steps the voltage up by 10, what happens to the current?",a:"It goes down by 10 (ideal case), so power in equals power out."},{q:"Why is electricity transmitted at very high voltage?",a:"For the same power the current is much smaller, so I²R losses in the lines are far smaller."}],
mcq:[{q:"N₁ = 100, N₂ = 500, V₁ = 20 V. V₂ = …",o:["4 V","20 V","100 V","500 V"],a:2,s:"×5."},{q:"An ideal step-down transformer has…",o:["V₂ > V₁","I₂ > I₁","P₂ < P₁","no core"],a:1,s:"Lower voltage, higher current."},{q:"Transformer cores are laminated to reduce…",o:["voltage","eddy current losses","the number of turns","frequency"],a:1,s:"Chapter 29."}]}
]};
})();
