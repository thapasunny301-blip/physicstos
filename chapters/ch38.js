/* Physicstos · Chapter 38 · Photons: Light as Particles. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[38]={
intro:R`After a century of evidence that light is a wave, experiments around 1900 showed something stranger: light also arrives in separate lumps of energy, called photons. Solar panels, digital cameras and medical X-rays all depend on light behaving as particles. This is where quantum physics begins.`,
topics:[

{title:"The photoelectric effect",
notes:R`<p>Shine light on a clean metal and it can knock electrons out: the <b>photoelectric effect</b>. Experiments found results the wave theory could not explain:</p>
<ul><li>Below a certain <b>threshold frequency</b>, no electrons come out, however bright the light.</li><li>Above it, electrons come out <b>instantly</b>, even with dim light.</li><li>The electrons' maximum kinetic energy depends on the light's <b>frequency</b>, not its brightness. Brighter light gives more electrons, not faster ones.</li></ul>
<p>Einstein's explanation (1905): light comes in <b>photons</b>, each with energy \(E = hf\). One photon gives all its energy to one electron. The electron needs at least the <b>work function</b> \(\phi\) to escape; any extra becomes kinetic energy:</p>
\[K_{\max} = hf - \phi = eV_0\]
<p>\(h = 6.626\times10^{-34}\) J·s is <b>Planck's constant</b>, and \(V_0\) the <b>stopping potential</b> that halts the fastest electrons. A handy shortcut: \(E\) (in eV) = 1240 / λ (in nm).</p>`,
keys:[{t:"Photon energy",f:R`E = hf = \frac{hc}{\lambda}`},{t:"Photoelectric equation",f:R`eV_0 = K_{\max} = hf - \phi`},{t:"Threshold",f:R`f_0 = \frac{\phi}{h}, \qquad \lambda_0 = \frac{hc}{\phi}`}],
deriv:[{h:"Energy bookkeeping for one photon and one electron",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Energy diagram: a photon of energy hf lifts an electron; the first phi of energy pulls it free of the metal and the rest becomes kinetic energy. Next to it, a graph of maximum kinetic energy against frequency: a straight line of slope h starting at the threshold frequency">
<rect width="520" height="230" rx="14" fill="var(--soft)"/>
<rect x="40" y="140" width="160" height="70" fill="#9aa5c4" opacity=".6"/>
<line x1="40" y1="140" x2="200" y2="140" stroke="currentColor" stroke-width="2"/>
<g stroke="#7b2ff2" stroke-width="4"><line x1="90" y1="190" x2="90" y2="40"/></g><path d="M84 46 L90 34 L96 46z" fill="#7b2ff2"/>
<g stroke="#2448d8" stroke-width="3"><line x1="130" y1="190" x2="130" y2="140"/></g><g stroke="#ff5a36" stroke-width="3"><line x1="130" y1="140" x2="130" y2="40"/></g>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="56" y="30" fill="#7b2ff2">hf</text><text x="138" y="170" fill="#2448d8">φ</text><text x="138" y="90" fill="#ff5a36">K_max</text><text x="50" y="226" fill="currentColor">metal</text></g>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="260" y1="190" x2="500" y2="190"/><line x1="260" y1="190" x2="260" y2="20"/></g>
<line x1="330" y1="190" x2="490" y2="40" stroke="#ff5a36" stroke-width="3.5"/><line x1="260" y1="190" x2="330" y2="190" stroke="#ff5a36" stroke-width="3.5"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="318" y="208" fill="currentColor">f₀</text><text x="480" y="208" fill="currentColor">f</text><text x="230" y="30" fill="currentColor">K_max</text><text x="400" y="140" fill="#ff5a36">slope = h</text><text x="270" y="174" fill="currentColor" font-size="11">no electrons</text></g></svg>`,
cap:"Each photon gives hf to one electron. φ is spent escaping; the rest is kinetic energy. K_max rises in a straight line with f.",
given:[R`Light is a stream of photons, each of energy \(hf\).`,R`An electron needs at least \(\phi\) (the work function) to leave the metal.`,R`A retarding voltage \(V_0\) stops an electron of kinetic energy \(eV_0\).`],
s:[R`<b>One photon, one electron.</b> A photon is absorbed whole by a single electron, giving it energy \(hf\).`,R`<b>Escape cost.</b> The least tightly bound electrons need \(\phi\) to get out; deeper ones need more.`,R`<b>Leftover energy.</b> The fastest escaping electrons have \(K_{\max} = hf - \phi\).`,R`<b>Stopping potential.</b> \(eV_0 = K_{\max}\), so \(V_0 = \dfrac{h}{e}f - \dfrac{\phi}{e}\): a straight line in \(f\), with slope \(h/e\), the same for every metal.`,R`<b>Threshold.</b> \(K_{\max} = 0\) when \(hf_0 = \phi\). Below \(f_0\), no single photon has enough energy, however many arrive.`],
result:R`K_{\max} = hf - \phi`,rnote:"Brightness changes the number of photons, hence the number of electrons, but not the energy each electron can get."}],
anim:"photoelectric",
hist:R`<b>Heinrich Hertz</b> noticed in <b>1887</b> that ultraviolet light helps sparks jump. <b>Philipp Lenard</b> measured the electrons' energies in <b>1902</b>. <b>Albert Einstein</b> proposed photons in <b>1905</b> (Nobel Prize 1921, for this, not relativity). <b>Robert Millikan</b>, trying to disprove it, confirmed it precisely in <b>1916</b>.`,
worked:[{q:"What is the energy of a 500 nm photon in joules and eV?",s:[R`\(E = \dfrac{hc}{\lambda} = \dfrac{(6.626\times10^{-34})(3.00\times10^8)}{500\times10^{-9}} = 3.98\times10^{-19}\ \text{J}\).`,R`In eV: \(1240/500 = 2.48\ \text{eV}\).`]},
{q:"Potassium has φ = 2.3 eV. Light of 400 nm falls on it. Find K_max, the stopping potential, and the threshold wavelength.",s:[R`Photon: \(1240/400 = 3.10\ \text{eV}\). \(K_{\max} = 3.10 - 2.3 = 0.80\ \text{eV}\).`,R`\(V_0 = 0.80\ \text{V}\).`,R`\(\lambda_0 = 1240/2.3 = 539\ \text{nm}\): green light or bluer is needed.`]},
{q:"How many photons per second does a 1.0 mW, 633 nm laser emit?",s:[R`Energy per photon: \(hc/\lambda = 3.14\times10^{-19}\ \text{J}\).`,R`\(N = \dfrac{1.0\times10^{-3}}{3.14\times10^{-19}} = 3.2\times10^{15}\) per second.`]}],
short:[{q:"Why doesn't very bright red light eject electrons from some metals, when dim violet light does?",a:"Each red photon has too little energy (hf < φ); brightness only adds more photons, not more energy per photon."},{q:"What is the work function?",a:"The minimum energy needed to remove an electron from the surface of a metal."},{q:"What does the slope of a V₀ against f graph give?",a:"h/e, the same for every metal."}],
mcq:[{q:"Increasing the intensity of light above threshold increases…",o:["K_max","the number of electrons","the threshold","h"],a:1,s:"More photons."},{q:"A photon of 620 nm has energy about…",o:["0.5 eV","1 eV","2 eV","4 eV"],a:2,s:"1240/620."},{q:"Photon energy is proportional to…",o:["wavelength","frequency","amplitude","speed"],a:1,s:"E = hf."}]},

{title:"Making X-rays",
notes:R`<p>X-rays are high-energy photons. In an X-ray tube, electrons are accelerated through a high voltage \(V\) and slam into a metal target. As each electron decelerates, it can emit photons: <b>bremsstrahlung</b> ("braking radiation").</p>
<ul><li>An electron arrives with kinetic energy \(eV\). The most energetic photon it can make takes all of it: \(hf_{\max} = eV\).</li><li>So the X-ray spectrum has a sharp <b>shortest wavelength</b>: \(\lambda_{\min} = \dfrac{hc}{eV}\), the reverse of the photoelectric effect.</li><li>Sharp peaks (characteristic lines) on top of the smooth spectrum come from electrons dropping into inner shells of the target atoms (Chapter 41).</li></ul>`,
keys:[{t:"Shortest X-ray wavelength",f:R`\lambda_{\min} = \frac{hc}{eV}`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="X-ray intensity spectrum: a smooth curve starting sharply at a minimum wavelength, with two tall narrow characteristic peaks">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<g stroke="currentColor" stroke-width="2" opacity=".5"><line x1="50" y1="190" x2="490" y2="190"/><line x1="50" y1="190" x2="50" y2="20"/></g>
<path d="M110 190 C 140 120, 170 80, 220 85 S 350 140, 480 170" fill="none" stroke="#2448d8" stroke-width="3"/>
<path d="M205 92 L210 30 L215 92 M245 92 L249 55 L253 92" fill="none" stroke="#ff5a36" stroke-width="3"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="90" y="208" fill="currentColor">λ_min</text><text x="220" y="26" fill="#ff5a36">characteristic lines</text><text x="320" y="110" fill="#2448d8">bremsstrahlung</text><text x="460" y="208" fill="currentColor">λ</text></g></svg>`,
cap:"Nothing shorter than λ_min: no photon can carry more energy than one electron had.",
hist:R`<b>Wilhelm Röntgen</b> discovered X-rays on <b>8 November 1895</b> and photographed his wife's hand within weeks; he received the first Nobel Prize in Physics in <b>1901</b>. The sharp cutoff was explained by the <b>Duane–Hunt law</b> in <b>1915</b>.`,
worked:[{q:"Electrons are accelerated through 30 kV in a dental X-ray tube. Find the shortest X-ray wavelength.",s:[R`\(\lambda_{\min} = \dfrac{1240\ \text{eV\,nm}}{30\,000\ \text{eV}} = 0.041\ \text{nm}\).`]}],
short:[{q:"Why does an X-ray spectrum have a sharp short-wavelength cutoff?",a:"A photon can't carry more energy than one electron's kinetic energy eV, so λ can't be less than hc/eV."},{q:"What changes λ_min: the tube current or the voltage?",a:"The voltage. The current only changes how many X-rays are made."}],
mcq:[{q:"Doubling the tube voltage makes λ_min…",o:["double","half","unchanged","quadruple"],a:1,s:"λ_min ∝ 1/V."},{q:"Bremsstrahlung means…",o:["breaking glass","braking radiation","bright light","bouncing"],a:1,s:"From decelerating electrons."},{q:"X-ray production is like the photoelectric effect…",o:["at a higher temperature","run in reverse","with neutrons","in a magnet"],a:1,s:"Electron energy → photon."}]},

{title:"Compton scattering",
notes:R`<p>When X-rays bounce off electrons, the scattered X-rays have a <b>longer wavelength</b>. A wave theory can't explain this, but a collision between two particles can: the photon gives some of its energy and momentum to the electron, like a snooker ball.</p>
<p>A photon carries <b>momentum</b> \(p = h/\lambda = E/c\). Conserving energy and momentum gives the <b>Compton shift</b>:</p>
\[\lambda' - \lambda = \frac{h}{mc}(1 - \cos\phi)\]
<p>where \(\phi\) is the scattering angle and \(h/mc = 2.426\times10^{-12}\) m is the electron's <b>Compton wavelength</b>. The shift is biggest (twice h/mc) when the photon bounces straight back.</p>`,
keys:[{t:"Photon momentum",f:R`p = \frac{h}{\lambda} = \frac{E}{c}`},{t:"Compton shift",f:R`\lambda' - \lambda = \frac{h}{mc}(1 - \cos\phi)`}],
deriv:[{h:"Deriving the Compton formula",
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="A photon with momentum p hits a resting electron. The photon leaves at angle phi with smaller momentum p prime; the electron recoils with momentum P_e. The three momentum vectors form a triangle">
<rect width="520" height="230" rx="14" fill="var(--soft)"/>
<g stroke="#7b2ff2" stroke-width="3" fill="#7b2ff2"><line x1="30" y1="120" x2="190" y2="120"/><path d="M184 114 L196 120 L184 126z"/></g>
<circle cx="210" cy="120" r="12" fill="#2448d8"/>
<g stroke="#7b2ff2" stroke-width="3" fill="#7b2ff2"><line x1="210" y1="120" x2="330" y2="30"/><path d="M320 30 L334 27 L328 40z"/></g>
<g stroke="#2448d8" stroke-width="3" fill="#2448d8"><line x1="210" y1="120" x2="350" y2="190"/><path d="M340 192 L355 193 L346 180z"/></g>
<line x1="210" y1="120" x2="330" y2="120" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<path d="M260 120 A50 50 0 0 0 250 90" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="60" y="108" fill="#7b2ff2">photon p = h/λ</text><text x="250" y="40" fill="#7b2ff2">p′ = h/λ′</text><text x="290" y="200" fill="#2448d8">electron P_e</text><text x="266" y="108" fill="currentColor">φ</text><text x="390" y="110" fill="currentColor">vector: p = p′ + P_e</text></g></svg>`,
cap:"Momentum is conserved as vectors; energy is conserved too. Together they fix how much longer λ′ is.",
given:[R`Momentum: \(\vec p = \vec{p}^{\,\prime} + \vec P_e\). Photon momenta \(p = h/\lambda\), \(p' = h/\lambda'\).`,R`Energy: \(pc + mc^2 = p'c + E_e\), with \(E_e^2 = (P_ec)^2 + (mc^2)^2\) (Chapter 37).`],
s:[R`<b>Momentum, squared.</b> From \(\vec P_e = \vec p - \vec{p}^{\,\prime}\):\[P_e^2 = p^2 + p'^2 - 2pp'\cos\phi\]`,R`<b>Energy, rearranged.</b> \(E_e = (p - p')c + mc^2\). Square it and use \(E_e^2 = P_e^2c^2 + m^2c^4\):\[(p - p')^2 + 2(p - p')mc = P_e^2\]`,R`<b>Equate the two expressions for P_e².</b> \(p^2 - 2pp' + p'^2 + 2(p - p')mc = p^2 + p'^2 - 2pp'\cos\phi\).`,R`<b>Simplify.</b> \(2(p - p')mc = 2pp'(1 - \cos\phi)\), so \(\dfrac{1}{p'} - \dfrac1p = \dfrac{1 - \cos\phi}{mc}\).`,R`<b>Use 1/p = λ/h.</b>\[\lambda' - \lambda = \frac{h}{mc}(1 - \cos\phi)\]`],
result:R`\lambda' - \lambda = \frac{h}{mc}(1 - \cos\phi)`,rnote:"The shift doesn't depend on the original wavelength, so it's only noticeable for short wavelengths like X-rays and gamma rays."}],
hist:R`<b>Arthur Compton</b> (1892–1962) measured the wavelength shift of X-rays scattered by graphite in <b>1923</b> and explained it with photon collisions (Nobel Prize 1927). It convinced most physicists that photons carry momentum and are real particles.`,
worked:[{q:"X-rays of 0.0710 nm scatter from electrons at 90°. Find the scattered wavelength. What about at 180°?",s:[R`At 90°: \(\Delta\lambda = \dfrac{h}{mc}(1 - 0) = 2.43\ \text{pm}\); \(\lambda' = 0.0734\ \text{nm}\).`,R`At 180°: \(\Delta\lambda = 2(2.43) = 4.85\ \text{pm}\); \(\lambda' = 0.0759\ \text{nm}\).`]},
{q:"Find the momentum of a 500 nm photon.",s:[R`\(p = h/\lambda = 6.626\times10^{-34}/500\times10^{-9} = 1.3\times10^{-27}\ \text{kg\,m/s}\).`]}],
short:[{q:"Why does the scattered photon have a longer wavelength?",a:"It gives some energy to the recoiling electron, so it has less energy and therefore a longer wavelength."},{q:"Why can't you see the Compton effect with visible light?",a:"The shift (a few picometres) is tiny compared with visible wavelengths (hundreds of nanometres)."}],
mcq:[{q:"The Compton shift is largest at φ = …",o:["0°","45°","90°","180°"],a:3,s:"1 − cos φ = 2."},{q:"A photon's momentum is…",o:["mv","h/λ","hf","zero"],a:1,s:"p = h/λ."},{q:"At φ = 0°, the Compton shift is…",o:["h/mc","2h/mc","0","infinite"],a:2,s:"No scattering."}]},

{title:"Pair production",
notes:R`<p>A high-energy photon passing near a nucleus can turn into an <b>electron and a positron</b> (the electron's antimatter twin, same mass, opposite charge). Energy becomes mass, exactly as \(E = mc^2\) says.</p>
<ul><li>The photon needs at least \(2mc^2 = 1.022\) MeV: enough to make both particles' rest energy.</li><li>A nearby nucleus is needed to take up some momentum; a lone photon can't do it.</li><li>The reverse is <b>annihilation</b>: an electron and positron meet and vanish into (usually) two 511 keV photons, flying apart in opposite directions. PET scanners in hospitals detect these photon pairs to image the body.</li></ul>`,
keys:[{t:"Threshold for pair production",f:R`E_{\gamma} \ge 2m_ec^2 = 1.022\ \text{MeV}`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Left: a gamma ray near a nucleus turns into an electron and a positron that curve apart in a magnetic field. Right: an electron and a positron annihilate into two gamma rays going in opposite directions">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
<path d="${Array.from({length:40},(_,i)=>{const x=20+i*3;return (i?'L':'M')+x+' '+(110-8*Math.sin(i*1.2)).toFixed(1)}).join(' ')}" fill="none" stroke="#7b2ff2" stroke-width="2.5"/>
<circle cx="150" cy="130" r="8" fill="currentColor" opacity=".6"/>
<path d="M140 110 Q200 60 240 90" fill="none" stroke="#2448d8" stroke-width="3"/><path d="M140 110 Q200 160 240 130" fill="none" stroke="#ff5a36" stroke-width="3"/>
<circle cx="360" cy="110" r="8" fill="#2448d8"/><circle cx="400" cy="110" r="8" fill="#ff5a36"/>
<path d="${Array.from({length:25},(_,i)=>{const x=380-i*3,y=110-i*3;return (i?'L':'M')+(x+4*Math.sin(i*1.4)).toFixed(1)+' '+y}).join(' ')}" fill="none" stroke="#7b2ff2" stroke-width="2.5"/>
<path d="${Array.from({length:25},(_,i)=>{const x=380+i*3,y=110+i*3;return (i?'L':'M')+(x+4*Math.sin(i*1.4)).toFixed(1)+' '+y}).join(' ')}" fill="none" stroke="#7b2ff2" stroke-width="2.5"/>
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="20" y="94" fill="#7b2ff2">γ</text><text x="244" y="90" fill="#2448d8">e⁻</text><text x="244" y="140" fill="#ff5a36">e⁺</text><text x="30" y="200" fill="currentColor">pair production</text><text x="320" y="200" fill="currentColor">annihilation → 2γ</text></g></svg>`,
cap:"Light into matter, and matter back into light.",
hist:R`<b>Paul Dirac</b> predicted antielectrons from his relativistic quantum theory in <b>1928–1931</b>. <b>Carl Anderson</b> found the positron in cosmic-ray cloud-chamber photographs in <b>1932</b> (Nobel Prize 1936). <b>Patrick Blackett</b> and <b>Giuseppe Occhialini</b> photographed pair production in <b>1933</b>.`,
worked:[{q:"What is the longest wavelength of a photon that can make an electron–positron pair?",s:[R`\(E = 1.022\ \text{MeV} = 1.022\times10^6\ \text{eV}\).`,R`\(\lambda = \dfrac{1240\ \text{eV\,nm}}{1.022\times10^6\ \text{eV}} = 1.21\times10^{-3}\ \text{nm}\) (a gamma ray).`]},
{q:"A 3.0 MeV photon makes a pair. How much kinetic energy do they share?",s:[R`\(K = 3.0 - 1.022 = 2.0\ \text{MeV}\) (shared between electron and positron, a tiny bit going to the nucleus).`]}],
short:[{q:"Why can't a photon make an electron–positron pair in empty space?",a:"Energy and momentum can't both be conserved without a third body (a nucleus) to take up momentum."},{q:"What comes out when an electron and positron at rest annihilate?",a:"Usually two 511 keV gamma-ray photons going in opposite directions."}],
mcq:[{q:"The threshold for pair production is…",o:["0.511 MeV","1.022 MeV","13.6 eV","938 MeV"],a:1,s:"2m_ec²."},{q:"A positron has… charge.",o:["no","negative","positive","double"],a:2,s:"Antiparticle of the electron."},{q:"PET scanners detect…",o:["X-ray shadows","pairs of annihilation photons","sound echoes","magnetic fields"],a:1,s:"Back-to-back 511 keV photons."}]},

{title:"Wave–particle duality",
notes:R`<p>So is light a wave or a particle? Both, and neither. Light shows <b>wave</b> behaviour (interference, diffraction) and <b>particle</b> behaviour (photoelectric effect, Compton scattering), depending on the experiment.</p>
<ul><li>Send light through two slits one photon at a time. Each photon lands at a single spot, like a particle. But after thousands of photons, the spots build up an interference pattern, like a wave.</li><li>The wave tells us the <b>probability</b> of where a photon will be found: the intensity of the wave at a point is proportional to the chance of detecting a photon there.</li><li><b>Complementarity</b>: an experiment can reveal wave or particle behaviour, but not both at once. Try to find out which slit each photon went through, and the interference pattern disappears.</li></ul>
<p>As Chapter 39 shows, electrons and other "particles" are waves too.</p>`,
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Four panels showing a double-slit screen after 10, 100, 1000 and 10000 photons: at first random dots, gradually building up into interference fringes">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
${[10,100,1000,6000].map((n,j)=>{let seed=7+j;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};let dots='';let c=0;while(c<Math.min(n,1400)){const x=rnd(),y=rnd(),p=Math.cos((x-.5)*Math.PI*8)**2*Math.exp(-(((x-.5)*3)**2));if(rnd()<p){dots+=`<rect x="${20+j*125+x*110}" y="${30+y*150}" width="1.6" height="1.6" fill="currentColor"/>`;c++}}return `<rect x="${20+j*125}" y="30" width="110" height="150" fill="none" stroke="currentColor" stroke-width="1" opacity=".3"/>${dots}<text x="${75+j*125}" y="204" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">${n===6000?'many':n} photons</text>`}).join('')}</svg>`,
cap:"Each photon arrives at one point, but together they paint the wave's interference pattern.",
hist:R`<b>Geoffrey Ingram Taylor</b> did the double slit with extremely faint light in <b>1909</b>. <b>Niels Bohr</b> stated the principle of complementarity in <b>1927</b>. Single-photon double-slit experiments with modern detectors were done in the <b>1980s</b> (Grangier, Roger and Aspect, 1986).`,
short:[{q:"Is light a wave or a particle?",a:"It shows both behaviours: it travels and interferes like a wave, but is detected in whole lumps (photons) like a particle."},{q:"In the single-photon double-slit experiment, what does the interference pattern tell us?",a:"The probability distribution of where each photon is likely to land."},{q:"What happens if you measure which slit each photon goes through?",a:"The interference pattern disappears."}],
mcq:[{q:"Which experiment shows light's particle nature?",o:["Young's double slit","thin-film colours","photoelectric effect","diffraction grating"],a:2,s:"Photons knock out electrons."},{q:"In quantum theory, the wave's intensity gives…",o:["the photon's speed","the probability of finding a photon","its mass","its charge"],a:1,s:"Born's rule."},{q:"Complementarity says wave and particle behaviour…",o:["are seen together always","can't be seen in the same experiment","are the same thing","only apply to sound"],a:1,s:"Bohr's principle."}]}
]};
})();
