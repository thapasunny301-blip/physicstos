/* Physicstos · Chapters 40–41: numerical problems; short questions turned into option-based practice questions. Original. h = 6.626 × 10⁻³⁴ J·s, ħ = 1.055 × 10⁻³⁴ J·s, mₑ = 9.11 × 10⁻³¹ kg. */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 40 conversions ---------- */
M(40,1,[[0,["The particle's speed","The probability density of finding the particle","Its energy","Its charge"],1],[1,["To make maths easier","The particle must be somewhere: total probability is 1","So ψ is real","To fix its energy"],1],[2,["It oscillates faster","It decays exponentially","It becomes zero instantly","It grows"],1]]);
M(40,2,[[0,["The walls absorb it","n = 0 gives ψ = 0 everywhere; confinement also forces Δp ≠ 0","It must move at c","Energy is always positive"],1],[1,["They all fall","They all rise, as 1/L²","They don't change","Only the ground state rises"],1],[2,["At the centre only","At the walls and at the exact centre","Never at the walls","Everywhere equally"],1]]);
M(40,3,[[0,["Higher","Slightly lower: ψ leaks into the walls, giving a longer wavelength","Exactly equal","Zero"],1],[1,["Infinite","A finite number, at least one","None","Exactly one"],1]]);
M(40,4,[[0,["People are too slow","Their mass and wall thickness make the tunnelling probability astronomically small","Walls are infinite","It only works in vacuum"],1],[1,["It bounces light off atoms","It measures a tunnelling current that depends exponentially on tip–surface gap","It uses X-rays","It weighs atoms"],1],[2,["It makes protons faster","Protons tunnel through their electric repulsion and fuse","It cools the core","It blocks neutrinos"],1]]);
M(40,5,[[0,["The box is wider","The parabola widens with energy, so higher states get longer wavelengths","They are the same","Oscillators are classical"],1],[1,["Energy at room temperature","The lowest energy, ½ħω, kept even at absolute zero","Energy of a stopped spring","Zero energy"],1]]);
M(40,6,[[0,["Two particles at once","A combination of states; measurement finds one with some probability","A very large state","A stopped particle"],1],[1,["The result of one measurement","The average of many measurements on identical systems","The most likely value only","The maximum value"],1]]);

/* ---------- Chapter 40 numericals ---------- */
N(40,2,[
S(R`Find the ground-state energy of an electron in a box 0.10 nm wide.`,R`37.6 eV`,[R`$E_1 = h^2/8mL^2 = (6.626\times10^{-34})^2/(8\times9.11\times10^{-31}\times10^{-20})$`,R`$= 6.02\times10^{-18}$ J $= 37.6$ eV`]),
S(R`For that box, find E₂ and E₃.`,R`150 eV and 338 eV`,[R`$E_n = n^2E_1$: $4(37.6) = 150$ eV, $9(37.6) = 338$ eV`]),
S(R`A photon is emitted when the electron drops from n = 2 to n = 1 in that box. Find λ.`,R`11.0 nm`,[R`$\Delta E = 113$ eV; $\lambda = 1240/113 = 11.0$ nm`]),
L(R`For a particle in a box of width L in the n = 1 state, find the probability of finding it in the middle third (L/3 to 2L/3).`,R`0.609`,[R`$P = \int (2/L)\sin^2(\pi x/L)\,dx$ from $L/3$ to $2L/3$.`,R`$= \left[\frac{x}{L} - \frac{1}{2\pi}\sin\frac{2\pi x}{L}\right]_{L/3}^{2L/3}$.`,R`$= \tfrac13 - \tfrac{1}{2\pi}(\sin\tfrac{4\pi}{3} - \sin\tfrac{2\pi}{3}) = 0.333 + \tfrac{1}{2\pi}(1.732) = 0.609$.`])]);
N(40,4,[
S(R`An electron of 2.0 eV meets a barrier 5.0 eV high and 0.50 nm wide. Estimate the transmission probability using T ≈ e^(−2κL).`,R`≈ 5 × 10⁻⁴ (1.4 × 10⁻⁴ from the exponential alone)`,[R`$\kappa = \sqrt{2m(U-E)}/\hbar = \sqrt{2(9.11\times10^{-31})(4.81\times10^{-19})}/1.055\times10^{-34} = 8.87\times10^9$ m⁻¹`,R`$2\kappa L = 8.87$; $e^{-8.87} = 1.4\times10^{-4}$ (with the prefactor $16\tfrac{E}{U}(1-\tfrac EU) = 3.84$: $T \approx 5.4\times10^{-4}$)`]),
S(R`If the barrier above is made twice as wide, by roughly what factor does T change?`,R`≈ e^(−8.9) ≈ 1.4 × 10⁻⁴ times`,[R`The exponent doubles: T is multiplied by another $e^{-8.87}$`])]);
N(40,5,[
S(R`A molecule vibrates with ω = 5.0 × 10¹⁴ rad/s. Find its zero-point energy and level spacing.`,R`0.165 eV; 0.329 eV`,[R`$\hbar\omega = 1.055\times10^{-34}(5\times10^{14}) = 5.27\times10^{-20}$ J $= 0.329$ eV`,R`$E_0 = \tfrac12\hbar\omega = 0.165$ eV`]),
S(R`A photon absorbed between neighbouring oscillator levels above has what wavelength?`,R`3.77 μm (infrared)`,[R`$\lambda = 1240/0.329$ nm $= 3770$ nm`])]);
N(40,1,[
S(R`A wave function is ψ = A for 0 < x < 2.0 nm and zero elsewhere. Find A.`,R`0.707 nm^(−1/2)`,[R`$\int|\psi|^2dx = A^2(2.0) = 1$, $A = 1/\sqrt2 = 0.707$ nm⁻¹ᐟ²`])]);
N(40,6,[
S(R`A particle is in the superposition ψ = (ψ₁ + ψ₂)/√2 of states with 1.0 eV and 3.0 eV. Find the expectation value of energy.`,R`2.0 eV`,[R`Each outcome has probability 1/2: $\langle E\rangle = 0.5(1.0) + 0.5(3.0) = 2.0$ eV`])]);
N(40,3,[
S(R`A finite well has the same width as an infinite well whose ground state is 4.0 eV. Is the finite well's ground state above or below 4.0 eV?`,R`Below`,[R`The wave function leaks into the walls, so the effective wavelength is longer and the energy lower`])]);

/* ---------- Chapter 41 conversions ---------- */
M(41,1,[[0,["Atoms are large","There are three independent directions of motion","Spin adds two","Energy needs three numbers"],1],[1,["States with zero energy","Different states with exactly the same energy","An unstable state","Lost energy"],1]]);
M(41,2,[[0,["It spins too fast","Its largest z-component lħ is always less than its size √(l(l+1))ħ","The field forbids it","It is zero"],1],[1,["n = 1, l = 2","n = 2, l = 1","n = 2, l = 0","n = 1, l = 1"],1],[2,["4","16","8","32"],1]]);
M(41,3,[[0,["It is charged positive","Its circulating charge is a tiny current loop","It has mass","The nucleus is magnetic"],1],[1,["Three","Five","Two","Seven"],1]]);
M(41,4,[[0,["Atoms are neutral","Atoms with one unpaired electron split into exactly two beams","Silver is magnetic","Spin is continuous"],1],[1,["Three","Four: n, l, m_l and m_s","Two","Five"],1]]);
M(41,5,[[0,["Electrons repel","No two electrons in an atom share all four quantum numbers","Electrons fill randomly","Shells hold 8 electrons each"],1],[1,["They are heavy","Their outer shells are full","They are gases","They have no electrons"],1],[2,["They are metals","Each has one s electron outside filled shells","They have the same mass","They were discovered together"],1]]);
M(41,6,[[0,["To fit the data only","The remaining K electron partly shields the nucleus","Z is unknown","It counts neutrons"],1],[1,["It found new metals","It showed elements order by atomic number and revealed gaps","It measured masses","It discovered isotopes"],1]]);
M(41,7,[[0,["Yes, instantly","No; each side's results are random until compared normally","Only for photons","Only underground"],1],[1,["Quantum mechanics is wrong","No local hidden-variable theory can reproduce quantum predictions","Light is a particle","Entanglement is impossible"],1],[2,["Steam engines","Quantum key distribution (quantum cryptography)","Radio","Lasers in barcode readers"],1]]);

/* ---------- Chapter 41 numericals ---------- */
N(41,1,[
S(R`For a cubical box, list the quantum numbers of the first excited level and its degeneracy.`,R`(2,1,1), (1,2,1), (1,1,2): 3-fold`,[R`$E \propto n_x^2 + n_y^2 + n_z^2$; the next smallest sum after 3 is 6`,R`Three arrangements give 6: threefold degenerate`])]);
N(41,2,[
S(R`Find the magnitude of L for an electron with l = 2.`,R`2.58 × 10⁻³⁴ J·s`,[R`$L = \sqrt{l(l+1)}\hbar = \sqrt6(1.055\times10^{-34}) = 2.58\times10^{-34}$ J·s`]),
S(R`For l = 2, find the smallest possible angle between L and the z-axis.`,R`35.3°`,[R`$\cos\theta = m_l/\sqrt{l(l+1)} = 2/\sqrt6 = 0.816$`]),
S(R`How many electron states (including spin) are in the n = 3 shell?`,R`18`,[R`$2n^2 = 18$`])]);
N(41,3,[
S(R`Find the Zeeman energy splitting between adjacent m_l levels in a 2.0 T field.`,R`1.16 × 10⁻⁴ eV`,[R`$\Delta E = \mu_BB = 5.788\times10^{-5}(2.0) = 1.16\times10^{-4}$ eV`])]);
N(41,4,[
S(R`Find the energy difference between spin-up and spin-down electron states in a 1.5 T field.`,R`1.74 × 10⁻⁴ eV`,[R`$\Delta E = 2\mu_BB \approx g\mu_BB$ with g ≈ 2: $2(5.788\times10^{-5})(1.5) = 1.74\times10^{-4}$ eV`]),
S(R`What photon frequency flips that spin (electron spin resonance)?`,R`42 GHz`,[R`$f = \Delta E/h = 1.74\times10^{-4}/4.136\times10^{-15} = 4.2\times10^{10}$ Hz`])]);
N(41,5,[
S(R`Write the ground-state electron configuration of sodium (Z = 11).`,R`1s² 2s² 2p⁶ 3s¹`,[R`Fill 1s (2), 2s (2), 2p (6), leaving 1 in 3s`]),
S(R`How many electrons can the l = 3 (f) subshell hold?`,R`14`,[R`$2(2l + 1) = 14$`])]);
N(41,6,[
S(R`Use Moseley's law to estimate the Kα X-ray energy of copper (Z = 29).`,R`8.0 keV`,[R`$E \approx 10.2\text{ eV}(Z-1)^2 = 10.2(784) = 8.0$ keV (measured 8.05 keV)`]),
S(R`A Kα line of 6.4 keV is measured. Which element is it?`,R`Z = 26: iron`,[R`$(Z-1)^2 = 6400/10.2 = 627$, $Z - 1 = 25$`])]);
N(41,7,[
S(R`Two entangled photons are measured with polarisers at the same angle. If one passes, what is the probability the other passes (for the common entangled state with matching polarisations)?`,R`1 (100%)`,[R`Perfect correlation at equal angles: $\cos^2 0° = 1$`])]);
})();
