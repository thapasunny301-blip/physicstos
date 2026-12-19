/* Physicstos · Chapters 26–27: numerical problems; short questions turned into option-based practice questions. Original. e = 1.602 × 10⁻¹⁹ C, mₑ = 9.11 × 10⁻³¹ kg, m_p = 1.673 × 10⁻²⁷ kg. */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 26 conversions ---------- */
M(26,1,[[0,["The smallest resistance","The largest resistance","They are all equal","The one nearest the battery"],1],[1,["The largest resistance","The smallest resistance","They are all equal","The one farthest from the battery"],1],[2,["To save wire","So each device gets full voltage and switches independently","To lower the total current","Because series is illegal"],1]]);
M(26,2,[[0,["Energy; charge","Charge; energy","Momentum; charge","Energy; momentum"],1],[1,["You made an arithmetic error","The real current flows opposite to your guess","The battery is flat","The resistor is negative"],1],[2,["+ℰ","−ℰ","0","−IR"],1]]);
M(26,3,[[0,["To save power","It is in series, so it must not reduce the current it measures","To make it sensitive to voltage","To protect the battery"],1],[1,["To measure current","It is in parallel and must draw almost no current","To increase its range only","It is cheaper"],1],[2,["Nothing happens","A near short circuit: a huge current that may blow its fuse","It reads the emf","It reads zero"],1]]);
M(26,4,[[0,["The final charge","How quickly the capacitor charges or discharges","The maximum current","The battery's emf"],1],[1,["Like an open switch","Like a plain wire","Like a large resistor","Like a battery"],1],[2,["Like a plain wire","Like a break in the circuit","Like a resistor R","Like a short circuit"],1]]);
M(26,5,[[0,["To save copper","So when it blows, the appliance is cut off from the live wire","To reduce voltage","To measure current"],1],[1,["It insulates the case","Fault current flows to ground, blowing the fuse","It lowers the voltage","It stores charge"],1],[2,["Overvoltage","A difference between live and neutral currents, meaning leakage","High temperature","Low battery"],1]]);

/* ---------- Chapter 26 numericals ---------- */
N(26,1,[
S(R`Find the equivalent of 4.0 Ω, 6.0 Ω and 12 Ω in series and in parallel.`,R`22 Ω and 2.0 Ω`,[R`Series: $4 + 6 + 12 = 22$ Ω`,R`Parallel: $1/R = 1/4 + 1/6 + 1/12 = 6/12$, $R = 2.0$ Ω`]),
S(R`Two 100 Ω resistors in parallel are in series with a 50 Ω resistor. Find R_eq.`,R`100 Ω`,[R`Parallel pair: 50 Ω; plus 50 Ω = 100 Ω`]),
L(R`A 12 V battery (no internal resistance) drives 3.0 Ω in series with a parallel pair of 6.0 Ω and 3.0 Ω. Find the current through each resistor.`,R`2.4 A; 0.8 A; 1.6 A`,[R`Parallel pair: $(6\cdot3)/9 = 2.0$ Ω; total $5.0$ Ω.`,R`$I = 12/5.0 = 2.4$ A through the 3.0 Ω series resistor.`,R`Voltage across the pair: $2.4(2.0) = 4.8$ V; $I_6 = 0.80$ A, $I_3 = 1.6$ A.`]),
L(R`Three identical 60 W, 120 V bulbs. Compare the total power when all three are in parallel across 120 V and when they are in series across 120 V (assume constant resistance).`,R`180 W vs 20 W`,[R`Each bulb: $R = V^2/P = 14400/60 = 240$ Ω.`,R`Parallel: each gets 120 V: $3(60) = 180$ W.`,R`Series: $R = 720$ Ω, $P = 120^2/720 = 20$ W: the bulbs glow dimly.`])]);
N(26,2,[
L(R`Two batteries (ℰ₁ = 12 V, ℰ₂ = 6.0 V) and three resistors form a two-loop circuit: ℰ₁ in series with R₁ = 2.0 Ω on the left branch, ℰ₂ in series with R₂ = 4.0 Ω on the right branch, and R₃ = 6.0 Ω in the middle branch. Both batteries push current upward toward the top junction. Find the three currents.`,R`I₁ = 1.91 A, I₂ = −0.545 A, I₃ = 1.36 A`,[R`Junction (top): $I_1 + I_2 = I_3$ (all taken as flowing into the top junction from the battery branches, and down through R₃).`,R`Left loop: $12 - 2I_1 - 6I_3 = 0$.`,R`Right loop: $6 - 4I_2 - 6I_3 = 0$.`,R`Substitute $I_3 = I_1 + I_2$: $12 = 8I_1 + 6I_2$ and $6 = 6I_1 + 10I_2$.`,R`From the first, $I_1 = (12 - 6I_2)/8$; substituting, $9 + 5.5I_2 = 6$, so $I_2 = -0.545$ A (it actually flows down through ℰ₂).`,R`Then $I_1 = 1.91$ A and $I_3 = I_1 + I_2 = 1.36$ A. Check the left loop: $12 - 3.82 - 8.18 = 0$ ✓`]),
S(R`Currents of 3.0 A and 1.5 A enter a junction, and 2.0 A leaves along one wire. Find the current in the remaining wire.`,R`2.5 A leaving`,[R`$\sum I_{in} = \sum I_{out}$: $4.5 = 2.0 + I$, $I = 2.5$ A`]),
L(R`A 9.0 V battery with r = 1.0 Ω charges a 6.0 V battery with r = 0.50 Ω through a 1.5 Ω resistor. Find the current and the power going into chemical energy in the 6.0 V battery.`,R`1.0 A; 6.0 W`,[R`Loop: $9.0 - 6.0 = I(1.0 + 0.50 + 1.5)$, so $I = 3.0/3.0 = 1.0$ A.`,R`Chemical power stored: $\mathcal E_2I = 6.0$ W (plus $I^2r_2 = 0.5$ W heat inside it).`])]);
N(26,3,[
S(R`A galvanometer (25 Ω, full scale 1.0 mA) is made into a 5.0 A ammeter. Find the shunt resistance.`,R`5.0 mΩ`,[R`Shunt carries $5.0 - 0.001 = 4.999$ A at the same voltage $0.001(25) = 0.025$ V`,R`$R_{sh} = 0.025/4.999 = 5.0\times10^{-3}$ Ω`]),
S(R`The same galvanometer is made into a 10 V voltmeter. What series resistance is needed?`,R`9975 Ω`,[R`$R_{tot} = 10/0.001 = 10{,}000$ Ω`,R`$R_s = 10{,}000 - 25 = 9975$ Ω`])]);
N(26,4,[
S(R`Find the time constant of a 2.0 MΩ resistor and a 5.0 μF capacitor.`,R`10 s`,[R`$\tau = RC = 2.0\times10^6(5.0\times10^{-6}) = 10$ s`]),
S(R`A capacitor charges through R. What fraction of its final charge does it have after 2RC?`,R`86.5%`,[R`$q/Q_f = 1 - e^{-2} = 0.865$`]),
S(R`How many time constants until a discharging capacitor keeps only 1% of its charge?`,R`4.6`,[R`$e^{-t/RC} = 0.01$, $t = RC\ln100 = 4.6RC$`]),
L(R`A 10 μF capacitor is charged through a 100 kΩ resistor by a 12 V battery. Find (a) the initial current, (b) the time constant, (c) the charge and current at t = 1.0 s, (d) the final charge.`,R`(a) 0.12 mA (b) 1.0 s (c) 75.9 μC, 44 μA (d) 120 μC`,[R`(a) $I_0 = \mathcal E/R = 12/10^5 = 1.2\times10^{-4}$ A.`,R`(b) $\tau = RC = 10^5(10^{-5}) = 1.0$ s.`,R`(c) $q = C\mathcal E(1 - e^{-1}) = 120(0.632) = 75.9$ μC; $i = I_0e^{-1} = 44$ μA.`,R`(d) $Q_f = C\mathcal E = 120$ μC.`]),
L(R`A camera flash capacitor of 300 μF at 300 V discharges through a 4.0 Ω lamp. Find the initial current, the time constant, and the energy released in the first 1.2 ms.`,R`75 A; 1.2 ms; 11.7 J`,[R`$I_0 = 300/4.0 = 75$ A; $\tau = 4.0(3\times10^{-4}) = 1.2$ ms.`,R`Energy stored initially $= \tfrac12(3\times10^{-4})(9\times10^4) = 13.5$ J.`,R`After one τ the charge is $e^{-1}$ of the initial, so the energy is $e^{-2} = 0.135$ of it: 1.83 J remain.`,R`Released: $13.5 - 1.83 = 11.7$ J.`])]);
N(26,5,[
S(R`A 2.2 kW kettle, a 1.5 kW heater and a 0.8 kW toaster share one 230 V circuit with a 16 A fuse. Will the fuse blow?`,R`Yes: 19.6 A`,[R`Total $P = 4.5$ kW; $I = 4500/230 = 19.6$ A > 16 A`]),
S(R`What fuse rating suits a 1.2 kW, 230 V iron?`,R`a 6 A or 10 A fuse (it draws 5.2 A)`,[R`$I = 1200/230 = 5.2$ A, so choose the next standard rating above it`])]);

/* ---------- Chapter 27 conversions ---------- */
M(27,1,[[0,["One north and one south piece","Two smaller magnets, each with N and S poles","The magnetism disappears","Two north poles"],1],[1,["Iron atoms are charged","Electron spin and orbital motion act like tiny current loops","Gravity","Static electricity"],1],[2,["A magnetic north pole","A magnetic south pole","Neither","Both"],1]]);
M(27,2,[[0,["When it moves perpendicular to B","When it moves parallel to B or is at rest","Always","Only for electrons"],1],[1,["The force is too weak","The force is always perpendicular to v, so it does no work","Speed is fixed by quantum rules","The field is uniform"],1],[2,["Magnetic charges cancel","Field lines always form closed loops; there are no monopoles","B is zero inside surfaces","It is an approximation"],1]]);
M(27,3,[[0,["The particle is attracted to the centre by gravity","The force is constant in size and always perpendicular to v","The field rotates","The particle has spin"],1],[1,["It depends on the speed","It does not depend on the particle's speed","It is always 60 Hz","It equals the speed of light"],1],[2,["Lightning in the upper atmosphere","Solar particles spiral along field lines to the poles and excite air","Reflections of moonlight","Volcanic ash"],1]]);
M(27,4,[[0,["When it is perpendicular to the field","When it is parallel to the field","Always","Never"],1],[1,["It heats the air","A coil in a magnet's field feels a changing force that moves the cone","It uses static charge","It uses a dielectric"],1]]);
M(27,5,[[0,["The field is zero there","Forces on opposite sides are equal and opposite","The current is zero","Loops are neutral"],1],[1,["It stores charge","It reverses the current every half turn so torque keeps the same sense","It increases voltage","It brakes the motor"],1],[2,["With μ perpendicular to B","With μ pointing along B","With μ opposite to B","Any orientation"],1]]);
M(27,6,[[0,["The size of the current","Whether the charge carriers are positive or negative","The temperature","The magnetic flux"],1],[1,["They are cheaper","Fewer carriers give a much larger Hall voltage","Metals are not conductors","Metals are magnetic"],1]]);

/* ---------- Chapter 27 numericals ---------- */
N(27,2,[
S(R`A proton moves at 3.0 × 10⁶ m/s perpendicular to a 0.50 T field. Find the force on it.`,R`2.4 × 10⁻¹³ N`,[R`$F = qvB = 1.602\times10^{-19}(3.0\times10^6)(0.50) = 2.4\times10^{-13}$ N`]),
S(R`An electron moves at 2.0 × 10⁶ m/s at 30° to a 0.20 T field. Find the force.`,R`3.2 × 10⁻¹⁴ N`,[R`$F = |q|vB\sin\varphi = 1.602\times10^{-19}(2.0\times10^6)(0.20)(0.5) = 3.2\times10^{-14}$ N`]),
S(R`A 0.40 T field passes through a 0.050 m² loop at 60° to its normal. Find the flux.`,R`0.010 Wb`,[R`$\Phi = BA\cos\varphi = 0.40(0.050)(0.5) = 0.010$ Wb`])]);
N(27,3,[
S(R`Find the radius of an electron's orbit at 1.0 × 10⁷ m/s in a 0.010 T field.`,R`5.7 mm`,[R`$r = mv/|q|B = 9.11\times10^{-31}(10^7)/(1.602\times10^{-19}\times0.010) = 5.7\times10^{-3}$ m`]),
S(R`Find the cyclotron frequency of a proton in a 1.5 T field.`,R`22.9 MHz`,[R`$f = qB/2\pi m = 1.602\times10^{-19}(1.5)/(2\pi\times1.673\times10^{-27}) = 2.29\times10^7$ Hz`]),
S(R`In a velocity selector E = 2.0 × 10⁵ V/m and B = 0.40 T. Which speed passes undeflected?`,R`5.0 × 10⁵ m/s`,[R`$v = E/B = 2.0\times10^5/0.40 = 5.0\times10^5$ m/s`]),
L(R`In a mass spectrometer, singly charged ions leave a velocity selector at 4.0 × 10⁵ m/s and enter a 0.50 T field. Carbon-12 (1.993 × 10⁻²⁶ kg) and carbon-14 (2.325 × 10⁻²⁶ kg) ions make half circles. How far apart do they land?`,R`3.3 cm`,[R`$r = mv/qB$; $v/qB = 4.0\times10^5/(1.602\times10^{-19}\times0.50) = 4.99\times10^{24}$.`,R`$r_{12} = 0.0995$ m; $r_{14} = 0.116$ m.`,R`They land at diameters $2r$: separation $= 2(0.116 - 0.0995) = 0.033$ m.`]),
L(R`A cyclotron of radius 0.50 m in a 1.2 T field accelerates protons. Find the final speed and kinetic energy in MeV.`,R`5.75 × 10⁷ m/s; 17.2 MeV`,[R`$v = qBR/m = 1.602\times10^{-19}(1.2)(0.50)/1.673\times10^{-27} = 5.75\times10^7$ m/s.`,R`$K = \tfrac12mv^2 = 0.5(1.673\times10^{-27})(3.30\times10^{15}) = 2.76\times10^{-12}$ J.`,R`$K = 2.76\times10^{-12}/1.602\times10^{-13} = 17.2$ MeV (about 19% of c, so non-relativistic is acceptable).`])]);
N(27,4,[
S(R`A 0.20 m wire carries 5.0 A perpendicular to a 0.80 T field. Find the force.`,R`0.80 N`,[R`$F = ILB = 5.0(0.20)(0.80) = 0.80$ N`]),
L(R`A horizontal copper rod of mass 50 g and length 0.25 m is to float in a horizontal field of 0.40 T perpendicular to it. What current is needed, and in which direction relative to B?`,R`4.9 A`,[R`$ILB = mg$: $I = 0.050(9.80)/(0.25\times0.40) = 4.9$ A.`,R`Direction so that $\vec L\times\vec B$ points upward (right-hand rule).`])]);
N(27,5,[
S(R`A 100-turn coil of area 4.0 cm² carries 0.50 A. Find its magnetic moment.`,R`0.020 A·m²`,[R`$\mu = NIA = 100(0.50)(4.0\times10^{-4}) = 0.020$ A·m²`]),
S(R`That coil sits in a 0.30 T field with its normal at 90° to B. Find the torque.`,R`6.0 × 10⁻³ N·m`,[R`$\tau = \mu B\sin\varphi = 0.020(0.30)(1) = 6.0\times10^{-3}$ N·m`]),
L(R`How much work is needed to turn the coil above from φ = 0 to φ = 180°?`,R`0.012 J`,[R`$U = -\mu B\cos\varphi$: from $-0.0060$ to $+0.0060$ J.`,R`$W = \Delta U = 0.012$ J.`])]);
N(27,6,[
S(R`A copper strip 0.10 mm thick carries 10 A in a 1.5 T field (n = 8.5 × 10²⁸ m⁻³). Find the Hall voltage.`,R`11 μV`,[R`$V_H = IB/(n|q|t) = 10(1.5)/(8.5\times10^{28}\times1.602\times10^{-19}\times10^{-4})$`,R`$V_H = 1.1\times10^{-5}$ V`]),
L(R`A semiconductor Hall probe 0.50 mm thick carries 2.0 mA and shows 15 mV in a 0.10 T field. Find the carrier density.`,R`1.7 × 10²⁰ m⁻³`,[R`$n = IB/(|q|tV_H) = 0.0020(0.10)/(1.602\times10^{-19}\times5\times10^{-4}\times0.015)$.`,R`$n = 2.0\times10^{-4}/1.20\times10^{-24} = 1.7\times10^{20}$ m⁻³: about 10⁹ times fewer than in copper.`])]);
N(27,1,[
S(R`A compass needle has magnetic moment 0.050 A·m² in Earth's horizontal field of 2.0 × 10⁻⁵ T. Find the largest torque on it.`,R`1.0 × 10⁻⁶ N·m`,[R`$\tau_{max} = \mu B = 0.050(2.0\times10^{-5}) = 1.0\times10^{-6}$ N·m`])]);
})();
