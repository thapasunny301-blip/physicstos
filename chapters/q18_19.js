/* Physicstos · Chapters 18–19: numerical problems; short questions turned into option-based practice questions. Original. R = 8.314 J/(mol·K), k = 1.381 × 10⁻²³ J/K, N_A = 6.022 × 10²³. */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 18 conversions ---------- */
M(18,1,[[0,["A law of motion","A relation linking p, V, T and n of a material","A list of phases","A unit conversion"],1],[1,["They are the same","Absolute = gauge + atmospheric pressure","Gauge = absolute + atmospheric","Gauge is always larger"],1]]);
M(18,2,[[0,["It is a convention only","p and V are proportional to T measured from absolute zero","Celsius is less accurate","Kelvin is larger"],1],[1,["At high density","At low pressure and high temperature","Near condensation","Only for helium at 4 K"],1],[2,["a: molecule volume; b: attraction","a: attraction between molecules; b: volume of the molecules","Both are temperature corrections","a and b are just fitting numbers with no meaning"],1]]);
M(18,3,[[0,["Gravity pulls it down","Molecules bouncing off the walls transfer momentum","The walls attract the gas","Molecules are charged"],1],[1,["Their speed","Their average translational kinetic energy","Their mass","Their momentum"],1],[2,["Gas molecules are 3 times lighter","Only the x-part of motion pushes on a wall facing x; on average it is one third","It comes from 3 walls","It is a correction factor"],1]]);
M(18,4,[[0,["Energy is shared equally among molecules","Each degree of freedom holds on average ½kT","Heat capacity is constant","All gases have the same C_V"],1],[1,["Nitrogen is heavier","N₂ can also rotate, giving more degrees of freedom","Helium is a liquid","Nitrogen vibrates at room temperature"],1],[2,["Gases have C_V = 3R/2","Most solid elements have molar heat capacity ≈ 3R","Metals conduct heat","Heat capacity rises with T²"],1]]);
M(18,5,[[0,["Some molecules are heavier","Random collisions keep exchanging energy","The walls are uneven","Gravity speeds some up"],1],[1,["It froze out","Light, fast H₂ molecules in the fast tail escaped to space","It reacted with rocks only","The Sun blew it away in one day"],1],[2,["v_rms < v_av < v_mp","v_mp < v_av < v_rms","v_av < v_mp < v_rms","They are all equal"],1]]);
M(18,6,[[0,["The boiling point at 1 atm","The single p and T where solid, liquid and gas coexist","The highest temperature of a liquid","Where water is densest"],1],[1,["The substance freezes","Liquid and gas become indistinguishable","Pressure becomes zero","The gas ionises"],1],[2,["It adds steam to food","Higher pressure raises the boiling point above 100 °C","It reduces the pressure","It uses microwaves"],1]]);

/* ---------- Chapter 18 numericals ---------- */
N(18,1,[
S(R`A tyre gauge reads 220 kPa. Atmospheric pressure is 101 kPa. Find the absolute pressure.`,R`321 kPa`,[R`$p_{abs} = p_{gauge} + p_{atm} = 220 + 101 = 321$ kPa`])]);
N(18,2,[
S(R`How many moles of gas fill 1.00 m³ at 101 kPa and 300 K?`,R`40.5 mol`,[R`$n = pV/RT = 1.01\times10^5(1.00)/(8.314\times300) = 40.5$ mol`]),
S(R`Find the volume of 1.00 mol of ideal gas at STP (273 K, 1.013 × 10⁵ Pa).`,R`22.4 L`,[R`$V = nRT/p = 8.314(273.15)/1.013\times10^5 = 0.0224$ m³`]),
S(R`A sealed can at 20 °C and 1.0 atm is heated to 300 °C. Find the new pressure.`,R`1.96 atm`,[R`At constant volume, $p \propto T$: $p_2 = 1.0(573/293) = 1.96$ atm`]),
S(R`A balloon of 2.0 L at 300 K is cooled to 77 K at constant pressure. Find its new volume.`,R`0.51 L`,[R`$V_2 = V_1T_2/T_1 = 2.0(77/300) = 0.51$ L`]),
S(R`Find the density of air (M = 0.0290 kg/mol) at 101 kPa and 293 K.`,R`1.20 kg/m³`,[R`$\rho = pM/RT = 1.01\times10^5(0.0290)/(8.314\times293) = 1.20$ kg/m³`]),
S(R`How many molecules are in 1.00 cm³ of gas at STP?`,R`2.69 × 10¹⁹`,[R`$N = pV/kT = 1.013\times10^5(10^{-6})/(1.381\times10^{-23}\times273)$`,R`$N = 2.69\times10^{19}$`]),
L(R`A diver's tank holds 12.0 L of air at 200 atm (gauge) and 20 °C. (a) How many moles does it hold? (b) What volume would this air fill at 1.00 atm and 20 °C? (c) At 20 m depth the pressure is 3.0 atm; how many litres per minute can she breathe if the air lasts 60 min?`,R`(a) 100 mol (b) 2.41 m³ (c) 13.4 L/min`,[R`Absolute pressure $= 201$ atm $= 2.04\times10^7$ Pa; $n = pV/RT = 2.04\times10^7(0.0120)/(8.314\times293) = 100.4$ mol.`,R`At 1.00 atm: $V = 201(12.0)$ L $= 2412$ L $= 2.41$ m³ (Boyle's law, same T).`,R`At 3.0 atm: $V = 2412/3.0 = 804$ L, over 60 min: 13.4 L/min.`])]);
N(18,3,[
S(R`Find the average translational kinetic energy of a gas molecule at 300 K.`,R`6.21 × 10⁻²¹ J`,[R`$\tfrac32kT = 1.5(1.381\times10^{-23})(300) = 6.21\times10^{-21}$ J`]),
S(R`Find the rms speed of nitrogen molecules (M = 0.0280 kg/mol) at 300 K.`,R`517 m/s`,[R`$v_{rms} = \sqrt{3RT/M} = \sqrt{3(8.314)(300)/0.0280} = 517$ m/s`]),
S(R`At what temperature is the rms speed of helium (M = 0.00400 kg/mol) equal to 1000 m/s?`,R`160 K`,[R`$T = Mv^2/3R = 0.00400(10^6)/(3\times8.314) = 160$ K`]),
S(R`By what factor must the absolute temperature rise to double the rms speed?`,R`4`,[R`$v_{rms} \propto \sqrt T$, so $T$ must be ×4`]),
L(R`Find the total translational kinetic energy of the air in a 4.0 m × 5.0 m × 2.5 m room at 1.01 × 10⁵ Pa. Why doesn't it depend on temperature?`,R`7.6 MJ`,[R`$K_{tot} = \tfrac32nRT = \tfrac32pV$.`,R`$V = 50$ m³: $K = 1.5(1.01\times10^5)(50) = 7.6\times10^6$ J.`,R`At fixed pressure and volume, a hotter room holds fewer molecules, each with more energy; the product $nT = pV/R$ is fixed.`])]);
N(18,4,[
S(R`How much heat raises 2.0 mol of helium by 50 K at constant volume?`,R`1.25 kJ`,[R`Monatomic: $C_V = \tfrac32R = 12.47$ J/mol·K`,R`$Q = nC_V\Delta T = 2.0(12.47)(50) = 1247$ J`]),
S(R`How much heat raises 2.0 mol of N₂ by 50 K at constant volume (room temperature)?`,R`2.08 kJ`,[R`Diatomic: $C_V = \tfrac52R = 20.8$ J/mol·K`,R`$Q = 2.0(20.8)(50) = 2079$ J`]),
S(R`Estimate the specific heat of copper (M = 0.0635 kg/mol) from the Dulong–Petit rule.`,R`393 J/(kg·K)`,[R`$C \approx 3R = 24.9$ J/mol·K`,R`$c = C/M = 24.9/0.0635 = 393$ J/kg·K (measured: 385)`])]);
N(18,5,[
S(R`For oxygen (M = 0.0320 kg/mol) at 300 K, find v_mp, v_av and v_rms.`,R`395, 446, 484 m/s`,[R`$v_{mp} = \sqrt{2RT/M} = 395$ m/s`,R`$v_{av} = \sqrt{8RT/\pi M} = 446$ m/s`,R`$v_{rms} = \sqrt{3RT/M} = 484$ m/s`]),
L(R`Compare the rms speeds of hydrogen (M = 0.00200 kg/mol) and nitrogen (0.0280 kg/mol) at the same temperature. Explain why H₂ escapes the atmosphere while N₂ does not (escape speed 11.2 km/s; upper atmosphere ≈ 1000 K).`,R`H₂ is 3.74× faster; v_rms(H₂, 1000 K) = 3.53 km/s`,[R`$v_{rms} \propto 1/\sqrt M$: ratio $= \sqrt{28/2} = 3.74$.`,R`At 1000 K: $v_{rms}(H_2) = \sqrt{3(8.314)(1000)/0.00200} = 3.53$ km/s; $N_2$: 0.94 km/s.`,R`Hydrogen's speed is about one-third of escape speed, so a meaningful fraction in the fast tail escapes over geological time; for N₂ the fraction is utterly negligible.`])]);
N(18,6,[
S(R`Water's triple point is 0.01 °C and 611 Pa. Can liquid water exist at 300 Pa?`,R`No`,[R`Below the triple-point pressure there is no liquid phase: ice sublimes directly to vapour.`])]);

/* ---------- Chapter 19 conversions ---------- */
M(19,1,[[0,["Work is done on the system","The system does work on its surroundings","Heat flows in","Nothing happens"],1],[1,["Pressure and volume","Heat and work","Mass and charge","Light and sound"],1]]);
M(19,2,[[0,["The heat added","The work done by the gas","The internal energy","The temperature"],1],[1,["Work depends on the gas type","Different routes enclose different areas","Work is always zero","Paths are always straight"],1],[2,["pV","None: dV = 0","nRT","It depends on T"],1]]);
M(19,3,[[0,["U is measured in joules","U depends only on the state; Q depends on the path","Q is always zero","U is not conserved"],1],[1,["Pressure","Temperature","Volume","Density"],1]]);
M(19,4,[[0,["Energy is created by heat","ΔU = Q − W","Q = W always","U is constant"],1],[1,["Friction in the hose only","You do work on the air, raising its internal energy","Air reacts chemically","The pump absorbs sunlight"],1],[2,["Net heat = 0","Net heat equals net work","Net work = 0","Net heat = 2 × net work"],1]]);
M(19,5,[[0,["The gas is heavier","At constant pressure the gas also does work as it expands","C_p is per kilogram","They are equal"],1],[1,["Q = 0","Q = W","W = 0","Q = −W"],1],[2,["7/5","5/3","4/3","1"],1]]);
M(19,6,[[0,["Heat leaks out","The work it does comes from its internal energy","Its pressure rises","Molecules get lighter"],1],[1,["Melting ice and boiling water","Diesel compression and sound waves in air","Slow heating on a stove","A gas kept in a water bath"],1],[2,["Adiabatic gas is heavier","The gas also cools as it expands, lowering pressure further","The isotherm has more work","They are equally steep"],1]]);

/* ---------- Chapter 19 numericals ---------- */
N(19,2,[
S(R`A gas expands at a constant 2.0 × 10⁵ Pa from 0.010 m³ to 0.025 m³. Find the work done by the gas.`,R`3.0 kJ`,[R`$W = p\Delta V = 2.0\times10^5(0.015) = 3000$ J`]),
S(R`2.0 mol of ideal gas expands isothermally at 300 K to three times its volume. Find the work done.`,R`5.48 kJ`,[R`$W = nRT\ln(V_2/V_1) = 2.0(8.314)(300)\ln3$`,R`$W = 4988(1.0986) = 5480$ J`]),
L(R`A gas goes from state a (p = 4.0 × 10⁵ Pa, V = 0.010 m³) to state c (p = 1.0 × 10⁵ Pa, V = 0.040 m³) by two paths: (1) at constant pressure to V = 0.040 m³ then at constant volume down to c; (2) at constant volume down to 1.0 × 10⁵ Pa, then at constant pressure to c. Find the work along each path.`,R`(1) 12 kJ (2) 3.0 kJ`,[R`Path 1: work only in the isobaric part: $4.0\times10^5(0.030) = 1.2\times10^4$ J.`,R`Path 2: work only in the isobaric part at low pressure: $1.0\times10^5(0.030) = 3.0\times10^3$ J.`,R`Same start and end, different work: work depends on the path.`])]);
N(19,3,[
S(R`Find the internal energy of 3.0 mol of monatomic ideal gas at 400 K.`,R`15.0 kJ`,[R`$U = \tfrac32nRT = 1.5(3.0)(8.314)(400) = 14{,}965$ J`])]);
N(19,4,[
S(R`A gas absorbs 500 J of heat and does 200 J of work. Find ΔU.`,R`+300 J`,[R`$\Delta U = Q - W = 500 - 200 = 300$ J`]),
S(R`A gas is compressed with 800 J of work done on it while it releases 300 J of heat. Find ΔU.`,R`+500 J`,[R`$W = -800$ J (work done on the gas), $Q = -300$ J`,R`$\Delta U = -300 - (-800) = +500$ J`]),
S(R`In one cycle an engine's gas does 400 J of net work. How much net heat entered the gas?`,R`400 J`,[R`Around a cycle $\Delta U = 0$, so $Q_{net} = W_{net} = 400$ J`]),
L(R`Boiling 1.00 kg of water at 100 °C and 1.013 × 10⁵ Pa turns it into 1.671 m³ of steam. ($L_v = 2.256\times10^6$ J/kg.) Find the work done by the water and the change in its internal energy.`,R`W = 169 kJ; ΔU = 2.09 MJ`,[R`$W = p\Delta V = 1.013\times10^5(1.671 - 0.001) = 1.69\times10^5$ J.`,R`$Q = mL_v = 2.256\times10^6$ J.`,R`$\Delta U = Q - W = 2.256\times10^6 - 0.169\times10^6 = 2.09\times10^6$ J. Most of the heat goes into pulling the molecules apart.`])]);
N(19,5,[
S(R`2.0 mol of N₂ is heated from 300 K to 400 K at constant pressure. Find Q, W and ΔU.`,R`Q = 5.82 kJ, W = 1.66 kJ, ΔU = 4.16 kJ`,[R`$C_p = \tfrac72R = 29.1$: $Q = 2.0(29.1)(100) = 5820$ J`,R`$W = nR\Delta T = 2.0(8.314)(100) = 1663$ J`,R`$\Delta U = nC_V\Delta T = 2.0(20.8)(100) = 4157$ J ✓ $= Q - W$`]),
S(R`1.5 mol of ideal gas is compressed isothermally at 290 K to half its volume. Find the heat released.`,R`2.51 kJ`,[R`$W = nRT\ln(1/2) = 1.5(8.314)(290)(-0.693) = -2506$ J`,R`$\Delta U = 0$ so $Q = W = -2.51$ kJ: 2.51 kJ released`]),
L(R`3.0 mol of monatomic ideal gas at 300 K is heated to 500 K (a) at constant volume, (b) at constant pressure. Find Q in each case and explain the difference.`,R`(a) 7.48 kJ (b) 12.5 kJ`,[R`(a) $Q = nC_V\Delta T = 3.0(12.47)(200) = 7483$ J.`,R`(b) $Q = nC_p\Delta T = 3.0(20.79)(200) = 12{,}470$ J.`,R`The extra 4.99 kJ $= nR\Delta T$ is the work the gas does as it expands at constant pressure; ΔU is the same in both cases.`])]);
N(19,6,[
S(R`Air (γ = 1.40) at 1.0 atm is compressed adiabatically to 1/15 of its volume, as in a diesel engine. Find the final pressure.`,R`44.3 atm`,[R`$p_2 = p_1(V_1/V_2)^\gamma = 15^{1.40}$ atm`,R`$15^{1.4} = 44.3$`]),
S(R`In the same compression, the air starts at 300 K. Find the final temperature.`,R`886 K`,[R`$T_2 = T_1(V_1/V_2)^{\gamma-1} = 300(15)^{0.40}$`,R`$15^{0.4} = 2.954$, so $T_2 = 886$ K (613 °C): hot enough to ignite fuel`]),
L(R`2.0 mol of monatomic ideal gas at 400 K expands adiabatically to twice its volume. Find the final temperature, the work done by the gas and ΔU.`,R`252 K; W = 3.69 kJ; ΔU = −3.69 kJ`,[R`$\gamma - 1 = 2/3$: $T_2 = 400(1/2)^{2/3} = 400(0.630) = 252$ K.`,R`$Q = 0$, so $W = -\Delta U = nC_V(T_1 - T_2) = 2.0(12.47)(148) = 3691$ J.`,R`$\Delta U = -3.69$ kJ: the gas cools because its work comes from its internal energy.`]),
L(R`Rising air expands adiabatically. Air at 30 °C and 1.00 atm rises until the pressure is 0.70 atm. Find its new temperature (γ = 1.40).`,R`274 K (about 1 °C)`,[R`For an adiabatic process $T^\gamma p^{1-\gamma}$ is constant, so $T_2 = T_1(p_2/p_1)^{(\gamma-1)/\gamma}$.`,R`$(0.70)^{0.2857} = e^{0.2857\ln0.70} = e^{-0.1019} = 0.903$.`,R`$T_2 = 303(0.903) = 274$ K ≈ 1 °C. Cooling like this makes clouds form.`])]);
N(19,1,[
S(R`A gas pushes a 0.010 m² piston 5.0 cm against a steady 3000 N force. Find the work done by the gas, and its sign.`,R`+150 J`,[R`$W = Fd = 3000(0.050) = 150$ J, positive because the gas does work on the surroundings`])]);
})();
