/* Physicstos · Chapter 1 numerical problems (answer + step-by-step solution hidden). Original problems. */
(()=>{const R=String.raw,B=window.PT_CH[1].topics;const N=(i,arr)=>{const t=B[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});

N(1,[
S("A ball is dropped from 20.0 m. Model it as a point with no air resistance (g = 9.80 m/s²). How long does it take to fall?","2.02 s",[R`Model: \(y = \tfrac12gt^2\).`,R`\(t = \sqrt{2y/g} = \sqrt{40.0/9.80} = 2.02\) s.`]),
S("The measured fall time in the problem above is 2.10 s. By what percentage does the model disagree, and what does that suggest?","About 4%; the model ignores air resistance, which slows the real ball",[R`Difference: \((2.10 - 2.02)/2.02 = 0.040 = 4\%\).`,R`The real ball takes longer, so something the model ignored (air resistance) matters a little. A better model would include it.`]),
L("A student models a car's stopping distance as d = v²/(2a) with a = 7.0 m/s². (a) Predict d for 20 m/s and 30 m/s. (b) Tests give 29 m and 66 m. Which prediction fits better, and what might the model be missing?","(a) 28.6 m and 64.3 m; (b) both fit within about 3%; the model leaves out reaction time and changing grip",[R`(a) \(d = 20^2/14 = 28.6\) m and \(30^2/14 = 64.3\) m.`,R`(b) 29 vs 28.6 (1.4% off) and 66 vs 64.3 (2.6% off): both close.`,R`The model treats braking as perfectly constant and ignores the driver's reaction time; adding reaction time would give larger distances.`])]);

N(2,[
S("Write 5.2 μs in seconds.",R`\(5.2\times10^{-6}\) s`,[R`micro (μ) = \(10^{-6}\), so \(5.2\ \mu\text{s} = 5.2\times10^{-6}\) s.`]),
S("A processor runs at 3.0 GHz. What is the time for one clock cycle?","0.33 ns",[R`\(f = 3.0\times10^9\) Hz.`,R`\(T = 1/f = 3.3\times10^{-10}\) s \(= 0.33\) ns.`]),
S("How many nanometres are in 1 millimetre?",R`\(10^6\) nm`,[R`1 mm = \(10^{-3}\) m and 1 nm = \(10^{-9}\) m.`,R`\(10^{-3}/10^{-9} = 10^6\).`]),
S("Express 72 km/h in m/s.","20 m/s",[R`\(72\ \tfrac{\text{km}}{\text{h}}\times\tfrac{1000\ \text{m}}{1\ \text{km}}\times\tfrac{1\ \text{h}}{3600\ \text{s}} = 20\) m/s.`]),
S("How many joules are in 1 kilowatt-hour?",R`\(3.6\times10^6\) J`,[R`1 kW = 1000 J/s and 1 h = 3600 s.`,R`\(1000\times3600 = 3.6\times10^6\) J.`]),
S("Convert a density of 1.00 g/cm³ to kg/m³.","1000 kg/m³",[R`\(1\ \text{g} = 10^{-3}\) kg; \(1\ \text{cm}^3 = 10^{-6}\ \text{m}^3\).`,R`\(10^{-3}/10^{-6} = 1000\) kg/m³.`]),
L("A light-year is the distance light travels in one year (c = 3.00 × 10⁸ m/s, 1 yr = 3.156 × 10⁷ s). (a) Find it in metres. (b) The nearest star is 4.24 light-years away. How far is that in km?",R`(a) \(9.47\times10^{15}\) m; (b) \(4.02\times10^{13}\) km`,[R`(a) \(d = ct = (3.00\times10^8)(3.156\times10^7) = 9.47\times10^{15}\) m.`,R`(b) \(4.24\times9.47\times10^{15} = 4.02\times10^{16}\) m.`,R`Divide by 1000: \(4.02\times10^{13}\) km.`]),
L("A human hair is 80 μm thick. A virus is 100 nm across. (a) How many viruses fit side by side across the hair? (b) Write both sizes in metres in scientific notation.",R`(a) 800; (b) \(8.0\times10^{-5}\) m and \(1.0\times10^{-7}\) m`,[R`Hair: \(80\times10^{-6} = 8.0\times10^{-5}\) m. Virus: \(100\times10^{-9} = 1.0\times10^{-7}\) m.`,R`Ratio: \(8.0\times10^{-5}/1.0\times10^{-7} = 800\).`])]);

N(3,[
S("Convert 60 mi/h to m/s (1 mi = 1609 m).","26.8 m/s",[R`\(60\times1609 = 96\,540\) m per hour.`,R`\(96\,540/3600 = 26.8\) m/s.`]),
S("Convert 2.0 L to cubic metres.",R`\(2.0\times10^{-3}\ \text{m}^3\)`,[R`1 L = 1000 cm³ = \(10^{-3}\ \text{m}^3\).`,R`\(2.0\ \text{L} = 2.0\times10^{-3}\ \text{m}^3\).`]),
S("An area is 4047 m². Express it in km².",R`\(4.047\times10^{-3}\ \text{km}^2\)`,[R`\(1\ \text{km}^2 = (1000\ \text{m})^2 = 10^6\ \text{m}^2\).`,R`\(4047/10^6 = 4.047\times10^{-3}\ \text{km}^2\). Remember to square the factor.`]),
S("Show that T = 2π√(m/k) has units of seconds (k in N/m).","√(kg/(kg/s²)) = s ✓",[R`N/m = (kg·m/s²)/m = kg/s².`,R`\(m/k\) has units kg ÷ (kg/s²) = s².`,R`Square root: s. 2π has no units, so T is in seconds ✓.`]),
S("Find the SI units of G in F = Gm₁m₂/r².",R`N·m²/kg² = m³/(kg·s²)`,[R`\(G = Fr^2/(m_1m_2)\).`,R`Units: N·m²/kg² = (kg·m/s²)(m²)/kg² = m³/(kg·s²).`]),
L("A car uses 8.0 L of fuel per 100 km. (a) How many km does it go per litre? (b) Convert to miles per US gallon (1 mi = 1.609 km, 1 gal = 3.785 L).","(a) 12.5 km/L; (b) 29.4 mi/gal",[R`(a) \(100/8.0 = 12.5\) km/L.`,R`(b) \(12.5\ \tfrac{\text{km}}{\text{L}}\times\tfrac{1\ \text{mi}}{1.609\ \text{km}}\times\tfrac{3.785\ \text{L}}{1\ \text{gal}}\).`,R`\(= 12.5\times2.352 = 29.4\) mi/gal.`]),
L("A steel cube is 3.00 cm on each side; steel's density is 7.80 g/cm³. Find its volume in m³ and its mass in kg.",R`\(2.70\times10^{-5}\ \text{m}^3\); 0.211 kg`,[R`Volume: \(3.00^3 = 27.0\ \text{cm}^3\).`,R`In m³: \(27.0\times10^{-6} = 2.70\times10^{-5}\ \text{m}^3\).`,R`Mass: \(27.0\times7.80 = 210.6\) g = 0.211 kg.`,R`Check with SI density 7800 kg/m³: \(7800\times2.70\times10^{-5} = 0.211\) kg ✓.`]),
L("Someone proposes the distance fallen from rest is d = ½gt³. Use units to show the formula must be wrong, and fix it.","Units give m/s² × s³ = m·s, not m; correct form is d = ½gt²",[R`Units of \(gt^3\): (m/s²)(s³) = m·s.`,R`A distance must be in m, so the formula fails.`,R`To get metres we need (m/s²)(s²): \(d = \tfrac12gt^2\).`])]);

N(4,[
S("Add with correct significant figures: 12.3 m + 4.567 m.","16.9 m",[R`Exact sum: 16.867 m.`,R`12.3 is known only to tenths, so round to tenths: 16.9 m.`]),
S("Multiply with correct significant figures: 3.14 × 2.1.","6.6",[R`Exact: 6.594.`,R`2.1 has 2 significant figures, so the answer has 2: 6.6.`]),
S("A length is 25.0 ± 0.5 cm. What is the percentage uncertainty?","2%",[R`\(0.5/25.0 = 0.02 = 2\%\).`]),
S("How many significant figures does 4.020 × 10³ have?","4",[R`All digits in 4.020 count, including the final zero after the decimal point: 4.`]),
S("Measurements of g: 9.78, 9.82, 9.80, 9.76 m/s². Give the mean and a sensible spread.","9.79 ± 0.03 m/s²",[R`Mean: \((9.78 + 9.82 + 9.80 + 9.76)/4 = 9.79\) m/s².`,R`The values lie within about 0.03 of the mean: \(9.79\pm0.03\) m/s².`]),
L("A rectangle measures (5.2 ± 0.1) cm by (3.1 ± 0.1) cm. Find its area and the uncertainty.","16 ± 1 cm² (more exactly 16.1 ± 0.8 cm²)",[R`Area: \(5.2\times3.1 = 16.12\ \text{cm}^2\).`,R`Fractional uncertainties add for a product: \(0.1/5.2 + 0.1/3.1 = 0.019 + 0.032 = 0.052\).`,R`Uncertainty: \(0.052\times16.12 = 0.83\ \text{cm}^2\).`,R`Result: \(16.1\pm0.8\ \text{cm}^2\).`]),
L("A sphere's radius is 2.0 ± 0.1 cm. Find its volume and uncertainty.",R`\(34\pm5\ \text{cm}^3\)`,[R`\(V = \tfrac43\pi r^3 = \tfrac43\pi(8.0) = 33.5\ \text{cm}^3\).`,R`Fractional uncertainty of r: \(0.1/2.0 = 5\%\).`,R`For \(r^3\) it triples: 15%.`,R`\(0.15\times33.5 = 5.0\): \(V = 34\pm5\ \text{cm}^3\).`]),
L("20 swings of a pendulum take 36.4 ± 0.2 s. Find the period and its uncertainty. Why time 20 swings instead of one?","T = 1.820 ± 0.010 s; the timing error is shared over 20 swings",[R`\(T = 36.4/20 = 1.820\) s.`,R`Uncertainty: \(0.2/20 = 0.010\) s.`,R`Reaction-time error (about 0.2 s) is the same for 1 swing or 20, so dividing by 20 makes it 20 times smaller per swing.`])]);

N(5,[
S("Estimate the number of breaths you take in an 80-year life (about 15 per minute).",R`about \(6\times10^8\), order \(10^9\)`,[R`Minutes in 80 years: \(80\times365\times24\times60 \approx 4.2\times10^7\).`,R`\(\times15 \approx 6.3\times10^8\), order of magnitude \(10^9\).`]),
S("Estimate the mass of air in a classroom 10 m × 8 m × 3 m (air density ≈ 1.2 kg/m³).","about 300 kg",[R`Volume \(= 240\ \text{m}^3\).`,R`Mass \(\approx 240\times1.2 = 288\) kg, roughly 300 kg.`]),
S("About how many seconds are in one year?",R`\(3.2\times10^7\) s (about \(\pi\times10^7\))`,[R`\(365\times24\times3600 = 3.15\times10^7\) s.`]),
S("How many Earth circumferences (4.0 × 10⁷ m) fit into the Earth–Moon distance (3.84 × 10⁸ m)?","about 10",[R`\(3.84\times10^8/4.0\times10^7 = 9.6 \approx 10\).`]),
L("Estimate the yearly water use of a city of 1 million people using 150 L each per day. Give the answer in m³ and compare with a 50 m Olympic pool (2500 m³).",R`about \(5.5\times10^7\ \text{m}^3\), roughly 22 000 pools`,[R`Daily: \(10^6\times150 = 1.5\times10^8\) L = \(1.5\times10^5\ \text{m}^3\).`,R`Yearly: \(\times365 = 5.5\times10^7\ \text{m}^3\).`,R`Pools: \(5.5\times10^7/2500 \approx 2.2\times10^4\).`]),
L("Estimate how many times your heart beats while you read this book, assuming 40 hours of reading at 70 beats/min.",R`about \(1.7\times10^5\)`,[R`40 h = 2400 min.`,R`\(2400\times70 = 1.68\times10^5\), order \(10^5\).`])]);

N(6,[
S("You walk 3.0 km east then 4.0 km north. Find your displacement.","5.0 km at 53° north of east",[R`Perpendicular legs: \(R = \sqrt{3.0^2 + 4.0^2} = 5.0\) km.`,R`Angle: \(\tan^{-1}(4.0/3.0) = 53^\circ\) north of east.`]),
S("Two 10 N forces act at 60° to each other. Find the size of their sum.","17.3 N, at 30° to each force",[R`Law of cosines: \(R^2 = 10^2 + 10^2 + 2(10)(10)\cos60^\circ = 300\).`,R`\(R = 17.3\) N; by symmetry it bisects the angle (30° from each).`]),
S("Vectors of size 6 and 8 are added. What are the largest, smallest and perpendicular sums?","14, 2 and 10",[R`Same direction: 6 + 8 = 14. Opposite: 8 − 6 = 2. Perpendicular: \(\sqrt{36 + 64} = 10\).`]),
S("A = 5.0 m east and B = 5.0 m north. Find A − B.","7.1 m at 45° south of east",[R`\(\vec A - \vec B = \vec A + (-\vec B)\), and \(-\vec B\) is 5.0 m south.`,R`5.0 east + 5.0 south: \(\sqrt{50} = 7.1\) m at 45° south of east.`]),
L("A hiker walks 2.0 km at 30° north of east, then 3.0 km due west. Find the size and direction of her displacement.","1.6 km at 38° north of west",[R`First leg: \((2.0\cos30^\circ, 2.0\sin30^\circ) = (1.73, 1.00)\) km.`,R`Second leg: \((-3.00, 0)\) km.`,R`Sum: \((-1.27, 1.00)\) km.`,R`Size \(\sqrt{1.27^2 + 1.00^2} = 1.61\) km; angle \(\tan^{-1}(1.00/1.27) = 38^\circ\) north of west.`]),
L("Three ropes pull on a ring: 100 N east, 80 N north and F at an unknown direction. The ring stays still. Find F.","128 N at 39° south of west",[R`Equilibrium: \(\vec F = -(\text{100 N east} + \text{80 N north})\).`,R`So F points west and south with components (−100, −80) N.`,R`Size \(\sqrt{100^2 + 80^2} = 128\) N; angle \(\tan^{-1}(80/100) = 39^\circ\) south of west.`])]);

N(7,[
S("A = 12 m at 30° above +x. Find its components.","Aₓ = 10.4 m, A_y = 6.0 m",[R`\(A_x = 12\cos30^\circ = 10.4\) m.`,R`\(A_y = 12\sin30^\circ = 6.0\) m.`]),
S("A = 20 N at 210° from +x. Find its components.","Aₓ = −17.3 N, A_y = −10.0 N",[R`\(A_x = 20\cos210^\circ = -17.3\) N.`,R`\(A_y = 20\sin210^\circ = -10.0\) N (third quadrant: both negative).`]),
S("A vector has components (−5.0, 12) m. Find its size and direction.","13 m at 113° from +x",[R`\(\sqrt{25 + 144} = 13\) m.`,R`\(\tan^{-1}(12/-5) = -67^\circ\) on a calculator; Aₓ < 0, so add 180°: 113°.`]),
L("Add A = 4.0 m at 0°, B = 6.0 m at 90° and C = 5.0 m at 210°.","3.5 m at 95° from +x",[R`C: \((5\cos210^\circ, 5\sin210^\circ) = (-4.33, -2.50)\).`,R`\(R_x = 4.0 + 0 - 4.33 = -0.33\) m; \(R_y = 0 + 6.0 - 2.50 = 3.50\) m.`,R`\(R = \sqrt{0.33^2 + 3.50^2} = 3.52\) m.`,R`Angle: \(\tan^{-1}(3.50/-0.33)\): second quadrant, 95.4°.`]),
L("A plane flies 200 km at 30° north of east, then 150 km at 45° west of north. How far and in which direction is it from the start?","217 km at 72° north of east",[R`Leg 1: \((200\cos30^\circ, 200\sin30^\circ) = (173.2, 100.0)\) km.`,R`Leg 2 (45° west of north): \((-150\sin45^\circ, 150\cos45^\circ) = (-106.1, 106.1)\) km.`,R`Sum: \((67.1, 206.1)\) km.`,R`Distance \(\sqrt{67.1^2 + 206.1^2} = 217\) km; angle \(\tan^{-1}(206.1/67.1) = 72^\circ\) north of east.`]),
L("A box is pulled by 50 N at 25° above the horizontal and pushed by 30 N at 10° below the horizontal in the same forward direction. Find the total horizontal and vertical force.","Horizontal 74.9 N; vertical 15.9 N upward",[R`Pull: \((50\cos25^\circ, 50\sin25^\circ) = (45.3, 21.1)\) N.`,R`Push: \((30\cos10^\circ, -30\sin10^\circ) = (29.5, -5.2)\) N.`,R`Total: \((74.9, 15.9)\) N.`])]);

N(8,[
S(R`Find the unit vector along \(\vec A = 3\hat\imath + 4\hat\jmath\).`,R`\(0.6\hat\imath + 0.8\hat\jmath\)`,[R`\(|\vec A| = 5\).`,R`\(\hat A = \vec A/5 = 0.6\hat\imath + 0.8\hat\jmath\).`]),
S(R`Find the unit vector along \(2\hat\imath - \hat\jmath + 2\hat k\).`,R`\(\tfrac23\hat\imath - \tfrac13\hat\jmath + \tfrac23\hat k\)`,[R`Size: \(\sqrt{4 + 1 + 4} = 3\).`,R`Divide each component by 3.`]),
S(R`\(\vec A = 4\hat\imath - 3\hat\jmath\), \(\vec B = -2\hat\imath + 5\hat\jmath\). Find \(\vec A + \vec B\) and \(\vec A - \vec B\) with their sizes.`,R`\(2\hat\imath + 2\hat\jmath\) (2.83); \(6\hat\imath - 8\hat\jmath\) (10)`,[R`Sum: \((4 - 2)\hat\imath + (-3 + 5)\hat\jmath = 2\hat\imath + 2\hat\jmath\), size \(\sqrt8 = 2.83\).`,R`Difference: \(6\hat\imath - 8\hat\jmath\), size 10.`]),
S(R`Write a vector of length 10 pointing along \(\hat\imath + \hat\jmath + \hat k\).`,R`\(5.77(\hat\imath + \hat\jmath + \hat k)\)`,[R`Unit vector: \((\hat\imath + \hat\jmath + \hat k)/\sqrt3\).`,R`Times 10: each component \(10/\sqrt3 = 5.77\).`]),
L("A drone moves from P(1, 2, −1) m to Q(4, −2, 11) m. Find the displacement vector, its size and the unit vector in that direction.",R`\(3\hat\imath - 4\hat\jmath + 12\hat k\) m; 13 m; \((3\hat\imath - 4\hat\jmath + 12\hat k)/13\)`,[R`\(\Delta\vec r = (4 - 1)\hat\imath + (-2 - 2)\hat\jmath + (11 + 1)\hat k\).`,R`Size \(\sqrt{9 + 16 + 144} = 13\) m.`,R`Unit vector: divide by 13.`])]);

N(9,[
S(R`\(\vec A = (2, 3)\), \(\vec B = (4, -1)\). Find \(\vec A\cdot\vec B\) and the angle between them.`,"5; 70°",[R`\(\vec A\cdot\vec B = 8 - 3 = 5\).`,R`\(|A| = 3.61\), \(|B| = 4.12\); \(\cos\phi = 5/14.87 = 0.336\).`,R`\(\phi = 70^\circ\).`]),
S("A force (10, 5) N moves an object by (3, 0) m. How much work does it do (W = F·d)?","30 J",[R`\(W = 10(3) + 5(0) = 30\) J.`]),
S(R`Find \(\vec A\times\vec B\) for \(\vec A = (1, 2, 0)\), \(\vec B = (3, 1, 0)\).`,R`\((0, 0, -5)\)`,[R`Only the z-component survives: \(A_xB_y - A_yB_x = 1(1) - 2(3) = -5\).`]),
S("Find the area of the parallelogram made by (3, 0, 0) and (1, 4, 0).","12 square units",[R`Cross product z-component: \(3(4) - 0(1) = 12\).`,R`Area \(= |\vec A\times\vec B| = 12\).`]),
S("Find the angle between (1, 1, 0) and (0, 1, 1).","60°",[R`Dot product = 1; each length \(\sqrt2\).`,R`\(\cos\phi = 1/2\), \(\phi = 60^\circ\).`]),
L(R`\(\vec A = (2, -1, 3)\), \(\vec B = (1, 4, -2)\). Find \(\vec A\cdot\vec B\), \(\vec A\times\vec B\), the angle between them, and check that \(|\vec A\times\vec B| = AB\sin\phi\).`,R`\(-8\); \((-10, 7, 9)\); 118°; 15.2 = 15.2 ✓`,[R`Dot: \(2 - 4 - 6 = -8\).`,R`Cross: \((A_yB_z - A_zB_y,\ A_zB_x - A_xB_z,\ A_xB_y - A_yB_x) = (2 - 12,\ 3 + 4,\ 8 + 1) = (-10, 7, 9)\).`,R`\(|A| = \sqrt{14}\), \(|B| = \sqrt{21}\), \(AB = 17.15\). \(\cos\phi = -8/17.15 = -0.466\), \(\phi = 117.8^\circ\).`,R`\(|\vec A\times\vec B| = \sqrt{100 + 49 + 81} = 15.17\); \(AB\sin\phi = 17.15(0.885) = 15.17\) ✓.`]),
L("A 25 N force acts on a spanner at point r = (0.20, 0.10, 0) m, with F = (0, 25, 0) N. Find the torque τ = r × F and its size.",R`\(\vec\tau = (0, 0, 5.0)\) N·m; 5.0 N·m`,[R`z-component: \(r_xF_y - r_yF_x = 0.20(25) - 0.10(0) = 5.0\).`,R`x and y components are zero because both vectors lie in the xy-plane.`,R`Torque 5.0 N·m along +z (anticlockwise seen from above).`])]);
})();
