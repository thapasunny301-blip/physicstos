/* Physicstos · Chapters 38–39: numerical problems; short questions turned into option-based practice questions. Original. h = 6.626 × 10⁻³⁴ J·s = 4.136 × 10⁻¹⁵ eV·s, hc = 1240 eV·nm. */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 38 conversions ---------- */
M(38,1,[[0,["Red light is absorbed by air","Each red photon has too little energy; brightness only adds more photons","Violet light is brighter","Red light heats the metal instead"],1],[1,["The energy of the brightest photon","The minimum energy needed to remove an electron from the metal","The stopping potential","The kinetic energy of electrons"],1],[2,["The work function","h/e, the same for every metal","The threshold frequency","The electron's mass"],1]]);
M(38,2,[[0,["The tube melts","A photon can't carry more than one electron's energy eV","The glass absorbs short λ","Electrons slow down"],1],[1,["The current","The voltage","Both equally","Neither"],1]]);
M(38,3,[[0,["It is absorbed and re-emitted","It gives some energy to the recoiling electron","It slows down","It is diffracted"],1],[1,["Visible light has no momentum","The shift (picometres) is tiny compared with visible wavelengths","Electrons don't scatter visible light","It only works in vacuum"],1]]);
M(38,4,[[0,["Photons are too fast","Energy and momentum can't both be conserved without a third body","Pairs annihilate instantly","Space has no charge"],1],[1,["One photon","Usually two 511 keV gamma rays in opposite directions","A neutron","Nothing"],1]]);
M(38,5,[[0,["Only a wave","It shows both wave and particle behaviour","Only a particle","Neither"],1],[1,["Exactly where each photon lands","The probability distribution of where photons land","The speed of light","The slit width"],1],[2,["It gets brighter","The interference pattern disappears","It doubles","Nothing changes"],1]]);

/* ---------- Chapter 38 numericals ---------- */
N(38,1,[
S(R`Find the energy of a 500 nm photon in eV and in J.`,R`2.48 eV = 3.97 × 10⁻¹⁹ J`,[R`$E = hc/\lambda = 1240/500 = 2.48$ eV`,R`$2.48(1.602\times10^{-19}) = 3.97\times10^{-19}$ J`]),
S(R`Sodium has work function 2.28 eV. Find its threshold wavelength.`,R`544 nm`,[R`$\lambda_0 = hc/\phi = 1240/2.28 = 544$ nm`]),
S(R`Light of 300 nm falls on that sodium. Find the maximum kinetic energy and stopping potential.`,R`1.85 eV; 1.85 V`,[R`$K = hc/\lambda - \phi = 4.13 - 2.28 = 1.85$ eV`,R`$V_0 = K/e = 1.85$ V`]),
S(R`A 1.0 mW laser of 650 nm emits how many photons per second?`,R`3.27 × 10¹⁵`,[R`$E = 1240/650 = 1.91$ eV $= 3.06\times10^{-19}$ J`,R`$n = 10^{-3}/3.06\times10^{-19} = 3.27\times10^{15}$ s⁻¹`]),
L(R`The stopping potentials for a metal are 0.80 V at 7.0 × 10¹⁴ Hz and 2.04 V at 1.0 × 10¹⁵ Hz. Find h and the work function.`,R`h = 6.62 × 10⁻³⁴ J·s; φ = 2.09 eV`,[R`Slope $= \Delta V_0/\Delta f = 1.24/3.0\times10^{14} = 4.13\times10^{-15}$ V/Hz $= h/e$.`,R`$h = 4.13\times10^{-15}(1.602\times10^{-19}) = 6.62\times10^{-34}$ J·s.`,R`$\phi = hf - eV_0 = 4.13\times10^{-15}(7.0\times10^{14}) - 0.80 = 2.89 - 0.80 = 2.09$ eV.`])]);
N(38,2,[
S(R`An X-ray tube runs at 30 kV. Find the shortest X-ray wavelength.`,R`0.0413 nm`,[R`$\lambda_{min} = hc/eV = 1240/30\,000 = 0.0413$ nm`]),
S(R`What voltage gives a cutoff wavelength of 0.020 nm?`,R`62 kV`,[R`$V = hc/(e\lambda) = 1240/0.020 = 62\,000$ V`])]);
N(38,3,[
S(R`Find the Compton wavelength of the electron.`,R`2.43 pm`,[R`$h/mc = 6.626\times10^{-34}/(9.11\times10^{-31}\times3\times10^8) = 2.43\times10^{-12}$ m`]),
S(R`X-rays of 0.0500 nm scatter at 90°. Find the scattered wavelength.`,R`0.0524 nm`,[R`$\Delta\lambda = (h/mc)(1 - \cos90°) = 2.43$ pm`,R`$\lambda' = 50.0 + 2.43 = 52.4$ pm`]),
L(R`A 0.0100 nm photon backscatters (180°) from a free electron. Find the new wavelength and the kinetic energy given to the electron.`,R`0.01486 nm; 40.6 keV`,[R`$\Delta\lambda = 2(2.43) = 4.86$ pm; $\lambda' = 14.86$ pm.`,R`$E = 1240/0.0100 = 124$ keV; $E' = 1240/0.01486 = 83.4$ keV.`,R`$K = 124 - 83.4 = 40.6$ keV.`])]);
N(38,4,[
S(R`Find the minimum photon energy for electron–positron pair production.`,R`1.022 MeV`,[R`$2m_ec^2 = 2(0.511) = 1.022$ MeV`]),
S(R`What is the wavelength of each photon from electron–positron annihilation at rest?`,R`2.43 pm`,[R`$E = 511$ keV: $\lambda = 1240/511\,000$ nm $= 2.43\times10^{-12}$ m`])]);
N(38,5,[
S(R`A faint source sends 1000 photons per second through a double slit. On average, how long is it between photons?`,R`1 ms`,[R`$1/1000$ s: one photon at a time, yet the pattern still builds up`])]);

/* ---------- Chapter 39 conversions ---------- */
M(39,1,[[0,["They are too slow","Their momentum is so large that λ is unimaginably tiny","They have no wavelength","Light blocks them"],1],[1,["It doubles","It halves (λ ∝ 1/√V)","It quarters","It stays the same"],1]]);
M(39,2,[[0,["Millikan's oil drop","Electron diffraction from crystals (Davisson–Germer, Thomson)","The photoelectric effect","Rutherford scattering"],1],[1,["Electrons are smaller","Electron wavelengths are far shorter, so diffraction blurring is smaller","They use brighter light","They use X-rays"],1]]);
M(39,3,[[0,["Different nuclei colours","Each element has its own set of energy levels","Different temperatures","Random emission"],1],[1,["The electron is moving backwards","The electron is bound and needs energy added to escape","The atom is unstable","Energy is lost"],1],[2,["Orbits are elliptical","Only orbits fitting a whole number of electron wavelengths are stable","Orbits are random","Electrons don't orbit"],1]]);
M(39,4,[[0,["Spontaneous emission","An incoming photon causes an excited atom to emit an identical photon","Absorption of light","Reflection in a mirror"],1],[1,["To cool the laser","Otherwise absorption beats stimulated emission","To change the colour","To reduce noise"],1],[2,["It is very hot","It is coherent, single-wavelength, directional and intense","It is invisible","It is polarised only"],1]]);
M(39,5,[[0,["Stars exploding","Classical theory predicted infinite power at short wavelengths","UV damaging eyes","Lasers overheating"],1],[1,["Light is a wave","Oscillator energies come in steps of hf","Energy is continuous","Atoms don't exist"],1],[2,["They are closer","Their spectrum peaks at shorter wavelengths (Wien's law)","They contain more oxygen","They are older"],1]]);
M(39,6,[[0,["Yes, better instruments will beat it","No, it follows from the wave nature of matter","Only for light","Only at high temperature"],1],[1,["The nucleus repels it","Confinement would give it a huge momentum, and so huge energy","It has spin","It is too heavy"],1]]);

/* ---------- Chapter 39 numericals ---------- */
N(39,1,[
S(R`Find the de Broglie wavelength of an electron accelerated through 100 V.`,R`0.123 nm`,[R`$\lambda = h/\sqrt{2meV} = 6.626\times10^{-34}/\sqrt{2(9.11\times10^{-31})(1.602\times10^{-17})}$`,R`$= 6.626\times10^{-34}/5.40\times10^{-24} = 1.23\times10^{-10}$ m`]),
S(R`Find the de Broglie wavelength of a 0.15 kg ball at 40 m/s.`,R`1.1 × 10⁻³⁴ m`,[R`$\lambda = h/mv = 6.626\times10^{-34}/6.0 = 1.1\times10^{-34}$ m`]),
S(R`A neutron (1.675 × 10⁻²⁷ kg) has λ = 0.10 nm. Find its speed and kinetic energy.`,R`3960 m/s; 0.082 eV`,[R`$v = h/m\lambda = 6.626\times10^{-34}/1.675\times10^{-37} = 3956$ m/s`,R`$K = \tfrac12mv^2 = 1.31\times10^{-20}$ J $= 0.082$ eV`])]);
N(39,2,[
L(R`Electrons of 54 eV reflect from a nickel crystal whose surface atom rows are 0.215 nm apart. At what angle is the first diffraction maximum?`,R`51°`,[R`$\lambda = 1.226/\sqrt{54}$ nm $= 0.167$ nm.`,R`Surface grating: $d\sin\theta = \lambda$: $\sin\theta = 0.167/0.215 = 0.777$.`,R`$\theta = 51°$, matching Davisson and Germer's famous 50° peak.`])]);
N(39,3,[
S(R`Find the photon wavelength when hydrogen drops from n = 3 to n = 2.`,R`656 nm (red)`,[R`$\Delta E = 13.6(1/4 - 1/9) = 1.89$ eV`,R`$\lambda = 1240/1.89 = 656$ nm`]),
S(R`Find the ionisation energy of hydrogen from the n = 2 level.`,R`3.40 eV`,[R`$E_2 = -13.6/4 = -3.40$ eV`]),
S(R`Find the radius of the n = 3 Bohr orbit.`,R`0.476 nm`,[R`$r_n = n^2a_0 = 9(0.0529) = 0.476$ nm`]),
L(R`Find the shortest and longest wavelengths in the Lyman series (transitions to n = 1).`,R`91.2 nm and 122 nm`,[R`Shortest: from n = ∞, ΔE = 13.6 eV: $\lambda = 1240/13.6 = 91.2$ nm.`,R`Longest: from n = 2, ΔE = 10.2 eV: $\lambda = 121.6$ nm. All ultraviolet.`])]);
N(39,4,[
S(R`A He–Ne laser emits 632.8 nm. Find the energy difference between the laser levels.`,R`1.96 eV`,[R`$\Delta E = 1240/632.8 = 1.96$ eV`])]);
N(39,5,[
S(R`Find the peak wavelength of the Sun's radiation (5800 K).`,R`500 nm`,[R`Wien: $\lambda_m = 2.898\times10^{-3}/5800 = 5.0\times10^{-7}$ m`]),
S(R`Your skin is at 307 K. At what wavelength does it radiate most strongly?`,R`9.4 μm (infrared)`,[R`$\lambda_m = 2.898\times10^{-3}/307 = 9.44\times10^{-6}$ m`]),
S(R`A star's surface temperature doubles. By what factor does its radiated power per area change?`,R`16`,[R`Stefan–Boltzmann: $I \propto T^4$`])]);
N(39,6,[
S(R`An electron is confined to 0.10 nm. Find the minimum uncertainty in its momentum and speed.`,R`5.3 × 10⁻²⁵ kg·m/s; 5.8 × 10⁵ m/s`,[R`$\Delta p \ge \hbar/2\Delta x = 1.055\times10^{-34}/2\times10^{-10} = 5.3\times10^{-25}$ kg·m/s`,R`$\Delta v = \Delta p/m = 5.8\times10^5$ m/s`]),
S(R`An excited state lives 10 ns. Find the minimum energy uncertainty.`,R`3.3 × 10⁻⁸ eV`,[R`$\Delta E \ge \hbar/2\Delta t = 1.055\times10^{-34}/2\times10^{-8} = 5.3\times10^{-27}$ J $= 3.3\times10^{-8}$ eV`])]);
})();
