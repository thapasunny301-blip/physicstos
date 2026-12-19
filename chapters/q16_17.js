/* Physicstos · Chapters 16–17: numerical problems; short questions turned into option-based practice questions. Original. Sound in air: 343 m/s at 20 °C. c_water = 4190 J/(kg·K). */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 16 conversions ---------- */
M(16,1,[[0,["It is too cold","Sound needs a medium; space is almost empty","Space absorbs high frequencies","Sound is too slow"],1],[1,["Where displacement is largest","Where displacement is zero","Everywhere equally","Only at the source"],1],[2,["Amplitude","Frequency","Speed","Wavelength alone"],1]]);
M(16,2,[[0,["Steel is less dense","Steel is far stiffer, which outweighs its density","Steel is warmer","Sound skips through steel"],1],[1,["Yes, higher pressure means faster sound","No, for an ideal gas at fixed temperature","Only at high altitude","Yes, it is proportional to pressure"],1],[2,["He used the wrong density","He assumed constant temperature instead of adiabatic squeezes","He forgot gravity","He measured in water"],1]]);
M(16,3,[[0,["It makes numbers bigger","The ear spans about 10¹² in intensity; a log scale compresses it","Sound is logarithmic in speed","It is required by SI"],1],[1,["0 W/m²","10⁻¹² W/m²","1 W/m²","10⁻⁶ W/m²"],1],[2,["1/3 as large","1/9 as large","3 times as large","Unchanged"],1]]);
M(16,4,[[0,["Displacement antinode; pressure node","Displacement node; pressure antinode","Both nodes","Both antinodes"],1],[1,["It is too short","It needs a node at one end and an antinode at the other","It has no air","Even harmonics are absorbed"],1],[2,["Helium makes vocal cords tighter","Sound is faster in helium, raising the resonances","Helium lowers the wavelength of your vocal cords","Helium is louder"],1]]);
M(16,5,[[0,["4 Hz","About 302 Hz, pulsing 4 times per second","604 Hz","300 Hz only"],1],[1,["They play louder","They adjust until the beats disappear","They count harmonics","They use a Doppler meter"],1],[2,["They are reflections","The waves alternately add and cancel","They are a Doppler shift","They are resonance"],1]]);
M(16,6,[[0,["The speed only","The wavelength","Both equally","Neither"],1],[1,["The wavelength gets shorter","The listener meets crests more often","The source changes frequency","The air speeds up"],1],[2,["Microwave ovens and lasers","Radar speed guns and ultrasound blood-flow scans","Thermometers and barometers","Compasses and magnets"],1]]);
M(16,7,[[0,["Yes, only once","No, it drags the shock cone the whole time it is supersonic","Only when it slows down","Only over cities"],1],[1,["It gets wider","It gets narrower, since sin α = 1/Mach","No change","It disappears"],1],[2,["The leather snaps","Its tip moves faster than sound, making a small sonic boom","Air rushes into a vacuum","It hits the ground"],1]]);

/* ---------- Chapter 16 numericals ---------- */
N(16,1,[
S(R`Find the wavelength in air of a 256 Hz sound.`,R`1.34 m`,[R`$\lambda = v/f = 343/256 = 1.34$ m`]),
S(R`Medical ultrasound of 5.0 MHz travels at 1540 m/s in tissue. Find the wavelength.`,R`0.308 mm`,[R`$\lambda = 1540/5.0\times10^6 = 3.08\times10^{-4}$ m`]),
L(R`A sound wave in air (343 m/s, density 1.20 kg/m³) has frequency 1000 Hz and displacement amplitude $1.0\times10^{-8}$ m. Find the pressure amplitude, using $p_{\max} = Bk A$ with $B = \rho v^2$.`,R`0.0259 Pa`,[R`$B = \rho v^2 = 1.20(343)^2 = 1.41\times10^5$ Pa.`,R`$k = 2\pi f/v = 2\pi(1000)/343 = 18.3$ rad/m.`,R`$p_{\max} = BkA = 1.41\times10^5(18.3)(1.0\times10^{-8}) = 0.0259$ Pa.`])]);
N(16,2,[
S(R`You see lightning and hear thunder 3.0 s later. How far away was the strike?`,R`1.03 km`,[R`Light arrives almost instantly; $d = vt = 343(3.0) = 1029$ m`]),
S(R`Find the speed of sound in air at 0 °C and at 30 °C, given 331 m/s at 0 °C and $v \propto \sqrt T$.`,R`331 m/s and 349 m/s`,[R`$v_{30} = 331\sqrt{303/273} = 331(1.054) = 349$ m/s`]),
S(R`Water has bulk modulus $2.2\times10^9$ Pa and density 1000 kg/m³. Find the speed of sound in water.`,R`1480 m/s`,[R`$v = \sqrt{B/\rho} = \sqrt{2.2\times10^6} = 1483$ m/s`]),
S(R`A sonar pulse returns from the sea bed after 0.80 s (1480 m/s). How deep is the water?`,R`592 m`,[R`The pulse goes down and back: $d = vt/2 = 1480(0.80)/2 = 592$ m`]),
L(R`You drop a stone into a well and hear the splash 2.50 s later. How deep is the well? (Sound 343 m/s.)`,R`28.6 m`,[R`Fall time $t_1$ and sound time $t_2$: $t_1 + t_2 = 2.50$, with $h = \tfrac12gt_1^2 = 343t_2$.`,R`Substitute $t_2 = 2.50 - t_1$: $4.90t_1^2 + 343t_1 - 857.5 = 0$.`,R`$t_1 = \dfrac{-343 + \sqrt{343^2 + 4(4.90)(857.5)}}{9.80} = \dfrac{-343+366.7}{9.80} = 2.416$ s.`,R`$h = 4.90(2.416)^2 = 28.6$ m. (Ignoring the sound delay would give 30.6 m.)`])]);
N(16,3,[
S(R`Find the sound level of a sound of intensity $1.0\times10^{-5}$ W/m².`,R`70 dB`,[R`$\beta = 10\log(I/I_0) = 10\log(10^7) = 70$ dB`]),
S(R`A rock concert is 110 dB. Find the intensity.`,R`0.10 W/m²`,[R`$I = I_0\,10^{\beta/10} = 10^{-12}(10^{11}) = 0.10$ W/m²`]),
S(R`By how many decibels does the level rise when intensity doubles?`,R`3.0 dB`,[R`$\Delta\beta = 10\log2 = 3.01$ dB`]),
S(R`One machine makes 80 dB. What level do ten identical machines make?`,R`90 dB`,[R`Ten times the intensity: $\Delta\beta = 10\log10 = 10$ dB`]),
L(R`A siren radiates 50 W uniformly. (a) Find the intensity and sound level 20 m away. (b) How far away is the level 80 dB?`,R`(a) 9.95 × 10⁻³ W/m², 100 dB (b) 199 m`,[R`$I = P/4\pi r^2 = 50/(4\pi\cdot400) = 9.95\times10^{-3}$ W/m².`,R`$\beta = 10\log(9.95\times10^9) = 100$ dB.`,R`80 dB is 20 dB less, i.e. intensity ÷100, so distance ×10: $r = 199$ m.`])]);
N(16,4,[
S(R`An open pipe is 0.50 m long. Find its fundamental frequency.`,R`343 Hz`,[R`Open at both ends: $f_1 = v/2L = 343/1.00 = 343$ Hz`]),
S(R`A pipe closed at one end is 0.50 m long. Find its first two resonant frequencies.`,R`172 Hz and 515 Hz`,[R`$f_1 = v/4L = 343/2.00 = 171.5$ Hz`,R`Only odd harmonics: $f_3 = 3f_1 = 515$ Hz`]),
S(R`How long must an open organ pipe be to sound 65.4 Hz (low C)?`,R`2.62 m`,[R`$L = v/2f = 343/130.8 = 2.62$ m`]),
L(R`A tuning fork of 512 Hz is held over a tube whose water level is lowered. Resonances are heard at air-column lengths of 16.5 cm and 50.0 cm. (a) Find the wavelength and speed of sound. (b) Why is the first length not exactly λ/4?`,R`(a) 0.670 m, 343 m/s (b) end correction`,[R`Successive resonances of a closed tube differ by $\lambda/2$: $\lambda = 2(0.500-0.165) = 0.670$ m.`,R`$v = f\lambda = 512(0.670) = 343$ m/s.`,R`$\lambda/4 = 0.1675$ m, a little more than 0.165 m: the antinode actually sits slightly beyond the open end (the end correction), so the first length is a bit short.`])]);
N(16,5,[
S(R`Two strings sound 440 Hz and 443 Hz. Find the beat frequency.`,R`3 Hz`,[R`$f_{beat} = |f_1 - f_2| = 3$ Hz`]),
S(R`A piano string and a 262 Hz tuning fork give 4 beats/s. When the string is tightened slightly, the beats slow. What was the string's frequency?`,R`258 Hz`,[R`Possible: 258 Hz or 266 Hz.`,R`Tightening raises the frequency; beats slowing means it moved toward 262 Hz, so it was 258 Hz.`]),
L(R`Two identical open pipes sound 343 Hz. One is lengthened by 1.0 cm. Find the beat frequency heard.`,R`6.7 Hz`,[R`Original length: $L = v/2f = 0.500$ m.`,R`New length 0.510 m: $f' = 343/1.020 = 336.3$ Hz.`,R`$f_{beat} = 343 - 336.3 = 6.7$ Hz.`])]);
N(16,6,[
S(R`An ambulance siren of 800 Hz approaches you at 30 m/s. What frequency do you hear?`,R`877 Hz`,[R`Source moving toward you: $f_L = f\,v/(v - v_S) = 800(343/313)$`,R`$f_L = 877$ Hz`]),
S(R`The same ambulance moves away at 30 m/s. What do you hear?`,R`736 Hz`,[R`$f_L = 800(343/373) = 736$ Hz`]),
S(R`You drive at 25 m/s toward a stationary 500 Hz horn. What do you hear?`,R`536 Hz`,[R`Listener moving toward source: $f_L = f(v + v_L)/v = 500(368/343) = 536$ Hz`]),
L(R`A bat flies at 10 m/s toward a wall, emitting 40.0 kHz. What frequency does it hear in the echo?`,R`42.4 kHz`,[R`The wall receives as a listener: $f_w = 40.0\,\dfrac{343}{343-10} = 41.20$ kHz.`,R`The wall re-emits $f_w$ as a stationary source; the bat is a moving listener: $f_{bat} = 41.20\,\dfrac{343+10}{343} = 42.4$ kHz.`,R`Combined: $f_{bat} = f\,\dfrac{v+v_b}{v-v_b} = 40.0(353/333) = 42.4$ kHz.`]),
L(R`A police car's 1200 Hz siren drives toward a car going the same direction ahead of it. The police car moves at 40 m/s and the car at 25 m/s. What frequency does the driver ahead hear?`,R`1259 Hz`,[R`General: $f_L = f\dfrac{v + v_L}{v + v_S}$, with the positive direction from listener to source.`,R`Listener moving away from source: $v_L = -25$; source moving toward listener: $v_S = -40$.`,R`$f_L = 1200\dfrac{343-25}{343-40} = 1200\dfrac{318}{303} = 1259$ Hz ≈ 1.26 kHz.`])]);
N(16,7,[
S(R`A jet flies at Mach 2.0. Find the half-angle of its shock cone.`,R`30°`,[R`$\sin\alpha = 1/M = 0.50$, so $\alpha = 30°$`]),
L(R`A plane flies at Mach 1.5 at an altitude of 8000 m. How long after it passes directly overhead do you hear the boom? (Sound 320 m/s at that height, assumed uniform.)`,R`18.6 s`,[R`$\sin\alpha = 1/1.5$, $\alpha = 41.8°$, so $\tan\alpha = 0.894$.`,R`The cone reaches you when the plane has gone a horizontal distance $x = h/\tan\alpha = 8000/0.894 = 8944$ m past you.`,R`Plane speed $= 1.5(320) = 480$ m/s; $t = 8944/480 = 18.6$ s.`,R`So the boom arrives 18.6 s after the plane is overhead.`])]);

/* ---------- Chapter 17 conversions ---------- */
M(17,1,[[0,["They are the same thing","Temperature says which way energy flows; heat is the energy that flows","Heat is measured in kelvin","Temperature is a form of energy stored"],1],[1,["To warm it up","To reach thermal equilibrium with your body","To clean it","To expand the glass"],1],[2,["Energy is conserved","If A and B are each in equilibrium with C, they are in equilibrium with each other","Entropy always increases","Absolute zero cannot be reached"],1]]);
M(17,2,[[0,["It is more modern","It starts at absolute zero, so many quantities are proportional to it","It has smaller steps","It is easier to measure"],1],[1,["No, 10 °C is 283 K","Yes, the steps are the same size","Only above 0 °C","No, a kelvin is smaller"],1],[2,["0°","−40°","100°","−273°"],1]]);
M(17,3,[[0,["Atoms get bigger","Atoms vibrate more and the lopsided forces push their average spacing apart","Heat adds mass","Bonds break"],1],[1,["It is a definition","It expands by α in each of three directions","Volume is harder to heat","It is only true for liquids"],1],[2,["The top is in sunlight","Water is densest at 4 °C, so colder water floats","Ice sinks","Salt rises"],1]]);
M(17,4,[[0,["The sand is darker only","Sand's specific heat is much smaller than water's","The sea reflects all sunlight","Sand is closer to the Sun"],1],[1,["No heat is used","Heat lost by hot parts equals heat gained by cold parts","Temperature is zero","Heat is created"],1],[2,["They are equal","c is per kilogram, C is per mole","c is per mole, C is per kilogram","C is for gases only"],1]]);
M(17,5,[[0,["The thermometer is broken","The heat breaks bonds instead of raising kinetic energy","Ice reflects heat","Heat leaks out at the same rate"],1],[1,["Sweat is cold","Evaporating sweat carries away its heat of vaporisation","Sweat reflects sunlight","Sweat conducts heat to the air faster than skin"],1],[2,["Liquid to gas","Solid straight to gas","Gas to liquid","Solid to liquid"],1]]);
M(17,6,[[0,["Metal is colder","Metal conducts heat from your hand faster","Wood is warmer","Metal is wetter"],1],[1,["Conduction","Radiation","Convection","None"],1],[2,["The glass is thicker","The still gas gap between panes has very low conductivity","They reflect all heat","They are airtight"],1]]);

/* ---------- Chapter 17 numericals ---------- */
N(17,2,[
S(R`Convert 37.0 °C to kelvin and Fahrenheit.`,R`310.2 K, 98.6 °F`,[R`$T = 37.0 + 273.15 = 310.2$ K`,R`$T_F = \tfrac95(37.0) + 32 = 98.6$ °F`]),
S(R`Convert −40 °F and 451 °F to Celsius.`,R`−40 °C and 233 °C`,[R`$T_C = \tfrac59(T_F - 32)$`,R`$\tfrac59(-72) = -40$ °C; $\tfrac59(419) = 233$ °C`]),
S(R`Liquid nitrogen boils at 77 K. Express this in °C and °F.`,R`−196 °C, −321 °F`,[R`$77 - 273 = -196$ °C`,R`$\tfrac95(-196) + 32 = -321$ °F`]),
S(R`A constant-volume gas thermometer reads 80.0 kPa at the triple point of water (273.16 K) and 109 kPa in boiling liquid. Find the liquid's temperature.`,R`372 K`,[R`$T = 273.16(p/p_{tp}) = 273.16(109/80.0) = 372$ K`])]);
N(17,3,[
S(R`A 30.0 m steel rail ($\alpha = 1.2\times10^{-5}$ K⁻¹) warms by 40 K. How much longer does it get?`,R`14.4 mm`,[R`$\Delta L = \alpha L_0\Delta T = 1.2\times10^{-5}(30.0)(40) = 0.0144$ m`]),
S(R`An aluminium plate ($\alpha = 2.4\times10^{-5}$ K⁻¹) has a 2.000 cm hole. Find its diameter after heating by 150 K.`,R`2.0072 cm`,[R`Holes expand like the material: $\Delta d = 2.4\times10^{-5}(2.000)(150) = 0.0072$ cm`]),
S(R`A 1.000 L glass flask is full of mercury at 20 °C ($\beta_{Hg} = 1.8\times10^{-4}$, $\beta_{glass} = 2.7\times10^{-5}$ K⁻¹). How much spills when heated to 100 °C?`,R`12.2 mL`,[R`Spill $= (\beta_{Hg} - \beta_{glass})V_0\Delta T$`,R`$= (1.53\times10^{-4})(1000\text{ mL})(80) = 12.2$ mL`]),
L(R`A steel rod ($\alpha = 1.2\times10^{-5}$ K⁻¹, $Y = 2.0\times10^{11}$ Pa) is clamped rigidly between two walls at 20 °C. Find the stress in it at 60 °C.`,R`9.6 × 10⁷ Pa (compressive)`,[R`Free expansion would give strain $\alpha\Delta T = 1.2\times10^{-5}(40) = 4.8\times10^{-4}$.`,R`The walls push it back by the same strain, so stress $= Y\alpha\Delta T$.`,R`$= 2.0\times10^{11}(4.8\times10^{-4}) = 9.6\times10^7$ Pa, compressive. Expansion gaps in bridges prevent this.`])]);
N(17,4,[
S(R`How much heat raises 2.0 kg of water from 20 °C to 100 °C?`,R`670 kJ`,[R`$Q = mc\Delta T = 2.0(4190)(80) = 6.70\times10^5$ J`]),
S(R`A 500 W heater warms 1.5 kg of water. How long to raise it 30 K?`,R`377 s`,[R`$Q = 1.5(4190)(30) = 1.886\times10^5$ J`,R`$t = Q/P = 377$ s ≈ 6.3 min`]),
S(R`1200 J raises 0.20 kg of a metal by 15 K. Find its specific heat.`,R`400 J/(kg·K)`,[R`$c = Q/(m\Delta T) = 1200/(0.20\times15) = 400$ J/(kg·K)`]),
L(R`A 0.150 kg block of copper ($c = 390$ J/kg·K) at 100 °C is dropped into 0.200 kg of water at 20.0 °C in an insulated cup. Find the final temperature.`,R`25.2 °C`,[R`Heat lost by copper = heat gained by water: $m_cc_c(100 - T) = m_wc_w(T - 20)$.`,R`$58.5(100 - T) = 838(T - 20)$.`,R`$5850 + 16760 = 896.5T$, so $T = 25.2$ °C.`,R`So the final temperature is 25.2 °C.`]),
L(R`A 70 kg person exercising produces 400 W of internal heat. If none were lost, how fast would body temperature rise? ($c_{body} = 3500$ J/kg·K)`,R`0.098 K per minute (5.9 K per hour)`,[R`$dT/dt = P/(mc) = 400/(70\times3500) = 1.63\times10^{-3}$ K/s.`,R`Per minute: 0.098 K; per hour: 5.9 K. Sweating and radiation must carry the heat away.`])]);
N(17,5,[
S(R`How much heat melts 0.50 kg of ice at 0 °C? ($L_f = 3.34\times10^5$ J/kg)`,R`167 kJ`,[R`$Q = mL_f = 0.50(3.34\times10^5) = 1.67\times10^5$ J`]),
S(R`How much heat boils away 0.25 kg of water at 100 °C? ($L_v = 2.26\times10^6$ J/kg)`,R`565 kJ`,[R`$Q = mL_v = 0.25(2.26\times10^6) = 5.65\times10^5$ J`]),
L(R`How much heat turns 1.00 kg of ice at −10 °C into steam at 100 °C? ($c_{ice} = 2100$ J/kg·K)`,R`3.03 MJ`,[R`Warm ice: $1.00(2100)(10) = 2.1\times10^4$ J.`,R`Melt: $3.34\times10^5$ J.`,R`Warm water: $1.00(4190)(100) = 4.19\times10^5$ J.`,R`Boil: $2.26\times10^6$ J.`,R`Total $= 3.03\times10^6$ J. Boiling takes about three quarters of it.`]),
L(R`You add 0.050 kg of ice at 0 °C to 0.30 kg of water at 25 °C. Find the final temperature.`,R`10.0 °C`,[R`Heat to melt all the ice: $0.050(3.34\times10^5) = 16{,}700$ J.`,R`Heat available cooling the water to 0 °C: $0.30(4190)(25) = 31{,}400$ J, so all the ice melts.`,R`Balance: $16{,}700 + 0.050(4190)T = 0.30(4190)(25 - T)$.`,R`$16{,}700 + 209.5T = 31{,}425 - 1257T$, so $T = 14{,}725/1466.5 = 10.0$ °C.`])]);
N(17,6,[
S(R`A glass window 1.5 m² and 4.0 mm thick ($k = 0.80$ W/m·K) has 20 K across it. Find the heat flow.`,R`6.0 kW`,[R`$H = kA\Delta T/L = 0.80(1.5)(20)/0.004 = 6000$ W`]),
S(R`A body of surface area 1.8 m² and emissivity 0.97 is at 306 K. Find the power it radiates.`,R`868 W`,[R`$P = e\sigma AT^4 = 0.97(5.67\times10^{-8})(1.8)(306)^4$`,R`$306^4 = 8.77\times10^9$; $P = 868$ W`]),
S(R`If an object's absolute temperature doubles, by what factor does its radiated power change?`,R`16`,[R`$P \propto T^4$; $2^4 = 16$`]),
L(R`The person above is in a room at 293 K. Find the net power lost by radiation.`,R`139 W`,[R`$P_{net} = e\sigma A(T^4 - T_s^4)$.`,R`$293^4 = 7.37\times10^9$, so $T^4 - T_s^4 = 1.40\times10^9$ K⁴.`,R`$P_{net} = 0.97(5.67\times10^{-8})(1.8)(1.40\times10^9) = 139$ W.`]),
L(R`A wall has 2.0 cm of wood ($k = 0.12$) outside and 3.0 cm of foam ($k = 0.030$ W/m·K) inside. The inside is 20 °C and outside −10 °C. Find the heat flow per m² and the temperature at the wood–foam boundary.`,R`25.7 W/m²; −5.7 °C`,[R`Thermal resistances per m²: wood $0.020/0.12 = 0.167$, foam $0.030/0.030 = 1.000$ m²K/W.`,R`$H/A = 30/1.167 = 25.7$ W/m².`,R`Drop across wood $= 25.7(0.167) = 4.3$ K, so the boundary is at $-10 + 4.3 = -5.7$ °C.`])]);
N(17,1,[
S(R`Two thermometers both read 22 °C in a room. One is then placed in contact with a block already at equilibrium with the room. What does it read?`,R`22 °C`,[R`By the zeroth law, the block, the room and the thermometer are all in thermal equilibrium, so it reads 22 °C.`])]);
})();
