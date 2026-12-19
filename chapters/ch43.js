/* Physicstos · Chapter 43 · Nuclear Physics. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[43]={
intro:R`At the centre of every atom is a nucleus a hundred thousand times smaller than the atom itself, yet holding nearly all its mass. Nuclear physics explains radioactivity, carbon dating, cancer treatment, nuclear power, and the fusion that makes the Sun shine. Its energies are a million times larger than chemistry's.`,
topics:[

{title:"Properties of nuclei",
notes:R`<p>A nucleus is made of <b>protons</b> and <b>neutrons</b>, together called <b>nucleons</b>.</p>
<ul><li><b>Atomic number</b> Z: number of protons (decides the element). <b>Neutron number</b> N. <b>Mass number</b> A = Z + N. Notation: \(^{A}_{Z}\text{X}\), e.g. \(^{56}_{26}\text{Fe}\).</li><li><b>Isotopes</b>: same Z, different N (carbon-12, carbon-14).</li><li>Radius: \(R = R_0A^{1/3}\), with \(R_0 = 1.2\) fm (1 fm = 10⁻¹⁵ m). Since volume ∝ A, all nuclei have about the <b>same density</b>: an astonishing 2 × 10¹⁷ kg/m³.</li><li>Masses are given in <b>atomic mass units</b>: 1 u = 1.6605 × 10⁻²⁷ kg, with energy equivalent 931.5 MeV.</li><li>The <b>strong nuclear force</b> holds nucleons together against the protons' repulsion. It is very strong but acts only over about 2 fm.</li></ul>`,
keys:[{t:"Nuclear radius",f:R`R = R_0A^{1/3}, \qquad R_0 \approx 1.2\ \text{fm}`},{t:"Mass unit",f:R`1\ \text{u} = 1.6605\times10^{-27}\ \text{kg} = 931.5\ \text{MeV}/c^2`}],
deriv:[{h:"Why every nucleus has the same density",
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="Nuclei of increasing mass number drawn as clusters of red protons and blue neutrons; radius grows as the cube root of A">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
${[[4,80,'He-4'],[16,200,'O-16'],[56,340,'Fe-56']].map(([A,cx,n])=>{const r=12*Math.cbrt(A);let s='',k=0;const g=8;for(let y=-r;y<=r;y+=g*0.9)for(let x=-r;x<=r;x+=g*0.9){if(x*x+y*y<=r*r&&k<A){s+=`<circle cx="${cx+x}" cy="${100+y}" r="${g*.55}" fill="${k%2?'#2448d8':'#ff5a36'}"/>`;k++}}return s+`<text x="${cx}" y="${100+r+28}" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="currentColor">${n}</text>`}).join('')}
<g font-family="Inter,sans-serif" font-size="12" font-weight="700"><text x="420" y="60" fill="#ff5a36">● proton</text><text x="420" y="80" fill="#2448d8">● neutron</text><text x="410" y="120" fill="currentColor">R ∝ A^(1/3)</text></g></svg>`,
cap:"Nucleons pack like marbles: more nucleons, bigger ball, same density.",
given:[R`\(R = R_0A^{1/3}\).`,R`Mass ≈ \(A\times(1.67\times10^{-27}\ \text{kg})\).`],
s:[R`<b>Volume.</b> \(V = \tfrac43\pi R^3 = \tfrac43\pi R_0^3A\).`,R`<b>Density.</b>\[\rho = \frac{Am_n}{\tfrac43\pi R_0^3A} = \frac{m_n}{\tfrac43\pi R_0^3}\]`,R`<b>A cancels.</b> Every nucleus has the same density, about \(\dfrac{1.67\times10^{-27}}{\tfrac43\pi(1.2\times10^{-15})^3} = 2.3\times10^{17}\ \text{kg/m}^3\).`],
result:R`\rho_{\text{nucleus}} \approx 2.3\times10^{17}\ \text{kg/m}^3`,rnote:"A teaspoon of nuclear matter would weigh about a billion tonnes. Neutron stars are made of it."}],
hist:R`<b>Ernest Rutherford</b> discovered the nucleus in <b>1911</b> from alpha particles bouncing back off gold foil (experiments by <b>Hans Geiger</b> and <b>Ernest Marsden</b>, 1909). Rutherford identified the proton in <b>1919</b>; <b>James Chadwick</b> discovered the neutron in <b>1932</b>.`,
worked:[{q:"Find the radius of an iron-56 nucleus.",s:[R`\(R = (1.2\ \text{fm})(56)^{1/3} = (1.2)(3.83) = 4.6\ \text{fm}\).`]}],
short:[{q:"What are isotopes?",a:"Atoms of the same element (same Z) with different numbers of neutrons."},{q:"Why must a strong nuclear force exist?",a:"Protons repel each other electrically; something much stronger must hold the nucleus together."},{q:"Which nucleus is denser, hydrogen's or uranium's?",a:"About the same: nuclear density is nearly constant."}],
mcq:[{q:"²³⁵U has how many neutrons?",o:["92","143","235","327"],a:1,s:"235 − 92."},{q:"Doubling A makes the nuclear radius…",o:["double","1.26 times larger","8 times larger","half"],a:1,s:"2^(1/3) ≈ 1.26."},{q:"The range of the strong force is about…",o:["1 nm","2 fm","1 m","infinite"],a:1,s:"Nuclear size."}]},

{title:"Binding energy",
notes:R`<p>A nucleus weighs <b>less</b> than the protons and neutrons that make it. The missing mass, the <b>mass defect</b>, was released as energy when the nucleus formed. Putting that much energy back would pull it apart: the <b>binding energy</b>.</p>
\[E_B = \left(ZM_{\text{H}} + Nm_n - M_{\text{atom}}\right)c^2\]
<p>(Using hydrogen-atom masses M_H keeps the electron masses balanced.)</p>
<ul><li>The <b>binding energy per nucleon</b> \(E_B/A\) rises steeply for light nuclei, peaks near <b>iron-56</b> (about 8.8 MeV), then slowly falls for heavy nuclei.</li><li>So energy is released by <b>fusing</b> light nuclei or <b>splitting</b> (fission) heavy ones: both move towards the peak.</li></ul>`,
keys:[{t:"Binding energy",f:R`E_B = \left(ZM_{\text{H}} + Nm_n - M_{\text{atom}}\right)c^2, \qquad 1\ \text{u}\cdot c^2 = 931.5\ \text{MeV}`}],
deriv:[{h:"Binding energy of helium-4",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Binding energy per nucleon against mass number: rises steeply, peaks near iron-56 at about 8.8 MeV, then falls slowly; helium-4 sits above the trend. Fusion moves light nuclei up towards the peak, fission moves heavy ones up from the right">
<rect width="520" height="230" rx="16" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="50" y1="200" x2="490" y2="200"/><line x1="50" y1="200" x2="50" y2="20"/></g>
<path d="${Array.from({length:240},(_,i)=>{const A=1+i,x=50+A*1.8,B=A<2?1.1:(15.8*A-17.8*A**(2/3)-0.71*(A/2.3)**2/A**(1/3)-23.7*(A-2*A/2.3)**2/A)/A;return (i?'L':'M')+x.toFixed(1)+' '+(200-Math.max(0,B)*19).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3"/>
<circle cx="${50+4*1.8}" cy="${200-7.07*19}" r="5" fill="#ff5a36"/><circle cx="${50+56*1.8}" cy="${200-8.79*19}" r="5" fill="#ff5a36"/><circle cx="${50+235*1.8}" cy="${200-7.6*19}" r="5" fill="#ff5a36"/>
<g stroke="#0f9d8a" stroke-width="2.5" fill="#0f9d8a"><line x1="64" y1="180" x2="100" y2="80"/><path d="M94 82 L102 74 L104 86z"/></g><g stroke="#e8590c" stroke-width="2.5" fill="#e8590c"><line x1="440" y1="80" x2="330" y2="58"/><path d="M336 52 L324 57 L334 64z"/></g>
<g font-family="Inter,sans-serif" font-size="12" font-weight="700"><text x="70" y="62" fill="#ff5a36">He-4</text><text x="136" y="22" fill="#ff5a36">Fe-56 (peak)</text><text x="430" y="52" fill="#ff5a36">U-235</text><text x="80" y="190" fill="#0f9d8a">fusion</text><text x="380" y="100" fill="#e8590c">fission</text><text x="460" y="218" fill="currentColor">A</text><text x="10" y="30" fill="currentColor">E_B/A</text></g></svg>`,
cap:"Moving towards the iron peak, from either side, releases energy.",
given:[R`\(M_{\text{H}} = 1.007825\) u, \(m_n = 1.008665\) u, \(M(^4\text{He}) = 4.002603\) u.`,R`1 u × c² = 931.5 MeV.`],
s:[R`<b>Mass of the parts.</b> \(2(1.007825) + 2(1.008665) = 4.032980\ \text{u}\).`,R`<b>Mass defect.</b> \(4.032980 - 4.002603 = 0.030377\ \text{u}\).`,R`<b>Binding energy.</b> \(E_B = (0.030377)(931.5) = 28.3\ \text{MeV}\).`,R`<b>Per nucleon.</b> \(28.3/4 = 7.07\ \text{MeV}\): unusually tightly bound for such a light nucleus.`],
result:R`E_B(^4\text{He}) = 28.3\ \text{MeV}`,rnote:"Compare with chemical bonds of a few eV: nuclear binding is millions of times stronger."}],
hist:R`<b>Francis Aston</b> (1877–1945) measured nuclear masses precisely with his mass spectrograph from <b>1919</b>, finding they are slightly less than the sum of their parts (Nobel Prize in Chemistry 1922). <b>Carl Friedrich von Weizsäcker</b> explained the shape of the binding-energy curve with his liquid-drop formula in <b>1935</b>.`,
worked:[{q:"Iron-56 (26 protons, 30 neutrons) has atomic mass 55.934937 u. Find its binding energy per nucleon.",s:[R`Parts: \(26(1.007825) + 30(1.008665) = 56.463400\ \text{u}\).`,R`Defect: \(0.528463\ \text{u}\); \(E_B = 492\ \text{MeV}\).`,R`Per nucleon: \(492/56 = 8.79\ \text{MeV}\): the top of the curve.`]}],
short:[{q:"What is the mass defect?",a:"The difference between the total mass of separate nucleons and the mass of the nucleus; its energy equivalent is the binding energy."},{q:"Why do both fission and fusion release energy?",a:"Both produce nuclei closer to the peak of the binding-energy-per-nucleon curve near iron, which are more tightly bound."}],
mcq:[{q:"The most tightly bound nuclei are near…",o:["hydrogen","helium","iron","uranium"],a:2,s:"About 8.8 MeV per nucleon."},{q:"1 u of mass is equivalent to…",o:["0.511 MeV","931.5 MeV","1 GeV exactly","13.6 eV"],a:1,s:"E = mc²."},{q:"A nucleus has… mass than its separate nucleons.",o:["more","less","the same","no"],a:1,s:"Binding lowers energy."}]},

{title:"Radioactivity and stability",
notes:R`<p>Of the thousands of known nuclei, only about 250 are stable. The rest are <b>radioactive</b>: they change spontaneously into other nuclei, giving out radiation.</p>
<div class="scroll"><table><tr><th>Decay</th><th>Emitted</th><th>Change</th><th>Why</th></tr>
<tr><td><b>Alpha (α)</b></td><td>⁴He nucleus</td><td>Z − 2, A − 4</td><td>too big (heavy nuclei)</td></tr>
<tr><td><b>Beta-minus (β⁻)</b></td><td>electron + antineutrino</td><td>n → p: Z + 1</td><td>too many neutrons</td></tr>
<tr><td><b>Beta-plus (β⁺)</b></td><td>positron + neutrino</td><td>p → n: Z − 1</td><td>too many protons</td></tr>
<tr><td><b>Gamma (γ)</b></td><td>high-energy photon</td><td>no change in Z, A</td><td>nucleus in an excited state</td></tr></table></div>
<ul><li>Light stable nuclei have N ≈ Z; heavier ones need extra neutrons to dilute the protons' repulsion. Plotting stable nuclei on an N–Z chart gives the <b>valley of stability</b>.</li><li>Penetrating power: α stopped by paper, β by a few mm of aluminium, γ needs thick lead or concrete.</li></ul>`,
keys:[{t:"Alpha and beta decays",f:R`^{A}_{Z}\text{X} \to {}^{A-4}_{Z-2}\text{Y} + {}^4_2\text{He}, \qquad n \to p + e^- + \bar\nu_e`}],
deriv:[{h:"Energy released in alpha decay of uranium-238",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="A uranium-238 nucleus emits an alpha particle and becomes thorium-234, which recoils the other way">
<rect width="520" height="200" rx="16" fill="var(--soft)"/>
<circle cx="140" cy="100" r="48" fill="#9aa5c4"/><text x="140" y="106" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#fff">²³⁸U</text>
<g stroke="currentColor" stroke-width="3" fill="currentColor"><line x1="200" y1="100" x2="250" y2="100"/><path d="M246 94 L256 100 L246 106z"/></g>
<circle cx="330" cy="100" r="46" fill="#9aa5c4"/><text x="330" y="106" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#fff">²³⁴Th</text>
<circle cx="450" cy="100" r="14" fill="#ff5a36"/><text x="450" y="105" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#fff">α</text>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="468" y1="100" x2="500" y2="100"/><path d="M496 94 L506 100 L496 106z"/></g>
<g font-family="Inter,sans-serif" font-size="12" font-weight="700"><text x="260" y="176" fill="currentColor">Q = 4.27 MeV, mostly to the α</text></g></svg>`,
cap:"The mass lost in the decay becomes kinetic energy, mostly carried by the light alpha particle.",
given:[R`\(M(^{238}\text{U}) = 238.050788\) u, \(M(^{234}\text{Th}) = 234.043601\) u, \(M(^4\text{He}) = 4.002603\) u.`],
s:[R`<b>Mass before.</b> 238.050788 u.`,R`<b>Mass after.</b> \(234.043601 + 4.002603 = 238.046204\ \text{u}\).`,R`<b>Mass lost.</b> 0.004584 u.`,R`<b>Energy released.</b> \(Q = (0.004584)(931.5) = 4.27\ \text{MeV}\). Momentum conservation gives the light α about 98% of it.`],
result:R`Q = \left(M_{\text{before}} - M_{\text{after}}\right)c^2 = 4.27\ \text{MeV}`,rnote:"A decay can only happen if Q > 0: the products must weigh less."}],
hist:R`<b>Henri Becquerel</b> discovered radioactivity in uranium salts by accident in <b>1896</b>. <b>Marie</b> and <b>Pierre Curie</b> discovered polonium and radium in <b>1898</b>; Marie Curie won Nobel Prizes in Physics (<b>1903</b>) and Chemistry (<b>1911</b>). Rutherford named alpha and beta rays in <b>1899</b>.`,
worked:[{q:"Carbon-14 (Z = 6) decays by β⁻. What does it become?",s:[R`A neutron becomes a proton: Z goes from 6 to 7, A stays 14.`,R`\(^{14}_{6}\text{C} \to {}^{14}_{7}\text{N} + e^- + \bar\nu_e\): nitrogen-14.`]}],
short:[{q:"What happens inside a nucleus during β⁻ decay?",a:"A neutron turns into a proton, emitting an electron and an antineutrino."},{q:"Why do heavy stable nuclei have more neutrons than protons?",a:"Extra neutrons add strong-force attraction without adding electric repulsion."},{q:"Which radiation is most penetrating?",a:"Gamma rays."}],
mcq:[{q:"Alpha decay lowers Z by…",o:["1","2","4","0"],a:1,s:"Loses 2 protons."},{q:"Gamma decay changes…",o:["Z","A","neither Z nor A","both"],a:2,s:"Just releases energy."},{q:"A sheet of paper stops…",o:["α","β","γ","neutrinos"],a:0,s:"Alpha particles."}]},

{title:"Activity and half-life",
notes:R`<p>Radioactive decay is <b>random</b>: you can't predict when one nucleus will decay, but a large number decay at a predictable rate. Each nucleus has the same chance λ per second of decaying (the <b>decay constant</b>), so:</p>
\[N(t) = N_0e^{-\lambda t}\]
<ul><li>The <b>half-life</b> \(T_{1/2} = \dfrac{\ln2}{\lambda}\) is the time for half the nuclei to decay. After 2 half-lives, ¼ remain; after 3, ⅛.</li><li>The <b>activity</b> (decays per second) is \(A = \lambda N\), measured in <b>becquerels</b> (1 Bq = 1 decay/s). An older unit is the curie: 1 Ci = 3.7 × 10¹⁰ Bq.</li><li>Half-lives range from far less than a microsecond to billions of years (uranium-238: 4.47 × 10⁹ yr).</li></ul>
<p><b>Radiocarbon dating</b>: living things keep a fixed ratio of ¹⁴C to ¹²C. After death the ¹⁴C decays (half-life 5730 years), so the ratio tells the age of wood, bone or cloth up to about 50 000 years.</p>`,
keys:[{t:"Decay law",f:R`N = N_0e^{-\lambda t}, \qquad A = \lambda N`},{t:"Half-life",f:R`T_{1/2} = \frac{\ln2}{\lambda} = \frac{0.693}{\lambda}`}],
deriv:[{h:"Deriving the exponential decay law",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Number of nuclei against time: an exponential curve halving every half-life, with markers at one, two and three half-lives">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="50" y1="190" x2="490" y2="190"/><line x1="50" y1="190" x2="50" y2="20"/></g>
<path d="${Array.from({length:221},(_,i)=>{const t=i/220*4.4;return (i?'L':'M')+(50+i*2).toFixed(1)+' '+(190-160*Math.pow(.5,t)).toFixed(1)}).join(' ')}" fill="none" stroke="#2448d8" stroke-width="3.5"/>
${[1,2,3].map(n=>`<line x1="${50+n*100}" y1="190" x2="${50+n*100}" y2="${190-160*Math.pow(.5,n)}" stroke="#ff5a36" stroke-width="1.5" stroke-dasharray="4 4"/><line x1="50" y1="${190-160*Math.pow(.5,n)}" x2="${50+n*100}" y2="${190-160*Math.pow(.5,n)}" stroke="#ff5a36" stroke-width="1.5" stroke-dasharray="4 4"/><text x="${50+n*100}" y="206" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="currentColor">${n}T½</text>`).join('')}
<g font-family="Inter,sans-serif" font-size="12" font-weight="700"><text x="16" y="34" fill="currentColor">N₀</text><text x="14" y="114" fill="currentColor">N₀/2</text><text x="14" y="154" fill="currentColor">N₀/4</text></g></svg>`,
cap:"Every half-life, half of what's left decays.",
given:[R`Each nucleus has probability \(\lambda\,dt\) of decaying in time \(dt\).`],
s:[R`<b>Expected decays in dt.</b> \(dN = -\lambda N\,dt\) (minus: N decreases).`,R`<b>Separate.</b> \(\dfrac{dN}{N} = -\lambda\,dt\).`,R`<b>Integrate.</b> \(\ln\dfrac{N}{N_0} = -\lambda t\), so \(N = N_0e^{-\lambda t}\).`,R`<b>Half-life.</b> Set \(N = N_0/2\): \(e^{-\lambda T_{1/2}} = \tfrac12\), so \(T_{1/2} = \dfrac{\ln2}{\lambda}\).`,R`<b>Activity.</b> \(A = -\dfrac{dN}{dt} = \lambda N = \lambda N_0e^{-\lambda t}\): it also halves every half-life.`],
result:R`N = N_0e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}`,rnote:"The exponential follows simply from each nucleus decaying independently with a constant probability."}],
anim:"decay",
hist:R`<b>Ernest Rutherford</b> and <b>Frederick Soddy</b> discovered the exponential decay law and the idea of half-life in <b>1902</b>. <b>Willard Libby</b> developed radiocarbon dating in <b>1949</b> (Nobel Prize in Chemistry 1960).`,
worked:[{q:"A piece of ancient wood has 25% of the ¹⁴C found in living wood. How old is it? (T½ = 5730 yr)",s:[R`25% = ¼ = (½)², so 2 half-lives have passed.`,R`Age = 2 × 5730 = 11 460 years.`]},
{q:"Find the activity of 1.00 g of radium-226 (T½ = 1600 yr).",s:[R`\(N = \dfrac{1.00}{226}(6.022\times10^{23}) = 2.66\times10^{21}\).`,R`\(\lambda = \dfrac{0.693}{(1600)(3.156\times10^7\ \text{s})} = 1.37\times10^{-11}\ \text{s}^{-1}\).`,R`\(A = \lambda N = 3.7\times10^{10}\ \text{Bq}\): one curie (the unit was defined this way).`]}],
short:[{q:"Can you predict when a particular nucleus will decay?",a:"No; decay is random. Only the probability per unit time (λ) is fixed."},{q:"After 5 half-lives, what fraction remains?",a:"(½)⁵ = 1/32, about 3%."},{q:"Why is radiocarbon dating limited to about 50 000 years?",a:"After about 9 half-lives so little ¹⁴C is left that it can't be measured reliably."}],
mcq:[{q:"After 3 half-lives, the fraction remaining is…",o:["⅓","⅙","⅛","1/9"],a:2,s:"(½)³."},{q:"The activity of a sample is…",o:["λ/N","λN","N/λ","e^λ"],a:1,s:"A = λN."},{q:"1 becquerel is…",o:["1 decay per second","1 joule","3.7 × 10¹⁰ decays per second","1 gray"],a:0,s:"SI unit."}]},

{title:"Radiation and living things",
notes:R`<p>Radiation from radioactive decay (and X-rays) is <b>ionising</b>: it knocks electrons out of atoms, breaking molecules, including DNA. Effects depend on how much energy is absorbed, and on the type of radiation.</p>
<ul><li><b>Absorbed dose</b>: energy per kilogram, in <b>grays</b> (1 Gy = 1 J/kg).</li><li><b>Equivalent dose</b> = absorbed dose × <b>RBE</b> (relative biological effectiveness), in <b>sieverts</b> (Sv). RBE: 1 for X-rays, γ and β; up to 20 for α particles and fast neutrons, which cause dense damage.</li><li>Natural background radiation (radon, cosmic rays, rocks, our own potassium-40) gives about 2–3 mSv per year. A chest X-ray about 0.1 mSv. A whole-body dose of about 5 Sv in a short time is often fatal.</li><li><b>Uses</b>: cancer radiotherapy (killing tumour cells), medical tracers and imaging (PET, technetium-99m), sterilising food and medical equipment, smoke detectors.</li></ul>
<div class="note">Distance, time and shielding are the three rules of radiation safety: stay far away, for as short a time as possible, behind suitable material.</div>`,
keys:[{t:"Equivalent dose",f:R`\text{Sv} = \text{RBE}\times\text{Gy}, \qquad 1\ \text{Gy} = 1\ \text{J/kg}`}],
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="Bar chart of typical radiation doses on a logarithmic scale: chest X-ray, transatlantic flight, annual background, CT scan, and the annual limit for radiation workers">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
${[['flight (transatlantic)',0.04],['chest X-ray',0.1],['yearly background',3],['CT scan of chest',7],['worker yearly limit',20]].map(([n,d],i)=>{const w=(Math.log10(d)+2)/3.5*300;return `<text x="20" y="${44+i*34}" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="currentColor">${n}</text><rect x="170" y="${30+i*34}" width="${w}" height="18" rx="3" fill="${['#0f9d8a','#2448d8','#7b2ff2','#e8590c','#ff5a36'][i]}"/><text x="${176+w}" y="${44+i*34}" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="currentColor">${d} mSv</text>`}).join('')}
<text x="170" y="204" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="currentColor">bars on a log scale (typical values)</text></svg>`,
cap:"Everyday radiation doses compared. Each step right is a factor of ten.",
hist:R`<b>Rolf Sievert</b> (1896–1966) pioneered the measurement of radiation doses in medicine in the <b>1920s–1950s</b>. <b>Marie Curie</b> died in <b>1934</b> of aplastic anaemia, probably from years of radiation exposure; her notebooks are still radioactive.`,
worked:[{q:"A 70 kg person absorbs 0.35 J from γ rays spread through the body. Find the absorbed and equivalent doses.",s:[R`Absorbed dose: \(0.35/70 = 5.0\times10^{-3}\ \text{Gy} = 5.0\ \text{mGy}\).`,R`RBE = 1: equivalent dose \(5.0\ \text{mSv}\), about two years of background.`]},
{q:"The same energy from α particles (RBE 20) deposited in lung tissue of mass 1.0 kg?",s:[R`Absorbed: 0.35 Gy; equivalent: \(20\times0.35 = 7.0\ \text{Sv}\): extremely dangerous.`]}],
short:[{q:"Why are alpha emitters most dangerous when swallowed or inhaled, but harmless outside the body?",a:"Alphas are stopped by skin and paper, but inside the body they deposit all their energy in a tiny region of living tissue, with RBE up to 20."},{q:"What is the difference between a gray and a sievert?",a:"Gray measures energy absorbed per kg; sievert also accounts for how biologically damaging the type of radiation is."}],
mcq:[{q:"1 gray is…",o:["1 J/kg","1 decay/s","1 Sv/s","1 eV/kg"],a:0,s:"Absorbed dose."},{q:"Typical natural background dose is about… per year.",o:["3 μSv","3 mSv","3 Sv","300 Sv"],a:1,s:"A few millisieverts."},{q:"The RBE of α particles is about…",o:["0.1","1","20","1000"],a:2,s:"Dense ionisation."}]},

{title:"Nuclear reactions",
notes:R`<p>A <b>nuclear reaction</b> rearranges nucleons, usually when a particle hits a nucleus. Like decays, reactions must conserve:</p>
<ul><li>total <b>charge</b> (sum of Z), total <b>nucleon number</b> (sum of A), energy (including rest energy) and momentum.</li></ul>
<p>The <b>reaction energy</b> \(Q = (M_{\text{before}} - M_{\text{after}})c^2\):</p>
<ul><li>\(Q > 0\): <b>exoergic</b>, energy released.</li><li>\(Q < 0\): <b>endoergic</b>; the incoming particle must bring at least \(|Q|\) (actually a bit more, to conserve momentum).</li></ul>
<p>Neutrons are especially good at causing reactions: being uncharged, they aren't repelled by nuclei. <b>Neutron activation</b> makes medical isotopes and reveals trace elements in samples.</p>`,
keys:[{t:"Reaction energy",f:R`Q = \left(M_A + M_B - M_C - M_D\right)c^2\quad\text{for } A + B \to C + D`}],
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="Rutherford's first nuclear reaction: an alpha particle hits nitrogen-14, producing oxygen-17 and a proton">
<rect width="520" height="200" rx="16" fill="var(--soft)"/>
<circle cx="60" cy="100" r="14" fill="#ff5a36"/><text x="60" y="105" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="#fff">α</text>
<g stroke="currentColor" stroke-width="2.5" fill="currentColor"><line x1="78" y1="100" x2="120" y2="100"/><path d="M116 94 L126 100 L116 106z"/></g>
<circle cx="160" cy="100" r="30" fill="#2448d8"/><text x="160" y="105" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#fff">¹⁴N</text>
<g stroke="currentColor" stroke-width="3" fill="currentColor"><line x1="210" y1="100" x2="280" y2="100"/><path d="M276 94 L286 100 L276 106z"/></g>
<circle cx="340" cy="100" r="32" fill="#0f9d8a"/><text x="340" y="105" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#fff">¹⁷O</text>
<circle cx="450" cy="70" r="10" fill="#e8590c"/><text x="450" y="74" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#fff">p</text>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="120" y="170" fill="currentColor">Z: 2 + 7 = 8 + 1 ✓   A: 4 + 14 = 17 + 1 ✓</text></g></svg>`,
cap:"The first artificial transmutation: nitrogen turned into oxygen. Charge and nucleon number both balance.",
hist:R`<b>Ernest Rutherford</b> achieved the first artificial nuclear reaction in <b>1917–1919</b>, turning nitrogen into oxygen with alpha particles: the alchemists' dream, realised. <b>Cockcroft</b> and <b>Walton</b> split lithium with accelerated protons in <b>1932</b>.`,
worked:[{q:"Find Q for ⁴He + ¹⁴N → ¹⁷O + ¹H. (Masses: 4.002603, 14.003074, 16.999132, 1.007825 u)",s:[R`Before: \(18.005677\ \text{u}\). After: \(18.006957\ \text{u}\).`,R`\(Q = (18.005677 - 18.006957)(931.5) = -1.19\ \text{MeV}\): endoergic; the alpha must bring more than 1.19 MeV.`]}],
short:[{q:"What quantities must balance in a nuclear reaction?",a:"Charge, nucleon number, energy (including mass) and momentum."},{q:"Why are neutrons good at starting nuclear reactions?",a:"They carry no charge, so they aren't repelled by the nucleus."}],
mcq:[{q:"²H + ³H → ⁴He + ?",o:["p","n","α","e⁻"],a:1,s:"Z: 1 + 1 = 2 + 0; A: 2 + 3 = 4 + 1."},{q:"Q < 0 means the reaction…",o:["releases energy","needs energy input","is impossible","is a decay"],a:1,s:"Endoergic."},{q:"Rutherford's first artificial transmutation turned nitrogen into…",o:["carbon","oxygen","gold","helium"],a:1,s:"Oxygen-17."}]},

{title:"Fission",
notes:R`<p>When a slow neutron is absorbed by uranium-235, the nucleus wobbles like a liquid drop and splits into two medium-sized nuclei, releasing about <b>200 MeV</b> and 2–3 more neutrons.</p>
\[^{1}_{0}n + {}^{235}_{92}\text{U} \to {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,{}^{1}_{0}n\]
<ul><li>The released neutrons can split more nuclei: a <b>chain reaction</b>.</li><li>In a <b>nuclear reactor</b>, the chain is kept exactly steady (each fission triggers on average one more). A <b>moderator</b> (water or graphite) slows neutrons down so U-235 captures them; <b>control rods</b> (boron or cadmium) absorb neutrons to regulate the rate.</li><li>The fission fragments are highly radioactive, creating the challenge of nuclear waste.</li><li>Nuclear power supplies about 10% of the world's electricity without CO₂ emissions.</li></ul>`,
keys:[{t:"Energy per fission",f:R`Q \approx 200\ \text{MeV per }^{235}\text{U fission}`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A chain reaction: a neutron splits a uranium nucleus into two fragments and three neutrons, each of which splits another uranium nucleus">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<circle cx="40" cy="110" r="6" fill="currentColor"/><line x1="48" y1="110" x2="84" y2="110" stroke="currentColor" stroke-width="2"/>
<circle cx="110" cy="110" r="22" fill="#9aa5c4"/><text x="110" y="114" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#fff">U</text>
<circle cx="170" cy="80" r="13" fill="#e8590c"/><circle cx="170" cy="140" r="13" fill="#0f9d8a"/>
${[[60,40],[110,110],[160,180]].map(([dy,ty],i)=>`<line x1="134" y1="110" x2="${250}" y2="${ty}" stroke="currentColor" stroke-width="1.6"/><circle cx="${250}" cy="${ty}" r="5" fill="currentColor"/><circle cx="${290}" cy="${ty}" r="20" fill="#9aa5c4"/><text x="290" y="${ty+4}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#fff">U</text>${[-22,0,22].map(d=>`<line x1="312" y1="${ty}" x2="380" y2="${ty+d}" stroke="currentColor" stroke-width="1.2" opacity=".7"/><circle cx="380" cy="${ty+d}" r="4" fill="currentColor" opacity=".7"/>`).join('')}`).join('')}
<g font-family="Inter,sans-serif" font-size="12" font-weight="700"><text x="20" y="96" fill="currentColor">n</text><text x="140" y="60" fill="#e8590c">Ba</text><text x="140" y="172" fill="#0f9d8a">Kr</text><text x="400" y="114" fill="currentColor">1 → 3 → 9 → …</text></g></svg>`,
cap:"Each fission releases neutrons that can cause more fissions.",
hist:R`<b>Otto Hahn</b> and <b>Fritz Strassmann</b> found barium in neutron-bombarded uranium in <b>December 1938</b>; <b>Lise Meitner</b> and <b>Otto Frisch</b> explained it as fission weeks later. <b>Enrico Fermi</b>'s team built the first nuclear reactor, Chicago Pile-1, which went critical on <b>2 December 1942</b>.`,
worked:[{q:"How much energy is released if all the nuclei in 1.0 kg of U-235 undergo fission?",s:[R`\(N = \dfrac{1000}{235}(6.022\times10^{23}) = 2.56\times10^{24}\) nuclei.`,R`\(E = (2.56\times10^{24})(200\ \text{MeV})(1.602\times10^{-13}\ \text{J/MeV}) = 8.2\times10^{13}\ \text{J}\).`,R`Burning 1 kg of coal gives about 3 × 10⁷ J: fission gives nearly 3 million times more.`]}],
short:[{q:"What is a chain reaction?",a:"Neutrons from one fission cause further fissions, which release more neutrons, and so on."},{q:"What does a moderator do?",a:"It slows fast neutrons down so that U-235 nuclei capture them more readily."},{q:"What are control rods for?",a:"They absorb neutrons to keep the chain reaction steady or to shut it down."}],
mcq:[{q:"Energy per U-235 fission is about…",o:["2 MeV","20 MeV","200 MeV","2 GeV"],a:2,s:"About 200 MeV."},{q:"In ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + x n, x = …",o:["1","2","3","4"],a:2,s:"236 = 141 + 92 + 3."},{q:"Fission was discovered in…",o:["1896","1919","1938","1952"],a:2,s:"Hahn and Strassmann."}]},

{title:"Fusion",
notes:R`<p><b>Fusion</b> joins light nuclei into heavier ones, releasing energy because the products sit higher on the binding-energy curve.</p>
<ul><li>The Sun fuses hydrogen into helium (the <b>proton–proton chain</b>), releasing 26.7 MeV per helium nucleus formed. It converts 4 million tonnes of mass to energy every second.</li><li>Nuclei repel each other strongly, so fusion needs enormous temperatures (millions of kelvin) to bring them close enough, helped by quantum tunnelling (Chapter 40).</li><li>On Earth, the easiest reaction is <b>deuterium–tritium</b>: \(^2\text{H} + {}^3\text{H} \to {}^4\text{He} + n + 17.6\ \text{MeV}\). Machines called <b>tokamaks</b> confine plasma at over 100 million K with magnetic fields; others use lasers.</li><li>Fusion fuel (deuterium from seawater) is plentiful, and the products are much less radioactive than fission waste, but controlled fusion power has proved extremely hard.</li></ul>`,
keys:[{t:"D–T fusion",f:R`^2_1\text{H} + {}^3_1\text{H} \to {}^4_2\text{He} + {}^1_0n + 17.6\ \text{MeV}`}],
deriv:[{h:"Energy released by deuterium–tritium fusion",
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="A deuterium nucleus and a tritium nucleus fuse into a helium-4 nucleus and a fast neutron, releasing 17.6 MeV">
<rect width="520" height="200" rx="16" fill="var(--soft)"/>
<circle cx="70" cy="80" r="16" fill="#ff5a36"/><circle cx="84" cy="94" r="16" fill="#2448d8"/><text x="70" y="140" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="currentColor">D</text>
<circle cx="170" cy="80" r="16" fill="#ff5a36"/><circle cx="184" cy="94" r="16" fill="#2448d8"/><circle cx="168" cy="104" r="16" fill="#2448d8"/><text x="170" y="140" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="currentColor">T</text>
<g stroke="currentColor" stroke-width="3" fill="currentColor"><line x1="220" y1="92" x2="270" y2="92"/><path d="M266 86 L276 92 L266 98z"/></g>
<circle cx="320" cy="80" r="16" fill="#ff5a36"/><circle cx="334" cy="94" r="16" fill="#2448d8"/><circle cx="318" cy="104" r="16" fill="#2448d8"/><circle cx="336" cy="74" r="16" fill="#ff5a36"/><text x="314" y="146" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="currentColor">⁴He</text>
<circle cx="440" cy="92" r="14" fill="#2448d8"/><g stroke="#2448d8" stroke-width="3" fill="#2448d8"><line x1="456" y1="92" x2="496" y2="92"/><path d="M492 86 L502 92 L492 98z"/></g><text x="436" y="140" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="currentColor">n (14.1 MeV)</text>
<text x="200" y="186" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#e8590c">Q = 17.6 MeV</text></svg>`,
cap:"Two hydrogen isotopes fuse into helium and a fast neutron, which carries most of the energy.",
given:[R`Masses: \(^2\text{H}\) 2.014102 u, \(^3\text{H}\) 3.016049 u, \(^4\text{He}\) 4.002603 u, n 1.008665 u.`],
s:[R`<b>Mass before.</b> \(2.014102 + 3.016049 = 5.030151\ \text{u}\).`,R`<b>Mass after.</b> \(4.002603 + 1.008665 = 5.011268\ \text{u}\).`,R`<b>Mass lost.</b> 0.018883 u.`,R`<b>Energy.</b> \(Q = (0.018883)(931.5) = 17.6\ \text{MeV}\). Per nucleon: 3.5 MeV, about four times more than fission's 0.85 MeV per nucleon.`],
result:R`Q_{\text{D–T}} = 17.6\ \text{MeV}`,rnote:"Momentum conservation gives the light neutron 4/5 of the energy: 14.1 MeV."}],
hist:R`<b>Arthur Eddington</b> suggested in <b>1920</b> that stars are powered by turning hydrogen into helium. <b>Hans Bethe</b> worked out the Sun's fusion reactions in <b>1938–1939</b> (Nobel Prize 1967). In <b>December 2022</b> the US National Ignition Facility achieved the first fusion reaction releasing more energy than the laser energy delivered to the fuel.`,
worked:[{q:"Why do fusion reactors need temperatures above 100 million K?",s:[R`Nuclei must get within a few femtometres; the Coulomb barrier there is about 0.4 MeV for D–T.`,R`Average thermal energy \(\tfrac32kT\) at 10⁸ K is only about 13 keV, but the fastest nuclei in the distribution plus quantum tunnelling make enough reactions happen.`]}],
short:[{q:"Why does fusion need such high temperatures?",a:"The positively charged nuclei repel strongly; only very fast nuclei (aided by tunnelling) get close enough for the strong force to act."},{q:"What powers the Sun?",a:"Nuclear fusion of hydrogen into helium in its core."},{q:"Give one advantage of fusion over fission.",a:"Abundant fuel and far less long-lived radioactive waste, with no chain reaction to run away."}],
mcq:[{q:"D–T fusion releases about…",o:["1.8 MeV","17.6 MeV","200 MeV","931 MeV"],a:1,s:"17.6 MeV."},{q:"The Sun turns hydrogen into…",o:["carbon","iron","helium","uranium"],a:2,s:"pp chain."},{q:"A tokamak confines plasma using…",o:["walls of steel","magnetic fields","ice","gravity"],a:1,s:"Doughnut-shaped magnetic bottle."}]}
]};
})();
