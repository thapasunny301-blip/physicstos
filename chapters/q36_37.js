/* Physicstos · Chapters 36–37: numerical problems; short questions turned into option-based practice questions. Original. c = 3.00 × 10⁸ m/s. */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 36 conversions ---------- */
M(36,1,[[0,["Sound is louder","Sound's wavelength is comparable to doorways, so it diffracts strongly","Light is absorbed by walls","Sound travels faster"],1],[1,["They are identical","Fresnel: near, curved wavefronts; Fraunhofer: far, effectively parallel rays","Fresnel is for sound only","Fraunhofer needs no slit"],1]]);
M(36,2,[[0,["It shrinks","It spreads out; the central maximum gets wider","It disappears","Nothing changes"],1],[1,["It is brighter","It spans from m = −1 to m = +1, two side-band widths","It is a different colour","Lenses make it wider"],1]]);
M(36,3,[[0,["As N","As N²","As √N","It doesn't change"],1],[1,["They widen as N","They narrow roughly as 1/N","They stay the same","They narrow as 1/N²"],1]]);
M(36,4,[[0,["The lines are thicker","With many slits, waves cancel everywhere except exactly at d sin θ = mλ","Gratings use lasers only","Gratings are mirrored"],1],[1,["It has a coloured coating","Its evenly spaced tracks act as a reflection grating","It absorbs some colours","It fluoresces"],1]]);
M(36,5,[[0,["X-rays are brighter","Their wavelength (~0.1 nm) matches atomic spacings","Visible light can't enter crystals","X-rays are cheaper"],1],[1,["From the normal","From the atomic planes","From the beam axis","From the detector"],1]]);
M(36,6,[[0,["To collect heat","A larger D gives a smaller diffraction angle 1.22λ/D: finer detail","To look impressive","To filter colours"],1],[1,["Electrons are smaller than atoms","Fast electrons have much shorter wavelengths than light","Electrons are brighter","They use bigger lenses"],1]]);

/* ---------- Chapter 36 numericals ---------- */
N(36,2,[
S(R`Light of 600 nm passes a slit 0.050 mm wide. Find the angle to the first dark fringe.`,R`0.688°`,[R`$\sin\theta = \lambda/a = 6\times10^{-7}/5\times10^{-5} = 0.012$`]),
S(R`For that slit, find the width of the central maximum on a screen 2.0 m away.`,R`4.8 cm`,[R`First minima at $y = \pm R\lambda/a = \pm2.0(0.012) = \pm0.024$ m`,R`Width $= 4.8$ cm`]),
L(R`The central maximum of a single-slit pattern is 6.0 mm wide on a screen 1.5 m away with 500 nm light. Find the slit width, and the intensity (as a fraction of the centre) halfway to the first minimum.`,R`0.25 mm; 0.405`,[R`Half-width $3.0$ mm $= R\lambda/a$: $a = 1.5(5\times10^{-7})/0.0030 = 2.5\times10^{-4}$ m.`,R`Halfway: $\beta/2 = \pi/2$ (since $\beta = 2\pi$ at the minimum).`,R`$I/I_0 = [\sin(\beta/2)/(\beta/2)]^2 = (1/(\pi/2))^2 = 0.405$.`])]);
N(36,3,[
S(R`An array of 8 slits has total peak intensity how many times a single slit's?`,R`64`,[R`Principal maxima ∝ N² = 64`]),
S(R`How many minima lie between neighbouring principal maxima for N = 6 slits?`,R`5`,[R`N − 1 = 5 minima (and N − 2 = 4 small secondary maxima)`])]);
N(36,4,[
S(R`A grating has 600 lines/mm. Find the first-order angle for 550 nm light.`,R`19.3°`,[R`$d = 1/600$ mm $= 1.667$ μm; $\sin\theta = 0.55/1.667 = 0.330$`]),
S(R`What is the highest order visible for 500 nm light with 800 lines/mm?`,R`2`,[R`$d = 1.25$ μm; $m_{max} < d/\lambda = 2.5$, so m = 2`]),
L(R`A grating with 5000 lines/cm separates the sodium doublet (589.0 and 589.6 nm) in first order. Find the angle of each line, and the minimum number of lines needed to resolve them.`,R`17.13° and 17.15°; 982 lines`,[R`$d = 2.0$ μm: $\sin\theta = 0.5890/2.0 = 0.2945$, $\theta = 17.13°$; $0.5896/2.0 = 0.2948$, $\theta = 17.15°$.`,R`Resolving power needed: $R = \lambda/\Delta\lambda = 589.3/0.6 = 982$.`,R`In first order $R = Nm$, so $N \ge 982$ lines.`])]);
N(36,5,[
S(R`X-rays of 0.154 nm reflect from planes 0.282 nm apart. Find the first-order Bragg angle.`,R`15.8°`,[R`$2d\sin\theta = m\lambda$: $\sin\theta = 0.154/0.564 = 0.273$`]),
S(R`A second-order Bragg peak appears at 30° with 0.10 nm X-rays. Find the plane spacing.`,R`0.20 nm`,[R`$d = m\lambda/(2\sin\theta) = 0.20/1.0 = 0.20$ nm`])]);
N(36,6,[
S(R`Find the smallest angle the 2.4 m Hubble mirror can resolve at 550 nm.`,R`2.8 × 10⁻⁷ rad`,[R`$\theta = 1.22\lambda/D = 1.22(5.5\times10^{-7})/2.4 = 2.8\times10^{-7}$ rad`]),
S(R`Your pupil is 3.0 mm wide. Find its angular resolution for 550 nm light.`,R`2.2 × 10⁻⁴ rad`,[R`$\theta = 1.22(5.5\times10^{-7})/0.0030 = 2.24\times10^{-4}$ rad`]),
L(R`Car headlights are 1.4 m apart. Using a 5.0 mm pupil and 550 nm light, how far away can you still see them as two lights?`,R`10.4 km`,[R`$\theta = 1.22(5.5\times10^{-7})/0.0050 = 1.34\times10^{-4}$ rad.`,R`$L = 1.4/1.34\times10^{-4} = 1.04\times10^4$ m. (In practice the eye's limit is a few times worse.)`])]);
N(36,1,[
S(R`Compare the ratio of wavelength to a 0.80 m doorway for 340 Hz sound and 500 nm light.`,R`1.25 vs 6 × 10⁻⁷`,[R`Sound: λ = 343/340 ≈ 1.0 m; ratio ≈ 1.25: strong diffraction`,R`Light: $5\times10^{-7}/0.80 = 6\times10^{-7}$: negligible`])]);

/* ---------- Chapter 37 conversions ---------- */
M(37,1,[[0,["A frame moving at light speed","A non-accelerating frame where Newton's first law holds","Any rotating frame","A frame at rest on Earth only"],1],[1,["Mass is energy; time is absolute","The laws of physics are the same in all inertial frames, and c is the same for all","Nothing moves faster than sound; light bends","Space is curved; time slows"],1],[2,["Yes, with a pendulum","No — that is the principle of relativity","Yes, by measuring light speed","Only with a clock"],1]]);
M(37,2,[[0,["Yes, always","No, it depends on the frame","Only for light","Only at rest"],1],[1,["She is closer to the front","The front flash reaches her first, and she is midway with light at c in her frame","The rear strike is fainter","Her clock is slow"],1]]);
M(37,3,[[0,["Time on the fastest clock","Time measured by a clock present at both events, at rest relative to them","Time in the lab frame","Time measured by light"],1],[1,["Clocks are too slow","At v ≪ c, γ is extremely close to 1","It only happens in space","It cancels out"],1],[2,["A true contradiction","The travelling twin, who changes frames, ends up younger","Both twins stay the same age","The stay-at-home twin is younger"],1]]);
M(37,4,[[0,["The length in any frame","The length in the object's rest frame","The shortest length measured","Length at light speed"],1],[1,["Yes, all directions shrink","No, only lengths along the motion contract","Only if it spins","It grows sideways"],1]]);
M(37,5,[[0,["Speeds just add","The denominator 1 + u′v/c² keeps the result below c","Light slows down","It is a measurement error"],1],[1,["When v ≈ c","When v ≪ c, so γ ≈ 1","Never","Only for light"],1]]);
M(37,6,[[0,["Mass can't change","Mass is a form of energy: rest energy mc²","Energy has mass only in motion","Light has mass"],1],[1,["It would need infinite energy (γmc² → ∞)","Air resistance","Gravity stops it","It would turn into light"],0],[2,["E = mc²","E = pc","E = ½mv²","E = hc"],1]]);

/* ---------- Chapter 37 numericals ---------- */
N(37,3,[
S(R`Find γ for v = 0.60c and v = 0.99c.`,R`1.25 and 7.09`,[R`$\gamma = 1/\sqrt{1 - 0.36} = 1.25$`,R`$\gamma = 1/\sqrt{1 - 0.9801} = 7.09$`]),
S(R`A muon lives 2.2 μs at rest. How long does it live at 0.995c, measured on Earth?`,R`22 μs`,[R`$\gamma = 1/\sqrt{1-0.990} = 10.0$`,R`$\Delta t = \gamma\Delta t_0 = 22$ μs`]),
L(R`A spaceship flies to a star 8.0 light-years away (Earth frame) at 0.80c. How long does the trip take according to Earth, and according to the crew?`,R`10 years; 6.0 years`,[R`Earth: $t = 8.0/0.80 = 10$ years.`,R`$\gamma = 1/\sqrt{1 - 0.64} = 1.667$.`,R`Crew (proper time): $10/1.667 = 6.0$ years.`]),
S(R`At what speed does a moving clock run at half the rate of a stationary one?`,R`0.866c`,[R`$\gamma = 2$: $v = c\sqrt{1 - 1/4} = 0.866c$`])]);
N(37,4,[
S(R`A 100 m spaceship moves at 0.60c. Find its length measured from Earth.`,R`80 m`,[R`$L = L_0/\gamma = 100/1.25 = 80$ m`]),
L(R`Muons made 10 km up travel down at 0.998c (rest lifetime 2.2 μs). Show from the muon's frame why many reach the ground.`,R`The atmosphere is only 632 m thick to the muon`,[R`$\gamma = 1/\sqrt{1 - 0.996} = 15.8$.`,R`Muon frame: thickness $= 10\,000/15.8 = 632$ m.`,R`Time to cross: $632/(0.998c) = 2.1$ μs, about one lifetime, so a good fraction survive (Earth frame: same result via time dilation).`])]);
N(37,5,[
S(R`A ship at 0.60c fires a probe forward at 0.60c relative to itself. Find the probe's speed relative to Earth.`,R`0.882c`,[R`$v = (u' + v)/(1 + u'v/c^2) = 1.20c/1.36 = 0.882c$`]),
S(R`A ship at 0.90c shines a light forward. How fast is the light relative to Earth?`,R`c`,[R`$(c + 0.9c)/(1 + 0.9) = c$`]),
L(R`In frame S, an event happens at x = 100 m, t = 0.50 μs. Find x′ and t′ in a frame moving at 0.60c along +x.`,R`x′ = 12.5 m; t′ = 0.375 μs`,[R`$\gamma = 1.25$; $vt = 0.60(3\times10^8)(5\times10^{-7}) = 90$ m.`,R`$x' = \gamma(x - vt) = 1.25(10) = 12.5$ m.`,R`$vx/c^2 = 0.60(100)/3\times10^8 = 2.0\times10^{-7}$ s.`,R`$t' = \gamma(t - vx/c^2) = 1.25(3.0\times10^{-7}) = 3.75\times10^{-7}$ s.`])]);
N(37,6,[
S(R`Find the rest energy of 1.0 g of matter.`,R`9.0 × 10¹³ J`,[R`$E = mc^2 = 10^{-3}(9\times10^{16}) = 9.0\times10^{13}$ J (about 20 kilotonnes of TNT)`]),
S(R`Find the kinetic energy of an electron (rest energy 0.511 MeV) at 0.80c.`,R`0.341 MeV`,[R`$\gamma = 1.667$; $K = (\gamma - 1)mc^2 = 0.667(0.511) = 0.341$ MeV`]),
S(R`A proton has total energy 3.0 times its rest energy. Find its speed.`,R`0.943c`,[R`$\gamma = 3.0$: $v = c\sqrt{1 - 1/9} = 0.943c$`]),
L(R`A proton (rest energy 938 MeV) has kinetic energy 2.0 GeV. Find its total energy, momentum (in MeV/c) and speed.`,R`2.94 GeV; 2.78 GeV/c; 0.948c`,[R`$E = K + mc^2 = 2938$ MeV.`,R`$pc = \sqrt{E^2 - (mc^2)^2} = \sqrt{2938^2 - 938^2} = 2784$ MeV.`,R`$v/c = pc/E = 2784/2938 = 0.948$.`]),
S(R`The Sun radiates 3.8 × 10²⁶ W. How much mass does it convert to energy each second?`,R`4.2 × 10⁹ kg`,[R`$m = E/c^2 = 3.8\times10^{26}/9\times10^{16} = 4.2\times10^9$ kg`])]);
N(37,1,[
S(R`A train moves at 30 m/s. A passenger throws a ball forward at 10 m/s. In Newtonian physics, how fast is the ball relative to the ground?`,R`40 m/s`,[R`Galilean addition: 30 + 10 = 40 m/s (relativistic correction is about 10⁻¹⁴)`])]);
N(37,2,[
S(R`Two lightning strikes hit points 300 m apart simultaneously in the ground frame. A train passes at 0.60c. In the train frame, by how much do they differ in time?`,R`7.5 × 10⁻⁷ s`,[R`$\Delta t' = \gamma(\Delta t - v\Delta x/c^2) = 1.25(0 - 0.60(300)/3\times10^8)$`,R`$|\Delta t'| = 1.25(6.0\times10^{-7}) = 7.5\times10^{-7}$ s`])]);
})();
