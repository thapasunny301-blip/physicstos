/* Physicstos · Chapters 42–44: numerical problems; short questions turned into option-based practice questions. Original. 1 u = 931.5 MeV/c², k_B = 8.617 × 10⁻⁵ eV/K. */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 42 ---------- */
M(42,1,[[0,["Ionic: shared electrons; covalent: transferred","Ionic: an electron is transferred; covalent: electrons are shared","They are identical","Ionic bonds occur only in metals"],1],[1,["Water molecules are heavy","Hydrogen bonds between molecules must be broken","Water contains salt","Water is ionic"],1]]);
M(42,2,[[0,["Molecules are cold","Rotational energy steps are tiny (10⁻⁴–10⁻³ eV)","Microwaves are strong","They are vibrational"],1],[1,["2m","m/2","m","m²"],1]]);
M(42,3,[[0,["Crystals are harder","A crystal has long-range repeating order; an amorphous solid does not","Amorphous solids are metals","Crystals are always transparent"],1],[1,["Metals are softer","Metallic bonds aren't directional, so planes slide; ionic sliding brings like charges together","Ionic crystals have no bonds","Metals are hotter"],1]]);
M(42,4,[[0,["It has a big band gap","Its highest band is only partly filled","It has no electrons","It is cold"],1],[1,["A missing proton","An empty state in the valence band acting as a positive carrier","A crystal defect hole","A neutron"],1],[2,["Atoms vibrate less","More electrons are thermally excited across the gap","The gap widens","Holes disappear"],1]]);
M(42,5,[[0,["The average electron energy","The highest occupied electron energy at absolute zero","The work function","The band gap"],1],[1,["They are too heavy","Only electrons within about kT of the Fermi energy can absorb heat","They don't move","They are bound"],1]]);
M(42,6,[[0,["Melting the semiconductor","Adding small amounts of impurities to create extra electrons or holes","Cooling it","Coating it with metal"],1],[1,["It has two wires","Forward bias lowers the barrier; reverse bias raises it","It is a resistor","It stores charge"],1],[2,["By heating","Photons make electron–hole pairs, and the junction field separates them","By chemical reaction","By friction"],1]]);
M(42,7,[[0,["Superconductors attract magnets","A superconductor expels magnetic field from its interior","Magnets lose strength","It conducts heat"],1],[1,["Pairs of protons","Electrons bound in pairs via lattice vibrations","Paired atoms","Photon pairs"],1]]);
N(42,1,[S(R`The Na⁺–Cl⁻ separation in NaCl is 0.236 nm. Find the electric potential energy of the pair.`,R`−6.1 eV`,[R`$U = -ke^2/r = -1.44\text{ eV·nm}/0.236\text{ nm} = -6.1$ eV`])]);
N(42,2,[
S(R`Find the reduced mass of the HCl molecule (m_H = 1.0 u, m_Cl = 35 u).`,R`0.972 u`,[R`$m_r = m_1m_2/(m_1+m_2) = 35/36 = 0.972$ u`]),
L(R`The CO molecule (m_r = 1.14 × 10⁻²⁶ kg, bond 0.113 nm) has rotational levels E = l(l+1)ħ²/2I. Find the energy and wavelength for the l = 0 → 1 transition.`,R`4.75 × 10⁻⁴ eV; 2.6 mm`,[R`$I = m_rr^2 = 1.14\times10^{-26}(1.28\times10^{-20}) = 1.46\times10^{-46}$ kg·m².`,R`$\Delta E = 2\hbar^2/2I = \hbar^2/I = 1.113\times10^{-68}/1.46\times10^{-46} = 7.6\times10^{-23}$ J $= 4.75\times10^{-4}$ eV.`,R`$\lambda = 1240/4.75\times10^{-4}$ nm $= 2.6$ mm: microwave.`])]);
N(42,4,[
S(R`Silicon has a band gap of 1.12 eV. What is the longest wavelength it can absorb?`,R`1.11 μm`,[R`$\lambda = 1240/1.12 = 1107$ nm`]),
S(R`Find kT at room temperature (300 K) and compare with silicon's gap.`,R`0.026 eV, about 1/43 of the gap`,[R`$kT = 8.617\times10^{-5}(300) = 0.0259$ eV`])]);
N(42,5,[
S(R`Copper's Fermi energy is 7.0 eV. Find the speed of an electron with that energy.`,R`1.57 × 10⁶ m/s`,[R`$v = \sqrt{2E/m} = \sqrt{2(7.0)(1.602\times10^{-19})/9.11\times10^{-31}} = 1.57\times10^6$ m/s`])]);
N(42,6,[
S(R`A diode has I_S = 1.0 nA. Find the current at forward voltage 0.50 V at 300 K.`,R`0.25 A`,[R`$I = I_S(e^{eV/kT} - 1) = 10^{-9}(e^{0.50/0.0259} - 1)$`,R`$e^{19.3} = 2.4\times10^8$, so $I = 0.24$ A`]),
S(R`A red LED emits at 650 nm. Estimate its band gap.`,R`1.9 eV`,[R`$E_g \approx hc/\lambda = 1240/650 = 1.91$ eV`])]);
N(42,7,[S(R`Niobium becomes superconducting below 9.2 K. Estimate the energy kT at that temperature.`,R`7.9 × 10⁻⁴ eV`,[R`$kT = 8.617\times10^{-5}(9.2) = 7.9\times10^{-4}$ eV (Cooper-pair energies are of this order)`])]);
N(42,3,[S(R`NaCl has a cubic cell of side 0.564 nm containing 4 formula units (mass 58.4 u each). Find its density.`,R`2.16 g/cm³`,[R`Mass per cell $= 4(58.4)(1.661\times10^{-27}) = 3.88\times10^{-25}$ kg`,R`Volume $= (0.564\times10^{-9})^3 = 1.79\times10^{-28}$ m³: $\rho = 2160$ kg/m³`])]);

/* ---------- Chapter 43 ---------- */
M(43,1,[[0,["Atoms with different numbers of protons","Atoms of the same element with different numbers of neutrons","Ions","Molecules"],1],[1,["To hold electrons","Protons repel electrically; something stronger must hold the nucleus","To make neutrons decay","To create gravity"],1],[2,["Uranium's","About the same: nuclear density is nearly constant","Hydrogen's","Neither has density"],1]]);
M(43,2,[[0,["Lost electrons","The mass missing from the nucleus compared with its separate nucleons","Extra neutrons","The mass of electrons"],1],[1,["They both release heat from friction","Both move toward the binding-energy peak near iron","They create mass","They both split nuclei"],1]]);
M(43,3,[[0,["A proton becomes a neutron","A neutron becomes a proton, emitting an electron and an antineutrino","An alpha is emitted","Gamma only"],1],[1,["Neutrons are lighter","Extra neutrons add strong attraction without electric repulsion","Protons decay","By chance"],1],[2,["Alpha","Gamma","Beta","All the same"],1]]);
M(43,4,[[0,["Yes, exactly","No; decay is random; only the probability per time is fixed","Only for long half-lives","Only with a computer"],1],[1,["1/5","1/32 (about 3%)","1/10","1/25"],1],[2,["Carbon stops decaying","So little ¹⁴C remains after ~9 half-lives that it can't be measured","Fossils turn to stone","Older samples are too large"],1]]);
M(43,5,[[0,["Alphas are weak everywhere","Skin stops alphas, but inside the body they deposit all their energy in a small region","Alphas only harm plants","They are gamma rays"],1],[1,["They are equal","Gray: energy per kg; sievert also weights biological damage","Sievert is energy; gray is time","Gray is for X-rays only"],1]]);
M(43,6,[[0,["Only mass","Charge, nucleon number, energy (including mass) and momentum","Only charge","Only energy"],1],[1,["They are fast","They have no charge, so the nucleus doesn't repel them","They are heavy","They are magnetic"],1]]);
M(43,7,[[0,["A row of reactors","Neutrons from each fission cause more fissions","Linked atoms","A sequence of explosions"],1],[1,["Absorbs neutrons","Slows fast neutrons so U-235 captures them more readily","Cools the reactor","Speeds up neutrons"],1],[2,["To speed the reaction","To absorb neutrons and control or stop the reaction","To add fuel","To moderate"],1]]);
M(43,8,[[0,["Nuclei are cold","Nuclei repel strongly; only very fast ones (with tunnelling) get close enough","To melt the container","Gravity is weak"],1],[1,["Fission of uranium","Fusion of hydrogen into helium","Chemical burning","Gravity alone"],1],[2,["Smaller reactors","Abundant fuel and less long-lived waste, no runaway chain reaction","It is easier to build","It uses uranium"],1]]);
N(43,1,[
S(R`Find the radius of a ²⁰⁸Pb nucleus (R₀ = 1.2 fm).`,R`7.1 fm`,[R`$R = R_0A^{1/3} = 1.2(208)^{1/3} = 1.2(5.925) = 7.1$ fm`]),
S(R`How many protons and neutrons are in ²³⁵₉₂U?`,R`92 protons, 143 neutrons`,[R`N = A − Z = 235 − 92 = 143`])]);
N(43,2,[
S(R`Find the binding energy of ⁴He (mass 4.002603 u; ¹H = 1.007825 u; n = 1.008665 u).`,R`28.3 MeV (7.07 MeV per nucleon)`,[R`$\Delta m = 2(1.007825) + 2(1.008665) - 4.002603 = 0.030377$ u`,R`$E_B = 0.030377(931.5) = 28.3$ MeV`]),
L(R`Find the binding energy per nucleon of ⁵⁶Fe (mass 55.934942 u).`,R`8.79 MeV`,[R`26 ¹H + 30 n: $26(1.007825) + 30(1.008665) = 56.463400$ u.`,R`$\Delta m = 56.463400 - 55.934942 = 0.528458$ u; $E_B = 492.3$ MeV.`,R`Per nucleon: $492.3/56 = 8.79$ MeV, near the peak of the curve.`])]);
N(43,3,[
S(R`²²⁶Ra (Z = 88) alpha-decays. What nucleus results?`,R`²²²Rn (Z = 86)`,[R`Alpha removes 2 protons and 2 neutrons: A = 222, Z = 86, radon`]),
S(R`¹⁴C (Z = 6) beta-minus decays. What nucleus results?`,R`¹⁴N`,[R`A neutron becomes a proton: Z = 7, A unchanged`])]);
N(43,4,[
S(R`A sample has half-life 8.0 days. What fraction remains after 24 days?`,R`1/8`,[R`3 half-lives: $(1/2)^3$`]),
S(R`Find the decay constant for a half-life of 5730 years.`,R`1.21 × 10⁻⁴ per year`,[R`$\lambda = \ln2/T_{1/2} = 0.693/5730$`]),
S(R`1.0 g of ²²⁶Ra (half-life 1600 y) has how many atoms, and what activity?`,R`2.66 × 10²¹; 3.66 × 10¹⁰ Bq`,[R`$N = (1/226)(6.022\times10^{23}) = 2.66\times10^{21}$`,R`$\lambda = 0.693/(1600\times3.156\times10^7) = 1.37\times10^{-11}$ s⁻¹; $A = \lambda N = 3.66\times10^{10}$ Bq (≈ 1 Ci)`]),
L(R`A wooden tool has ¹⁴C activity 0.15 Bq per gram of carbon; living wood has 0.25 Bq/g. How old is it (T½ = 5730 y)?`,R`4220 years`,[R`$A/A_0 = 0.60 = e^{-\lambda t}$.`,R`$t = \ln(1/0.60)/\lambda = 0.511/(1.21\times10^{-4}) = 4220$ years.`])]);
N(43,5,[
S(R`A 70 kg person absorbs 0.35 J from gamma rays. Find the dose in Gy and Sv.`,R`5.0 mGy; 5.0 mSv`,[R`Dose $= 0.35/70 = 5.0\times10^{-3}$ Gy; for gamma, RBE = 1: 5.0 mSv`])]);
N(43,6,[
S(R`Find the Q value of ²H + ²H → ³He + n (masses: ²H 2.014102 u, ³He 3.016029 u, n 1.008665 u).`,R`3.27 MeV`,[R`$\Delta m = 2(2.014102) - 3.016029 - 1.008665 = 0.003510$ u`,R`$Q = 0.003510(931.5) = 3.27$ MeV`]),
S(R`Complete: ¹⁴N + ⁴He → ¹⁷O + ?`,R`¹H (a proton)`,[R`A: 14 + 4 = 17 + 1; Z: 7 + 2 = 8 + 1`])]);
N(43,7,[
S(R`Each U-235 fission releases about 200 MeV. How much energy does 1.0 kg release?`,R`8.2 × 10¹³ J`,[R`Nuclei: $1000/235(6.022\times10^{23}) = 2.56\times10^{24}$`,R`$E = 2.56\times10^{24}(200)(1.602\times10^{-13}) = 8.2\times10^{13}$ J`]),
L(R`A 1000 MW(electric) reactor is 33% efficient. How much U-235 does it fission per day?`,R`3.2 kg`,[R`Thermal power $= 3000$ MW: per day $2.6\times10^{14}$ J.`,R`Per kg: $8.2\times10^{13}$ J, so $2.6\times10^{14}/8.2\times10^{13} = 3.2$ kg.`])]);
N(43,8,[
S(R`Fusing four protons into ⁴He (plus positrons, neutrinos) releases 26.7 MeV. What fraction of the mass is converted?`,R`0.71%`,[R`$4(938.3) = 3753$ MeV; $26.7/3753 = 0.0071$`]),
S(R`Estimate the temperature at which kT ≈ 10 keV (fusion plasma).`,R`1.2 × 10⁸ K`,[R`$T = 10^4/8.617\times10^{-5} = 1.16\times10^8$ K`])]);

/* ---------- Chapter 44 ---------- */
M(44,1,[[0,["Heavier particles","Particles with the same mass but opposite charge and quantum numbers","Massless particles","Dark matter"],1],[1,["Leptons are heavier","Hadrons feel the strong force; leptons don't","Leptons are made of quarks","There is no difference"],1],[2,["They are too slow","Total momentum is zero, but a single photon always carries momentum","Charge is not conserved","Photons can't be made"],1]]);
M(44,2,[[0,["Small things are heavier","Resolution needs short de Broglie wavelength, i.e. large momentum","To make particles faster than light","To heat them"],1],[1,["They are cheaper","In head-on collisions all the energy can make new particles","They use less power","Fixed targets don't work"],1]]);
M(44,3,[[0,["Photons are fast","Its carrier, the photon, is massless","Charges are large","It is weak"],1],[1,["It is strongest","It is long-range and always attractive, while charges cancel in bulk","Gravitons are heavy","It is repulsive"],1]]);
M(44,4,[[0,["They are too small","Confinement: pulling quarks apart makes new quark–antiquark pairs","They decay instantly","They are invisible"],1],[1,["Visible colour","The strong-force charge carried by quarks and gluons","Electric charge","Mass"],1],[2,["The three quarks' masses","Energy of the gluon field and quark motion","Electrons","Neutrinos"],1]]);
M(44,5,[[0,["Electromagnetism","Gravity","The weak force","The strong force"],1],[1,["It makes particles move","It gives mass to fundamental particles that interact with it","It creates charge","It holds nuclei together"],1],[2,["The second","The first: up, down, electron, electron neutrino","The third","All equally"],1]]);
M(44,6,[[0,["Yes","No; every observer sees all others receding the same way","Only in our galaxy","Only for nearby galaxies"],1],[1,["From their brightness","From the redshift of spectral lines","From their size","From radar"],1],[2,["Stars are dim","Galaxies rotate too fast at their edges for visible matter alone","Planets wobble","The sky is dark"],1]]);
M(44,7,[[0,["Bright stars, comets and meteors","Hubble expansion, the cosmic microwave background, light-element abundances","Black holes, pulsars and quasars","Dark matter only"],1],[1,["It was too hot to shine","Free electrons scattered photons until neutral atoms formed","There was no light","Gravity trapped it"],1],[2,["At a single point in space","Everywhere: all of space was in that hot, dense state","Near the Milky Way","At the edge of the universe"],1]]);
N(44,1,[S(R`Find the minimum photon energy to create a proton–antiproton pair.`,R`1.88 GeV`,[R`$2m_pc^2 = 2(938.3) = 1877$ MeV`]),S(R`A π⁰ (135 MeV) at rest decays into two photons. Find each photon's energy.`,R`67.5 MeV`,[R`Momentum conservation: equal and opposite, each 135/2 MeV`])]);
N(44,2,[
S(R`Protons in a cyclotron-like ring of radius 4.3 km have momentum 6.5 TeV/c. Find the magnetic field needed.`,R`5.0 T`,[R`$p = qBR$: $B = p/(eR) = (6.5\times10^{12}\text{ eV}/c)/(4300\text{ m})$`,R`$= 6.5\times10^{12}/(3\times10^8\times4300) = 5.0$ T (the LHC's average bending field is a little higher)`]),
S(R`What de Broglie wavelength does a 7 TeV proton have?`,R`1.8 × 10⁻¹⁹ m`,[R`$\lambda = hc/pc = 1.24\times10^{-6}\text{ eV·m}/7\times10^{12}$ eV`])]);
N(44,3,[S(R`The W boson has mass 80.4 GeV/c². Estimate the range of the weak force using R ≈ ħ/mc.`,R`2.5 × 10⁻¹⁸ m`,[R`$\hbar c = 197$ MeV·fm; $R = 197/80\,400$ fm $= 2.45\times10^{-3}$ fm`])]);
N(44,4,[S(R`Find the charge of a proton (uud) and a neutron (udd) from quark charges.`,R`+1 and 0`,[R`uud: $\tfrac23 + \tfrac23 - \tfrac13 = +1$; udd: $\tfrac23 - \tfrac13 - \tfrac13 = 0$`]),S(R`What is the quark content of the antiproton?`,R`ūūd̄`,[R`Replace each quark of uud with its antiquark`])]);
N(44,5,[S(R`The Higgs boson has mass 125 GeV/c². Express this in kg.`,R`2.23 × 10⁻²⁵ kg`,[R`$m = 125\times10^9(1.602\times10^{-19})/(9\times10^{16}) = 2.23\times10^{-25}$ kg (about 133 protons)`])]);
N(44,6,[
S(R`A galaxy is 100 Mpc away. With H₀ = 70 km/s/Mpc, find its recession speed.`,R`7000 km/s`,[R`$v = H_0d = 70(100) = 7000$ km/s`]),
S(R`Estimate the age of the universe as 1/H₀ for H₀ = 70 km/s/Mpc.`,R`14 billion years`,[R`1 Mpc $= 3.086\times10^{19}$ km: $1/H_0 = 3.086\times10^{19}/70$ s $= 4.4\times10^{17}$ s $= 14$ Gyr`]),
S(R`A spectral line at 656 nm is observed at 722 nm. Find z and the approximate speed.`,R`z = 0.10; ≈ 0.10c`,[R`$z = \Delta\lambda/\lambda = 66/656 = 0.10$; for small z, $v \approx zc = 3.0\times10^4$ km/s`])]);
N(44,7,[
S(R`The CMB has temperature 2.725 K. Find its peak wavelength.`,R`1.06 mm`,[R`Wien: $\lambda = 2.898\times10^{-3}/2.725 = 1.06\times10^{-3}$ m: microwaves`]),
S(R`Atoms formed when the universe cooled to about 3000 K. By what factor has it expanded since?`,R`about 1100`,[R`Temperature ∝ 1/scale: $3000/2.725 \approx 1100$`])]);
})();
