/* Physicstos · Chapters 20–21: numerical problems; short questions turned into option-based practice questions. Original. k = 8.99 × 10⁹ N·m²/C², e = 1.602 × 10⁻¹⁹ C. */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 20 conversions ---------- */
M(20,1,[[0,["A process with no friction","One that happens naturally only one way, like heat flowing hot → cold","A process at constant temperature","Any slow process"],1],[1,["Gravity prevents it","It is possible but astronomically unlikely","The walls repel them","Molecules repel each other"],1]]);
M(20,2,[[0,["To cool the engine parts only","To return to its starting state it must dump some heat","It is a legal requirement","To raise its efficiency to 100%"],1],[1,["Use a lighter piston","Raise the compression ratio","Lower the compression ratio","Use colder fuel"],1]]);
M(20,3,[[0,["It is badly insulated","It releases the heat from inside plus the compressor's work","The motor is inefficient only","Food is cooking"],1],[1,["It creates energy","It moves existing heat from outside; electricity only powers the moving","It burns fuel too","It breaks the first law"],1]]);
M(20,4,[[0,["Heat flows hot to cold","No cyclic device can turn heat from one reservoir entirely into work","Energy is conserved","Entropy is zero at 0 K"],1],[1,["Work can become heat","No cyclic device can move heat from cold to hot without work","All engines are reversible","Heat is a form of work"],1],[2,["Yes, the ocean has lots of energy","No, it would need a colder reservoir to dump heat","Only in tropical seas","Yes, with superconductors"],1]]);
M(20,5,[[0,["It uses the best fuel","Every step is reversible","It has no moving parts","It runs very fast"],1],[1,["Lower T_H or raise T_C","Raise T_H or lower T_C","Use a bigger engine","Run it more slowly only"],1],[2,["Friction can never be removed","It would need T_C = 0 K, which cannot be reached","Fuel is never pure","Energy is not conserved"],1]]);
M(20,6,[[0,["Cold things have less mass","ΔS = Q/T, so smaller T gives bigger ΔS","Entropy is proportional to T","Heat is stronger when cold"],1],[1,["Never, under any circumstances","Yes, for part of the world, if entropy elsewhere rises more","Only in vacuum","Only at absolute zero"],1],[2,["The work done","The number of microstates giving the same macrostate","The weight of the system","The width of the container"],1]]);

/* ---------- Chapter 20 numericals ---------- */
N(20,2,[
S(R`An engine takes in 2000 J of heat and does 500 J of work per cycle. Find its efficiency and the heat rejected.`,R`25%, 1500 J`,[R`$e = W/Q_H = 500/2000 = 0.25$`,R`$|Q_C| = Q_H - W = 1500$ J`]),
S(R`A power station produces 1000 MW of electricity at 38% efficiency. How much heat does it reject per second?`,R`1630 MW`,[R`$Q_H = 1000/0.38 = 2632$ MW`,R`$Q_C = 2632 - 1000 = 1632$ MW`]),
S(R`Find the ideal Otto efficiency for compression ratio 9.0 (γ = 1.40).`,R`58.5%`,[R`$e = 1 - 1/r^{\gamma-1} = 1 - 9^{-0.40}$`,R`$9^{0.4} = 2.408$, so $e = 1 - 0.415 = 0.585$`]),
L(R`A car engine has efficiency 25% and delivers 40 kW. Gasoline releases 44 MJ/kg and has density 0.74 kg/L. (a) Find the heat input per second. (b) How many litres of fuel per hour?`,R`(a) 160 kW (b) 17.7 L/h`,[R`$Q_H$ per second $= 40/0.25 = 160$ kW.`,R`Per hour: $160\times10^3(3600) = 5.76\times10^8$ J.`,R`Mass $= 5.76\times10^8/44\times10^6 = 13.1$ kg; volume $= 13.1/0.74 = 17.7$ L.`])]);
N(20,3,[
S(R`A refrigerator removes 300 J from inside using 100 J of work. Find its coefficient of performance and the heat released to the room.`,R`K = 3.0, 400 J`,[R`$K = |Q_C|/|W| = 3.0$`,R`$|Q_H| = 300 + 100 = 400$ J`]),
S(R`A heat pump with COP 4.0 delivers 12 kW of heating. How much electrical power does it use?`,R`3.0 kW`,[R`$\text{COP}_{heat} = Q_H/W$, so $W = 12/4.0 = 3.0$ kW`]),
L(R`A freezer keeps its interior at −18 °C in a 22 °C kitchen. (a) Find the maximum (Carnot) coefficient of performance. (b) If it must remove 150 W from inside, what is the least electrical power needed?`,R`(a) 6.4 (b) 23.5 W`,[R`$T_C = 255$ K, $T_H = 295$ K.`,R`$K_{Carnot} = T_C/(T_H - T_C) = 255/40 = 6.375$.`,R`$P = 150/6.375 = 23.5$ W. Real freezers need several times more.`])]);
N(20,5,[
S(R`Find the Carnot efficiency of an engine running between 500 °C and 20 °C.`,R`62.1%`,[R`$e = 1 - T_C/T_H = 1 - 293/773 = 0.621$`]),
S(R`A Carnot engine has efficiency 40% with a cold reservoir at 300 K. Find T_H.`,R`500 K`,[R`$0.40 = 1 - 300/T_H$, so $T_H = 300/0.60 = 500$ K`]),
S(R`An inventor claims an engine between 400 K and 300 K with 30% efficiency. Is this possible?`,R`No (maximum 25%)`,[R`$e_{max} = 1 - 300/400 = 0.25$`,R`30% exceeds the Carnot limit: impossible.`]),
L(R`A Carnot engine takes 1200 J per cycle from a reservoir at 600 K and rejects heat at 300 K. (a) Find the efficiency, the work and the heat rejected. (b) Find the entropy changes of the two reservoirs per cycle.`,R`(a) 50%, 600 J, 600 J (b) −2.0 J/K and +2.0 J/K`,[R`$e = 1 - 300/600 = 0.50$; $W = 600$ J; $Q_C = 600$ J.`,R`Hot reservoir: $\Delta S = -1200/600 = -2.0$ J/K.`,R`Cold reservoir: $\Delta S = +600/300 = +2.0$ J/K. Total = 0: a reversible cycle.`])]);
N(20,6,[
S(R`Find the entropy change when 1.00 kg of ice melts at 0 °C ($L_f = 3.34\times10^5$ J/kg).`,R`+1220 J/K`,[R`$\Delta S = Q/T = 3.34\times10^5/273 = 1223$ J/K`]),
S(R`1000 J of heat flows from a 400 K reservoir to a 300 K reservoir. Find the total entropy change.`,R`+0.833 J/K`,[R`$\Delta S = -1000/400 + 1000/300 = -2.50 + 3.33 = +0.833$ J/K`]),
S(R`2.0 mol of ideal gas doubles its volume in a free expansion. Find ΔS.`,R`+11.5 J/K`,[R`Same as an isothermal path: $\Delta S = nR\ln2 = 2.0(8.314)(0.693) = 11.5$ J/K`]),
L(R`1.00 kg of water at 20 °C is heated to 80 °C. Find its entropy change ($c = 4190$ J/kg·K).`,R`+781 J/K`,[R`$dS = mc\,dT/T$, so $\Delta S = mc\ln(T_2/T_1)$.`,R`$= 1.00(4190)\ln(353/293) = 4190(0.1863) = 781$ J/K.`]),
L(R`0.50 kg of water at 80 °C is mixed with 0.50 kg at 20 °C in an insulated cup. Find the final temperature and the total entropy change.`,R`50 °C; +18 J/K`,[R`Equal masses: $T_f = 50$ °C $= 323$ K.`,R`Hot water: $0.50(4190)\ln(323/353) = 2095(-0.0888) = -186$ J/K.`,R`Cold water: $2095\ln(323/293) = 2095(0.0975) = +204$ J/K.`,R`Total: $+18$ J/K > 0, so mixing is irreversible.`])]);
N(20,1,[
S(R`Four molecules in a box can each be in the left or right half. In how many arrangements are they all on the left, and how many in total?`,R`1 of 16`,[R`Each molecule has 2 choices: $2^4 = 16$ arrangements`,R`Only 1 has all four on the left: probability 1/16`]),
S(R`For 100 molecules, what is the probability that all are in the left half?`,R`7.9 × 10⁻³¹`,[R`$(1/2)^{100} = 7.9\times10^{-31}$: never observed in practice`])]);

/* ---------- Chapter 21 conversions ---------- */
M(21,1,[[0,["Charge is always positive","Total charge of an isolated system never changes","Charge is lost by friction","Charge equals mass"],1],[1,["Charge comes in any amount","Every charge is a whole-number multiple of e","Charge is only negative","Charge is measured in quanta of 1 C"],1],[2,["Protons moved to the glass","Electrons moved from the glass to the silk","Charge was created","The glass lost neutrons"],1]]);
M(21,2,[[0,["Metal is heavier","Metals have free electrons; rubber's are bound","Rubber has no electrons","Metals are always charged"],1],[1,["The wall is charged","It polarises the wall, attracting the near side","Gravity","Air pressure"],1],[2,["Same as the rod","Opposite to the rod","Neutral","Random"],1]]);
M(21,3,[[0,["1/3 as large","1/9 as large","3 times larger","9 times larger"],1],[1,["Only the nearest charge matters","The total force is the vector sum of the separate forces","Forces multiply","Forces cancel always"],1],[2,["Both attract only","Both are inverse-square, but electric forces can repel and are far stronger","Both depend on mass","Neither depends on distance"],1]]);
M(21,4,[[0,["To make the force larger","So it does not disturb the charges creating the field","Because big charges are dangerous","To save energy"],1],[1,["East","West","North","Up"],1],[2,["Maximum","Zero","Infinite","Pointing up the axis"],1]]);
M(21,5,[[0,["They repel","The field would have two directions at one point","They are curved","They have the same charge"],1],[1,["Where lines are farthest apart","Where lines are closest together","At the ends of lines","Where lines curve"],1],[2,["Curved loops","Straight, parallel and evenly spaced from + to −","Radial from the centre","No lines"],1]]);
M(21,6,[[0,["The dipole is neutral, so no field acts","Forces on +q and −q are equal and opposite","The field is zero","Dipoles are too small"],1],[1,["Perpendicular to the field","Pointing along the field","Opposite to the field","It is the same in all orientations"],1],[2,["Dipoles have less charge","The + and − nearly cancel from far away","Dipoles absorb their field","Because of quantisation"],1]]);

/* ---------- Chapter 21 numericals ---------- */
N(21,1,[
S(R`How many electrons must be removed from a neutral sphere to give it +1.0 nC?`,R`6.24 × 10⁹`,[R`$n = q/e = 1.0\times10^{-9}/1.602\times10^{-19} = 6.24\times10^9$`]),
S(R`A balloon gains 3.0 × 10¹² extra electrons. Find its charge.`,R`−0.48 μC`,[R`$q = -ne = -3.0\times10^{12}(1.602\times10^{-19}) = -4.8\times10^{-7}$ C`]),
S(R`Two identical metal spheres carry +6.0 μC and −2.0 μC. They touch and separate. Find each final charge.`,R`+2.0 μC each`,[R`Total charge $= +4.0$ μC is conserved and shared equally: $+2.0$ μC each`])]);
N(21,3,[
S(R`Find the force between two 1.0 μC charges 10 cm apart.`,R`0.899 N`,[R`$F = kq_1q_2/r^2 = 8.99\times10^9(10^{-12})/0.010 = 0.899$ N`]),
S(R`Find the electric force between the electron and proton in hydrogen (r = 5.29 × 10⁻¹¹ m).`,R`8.23 × 10⁻⁸ N`,[R`$F = ke^2/r^2 = 8.99\times10^9(2.566\times10^{-38})/(2.80\times10^{-21})$`,R`$F = 8.23\times10^{-8}$ N`]),
S(R`Compare the electric and gravitational forces between two protons.`,R`F_e/F_g = 1.24 × 10³⁶`,[R`$F_e/F_g = ke^2/(Gm_p^2) = 8.99\times10^9(2.566\times10^{-38})/(6.674\times10^{-11}\times2.80\times10^{-54})$`,R`$= 2.307\times10^{-28}/1.867\times10^{-64} = 1.24\times10^{36}$`]),
S(R`At what distance do two 2.0 μC charges repel with 1.0 N?`,R`0.19 m`,[R`$r = \sqrt{kq^2/F} = \sqrt{8.99\times10^9(4\times10^{-12})/1.0} = 0.190$ m`]),
L(R`Charges $q_1 = +3.0$ μC at $x = 0$ and $q_2 = -5.0$ μC at $x = 0.20$ m. Find the net force on $q_3 = +2.0$ μC at $x = 0.10$ m.`,R`14.4 N toward +x`,[R`From $q_1$: repulsion, toward +x: $F = 8.99\times10^9(6\times10^{-12})/0.01 = 5.39$ N.`,R`From $q_2$: attraction, toward +x: $F = 8.99\times10^9(10\times10^{-12})/0.01 = 8.99$ N.`,R`Both point toward +x: $F_{net} = 14.4$ N.`]),
L(R`Three charges of +2.0 μC sit at the corners of an equilateral triangle of side 0.10 m. Find the force on one of them.`,R`6.23 N, pointing away from the triangle's centre`,[R`Each pair: $F = 8.99\times10^9(4\times10^{-12})/0.010 = 3.60$ N.`,R`The two forces are 60° apart; their sum is $2F\cos30° = 2(3.60)(0.866) = 6.23$ N.`,R`Direction: along the line from the centre of the triangle through that corner, outward.`]),
L(R`Where on the x-axis can a third charge sit in equilibrium, if $+4.0$ μC is at $x = 0$ and $+1.0$ μC is at $x = 0.30$ m?`,R`x = 0.20 m`,[R`Between the charges the two repulsions point opposite ways.`,R`Need $4/x^2 = 1/(0.30 - x)^2$, so $2/x = 1/(0.30-x)$.`,R`$0.60 - 2x = x$, so $x = 0.20$ m (independent of the third charge's size or sign).`])]);
N(21,4,[
S(R`A 2.0 nC charge feels 6.0 × 10⁻⁴ N. Find the field.`,R`3.0 × 10⁵ N/C`,[R`$E = F/q = 6.0\times10^{-4}/2.0\times10^{-9} = 3.0\times10^5$ N/C`]),
S(R`Find the field 0.50 m from a 4.0 μC point charge.`,R`1.44 × 10⁵ N/C`,[R`$E = kq/r^2 = 8.99\times10^9(4\times10^{-6})/0.25 = 1.44\times10^5$ N/C`]),
S(R`Find the acceleration of an electron in a field of 1.0 × 10⁴ N/C.`,R`1.76 × 10¹⁵ m/s²`,[R`$a = eE/m = 1.602\times10^{-19}(10^4)/9.11\times10^{-31} = 1.76\times10^{15}$ m/s²`]),
S(R`What field would hold a proton up against gravity?`,R`1.02 × 10⁻⁷ N/C upward`,[R`$eE = mg$: $E = 1.673\times10^{-27}(9.80)/1.602\times10^{-19} = 1.02\times10^{-7}$ N/C`]),
L(R`Charges +2.0 μC at (0, 0) and −2.0 μC at (0.40 m, 0). Find the field at the midpoint and at (0.20 m, 0.15 m).`,R`9.0 × 10⁵ N/C (+x); 4.6 × 10⁵ N/C (+x)`,[R`Midpoint: each gives $8.99\times10^9(2\times10^{-6})/0.04 = 4.50\times10^5$ N/C toward +x, total $9.0\times10^5$ N/C.`,R`At (0.20, 0.15): distance to each $= 0.25$ m; each $E = 8.99\times10^9(2\times10^{-6})/0.0625 = 2.88\times10^5$ N/C.`,R`The y-parts cancel; the x-parts add: $2(2.88\times10^5)(0.20/0.25) = 4.6\times10^5$ N/C toward +x.`]),
L(R`An electron enters a uniform field of 2.0 × 10³ N/C (pointing down) moving horizontally at 3.0 × 10⁶ m/s, between plates 4.0 cm long. Find its vertical deflection as it leaves.`,R`3.1 cm upward`,[R`Force on electron is up: $a = eE/m = 3.52\times10^{14}$ m/s².`,R`Time between plates $t = 0.040/3.0\times10^6 = 1.33\times10^{-8}$ s.`,R`$y = \tfrac12at^2 = 0.5(3.52\times10^{14})(1.78\times10^{-16}) = 0.0313$ m.`,R`So the deflection is 3.1 cm upward. (This is how an old CRT or an inkjet printer steers its beam.)`])]);
N(21,6,[
S(R`A water molecule has dipole moment 6.2 × 10⁻³⁰ C·m. Find the maximum torque in a field of 5.0 × 10⁵ N/C.`,R`3.1 × 10⁻²⁴ N·m`,[R`$\tau_{max} = pE = 6.2\times10^{-30}(5.0\times10^5) = 3.1\times10^{-24}$ N·m`]),
L(R`A dipole of ±3.0 nC separated by 2.0 mm is in a 4.0 × 10⁵ N/C field. Find the work needed to turn it from aligned (φ = 0) to opposite (φ = 180°).`,R`4.8 × 10⁻⁶ J`,[R`$p = qd = 3.0\times10^{-9}(0.0020) = 6.0\times10^{-12}$ C·m.`,R`$U = -pE\cos\varphi$: from $-pE$ to $+pE$.`,R`$W = 2pE = 2(6.0\times10^{-12})(4.0\times10^5) = 4.8\times10^{-6}$ J.`])]);
N(21,2,[
S(R`A 1.0 g bit of paper is lifted by a charged comb with a force 0.020 N. Compare it with the paper's weight.`,R`2.0 times its weight`,[R`$mg = 0.0010(9.80) = 0.0098$ N`,R`$0.020/0.0098 = 2.0$: enough to lift it`])]);
})();
