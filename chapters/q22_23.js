/* Physicstos · Chapters 22–23: numerical problems; short questions turned into option-based practice questions. Original. k = 8.99 × 10⁹, ε₀ = 8.854 × 10⁻¹² C²/(N·m²). */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 22 conversions ---------- */
M(22,1,[[0,["When the field is perpendicular to the surface","When the field lies along the surface","When the area is large","Never"],1],[1,["Negative","Positive","Zero","It depends on the charge"],1]]);
M(22,2,[[0,["The field is constant","Area grows as r² while E falls as 1/r²","The charge spreads out","Flux is always zero"],1],[1,["The surface is a circle","The integral is over a closed surface","The field is circular","It is a line integral"],1]]);
M(22,3,[[0,["Yes, always","No; only the net enclosed charge is zero","Yes, if the surface is a sphere","Only inside conductors"],1],[1,["No, not at all","Yes, it changes E, but its net flux through the surface is zero","Yes, it adds to the flux","Only if it is negative"],1]]);
M(22,4,[[0,["The rod has no field","Not enough symmetry to keep E constant on a surface","Gauss's law fails for rods","The charge is too small"],1],[1,["It isn't; it falls as 1/r","Farther pieces contribute at better angles, which exactly compensates","The sheet's charge grows","It is a coincidence"],1],[2,["It is zero everywhere","It grows linearly with r, from zero at the centre","It falls as 1/r²","It is constant"],1]]);
M(22,5,[[0,["Conductors have no charge","Otherwise free charges would move","The field is blocked by atoms","It is a definition"],1],[1,["The rubber tyres insulate you","The metal body is a Faraday cage","Lightning avoids cars","Glass blocks lightning"],1],[2,["It looks better","Charge concentrates at points, giving a strong field that discharges safely","Points attract rain","It is cheaper"],1]]);

/* ---------- Chapter 22 numericals ---------- */
N(22,1,[
S(R`A uniform field of 2.0 × 10³ N/C passes through a 0.10 m² flat surface at 30° to the surface normal. Find the flux.`,R`173 N·m²/C`,[R`$\Phi = EA\cos\varphi = 2000(0.10)\cos30° = 173$ N·m²/C`]),
S(R`The same surface is turned so the field lies in its plane. Find the flux.`,R`0`,[R`$\varphi = 90°$, $\cos90° = 0$`]),
L(R`A cube of side 0.20 m sits in a uniform field of 500 N/C along +x. Find the flux through each face and the total.`,R`±20 N·m²/C on the x-faces; 0 elsewhere; total 0`,[R`Face facing +x: $+EA = 500(0.040) = +20$ N·m²/C.`,R`Face facing −x: $-20$ N·m²/C.`,R`The other four faces are parallel to E: 0. Total 0, as there is no charge inside.`])]);
N(22,2,[
S(R`Find the flux through a sphere of radius 0.30 m around a 2.0 μC point charge at its centre.`,R`2.26 × 10⁵ N·m²/C`,[R`$\Phi = q/\epsilon_0 = 2.0\times10^{-6}/8.854\times10^{-12} = 2.26\times10^5$ N·m²/C`]),
S(R`What happens to that flux if the radius is doubled?`,R`Unchanged`,[R`Flux depends only on enclosed charge, not on the radius`])]);
N(22,3,[
S(R`A closed surface encloses +3.0 nC and −5.0 nC. Find the net flux.`,R`−226 N·m²/C`,[R`$\Phi = (3.0 - 5.0)\times10^{-9}/8.854\times10^{-12} = -226$ N·m²/C`]),
S(R`The net flux out of a closed box is 4.5 × 10³ N·m²/C. Find the charge inside.`,R`39.8 nC`,[R`$q = \epsilon_0\Phi = 8.854\times10^{-12}(4500) = 3.98\times10^{-8}$ C`]),
L(R`A charge of 6.0 μC sits at the centre of a cube. Find the flux through one face. How would this change if the charge were moved (still inside)?`,R`1.13 × 10⁵ N·m²/C; total unchanged, but face fluxes become unequal`,[R`Total flux $= q/\epsilon_0 = 6.78\times10^5$ N·m²/C.`,R`By symmetry each of the 6 faces gets 1/6: $1.13\times10^5$ N·m²/C.`,R`Moving the charge keeps the total but makes the faces unequal.`])]);
N(22,4,[
S(R`Find the field 5.0 cm from a long line of charge with λ = 3.0 μC/m.`,R`1.08 × 10⁶ N/C`,[R`$E = \lambda/(2\pi\epsilon_0 r) = 2k\lambda/r = 2(8.99\times10^9)(3.0\times10^{-6})/0.050$`,R`$E = 1.08\times10^6$ N/C`]),
S(R`A large sheet has σ = 4.0 μC/m². Find the field near it.`,R`2.26 × 10⁵ N/C`,[R`$E = \sigma/2\epsilon_0 = 4.0\times10^{-6}/(1.771\times10^{-11}) = 2.26\times10^5$ N/C`]),
S(R`Two large parallel plates carry ±5.0 nC/m². Find the field between them and outside.`,R`565 N/C between; 0 outside`,[R`Between: $E = \sigma/\epsilon_0 = 5.0\times10^{-9}/8.854\times10^{-12} = 565$ N/C`,R`Outside the two sheets' fields cancel`]),
L(R`A solid sphere of radius 0.10 m carries 8.0 nC spread uniformly through its volume. Find E at r = 0.05 m, 0.10 m and 0.20 m.`,R`3.6, 7.2 and 1.8 kN/C`,[R`Surface: $E = kQ/R^2 = 8.99\times10^9(8\times10^{-9})/0.010 = 7190$ N/C.`,R`Inside: $E = kQr/R^3$; at 0.05 m: $7190(0.5) = 3600$ N/C.`,R`Outside: $E = kQ/r^2$; at 0.20 m: $7190/4 = 1800$ N/C.`]),
L(R`A long conducting cylinder (radius 2.0 cm) carries 50 nC per metre. Find E at 1.0 cm, 3.0 cm and 10 cm from the axis.`,R`0; 3.0 × 10⁴ N/C; 9.0 × 10³ N/C`,[R`Inside a conductor E = 0.`,R`Outside: $E = 2k\lambda/r$; at 0.030 m: $2(8.99\times10^9)(5\times10^{-8})/0.030 = 3.0\times10^4$ N/C.`,R`At 0.10 m: $8.99\times10^3$ N/C.`])]);
N(22,5,[
S(R`A conducting sphere of radius 0.15 m carries 12 nC. Find the field just outside and the surface charge density.`,R`4.8 × 10³ N/C; 42.4 nC/m²`,[R`$E = kQ/R^2 = 8.99\times10^9(1.2\times10^{-8})/0.0225 = 4790$ N/C`,R`$\sigma = Q/4\pi R^2 = 1.2\times10^{-8}/0.283 = 4.24\times10^{-8}$ C/m²; check $E = \sigma/\epsilon_0$ ✓`]),
L(R`A hollow conductor has no net charge. A +4.0 nC point charge is placed in its cavity. Find the charge on the inner and outer surfaces.`,R`−4.0 nC inside; +4.0 nC outside`,[R`A Gaussian surface inside the metal has E = 0, so it encloses zero charge: the inner surface carries −4.0 nC.`,R`The conductor is neutral, so the outer surface carries +4.0 nC.`])]);

/* ---------- Chapter 23 conversions ---------- */
M(23,1,[[0,["Because charges are small","The electric force is conservative","Because of Gauss's law","Because fields are uniform"],1],[1,["They repel","They attract; work is needed to separate them","They are at rest","There is no force"],1],[2,["A unit of voltage","The energy an electron gains across 1 V: 1.602 × 10⁻¹⁹ J","A unit of charge","A unit of power"],1]]);
M(23,2,[[0,["They are the same","Potential energy belongs to a charge; potential is energy per unit charge","Potential is a vector","Potential energy has no units"],1],[1,["From low to high potential","From high to low potential, along the field","At right angles to the field","It stays still"],1],[2,["They are different units","1 V/m = 1 J/(C·m) = 1 N/C","Only in vacuum","Only for uniform fields"],1]]);
M(23,3,[[0,["Potentials are smaller","Potentials are scalars; fields are vectors","Fields cannot be added","Potentials are always positive"],1],[1,["Zero","Constant, equal to the surface value kQ/R","It rises toward the centre","It falls as 1/r"],1],[2,["No, never","Yes, e.g. midway between equal and opposite charges","Only at infinity","Only inside conductors"],1]]);
M(23,4,[[0,["The force is zero there","The potential energy doesn't change","The charge is held still","The field is parallel to the path"],1],[1,["Yes, often","No, a point would have two potentials","Only in conductors","Only for point charges"],1]]);
M(23,5,[[0,["Very large","Zero","Equal to V","It points along V"],1],[1,["It is a convention with no meaning","The field points toward decreasing potential","Charges are negative","To make units work"],1]]);

/* ---------- Chapter 23 numericals ---------- */
N(23,1,[
S(R`Find the potential energy of two charges +3.0 μC and −4.0 μC that are 0.20 m apart.`,R`−0.539 J`,[R`$U = kq_1q_2/r = 8.99\times10^9(3\times10^{-6})(-4\times10^{-6})/0.20 = -0.539$ J`]),
S(R`An electron is accelerated through 5000 V. Find its kinetic energy in eV and J.`,R`5000 eV = 8.01 × 10⁻¹⁶ J`,[R`$K = eV = 5000$ eV $= 5000(1.602\times10^{-19}) = 8.01\times10^{-16}$ J`]),
S(R`Find the speed of the electron in the previous problem.`,R`4.19 × 10⁷ m/s`,[R`$v = \sqrt{2K/m} = \sqrt{2(8.01\times10^{-16})/9.11\times10^{-31}} = 4.19\times10^7$ m/s`]),
L(R`Find the total potential energy of three charges of +2.0 μC at the corners of an equilateral triangle with side 0.10 m. How much work assembled them?`,R`1.08 J`,[R`Three pairs, each $U = 8.99\times10^9(4\times10^{-12})/0.10 = 0.360$ J.`,R`$U_{tot} = 3(0.360) = 1.08$ J, equal to the work needed to bring them in from far away.`]),
L(R`A proton is fired straight at a stationary gold nucleus (charge +79e) with 5.0 MeV of kinetic energy. Find its closest approach.`,R`2.27 × 10⁻¹⁴ m`,[R`At closest approach all K becomes U: $K = k(e)(79e)/r$.`,R`$K = 5.0\times10^6(1.602\times10^{-19}) = 8.01\times10^{-13}$ J.`,R`$r = 79ke^2/K = 79(8.99\times10^9)(2.566\times10^{-38})/8.01\times10^{-13} = 2.27\times10^{-14}$ m: still larger than the nucleus.`])]);
N(23,2,[
S(R`A 2.0 μC charge moves from a point at 200 V to one at 50 V. Find the work done by the field.`,R`+3.0 × 10⁻⁴ J`,[R`$W = q(V_a - V_b) = 2.0\times10^{-6}(150) = 3.0\times10^{-4}$ J`]),
S(R`Two plates 4.0 mm apart have 12 V across them. Find the field between them.`,R`3.0 × 10³ V/m`,[R`$E = V/d = 12/0.0040 = 3000$ V/m`]),
S(R`How much work does it take to move an electron from the + plate to the − plate of a 9.0 V battery?`,R`1.44 × 10⁻¹⁸ J (9.0 eV)`,[R`$W = qΔV$ with $q = -e$, $ΔV = -9.0$ V: $W = 9.0$ eV $= 1.44\times10^{-18}$ J`]),
L(R`A proton starts from rest at the positive plate of a parallel-plate setup with 2000 V across 1.0 cm. Find (a) the field, (b) its speed at the negative plate, (c) the time taken.`,R`(a) 2.0 × 10⁵ V/m (b) 6.19 × 10⁵ m/s (c) 32 ns`,[R`$E = 2000/0.010 = 2.0\times10^5$ V/m.`,R`$\tfrac12mv^2 = eV$: $v = \sqrt{2(1.602\times10^{-19})(2000)/1.673\times10^{-27}} = 6.19\times10^5$ m/s.`,R`Uniform acceleration from rest: $t = 2d/v = 0.020/6.19\times10^5 = 3.2\times10^{-8}$ s.`])]);
N(23,3,[
S(R`Find the potential 0.30 m from a 5.0 nC point charge.`,R`150 V`,[R`$V = kq/r = 8.99\times10^9(5\times10^{-9})/0.30 = 150$ V`]),
S(R`A conducting sphere of radius 0.10 m is at 3000 V. Find its charge.`,R`33.4 nC`,[R`$Q = VR/k = 3000(0.10)/8.99\times10^9 = 3.34\times10^{-8}$ C`]),
S(R`Charges +4.0 nC and −4.0 nC are 0.20 m apart. Find V at the midpoint.`,R`0 V`,[R`The two contributions are equal and opposite: $V = 0$ (even though E is not zero there)`]),
L(R`Charges +6.0 nC at (0, 0) and −2.0 nC at (0.40 m, 0). Find V at (0.40 m, 0.30 m) and the work to bring a +1.0 nC charge there from infinity.`,R`48 V; 4.8 × 10⁻⁸ J`,[R`Distances: from +6.0 nC: 0.50 m; from −2.0 nC: 0.30 m.`,R`$V = 8.99\times10^9(6\times10^{-9}/0.50 - 2\times10^{-9}/0.30) = 8.99\times10^9(1.20\times10^{-8} - 0.667\times10^{-8}) = 48$ V.`,R`$W = qV = 1.0\times10^{-9}(48) = 4.8\times10^{-8}$ J.`]),
L(R`Find the largest potential a 15 cm radius metal sphere can hold in dry air, which breaks down at 3.0 × 10⁶ V/m. What charge is that?`,R`450 kV; 7.5 μC`,[R`At the surface $E = V/R$, so $V_{max} = E_{max}R = 3.0\times10^6(0.15) = 4.5\times10^5$ V.`,R`$Q = VR/k = 4.5\times10^5(0.15)/8.99\times10^9 = 7.5\times10^{-6}$ C.`])]);
N(23,5,[
S(R`In a region $V = 3x^2 - 2y$ (V, x and y in metres). Find E at (1.0, 2.0).`,R`(−6.0 î + 2.0 ĵ) V/m`,[R`$E_x = -\partial V/\partial x = -6x = -6.0$ V/m`,R`$E_y = -\partial V/\partial y = +2.0$ V/m`]),
S(R`The potential falls steadily by 40 V over 8.0 cm along x. Find E.`,R`500 V/m in +x`,[R`$E_x = -dV/dx = -(-40)/0.080 = 500$ V/m`])]);
N(23,4,[
S(R`Equipotentials around a point charge are drawn every 10 V. The 100 V surface has radius 0.50 m. Find the charge and the radius of the 110 V surface.`,R`5.56 nC; 0.455 m`,[R`$q = Vr/k = 100(0.50)/8.99\times10^9 = 5.56\times10^{-9}$ C`,R`$r = kq/V = 50/110 = 0.455$ m`])]);
})();
