/* Physicstos · Chapters 24–25: numerical problems; short questions turned into option-based practice questions. Original. ε₀ = 8.854 × 10⁻¹² F/m. */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 24 conversions ---------- */
M(24,1,[[0,["Yes, it doubles","No; Q doubles and C = Q/V stays the same","Yes, it halves","Only for electrolytic capacitors"],1],[1,["Smaller plates, farther apart","Bigger plates, closer together, or a dielectric","Higher voltage","Thicker wires"],1],[2,["+Q","Zero","2Q","−Q"],1]]);
M(24,2,[[0,["They have equal capacitance","The connected inner plates form an isolated conductor with zero total charge","The voltage is equal","It is a coincidence"],1],[1,["Larger than the largest","Smaller than the smallest","Equal to the average","Equal to the sum"],1]]);
M(24,3,[[0,["In the wires","In the electric field between the plates","In the battery","In the plates' atoms only"],1],[1,["Half the charge leaks away","The voltage grew from 0 to V while charging","Energy is lost as heat","It is a definition"],1],[2,["3 times","9 times","6 times","Unchanged"],1]]);
M(24,4,[[0,["It conducts charge","Polarised molecules weaken the field, lowering V for the same Q","It adds charge","It increases plate area"],1],[1,["It makes the capacitor heavier and more colourful","Keeps plates very close and withstands stronger fields","It lowers capacitance","It removes stored energy"],1],[2,["Melting of the plates","The insulator suddenly conducts under a strong field","Charge leaking slowly","Loss of polarisation with heat"],1]]);

/* ---------- Chapter 24 numericals ---------- */
N(24,1,[
S(R`A capacitor stores 36 μC at 12 V. Find its capacitance.`,R`3.0 μF`,[R`$C = Q/V = 36\times10^{-6}/12 = 3.0\times10^{-6}$ F`]),
S(R`Find the capacitance of square plates 10 cm on a side, 1.0 mm apart, in air.`,R`88.5 pF`,[R`$C = \epsilon_0A/d = 8.854\times10^{-12}(0.010)/0.0010 = 8.85\times10^{-11}$ F`]),
S(R`What plate area gives 1.0 F with a 1.0 mm air gap?`,R`1.13 × 10⁸ m²`,[R`$A = Cd/\epsilon_0 = 1.0(0.0010)/8.854\times10^{-12} = 1.13\times10^8$ m² (about 11 km × 11 km!)`]),
S(R`A 2.0 μF capacitor is connected to 9.0 V. Find the charge on each plate.`,R`±18 μC`,[R`$Q = CV = 2.0\times10^{-6}(9.0) = 1.8\times10^{-5}$ C`]),
L(R`A spherical capacitor has inner radius 5.0 cm and outer radius 7.0 cm. Find its capacitance and the charge at 500 V.`,R`19.5 pF; 9.7 nC`,[R`$C = 4\pi\epsilon_0\dfrac{r_ar_b}{r_b - r_a} = \dfrac{1}{8.99\times10^9}\cdot\dfrac{0.050(0.070)}{0.020}$.`,R`$C = 1.112\times10^{-10}(0.175) = 1.95\times10^{-11}$ F.`,R`$Q = CV = 1.95\times10^{-11}(500) = 9.7\times10^{-9}$ C.`])]);
N(24,2,[
S(R`Find the equivalent of 3.0 μF and 6.0 μF in series and in parallel.`,R`2.0 μF and 9.0 μF`,[R`Series: $1/C = 1/3 + 1/6 = 1/2$, $C = 2.0$ μF`,R`Parallel: $C = 3 + 6 = 9.0$ μF`]),
S(R`Three 12 μF capacitors are in series. Find C_eq.`,R`4.0 μF`,[R`$C = 12/3 = 4.0$ μF`]),
L(R`A 4.0 μF and a 12 μF capacitor in series are connected to 24 V. Find the charge on each and the voltage across each.`,R`72 μC each; 18 V and 6 V`,[R`$C_{eq} = (4\cdot12)/(16) = 3.0$ μF.`,R`$Q = C_{eq}V = 3.0(24) = 72$ μC on each.`,R`$V_1 = 72/4 = 18$ V; $V_2 = 72/12 = 6$ V; total 24 V ✓`]),
L(R`C₁ = 2.0 μF is in parallel with C₂ = 4.0 μF, and that pair is in series with C₃ = 3.0 μF across 18 V. Find the charge on each capacitor.`,R`Q₃ = 36 μC; Q₁ = 12 μC; Q₂ = 24 μC`,[R`Parallel pair: $6.0$ μF. In series with 3.0 μF: $C_{eq} = 18/9 = 2.0$ μF.`,R`$Q_{tot} = 2.0(18) = 36$ μC, which is the charge on C₃ and on the pair.`,R`$V_{pair} = 36/6 = 6.0$ V, so $Q_1 = 2(6) = 12$ μC and $Q_2 = 4(6) = 24$ μC.`])]);
N(24,3,[
S(R`Find the energy stored in a 10 μF capacitor at 100 V.`,R`0.050 J`,[R`$U = \tfrac12CV^2 = 0.5(10^{-5})(10^4) = 0.050$ J`]),
S(R`A camera flash stores 4.0 J in a 200 μF capacitor. Find the voltage.`,R`200 V`,[R`$V = \sqrt{2U/C} = \sqrt{8.0/2\times10^{-4}} = 200$ V`]),
S(R`Find the energy density in a field of 3.0 × 10⁶ V/m (air breakdown).`,R`39.8 J/m³`,[R`$u = \tfrac12\epsilon_0E^2 = 0.5(8.854\times10^{-12})(9\times10^{12}) = 39.8$ J/m³`]),
L(R`A defibrillator delivers 360 J from a 150 μF capacitor in 5.0 ms. Find the voltage it was charged to and the average power delivered.`,R`2.19 kV; 72 kW`,[R`$V = \sqrt{2U/C} = \sqrt{720/1.5\times10^{-4}} = 2191$ V.`,R`$P = U/t = 360/0.0050 = 7.2\times10^4$ W.`]),
L(R`A 4.0 μF capacitor charged to 100 V is connected to an uncharged 4.0 μF capacitor. Find the final voltage and the energy before and after. Where did the energy go?`,R`50 V; 20 mJ before, 10 mJ after`,[R`Charge $Q = 400$ μC is shared between 8.0 μF: $V = 50$ V.`,R`Before: $\tfrac12(4\times10^{-6})(100^2) = 0.020$ J. After: $\tfrac12(8\times10^{-6})(50^2) = 0.010$ J.`,R`Half the energy is lost as heat in the wires and as electromagnetic radiation during the rush of charge.`])]);
N(24,4,[
S(R`A 5.0 nF air capacitor is filled with mica (K = 5.4). Find its new capacitance.`,R`27 nF`,[R`$C = KC_0 = 5.4(5.0) = 27$ nF`]),
S(R`A capacitor at fixed charge has 120 V across it. Inserting a dielectric drops this to 40 V. Find K.`,R`3.0`,[R`At fixed Q, $V = V_0/K$: $K = 120/40 = 3.0$`]),
L(R`A parallel-plate capacitor with plates of area 0.020 m² and separation 0.50 mm is filled with a dielectric of K = 3.5 and dielectric strength 1.6 × 10⁷ V/m. Find its capacitance and the maximum voltage and charge it can hold.`,R`1.24 nF; 8.0 kV; 9.9 μC`,[R`$C = K\epsilon_0A/d = 3.5(8.854\times10^{-12})(0.020)/5\times10^{-4} = 1.24\times10^{-9}$ F.`,R`$V_{max} = E_{max}d = 1.6\times10^7(5\times10^{-4}) = 8000$ V.`,R`$Q_{max} = CV = 1.24\times10^{-9}(8000) = 9.9\times10^{-6}$ C.`])]);

/* ---------- Chapter 25 conversions ---------- */
M(25,1,[[0,["Electrons move at light speed","The field travels along the wire almost at light speed, moving all electrons at once","The bulb stores charge","Current is not made of electrons"],1],[1,["Same direction","Opposite","At right angles","Randomly"],1],[2,["Current per unit length","Current per unit cross-sectional area","Charge per unit volume","Voltage per metre"],1]]);
M(25,2,[[0,["Electrons slow down when cold","Atoms vibrate more and scatter electrons more often","The metal expands","More electrons are freed"],1],[1,["A very good insulator","A material whose resistivity drops to zero below a critical temperature","A magnet","A semiconductor at room temperature"],1]]);
M(25,3,[[0,["It conducts very well","Its resistance stays constant, so I ∝ V","It is made of copper","It gets hot"],1],[1,["It is too thin","It heats up and its resistance rises","It is made of glass","It is not a metal"],1],[2,["To be stronger","Larger cross-section means lower resistance and less heat loss","To carry more voltage","For insulation"],1]]);
M(25,4,[[0,["It is too small to measure","It is energy per unit charge, not a force in newtons","It only acts on electrons","It is a magnetic effect"],1],[1,["The battery is cold","Some emf drives current through the internal resistance: V = ℰ − Ir","The emf drops to zero","The wires get longer"],1],[2,["Zero","The emf ℰ","ℰ − Ir with large r","Twice the emf"],1]]);
M(25,5,[[0,["I²R works for any device; VI only for resistors","P = VI for any device; I²R and V²/R only for resistors","All three work for any device","None of them apply to batteries"],1],[1,["High voltage travels faster","Higher V means smaller I, so I²R losses are smaller","It is safer","Cables are cheaper at high voltage only"],1],[2,["Power","Energy (3.6 × 10⁶ J)","Charge","Current"],1]]);

/* ---------- Chapter 25 numericals ---------- */
N(25,1,[
S(R`A current of 2.5 A flows for 4.0 min. How much charge passes?`,R`600 C`,[R`$Q = It = 2.5(240) = 600$ C`]),
S(R`How many electrons per second pass a point carrying 1.0 mA?`,R`6.24 × 10¹⁵`,[R`$n = I/e = 10^{-3}/1.602\times10^{-19} = 6.24\times10^{15}$ s⁻¹`]),
L(R`A copper wire (n = 8.5 × 10²⁸ m⁻³) of diameter 1.6 mm carries 3.0 A. Find the current density and the drift speed. How long does an electron take to drift 1.0 m?`,R`1.49 × 10⁶ A/m²; 0.110 mm/s; 2.5 h`,[R`$A = \pi(0.8\times10^{-3})^2 = 2.01\times10^{-6}$ m²; $J = 3.0/A = 1.49\times10^6$ A/m².`,R`$v_d = J/(ne) = 1.49\times10^6/(8.5\times10^{28}\times1.602\times10^{-19}) = 1.10\times10^{-4}$ m/s.`,R`$t = 1.0/1.10\times10^{-4} = 9100$ s ≈ 2.5 h: very slow!`])]);
N(25,2,[
S(R`Find the resistance of 50 m of copper wire (ρ = 1.72 × 10⁻⁸ Ω·m) of area 1.0 mm².`,R`0.86 Ω`,[R`$R = \rho L/A = 1.72\times10^{-8}(50)/10^{-6} = 0.86$ Ω`]),
S(R`A tungsten filament has 20 Ω at 20 °C (α = 4.5 × 10⁻³ K⁻¹). Estimate its resistance at 2020 °C.`,R`200 Ω`,[R`$R = R_0[1 + \alpha\Delta T] = 20[1 + 4.5\times10^{-3}(2000)] = 20(10) = 200$ Ω (linear estimate)`]),
L(R`A wire is stretched to twice its length, keeping its volume constant. By what factor does its resistance change?`,R`4`,[R`Length ×2, so the area halves (volume fixed).`,R`$R = \rho L/A$: ×2 from length and ×2 from area, so ×4.`])]);
N(25,3,[
S(R`A 12 V battery drives 0.50 A through a resistor. Find R.`,R`24 Ω`,[R`$R = V/I = 12/0.50 = 24$ Ω`]),
S(R`What current flows through a 1.5 kΩ resistor with 6.0 V across it?`,R`4.0 mA`,[R`$I = V/R = 6.0/1500 = 4.0$ mA`]),
S(R`A 1.0 m wire of resistance 0.20 Ω carries 5.0 A. Find the field inside it.`,R`1.0 V/m`,[R`$V = IR = 1.0$ V; $E = V/L = 1.0$ V/m`])]);
N(25,4,[
S(R`A battery with ℰ = 9.0 V and r = 0.50 Ω drives a 4.0 Ω load. Find the current and the terminal voltage.`,R`2.0 A; 8.0 V`,[R`$I = \mathcal E/(R + r) = 9.0/4.5 = 2.0$ A`,R`$V = \mathcal E - Ir = 9.0 - 1.0 = 8.0$ V`]),
S(R`A car battery (12.6 V) drops to 10.2 V while the starter draws 120 A. Find its internal resistance.`,R`0.020 Ω`,[R`$r = (\mathcal E - V)/I = 2.4/120 = 0.020$ Ω`]),
L(R`A battery reads 1.58 V with no load and 1.40 V when a 2.5 Ω resistor is connected. Find its emf, internal resistance and short-circuit current.`,R`1.58 V; 0.32 Ω; 4.9 A`,[R`No load: ℰ = 1.58 V.`,R`With load: $I = 1.40/2.5 = 0.56$ A; $r = (1.58 - 1.40)/0.56 = 0.32$ Ω.`,R`Short circuit: $I = \mathcal E/r = 1.58/0.32 = 4.9$ A.`])]);
N(25,5,[
S(R`Find the power of a 230 V kettle drawing 9.0 A, and its resistance.`,R`2.07 kW; 25.6 Ω`,[R`$P = VI = 230(9.0) = 2070$ W`,R`$R = V/I = 25.6$ Ω`]),
S(R`A 60 W bulb runs 5.0 h a day for 30 days at 0.15 dollars per kWh. Find the cost.`,R`1.35 dollars`,[R`Energy $= 0.060(5.0)(30) = 9.0$ kWh`,R`Cost $= 9.0(0.15) = 1.35$ dollars`]),
S(R`A 100 Ω resistor is rated 0.25 W. Find the maximum safe current and voltage.`,R`50 mA; 5.0 V`,[R`$I = \sqrt{P/R} = \sqrt{0.0025} = 0.050$ A`,R`$V = IR = 5.0$ V`]),
L(R`A battery (ℰ = 12 V, r = 2.0 Ω) is connected to a load R. Find the power delivered when R = 1.0, 2.0 and 4.0 Ω. Which gives the most?`,R`16 W, 18 W, 16 W; R = r gives the maximum`,[R`$P = \mathcal E^2R/(R+r)^2$.`,R`R = 1.0: $144/9 = 16$ W. R = 2.0: $288/16 = 18$ W. R = 4.0: $576/36 = 16$ W.`,R`Maximum power transfer occurs when the load matches the internal resistance.`]),
L(R`A town needs 10 MW delivered through cables of total resistance 5.0 Ω. Compare the power lost if it is sent at 20 kV and at 400 kV.`,R`1.25 MW vs 3.1 kW`,[R`At 20 kV: $I = 10^7/2\times10^4 = 500$ A; loss $I^2R = 2.5\times10^5(5.0) = 1.25$ MW (12.5%).`,R`At 400 kV: $I = 25$ A; loss $= 625(5.0) = 3125$ W.`,R`Raising the voltage 20 times cuts the loss 400 times.`])]);
})();
