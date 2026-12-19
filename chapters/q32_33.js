/* Physicstos · Chapters 32–33: numerical problems; short questions turned into option-based practice questions. Original. c = 3.00 × 10⁸ m/s. */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 32 conversions ---------- */
M(32,1,[[0,["Charges at rest","Accelerating electric charges","Steady currents only","Magnets at rest"],1],[1,["Light is faster","Light is self-sustaining E and B fields that need no medium","Space carries light but not sound","Light is made of particles only"],1],[2,["They have the same wavelength","Both are EM waves travelling at c; only wavelength differs","Both are sound","Both need a medium"],1]]);
M(32,2,[[0,["All parallel","Mutually perpendicular, with E × B along travel","E parallel to travel","B parallel to travel"],1],[1,["It disproved light waves","It matched light's speed, showing light is an EM wave","It measured gravity","It explained sound"],1]]);
M(32,3,[[0,["No, they are 90° apart","Yes, they peak at the same places and times","Only in glass","Only for radio"],1],[1,["The direction of B","The direction in which E oscillates","The wavelength","The speed"],1]]);
M(32,4,[[0,["Opposite to the wave","Along the direction of energy flow, E × B","Along E","Along B"],1],[1,["Mirrors are heavier","Reflected light reverses its momentum, transferring twice as much","Black surfaces reflect more","It is half as large"],1]]);
M(32,5,[[0,["Conductors have no charge","Any parallel E would drive huge currents; charges rearrange to cancel it","Light cannot reach metals","It is a definition"],1],[1,["To mix the food","Standing waves leave fixed hot and cold spots; turning moves food through them","To balance the oven","To cool the magnetron"],1]]);

/* ---------- Chapter 32 numericals ---------- */
N(32,1,[
S(R`Find the wavelength of a 2.45 GHz microwave.`,R`12.2 cm`,[R`$\lambda = c/f = 3.00\times10^8/2.45\times10^9 = 0.122$ m`]),
S(R`Green light has λ = 530 nm. Find its frequency.`,R`5.66 × 10¹⁴ Hz`,[R`$f = c/\lambda = 3.00\times10^8/5.30\times10^{-7} = 5.66\times10^{14}$ Hz`]),
S(R`How long does light take to travel from the Sun (1.50 × 10¹¹ m)?`,R`500 s (8.3 min)`,[R`$t = d/c = 1.50\times10^{11}/3.00\times10^8 = 500$ s`])]);
N(32,2,[
S(R`Compute c from μ₀ and ε₀.`,R`3.00 × 10⁸ m/s`,[R`$c = 1/\sqrt{\mu_0\epsilon_0} = 1/\sqrt{4\pi\times10^{-7}\times8.854\times10^{-12}}$`,R`$= 1/\sqrt{1.113\times10^{-17}} = 2.998\times10^8$ m/s`]),
S(R`An EM wave has E amplitude 300 V/m. Find the B amplitude.`,R`1.0 μT`,[R`$B = E/c = 300/3\times10^8 = 1.0\times10^{-6}$ T`])]);
N(32,3,[
L(R`An EM wave in vacuum has $E_y = (40\text{ V/m})\cos(kx - \omega t)$ with f = 100 MHz. Find λ, k, ω and the B field (amplitude and direction).`,R`3.0 m; 2.09 rad/m; 6.28 × 10⁸ rad/s; B_z = 0.133 μT cos(kx − ωt)`,[R`$\lambda = c/f = 3.0$ m; $k = 2\pi/\lambda = 2.09$ rad/m; $\omega = 2\pi f = 6.28\times10^8$ rad/s.`,R`$B_{max} = E/c = 1.33\times10^{-7}$ T.`,R`E × B must point along +x, so B is along +z: $B_z = (1.33\times10^{-7}\text{ T})\cos(kx - \omega t)$.`])]);
N(32,4,[
S(R`Sunlight at Earth has intensity 1360 W/m². Find E_max and B_max.`,R`1.01 kV/m; 3.38 μT`,[R`$I = \tfrac12\epsilon_0cE^2$: $E = \sqrt{2I/\epsilon_0c} = \sqrt{2720/(2.655\times10^{-3})} = 1012$ V/m`,R`$B = E/c = 3.38\times10^{-6}$ T`]),
S(R`Find the radiation pressure of 1360 W/m² sunlight on a black surface and on a mirror.`,R`4.5 μPa; 9.1 μPa`,[R`Absorbed: $p = I/c = 4.53\times10^{-6}$ Pa`,R`Reflected: $2I/c = 9.07\times10^{-6}$ Pa`]),
S(R`A 5.0 mW laser has a beam 2.0 mm in diameter. Find its intensity.`,R`1.6 kW/m²`,[R`$I = P/A = 0.0050/(\pi\times10^{-6}) = 1590$ W/m²: brighter than sunlight`]),
L(R`A solar sail of area 1.0 × 10⁴ m² and mass 100 kg perfectly reflects sunlight of 1360 W/m². Find the force and its acceleration.`,R`0.091 N; 9.1 × 10⁻⁴ m/s²`,[R`$F = 2IA/c = 2(1360)(10^4)/3\times10^8 = 0.0907$ N.`,R`$a = F/m = 9.1\times10^{-4}$ m/s²: tiny, but it never stops, so over a year the speed gain is about 29 km/s.`])]);
N(32,5,[
S(R`Standing waves in a microwave oven (2.45 GHz) have nodes how far apart?`,R`6.1 cm`,[R`$\lambda/2 = 0.122/2 = 0.061$ m`]),
S(R`A laser cavity 0.30 m long has mirrors at each end. What is the spacing of its allowed frequencies?`,R`500 MHz`,[R`$f_n = nc/2L$, so $\Delta f = c/2L = 3\times10^8/0.60 = 5.0\times10^8$ Hz`])]);

/* ---------- Chapter 33 conversions ---------- */
M(33,1,[[0,["They are the same","A wavefront joins points of equal phase; a ray shows the travel direction","A ray is curved, a wavefront is straight","A wavefront only exists in lasers"],1],[1,["Always","When objects and openings are much larger than the wavelength","Only for lasers","Never"],1]]);
M(33,2,[[0,["Away from the normal","Towards the normal, because it slows down","It doesn't bend","It reflects back"],1],[1,["The water magnifies","Light bends away from the normal as it leaves, so the bottom appears higher","Refraction makes the bottom darker","Reflection off the surface"],1],[2,["Wavelength","Frequency","Speed","All three"],1]]);
M(33,3,[[0,["Yes, at large angles","No; only going from higher to lower index","Only for violet light","Only at night"],1],[1,["They are harder","Their small critical angle traps light for many internal reflections","They are cut smaller","They absorb red light"],1],[2,["It is mirrored inside","Light hits the walls beyond the critical angle and totally reflects","It is very thin","It is pressurised"],1]]);
M(33,4,[[0,["Reflection from a rough surface","Variation of refractive index with wavelength","Scattering by dust","Polarisation by reflection"],1],[1,["Red","Violet","Green","All equally"],1],[2,["Inside is closer to the Sun","Light leaving drops below 42° adds brightness inside","Clouds are thinner inside","The bow reflects the ground"],1]]);
M(33,5,[[0,["They are darker","Glare is mostly horizontally polarised; vertical lenses block it","They absorb UV","They reflect glare"],1],[1,["Yes","No; sound in air is longitudinal","Only underwater","Only ultrasound"],1],[2,["Half","Zero","A quarter","Full"],1]]);
M(33,6,[[0,["It reflects the ocean","Air scatters short wavelengths much more (∝ 1/λ⁴)","Blue light is absorbed","Ozone is blue"],1],[1,["The Sun cools in the evening","Long paths through air scatter blue out of the beam","Dust is red","Red light is faster"],1],[2,["Clouds are made of ice","Large droplets scatter all colours equally","Clouds reflect snow","Clouds emit white light"],1]]);
M(33,7,[[0,["Light travels in straight lines","Every point on a wavefront is a source of wavelets; the new front is their envelope","Light is a particle","Waves cannot interfere"],1],[1,["The medium attracts it","The part entering first slows while the rest keeps going, turning the wavefront","Its frequency changes","It reflects"],1]]);

/* ---------- Chapter 33 numericals ---------- */
N(33,2,[
S(R`Light enters water (n = 1.33) from air at 45°. Find the angle of refraction.`,R`32.1°`,[R`$\sin\theta_b = \sin45°/1.33 = 0.532$`,R`$\theta_b = 32.1°$`]),
S(R`Find the speed of light in glass with n = 1.52.`,R`1.97 × 10⁸ m/s`,[R`$v = c/n = 3.00\times10^8/1.52 = 1.97\times10^8$ m/s`]),
S(R`Red light (633 nm in air) enters glass (n = 1.50). Find its wavelength and frequency in the glass.`,R`422 nm; 4.74 × 10¹⁴ Hz`,[R`$\lambda = \lambda_0/n = 422$ nm`,R`Frequency unchanged: $f = c/\lambda_0 = 4.74\times10^{14}$ Hz`]),
S(R`A ray hits a mirror at 35° to the normal. Find the angle between incident and reflected rays.`,R`70°`,[R`Angle of reflection = 35°; total $= 2(35°) = 70°$`]),
L(R`A coin lies at the bottom of a pool 2.0 m deep. Viewed from nearly straight above, how deep does it appear?`,R`1.50 m`,[R`For near-normal viewing, apparent depth $= d(n_{air}/n_{water})$.`,R`$= 2.0/1.33 = 1.50$ m.`]),
L(R`Light passes through a glass slab (n = 1.50) 5.0 cm thick at 40° incidence. Find the angle inside and the sideways shift of the emerging ray.`,R`25.4°; 1.40 cm`,[R`$\sin\theta_b = \sin40°/1.50 = 0.4285$, $\theta_b = 25.4°$.`,R`Path in glass: $t/\cos\theta_b = 5.0/0.903 = 5.54$ cm.`,R`Shift $= 5.54\sin(40° - 25.4°) = 5.54(0.252) = 1.40$ cm.`])]);
N(33,3,[
S(R`Find the critical angle for glass (n = 1.52) to air.`,R`41.1°`,[R`$\sin\theta_c = 1/1.52 = 0.658$, $\theta_c = 41.1°$`]),
S(R`Find the critical angle for diamond (n = 2.42).`,R`24.4°`,[R`$\sin\theta_c = 1/2.42 = 0.413$`]),
L(R`An optical fibre has a core n = 1.50 and cladding n = 1.40. Find the critical angle at the core–cladding boundary and the largest angle to the axis a ray inside the core can make and still be trapped.`,R`69.0°; 21.0°`,[R`$\sin\theta_c = 1.40/1.50 = 0.933$, $\theta_c = 69.0°$ (from the normal to the wall).`,R`A ray at angle α to the axis hits the wall at $90° - α$ from the normal, so need $90° - \alpha \ge 69.0°$: $\alpha \le 21.0°$.`])]);
N(33,4,[
L(R`White light hits a glass prism face at 50°. The glass has n = 1.51 for red and n = 1.53 for violet. Find the refraction angle for each colour and the angle between them inside the glass.`,R`30.5° and 30.0°; about 0.5°`,[R`Red: $\sin\theta = \sin50°/1.51 = 0.5073$, $\theta = 30.49°$.`,R`Violet: $\sin\theta = 0.766/1.53 = 0.5007$, $\theta = 30.05°$.`,R`Difference ≈ 0.44°: violet bends more.`])]);
N(33,5,[
S(R`Unpolarised light of 400 W/m² passes through one polariser. Find the transmitted intensity.`,R`200 W/m²`,[R`$I = I_0/2 = 200$ W/m²`]),
S(R`Polarised light of 100 W/m² passes a polariser at 60° to its direction. Find the intensity.`,R`25 W/m²`,[R`Malus: $I = I_0\cos^2\varphi = 100(0.25) = 25$ W/m²`]),
S(R`Find Brewster's angle for light reflecting from water (n = 1.33).`,R`53.1°`,[R`$\tan\theta_p = 1.33$, $\theta_p = 53.1°$`]),
L(R`Unpolarised light of intensity I₀ passes through three polarisers: the second at 45° to the first, and the third at 90° to the first. Find the final intensity. What if the middle one is removed?`,R`I₀/8; zero`,[R`After the first: $I_0/2$.`,R`After the second: $(I_0/2)\cos^245° = I_0/4$.`,R`After the third (45° to the second): $(I_0/4)\cos^245° = I_0/8$.`,R`Without the middle one, the first and third are crossed: zero. Adding a filter lets more light through!`])]);
N(33,6,[
S(R`How much more strongly is 400 nm light scattered than 700 nm light?`,R`9.4 times`,[R`Rayleigh: $I \propto 1/\lambda^4$; $(700/400)^4 = 9.38$`])]);
N(33,7,[
S(R`A wavefront in air meets glass (n = 1.50) at 30° incidence. By Huygens's construction, how far do wavelets travel in the glass while the front travels 3.0 cm in air?`,R`2.0 cm`,[R`Speed ratio $v_{glass}/c = 1/1.50$: $3.0/1.50 = 2.0$ cm`])]);
N(33,1,[
S(R`How far does light travel in one nanosecond?`,R`30 cm`,[R`$d = ct = 3.00\times10^8(10^{-9}) = 0.30$ m`])]);
})();
