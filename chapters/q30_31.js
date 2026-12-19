/* Physicstos · Chapters 30–31: numerical problems; short questions turned into option-based practice questions. Original. μ₀ = 4π × 10⁻⁷ T·m/A. */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 30 conversions ---------- */
M(30,1,[[0,["The resistance between two coils","How strongly a changing current in one coil induces emf in another","The capacitance of a coil","The steady field of a magnet"],1],[1,["A light bulb","A transformer or wireless charger","A resistor","A battery"],1]]);
M(30,2,[[0,["Yes, strongly","No, only changes in current","Only at high voltage","Only if it has an iron core"],1],[1,["The wire melts","di/dt is huge, so the induced emf L di/dt is huge","The battery reverses","Capacitance discharges"],1]]);
M(30,3,[[0,["In the wire's resistance","In its magnetic field","In the battery","In the electric field"],1],[1,["3 times","9 times","6 times","Unchanged"],1]]);
M(30,4,[[0,["Maximum, ℰ/R","Zero: the back-emf opposes any sudden change","Half of ℰ/R","Infinite"],1],[1,["Like an open switch","Like a plain wire","Like a capacitor","Like a large resistor"],1]]);
M(30,5,[[0,["The capacitance","The inductance L","The resistance","The charge"],1],[1,["Maximum","Zero","Half maximum","Negative"],1],[2,["Charge leaks across the capacitor only","Resistance turns energy into heat (and some radiates)","The inductor demagnetises","Energy is created"],1]]);
M(30,6,[[0,["It stores energy","Like friction: turns energy into heat and damps oscillations","It sets the frequency entirely","It adds charge"],1],[1,["Oscillations grow","Just enough resistance to stop oscillation; fastest return to zero","No resistance","Infinite resistance"],1]]);

/* ---------- Chapter 30 numericals ---------- */
N(30,1,[
S(R`Two coils have M = 25 mH. The current in one changes at 40 A/s. Find the emf in the other.`,R`1.0 V`,[R`$\mathcal E_2 = M\,di_1/dt = 0.025(40) = 1.0$ V`]),
L(R`A long solenoid (length 0.50 m, 1000 turns, area 4.0 cm²) has a 50-turn coil wound tightly around its middle. Find M.`,R`50 μH`,[R`$B_1 = \mu_0N_1i_1/l$, flux through each outer turn $= B_1A$.`,R`$M = \mu_0N_1N_2A/l = 4\pi\times10^{-7}(1000)(50)(4\times10^{-4})/0.50$.`,R`$M = 5.03\times10^{-5}$ H.`])]);
N(30,2,[
S(R`An inductor of 0.20 H carries a current changing at 50 A/s. Find the self-induced emf.`,R`10 V`,[R`$|\mathcal E| = L\,di/dt = 0.20(50) = 10$ V`]),
S(R`Find the inductance of a solenoid with 500 turns, length 0.25 m and area 2.0 cm².`,R`251 μH`,[R`$L = \mu_0N^2A/l = 4\pi\times10^{-7}(2.5\times10^5)(2\times10^{-4})/0.25 = 2.51\times10^{-4}$ H`]),
S(R`A 3.0 A current in a 0.50 H coil is switched off in 1.0 ms. Estimate the average induced emf.`,R`1500 V`,[R`$|\mathcal E| = L\Delta i/\Delta t = 0.50(3.0)/10^{-3} = 1500$ V: enough to spark`])]);
N(30,3,[
S(R`Find the energy stored in a 2.0 H inductor carrying 3.0 A.`,R`9.0 J`,[R`$U = \tfrac12LI^2 = 0.5(2.0)(9.0) = 9.0$ J`]),
S(R`Find the magnetic energy density in a 1.5 T MRI field.`,R`8.95 × 10⁵ J/m³`,[R`$u = B^2/2\mu_0 = 2.25/(2.51\times10^{-6}) = 8.95\times10^5$ J/m³`]),
L(R`A superconducting magnet of 10 H carries 200 A. How much energy does it store, and how long could it supply a 5.0 kW load?`,R`200 kJ; 40 s`,[R`$U = \tfrac12(10)(200^2) = 2.0\times10^5$ J.`,R`$t = 2.0\times10^5/5000 = 40$ s.`])]);
N(30,4,[
S(R`Find the time constant of a 50 mH inductor in series with 25 Ω.`,R`2.0 ms`,[R`$\tau = L/R = 0.050/25 = 2.0\times10^{-3}$ s`]),
L(R`A 12 V battery is connected at t = 0 to a 0.30 H inductor in series with 6.0 Ω. Find (a) the final current, (b) τ, (c) the current and di/dt at t = 0.10 s.`,R`(a) 2.0 A (b) 0.050 s (c) 1.73 A, 5.4 A/s`,[R`(a) $I_f = \mathcal E/R = 2.0$ A.`,R`(b) $\tau = L/R = 0.050$ s.`,R`(c) $i = 2.0(1 - e^{-2}) = 1.73$ A; $di/dt = (\mathcal E/L)e^{-t/\tau} = 40(0.135) = 5.4$ A/s.`]),
S(R`How many time constants until an R–L current reaches 99% of its final value?`,R`4.6`,[R`$1 - e^{-t/\tau} = 0.99$, $t = \tau\ln100 = 4.6\tau$`])]);
N(30,5,[
S(R`Find the resonant frequency of L = 2.0 mH and C = 5.0 nF.`,R`50.3 kHz`,[R`$f = 1/(2\pi\sqrt{LC}) = 1/(2\pi\sqrt{10^{-11}}) = 5.03\times10^4$ Hz`]),
S(R`What capacitance with a 0.25 μH coil tunes a radio to 100 MHz?`,R`10.1 pF`,[R`$C = 1/(\omega^2L) = 1/((6.28\times10^8)^2\times2.5\times10^{-7}) = 1.01\times10^{-11}$ F`]),
L(R`A 4.0 μF capacitor charged to 50 V is connected to a 10 mH inductor. Find the angular frequency, the maximum current, and the current when the charge has fallen to half its maximum.`,R`5000 rad/s; 1.0 A; 0.866 A`,[R`$\omega = 1/\sqrt{LC} = 1/\sqrt{4\times10^{-8}} = 5000$ rad/s.`,R`$Q = CV = 200$ μC; $I_{max} = \omega Q = 1.0$ A.`,R`Energy: $i = \omega\sqrt{Q^2 - q^2} = 5000\sqrt{(2\times10^{-4})^2 - (10^{-4})^2} = 0.866$ A.`])]);
N(30,6,[
S(R`For L = 0.10 H and C = 10 μF, what resistance gives critical damping?`,R`200 Ω`,[R`$R_{crit} = 2\sqrt{L/C} = 2\sqrt{10^4} = 200$ Ω`]),
L(R`An L–R–C circuit has L = 0.50 H, C = 2.0 μF and R = 100 Ω. Find the undamped and damped angular frequencies, and how long the amplitude takes to fall to 1/e.`,R`1000 rad/s; 995 rad/s; 10 ms`,[R`$\omega_0 = 1/\sqrt{LC} = 1/\sqrt{10^{-6}} = 1000$ rad/s.`,R`$\omega' = \sqrt{\omega_0^2 - R^2/4L^2} = \sqrt{10^6 - 10^4} = 995$ rad/s.`,R`Amplitude ∝ $e^{-Rt/2L}$: $t = 2L/R = 0.010$ s.`])]);

/* ---------- Chapter 31 conversions ---------- */
M(31,1,[[0,["They are larger","The plain average is zero; rms gives the equivalent heating","Meters cannot read peaks","It is traditional"],1],[1,["A type of resistor","A rotating arrow whose projection gives the instantaneous value","A phase meter","A graph of power"],1]]);
M(31,2,[[0,["It conducts DC well","X_C = 1/ωC is infinite at ω = 0 and small at high ω","It is a resistor","It stores no energy"],1],[1,["Yes, exactly like resistance","No; L and C store and return energy each cycle","Only capacitors do","Only at resonance"],1]]);
M(31,3,[[0,["The meters are inaccurate","They peak at different times, so they add as phasors","Energy is lost","Ohm's law fails"],1],[1,["The circuit is capacitive","X_L > X_C: inductive, voltage leads current","The circuit is at resonance","Power is negative"],1]]);
M(31,4,[[0,["They are too small","They store energy then return all of it each cycle","They have no current","They are superconducting"],1],[1,["It makes meters inaccurate","Low power factor means more current, more I²R loss, for the same power","It raises the voltage","It changes the frequency"],1]]);
M(31,5,[[0,["It becomes infinite","X_L and X_C cancel: Z = R, the minimum","It equals X_L","It doubles"],1],[1,["The peak gets lower and wider","The peak gets taller and narrower","No effect","The resonant frequency doubles"],1]]);
M(31,6,[[0,["DC is too high in voltage","Steady flux induces no emf in the secondary","DC overheats the core","Transformers have no coils"],1],[1,["It goes up by 10","It goes down by 10","It stays the same","It goes up by 100"],1],[2,["It travels faster","Smaller current means much smaller I²R loss","It is safer to touch","Transformers need it"],1]]);

/* ---------- Chapter 31 numericals ---------- */
N(31,1,[
S(R`Mains voltage is 230 V rms. Find the peak voltage.`,R`325 V`,[R`$V = \sqrt2V_{rms} = 1.414(230) = 325$ V`]),
S(R`An AC current has amplitude 4.0 A. Find its rms value.`,R`2.83 A`,[R`$I_{rms} = I/\sqrt2 = 2.83$ A`])]);
N(31,2,[
S(R`Find the reactance of a 0.50 H inductor at 60 Hz.`,R`188 Ω`,[R`$X_L = \omega L = 2\pi(60)(0.50) = 188$ Ω`]),
S(R`Find the reactance of a 10 μF capacitor at 60 Hz and at 6.0 kHz.`,R`265 Ω and 2.65 Ω`,[R`$X_C = 1/\omega C = 1/(377\times10^{-5}) = 265$ Ω`,R`100 times the frequency: 2.65 Ω`]),
S(R`At what frequency does a 50 mH inductor have the same reactance as a 2.0 μF capacitor?`,R`503 Hz`,[R`$\omega L = 1/\omega C$: $\omega = 1/\sqrt{LC} = 1/\sqrt{10^{-7}} = 3162$ rad/s`,R`$f = 503$ Hz`]),
S(R`A 120 V rms, 60 Hz source is connected across a 5.0 μF capacitor. Find the rms current.`,R`0.226 A`,[R`$X_C = 1/(377\times5\times10^{-6}) = 531$ Ω; $I = 120/531 = 0.226$ A`])]);
N(31,3,[
L(R`A series circuit has R = 300 Ω, L = 0.60 H and C = 5.0 μF, driven at ω = 1000 rad/s with amplitude 50 V. Find X_L, X_C, Z, the current amplitude and the phase angle.`,R`600 Ω, 200 Ω, 500 Ω, 0.10 A, +53.1°`,[R`$X_L = 1000(0.60) = 600$ Ω; $X_C = 1/(1000\times5\times10^{-6}) = 200$ Ω.`,R`$Z = \sqrt{300^2 + 400^2} = 500$ Ω.`,R`$I = V/Z = 50/500 = 0.10$ A.`,R`$\tan\varphi = (X_L - X_C)/R = 4/3$: $\varphi = 53.1°$, voltage leads current.`]),
S(R`In that circuit, find the voltage amplitudes across R, L and C.`,R`30 V, 60 V, 20 V`,[R`$V_R = IR = 30$ V; $V_L = IX_L = 60$ V; $V_C = IX_C = 20$ V`,R`Phasor sum: $\sqrt{30^2 + (60-20)^2} = 50$ V ✓`])]);
N(31,4,[
S(R`For the circuit above, find the power factor and the average power.`,R`0.60; 1.5 W`,[R`$\cos\varphi = R/Z = 0.60$`,R`$P = \tfrac12VI\cos\varphi = 0.5(50)(0.10)(0.60) = 1.5$ W (equal to $\tfrac12I^2R$)`]),
S(R`A motor draws 10 A rms at 230 V rms with a power factor of 0.80. Find the real power.`,R`1.84 kW`,[R`$P = V_{rms}I_{rms}\cos\varphi = 230(10)(0.80) = 1840$ W`])]);
N(31,5,[
S(R`Find the resonant frequency of a series circuit with L = 0.40 H and C = 0.10 μF.`,R`796 Hz`,[R`$\omega_0 = 1/\sqrt{4\times10^{-8}} = 5000$ rad/s; $f = 796$ Hz`]),
L(R`A series L–R–C circuit (R = 50 Ω, L = 20 mH, C = 0.50 μF) is driven by 10 V amplitude. Find the resonant ω, the current at resonance, and the voltage amplitude across the capacitor at resonance.`,R`10⁴ rad/s; 0.20 A; 40 V`,[R`$\omega_0 = 1/\sqrt{10^{-8}} = 10^4$ rad/s.`,R`At resonance $Z = R$: $I = 10/50 = 0.20$ A.`,R`$X_C = 1/(10^4\times5\times10^{-7}) = 200$ Ω; $V_C = 0.20(200) = 40$ V: four times the source!`])]);
N(31,6,[
S(R`A transformer has 500 primary turns and 25 secondary turns. With 230 V in, find the output voltage.`,R`11.5 V`,[R`$V_2 = V_1N_2/N_1 = 230(25/500) = 11.5$ V`]),
S(R`An ideal transformer steps 120 V up to 6000 V. The secondary supplies 0.050 A. Find the primary current.`,R`2.5 A`,[R`$V_1I_1 = V_2I_2$: $I_1 = 6000(0.050)/120 = 2.5$ A`]),
L(R`A doorbell transformer gives 12 V from 230 V mains and drives a 6.0 Ω bell. Find the turns ratio, the secondary current, the primary current and the effective resistance seen by the mains.`,R`19.2 : 1; 2.0 A; 0.104 A; 2.2 kΩ`,[R`$N_1/N_2 = 230/12 = 19.2$.`,R`$I_2 = 12/6.0 = 2.0$ A; $I_1 = I_2(12/230) = 0.104$ A.`,R`$R_{eff} = R(N_1/N_2)^2 = 6.0(367) = 2.2$ kΩ.`])]);
})();
