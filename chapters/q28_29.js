/* Physicstos · Chapters 28–29: numerical problems; short questions turned into option-based practice questions. Original. μ₀ = 4π × 10⁻⁷ T·m/A. */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 28 conversions ---------- */
M(28,1,[[0,["Everywhere at right angles to v","Along the line of motion, ahead and behind","Nowhere","Only at the charge"],1],[1,["Yes, always","No; only moving charges do","Only if it is negative","Only in a wire"],1]]);
M(28,2,[[0,["Ampère's law","The Biot–Savart law","Faraday's law","Ohm's law"],1],[1,["Along dl","Perpendicular to both dl and r̂","Along r̂","Opposite to dl"],1]]);
M(28,3,[[0,["Straight lines away from the wire","Circles centred on the wire","Parallel to the wire","Spirals"],1],[1,["It drops to one ninth","It drops to one third","It triples","It stays the same"],1]]);
M(28,4,[[0,["They repel","They attract","No force","They twist"],1],[1,["The coil gets hot","Neighbouring turns carry parallel currents that attract","Gravity","The iron core pulls them"],1]]);
M(28,5,[[0,["It contains iron","Its far field has the same dipole pattern as a bar magnet","It stores charge","Its current is zero"],1],[1,["Far away on the axis","At the centre","At the wire","It is uniform along the axis"],1]]);
M(28,6,[[0,["They are the same law","Gauss: closed surface and charge (E); Ampère: closed loop and current (B)","Ampère applies only to charges","Gauss applies only to currents"],1],[1,["Outside there is no wire","Fields of opposite turns cancel outside","The insulation blocks it","It is a coincidence"],1],[2,["Constant","Grows linearly from zero at the centre to its surface value","Falls as 1/r","Zero everywhere inside"],1]]);
M(28,7,[[0,["Iron is heavier","Iron is ferromagnetic: domains align and multiply the field","Aluminium is a superconductor","Iron is charged"],1],[1,["Iron's melting point","The temperature above which a ferromagnet loses spontaneous magnetisation","Absolute zero","Where resistance vanishes"],1],[2,["Heating by current","Magnetisation depends on its history; it can stay magnetised","Loss of domains at low fields","Rapid flipping of poles"],1]]);

/* ---------- Chapter 28 numericals ---------- */
N(28,1,[
S(R`A proton moves at 2.0 × 10⁶ m/s. Find the maximum magnetic field it produces 1.0 nm away.`,R`3.2 × 10⁻⁵ T`,[R`$B = \dfrac{\mu_0}{4\pi}\dfrac{qv}{r^2} = 10^{-7}(1.602\times10^{-19})(2\times10^6)/10^{-18}$`,R`$B = 3.2\times10^{-5}$ T (at right angles to the motion)`])]);
N(28,2,[
S(R`A 1.0 mm current element carries 10 A. Find dB 5.0 cm away at 90° to the element.`,R`4.0 × 10⁻⁷ T`,[R`$dB = \dfrac{\mu_0}{4\pi}\dfrac{I\,dl\sin\varphi}{r^2} = 10^{-7}(10)(10^{-3})/0.0025 = 4.0\times10^{-7}$ T`])]);
N(28,3,[
S(R`Find the field 2.0 cm from a long wire carrying 10 A.`,R`1.0 × 10⁻⁴ T`,[R`$B = \mu_0I/2\pi r = 2\times10^{-7}(10)/0.020 = 1.0\times10^{-4}$ T`]),
S(R`A power line carries 500 A, 15 m above the ground. Find the field at the ground and compare with Earth's 5 × 10⁻⁵ T.`,R`6.7 × 10⁻⁶ T (about 13% of Earth's)`,[R`$B = 2\times10^{-7}(500)/15 = 6.7\times10^{-6}$ T`]),
L(R`Two long parallel wires 10 cm apart carry 20 A in opposite directions. Find the field halfway between them and at a point 5.0 cm outside one wire (on the line joining them).`,R`1.6 × 10⁻⁴ T; 5.3 × 10⁻⁵ T`,[R`Midway: each gives $2\times10^{-7}(20)/0.050 = 8.0\times10^{-5}$ T, in the same direction (opposite currents): total $1.6\times10^{-4}$ T.`,R`5.0 cm outside: near wire $8.0\times10^{-5}$ T, far wire (15 cm) $2.67\times10^{-5}$ T, opposite directions.`,R`Net $= 5.3\times10^{-5}$ T.`])]);
N(28,4,[
S(R`Find the force per metre between two wires 5.0 mm apart, each carrying 8.0 A in the same direction.`,R`2.56 × 10⁻³ N/m, attractive`,[R`$F/L = \mu_0I_1I_2/2\pi r = 2\times10^{-7}(64)/0.0050 = 2.56\times10^{-3}$ N/m`]),
L(R`A horizontal wire carries 60 A. A second parallel wire, 3.0 mm below it, has a mass of 1.2 g/m. What current must it carry, and in which direction, to hang in equilibrium?`,R`2.94 A, opposite direction`,[R`It needs an upward (repulsive) force, so its current is opposite.`,R`$\mu_0I_1I_2/2\pi r = \lambda g$: $I_2 = 1.2\times10^{-3}(9.80)(0.0030)/(2\times10^{-7}\times60)$.`,R`$I_2 = 3.53\times10^{-5}/1.2\times10^{-5} = 2.94$ A.`])]);
N(28,5,[
S(R`Find the field at the centre of a 50-turn circular coil of radius 4.0 cm carrying 2.0 A.`,R`1.57 × 10⁻³ T`,[R`$B = N\mu_0I/2a = 50(4\pi\times10^{-7})(2.0)/0.080 = 1.57\times10^{-3}$ T`]),
L(R`For a single loop of radius 5.0 cm carrying 3.0 A, find B at the centre and on the axis 5.0 cm from the centre.`,R`3.77 × 10⁻⁵ T; 1.33 × 10⁻⁵ T`,[R`Centre: $B = \mu_0I/2a = 4\pi\times10^{-7}(3)/0.10 = 3.77\times10^{-5}$ T.`,R`Axis: $B = \mu_0Ia^2/2(x^2+a^2)^{3/2}$; with $x = a$, $(2a^2)^{3/2} = 2.83a^3$.`,R`$B = 3.77\times10^{-5}/2.83 = 1.33\times10^{-5}$ T.`])]);
N(28,6,[
S(R`A solenoid has 1000 turns per metre and carries 2.0 A. Find B inside.`,R`2.51 × 10⁻³ T`,[R`$B = \mu_0nI = 4\pi\times10^{-7}(1000)(2.0) = 2.51\times10^{-3}$ T`]),
S(R`How many turns per metre give 0.10 T with a current of 5.0 A?`,R`15,900 turns/m`,[R`$n = B/\mu_0I = 0.10/(4\pi\times10^{-7}\times5) = 1.59\times10^4$ m⁻¹`]),
S(R`A toroid of 500 turns has mean radius 10 cm and carries 1.5 A. Find B inside.`,R`1.5 × 10⁻³ T`,[R`$B = \mu_0NI/2\pi r = 2\times10^{-7}(500)(1.5)/0.10 = 1.5\times10^{-3}$ T`]),
L(R`A long wire of radius 2.0 mm carries 10 A spread uniformly. Find B at r = 1.0 mm, 2.0 mm and 4.0 mm.`,R`5.0 × 10⁻⁴, 1.0 × 10⁻³, 5.0 × 10⁻⁴ T`,[R`Surface: $B = \mu_0I/2\pi R = 2\times10^{-7}(10)/0.0020 = 1.0\times10^{-3}$ T.`,R`Inside, $B = \mu_0Ir/2\pi R^2$ grows linearly: at 1.0 mm, $5.0\times10^{-4}$ T.`,R`Outside, $B \propto 1/r$: at 4.0 mm, $5.0\times10^{-4}$ T.`])]);
N(28,7,[
S(R`A solenoid with an iron core (K_m = 2000) has 500 turns/m and 0.20 A. Find B in the core.`,R`0.25 T`,[R`$B = K_m\mu_0nI = 2000(4\pi\times10^{-7})(500)(0.20) = 0.251$ T`])]);

/* ---------- Chapter 29 conversions ---------- */
M(29,1,[[0,["The magnet is too weak","The flux is not changing","The coil has resistance","Magnets do not work in coils"],1],[1,["Change the current colour, temperature, pressure","Change B, the area, or the angle to B","Change the wire's mass","Change the battery"],1],[2,["When the coil's plane is perpendicular to B","When the coil's plane is parallel to B","When the coil stops","It is constant"],1]]);
M(29,2,[[0,["Induced currents help the change","The induced current opposes the change in flux that produced it","Flux is always conserved","Induced emf equals the flux"],1],[1,["It is not related","Otherwise the current would speed itself up, creating energy from nothing","Because charge is conserved","Because of Newton's third law only"],1],[2,["Copper is magnetic","Induced eddy currents create forces opposing its motion","Air resistance in the tube","The tube is charged"],1]]);
M(29,3,[[0,["Friction","The induced current in the bar feels a drag force from B","Gravity","The rails are charged"],1],[1,["No, never","Yes: motional emf from the magnetic force on moving charges","Only for superconductors","Only in a changing field"],1]]);
M(29,4,[[0,["It is stronger","Its lines form closed loops and it is non-conservative","It points toward charges","It is static"],1],[1,["Yes, it needs a conductor","No; the wire only lets charges respond","Only in vacuum","Only for AC"],1]]);
M(29,5,[[0,["To reduce weight","To break up eddy-current loops that waste energy","To increase flux","To cool the windings with air"],1],[1,["It heats the air above the pan","A changing field induces eddy currents in the pan","It uses infrared lamps","It heats the glass, which heats the pan"],1]]);
M(29,6,[[0,["It explains magnetism of iron","It keeps Ampère's law consistent where current flows into a capacitor","It explains friction","It sets the speed of sound"],1],[1,["Charges become quantised","Changing E makes B and changing B makes E: electromagnetic waves","Monopoles exist","Currents vanish"],1],[2,["Faraday's law","Gauss's law for magnetism, ∮B·dA = 0","Ampère's law","Coulomb's law"],1]]);

/* ---------- Chapter 29 numericals ---------- */
N(29,1,[
S(R`The flux through a coil changes from 0.040 Wb to 0.010 Wb in 0.15 s. Find the average emf for a 1-turn coil.`,R`0.20 V`,[R`$\mathcal E = |\Delta\Phi|/\Delta t = 0.030/0.15 = 0.20$ V`]),
S(R`A 200-turn coil of area 5.0 cm² is in a field rising at 0.40 T/s, perpendicular to the coil. Find the emf.`,R`0.040 V`,[R`$\mathcal E = NA\,dB/dt = 200(5\times10^{-4})(0.40) = 0.040$ V`]),
S(R`A generator coil (100 turns, area 0.020 m²) spins at 60 rev/s in 0.50 T. Find the peak emf.`,R`377 V`,[R`$\mathcal E_{max} = NBA\omega = 100(0.50)(0.020)(2\pi\times60) = 377$ V`]),
L(R`A 50-turn square coil of side 10 cm and resistance 2.0 Ω lies perpendicular to a field that drops from 0.80 T to 0 in 0.20 s. Find the emf, the current and the total charge that flows.`,R`2.0 V; 1.0 A; 0.20 C`,[R`$\Delta\Phi = 0.80(0.010) = 8.0\times10^{-3}$ Wb per turn.`,R`$\mathcal E = N\Delta\Phi/\Delta t = 50(8\times10^{-3})/0.20 = 2.0$ V; $I = 1.0$ A.`,R`$Q = N\Delta\Phi/R = 0.40/2.0 = 0.20$ C (independent of how fast it changes).`])]);
N(29,3,[
S(R`A 0.50 m rod moves at 4.0 m/s perpendicular to a 0.30 T field. Find the motional emf.`,R`0.60 V`,[R`$\mathcal E = vBL = 4.0(0.30)(0.50) = 0.60$ V`]),
S(R`A 30 m wingspan plane flies at 250 m/s where the vertical part of Earth's field is 4.0 × 10⁻⁵ T. Find the emf between wingtips.`,R`0.30 V`,[R`$\mathcal E = vBL = 250(4\times10^{-5})(30) = 0.30$ V`]),
L(R`A bar of length 0.40 m slides on frictionless rails connected by a 0.80 Ω resistor, in a 0.50 T field. It moves at a steady 5.0 m/s. Find the current, the force needed to keep it moving, and compare the mechanical power with the electrical power.`,R`1.25 A; 0.25 N; both 1.25 W`,[R`$\mathcal E = vBL = 5.0(0.50)(0.40) = 1.0$ V; $I = 1.0/0.80 = 1.25$ A.`,R`Drag force $ILB = 1.25(0.40)(0.50) = 0.25$ N, so you must push with 0.25 N.`,R`$P_{mech} = Fv = 1.25$ W; $P_{elec} = I^2R = 1.25$ W: energy is conserved.`])]);
N(29,4,[
S(R`Inside a long solenoid of radius 2.0 cm, B rises at 0.050 T/s. Find the induced E at r = 1.0 cm.`,R`2.5 × 10⁻⁴ V/m`,[R`$E(2\pi r) = \pi r^2\,dB/dt$, so $E = \tfrac{r}{2}\dfrac{dB}{dt} = 0.005(0.050) = 2.5\times10^{-4}$ V/m`])]);
N(29,6,[
S(R`A capacitor with circular plates of radius 5.0 cm charges with a current of 2.0 A. Find the displacement current between the plates.`,R`2.0 A`,[R`$i_D = \epsilon_0\,d\Phi_E/dt$ equals the conduction current: 2.0 A`]),
S(R`For the same capacitor, find B between the plates 2.5 cm from the axis.`,R`4.0 × 10⁻⁶ T`,[R`Enclosed $i_D = 2.0(r^2/R^2) = 0.50$ A`,R`$B = \mu_0i_{D,enc}/2\pi r = 2\times10^{-7}(0.50)/0.025 = 4.0\times10^{-6}$ T`])]);
N(29,2,[
S(R`A magnet's north pole is pushed toward a coil. Facing the magnet, is the induced current clockwise or counter-clockwise?`,R`Counter-clockwise`,[R`The coil opposes the approach by making a north pole facing the magnet.`,R`A north face, seen from outside, has counter-clockwise current.`])]);
N(29,5,[
S(R`An induction cooktop field changes at 25 kHz. Find the period of the eddy currents.`,R`40 μs`,[R`$T = 1/f = 1/25{,}000 = 4.0\times10^{-5}$ s`])]);
})();
