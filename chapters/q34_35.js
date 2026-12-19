/* Physicstos · Chapters 34–35: numerical problems; short questions turned into option-based practice questions. Original. Sign conventions as in the text: s, s′ positive for real object/image; f > 0 converging. */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 34 conversions ---------- */
M(34,1,[[0,["Real, because light reaches it","Virtual: rays only appear to come from behind the mirror","Real and inverted","Neither"],1],[1,["It really swaps left and right","It reverses front and back, which we read as left–right","It rotates the image 180°","It inverts top and bottom"],1]]);
M(34,2,[[0,["Real and inverted","Virtual, upright and smaller","Real and larger","Virtual and larger"],1],[1,["Beyond the centre of curvature","Between the focal point and the mirror","At the focal point","At the centre of curvature"],1],[2,["Colour fringes","Rays far from the axis focus at slightly different points","Mirror tarnish","Light absorption"],1]]);
M(34,3,[[0,["Fish move quickly","Refraction makes the fish look shallower than it is","Reflections confuse them","Water magnifies sideways"],1],[1,["It becomes 1/s = 1/f","R → ∞ so n_a/s + n_b/s′ = 0","It cannot be used","s′ = s"],1]]);
M(34,4,[[0,["Through both focal points only","Parallel then through F′; through the centre undeviated; through F then parallel","All through the centre","Along the axis only"],1],[1,["Real and inverted","Virtual, upright and smaller","Real and larger","It depends on the distance"],1],[2,["+0.5 D","+2.0 D","+50 D","−2.0 D"],1]]);
M(34,5,[[0,["The pupil changes size","Muscles change the lens shape (accommodation)","The eye moves forward","The cornea rotates"],1],[1,["Converging lens","Diverging lens (negative power)","Cylindrical lens","No lens"],1],[2,["A narrower aperture","A wider aperture, letting in more light","A longer focal length","A faster shutter only"],1]]);
M(34,6,[[0,["It makes the object physically larger","It lets you hold the object closer than your near point, enlarging its angular size","It adds light","It reduces aberration"],1],[1,["Mirrors are cheaper only","Large mirrors can be supported and have no chromatic aberration","Lenses absorb all light","Refractors cannot see stars"],1]]);

/* ---------- Chapter 34 numericals ---------- */
N(34,1,[
S(R`You stand 2.0 m in front of a plane mirror. How far are you from your image?`,R`4.0 m`,[R`The image is 2.0 m behind the mirror: total 4.0 m`]),
S(R`What is the minimum height of a wall mirror in which a 1.80 m person can see their whole body?`,R`0.90 m`,[R`Rays from feet and head reach the eye from points halfway: half the height, 0.90 m`]),
S(R`Two plane mirrors meet at 60°. How many images of an object between them are seen?`,R`5`,[R`$n = 360°/60° - 1 = 5$`])]);
N(34,2,[
S(R`A concave mirror has R = 40 cm. Where is the image of an object 30 cm away, and what is the magnification?`,R`s′ = 60 cm; m = −2.0`,[R`$f = R/2 = 20$ cm; $1/s' = 1/20 - 1/30 = 1/60$`,R`$s' = 60$ cm (real); $m = -s'/s = -2.0$ (inverted, twice as large)`]),
S(R`An object is 10 cm from the same mirror (f = 20 cm). Find the image.`,R`s′ = −20 cm; m = +2.0 (virtual, upright)`,[R`$1/s' = 1/20 - 1/10 = -1/20$, $s' = -20$ cm`,R`$m = -(-20)/10 = +2.0$`]),
S(R`A convex security mirror has f = −0.50 m. Find the image of a person 3.0 m away.`,R`s′ = −0.43 m; m = +0.14`,[R`$1/s' = -2.0 - 0.333 = -2.333$, $s' = -0.429$ m`,R`$m = 0.429/3.0 = 0.14$`]),
L(R`A dentist wants an upright image magnified 4.0 times of a tooth 1.5 cm from a concave mirror. What radius of curvature is needed?`,R`4.0 cm`,[R`$m = -s'/s = 4.0$, so $s' = -6.0$ cm.`,R`$1/f = 1/1.5 - 1/6.0 = 0.667 - 0.167 = 0.50$ cm⁻¹, $f = 2.0$ cm.`,R`$R = 2f = 4.0$ cm.`])]);
N(34,3,[
S(R`A fish is 1.0 m below a calm water surface (n = 1.33). Viewed from above, how deep does it appear?`,R`0.75 m`,[R`$s' = -s(n_b/n_a) = -1.0(1.00/1.33) = -0.75$ m (virtual, 0.75 m below)`]),
L(R`A glass rod (n = 1.50) has a convex hemispherical end of radius 2.0 cm. An object in air is 8.0 cm from the end. Where is the image inside the rod?`,R`12 cm inside`,[R`$n_a/s + n_b/s' = (n_b - n_a)/R$: $1/8.0 + 1.5/s' = 0.50/2.0$.`,R`$1.5/s' = 0.25 - 0.125 = 0.125$, so $s' = 12$ cm.`])]);
N(34,4,[
S(R`A converging lens (f = 10 cm) has an object 15 cm away. Find the image distance and magnification.`,R`30 cm; −2.0`,[R`$1/s' = 1/10 - 1/15 = 1/30$`,R`$m = -30/15 = -2.0$`]),
S(R`A diverging lens (f = −20 cm) has an object 30 cm away. Find the image.`,R`s′ = −12 cm; m = +0.40`,[R`$1/s' = -1/20 - 1/30 = -5/60$, $s' = -12$ cm`,R`$m = 12/30 = 0.40$`]),
S(R`A lens is made of glass (n = 1.50) with R₁ = +20 cm and R₂ = −20 cm. Find f.`,R`20 cm`,[R`Lensmaker: $1/f = (n-1)(1/R_1 - 1/R_2) = 0.50(0.10) = 0.050$ cm⁻¹`]),
S(R`Find the power of a diverging lens with f = −25 cm.`,R`−4.0 D`,[R`$P = 1/f = 1/(-0.25) = -4.0$ dioptres`]),
L(R`Two thin converging lenses, f₁ = 10 cm and f₂ = 15 cm, are 40 cm apart. An object is 15 cm in front of the first. Find the final image and the total magnification.`,R`virtual image 30 cm in front of lens 2; m = −6`,[R`Lens 1: $1/s_1' = 1/10 - 1/15 = 1/30$, $s_1' = 30$ cm; $m_1 = -2$.`,R`This image is 10 cm in front of lens 2: $s_2 = 10$ cm.`,R`$1/s_2' = 1/15 - 1/10 = -1/30$, $s_2' = -30$ cm (virtual, 30 cm in front of lens 2); $m_2 = 30/10 = +3$.`,R`Total $m = m_1m_2 = -6$: inverted, six times larger.`])]);
N(34,5,[
S(R`A camera lens has f = 50 mm and is set to f/2.0. Find the aperture diameter.`,R`25 mm`,[R`$D = f/(f\text{-number}) = 50/2.0 = 25$ mm`]),
S(R`Changing from f/4 to f/8 changes the light reaching the sensor by what factor?`,R`1/4`,[R`Area ∝ D² ∝ 1/(f-number)²: $(4/8)^2 = 1/4$`]),
S(R`A short-sighted person's far point is 50 cm. What lens power is needed?`,R`−2.0 D`,[R`Objects at infinity must image at −50 cm: $1/f = 0 + 1/(-0.50) = -2.0$ D`]),
L(R`A long-sighted person's near point is 1.0 m. What lens lets them read at 25 cm?`,R`f = 33 cm (+3.0 D)`,[R`Object at 0.25 m must form a virtual image at the near point: $s' = -1.0$ m.`,R`$1/f = 1/0.25 + 1/(-1.0) = 4.0 - 1.0 = 3.0$ D, $f = 0.33$ m.`])]);
N(34,6,[
S(R`Find the angular magnification of a magnifier with f = 5.0 cm (near point 25 cm).`,R`5.0×`,[R`$M = 25/f = 5.0$`]),
S(R`A telescope has objective f = 1.20 m and eyepiece f = 2.0 cm. Find its angular magnification.`,R`−60`,[R`$M = -f_1/f_2 = -120/2.0 = -60$`]),
L(R`A microscope has objective f = 4.0 mm, eyepiece f = 2.5 cm, and the image from the objective forms 160 mm beyond its focal point. Estimate the overall magnification.`,R`−400`,[R`Objective: $m_1 \approx -160/4.0 = -40$.`,R`Eyepiece: $M_2 = 25/2.5 = 10$.`,R`$M = m_1M_2 = -400$.`])]);

/* ---------- Chapter 35 conversions ---------- */
M(35,1,[[0,["They are too far apart","They are not coherent: random unrelated bursts","They are too bright","They are white"],1],[1,["Path difference = half a wavelength","Path difference = whole number of wavelengths","Equal intensities only","Same colour only"],1]]);
M(35,2,[[0,["It decreases","It increases: Δy = Rλ/d","It stays the same","Fringes disappear"],1],[1,["It measured the speed of light","It showed light interferes (wave behaviour) and measured λ","It disproved waves","It found photons"],1]]);
M(35,3,[[0,["2I₁","4I₁","I₁","8I₁"],1],[1,["Yes, it creates energy","No; energy is redistributed from dark to bright fringes","Yes, it destroys energy","Only for lasers"],1]]);
M(35,4,[[0,["They are dyed","Varying thickness reinforces different wavelengths","They reflect the sky","They absorb colours"],1],[1,["Reflecting off a lower index","Reflecting off a higher index","Always","Never"],1],[2,["It runs out of soap","Near-zero thickness plus one phase flip gives destructive interference","It absorbs all light","It turns opaque"],1]]);
M(35,5,[[0,["The mirror is half-silvered","The light goes there and back, changing the path by λ","The wavelength halves","Fringes are λ/2 wide"],1],[1,["Light slows in the ether","No ether wind: the speed of light is the same in all directions","Earth is stationary","Light has mass"],1]]);

/* ---------- Chapter 35 numericals ---------- */
N(35,1,[
S(R`Two speakers in phase emit 680 Hz (λ = 0.50 m). At a point 3.00 m from one and 4.25 m from the other, is there constructive or destructive interference?`,R`Destructive`,[R`Path difference $= 1.25$ m $= 2.5\lambda$: a half-integer, so destructive`])]);
N(35,2,[
S(R`Slits 0.20 mm apart are lit with 600 nm light. Find the fringe spacing on a screen 2.0 m away.`,R`6.0 mm`,[R`$\Delta y = R\lambda/d = 2.0(6\times10^{-7})/2\times10^{-4} = 6.0\times10^{-3}$ m`]),
S(R`Fringes 4.5 mm apart appear 1.5 m from slits 0.25 mm apart. Find λ.`,R`750 nm`,[R`$\lambda = d\Delta y/R = 2.5\times10^{-4}(4.5\times10^{-3})/1.5 = 7.5\times10^{-7}$ m`]),
S(R`Find the angle to the third bright fringe for slits 0.050 mm apart with 500 nm light.`,R`1.72°`,[R`$\sin\theta = 3\lambda/d = 1.5\times10^{-6}/5\times10^{-5} = 0.030$`]),
L(R`In a two-slit experiment (d = 0.10 mm, R = 1.2 m), the 4th dark fringe is 21 mm from the centre. Find λ.`,R`500 nm`,[R`Dark fringes: $d\sin\theta = (m + \tfrac12)\lambda$; the 4th dark fringe has m = 3.`,R`$y = (3.5)R\lambda/d$, so $\lambda = yd/(3.5R) = 0.021(10^{-4})/(4.2) = 5.0\times10^{-7}$ m.`])]);
N(35,3,[
S(R`Two slits each give 2.0 W/m² alone. Find the intensity where the phase difference is 60°.`,R`6.0 W/m²`,[R`$I = 4I_1\cos^2(\varphi/2) = 8.0\cos^230° = 8.0(0.75) = 6.0$ W/m²`]),
L(R`For slits 0.40 mm apart and 600 nm light, find the phase difference and relative intensity I/I₀ at a point 1.0 mm from the centre of a screen 2.0 m away.`,R`2.09 rad; 0.25`,[R`Path difference $= d\,y/R = 4\times10^{-4}(10^{-3})/2.0 = 2.0\times10^{-7}$ m.`,R`$\varphi = 2\pi(2.0\times10^{-7})/(6\times10^{-7}) = 2.09$ rad (120°).`,R`$I/I_0 = \cos^2(60°) = 0.25$.`])]);
N(35,4,[
S(R`Find the thinnest non-reflecting coating of MgF₂ (n = 1.38) on glass (n = 1.52) for 550 nm light.`,R`99.6 nm`,[R`Both reflections flip phase, so need path $2t = \lambda/2n$: $t = \lambda/4n = 550/5.52 = 99.6$ nm`]),
S(R`A soap film (n = 1.33) in air looks bright green (520 nm) in reflection. Find its smallest possible thickness.`,R`97.7 nm`,[R`One phase flip: bright when $2t = (m + \tfrac12)\lambda/n$; m = 0: $t = \lambda/4n = 520/5.32 = 97.7$ nm`]),
L(R`Two glass plates touch at one end and are separated by a 0.050 mm wire at the other, 10 cm away. With 600 nm light, how many dark fringes are seen and how far apart are they?`,R`about 167; 0.60 mm`,[R`Air wedge: dark where $2t = m\lambda$ (one phase flip at the lower plate).`,R`Maximum $t = 5.0\times10^{-5}$ m: $m_{max} = 2t/\lambda = 166.7$, so about 167 dark fringes.`,R`Spacing $= L\lambda/2h = 0.10(6\times10^{-7})/(10^{-4}) = 6.0\times10^{-4}$ m.`])]);
N(35,5,[
S(R`A Michelson mirror moves 0.250 mm and 1000 fringes pass. Find λ.`,R`500 nm`,[R`$\Delta d = m\lambda/2$: $\lambda = 2(2.5\times10^{-4})/1000 = 5.0\times10^{-7}$ m`]),
S(R`How far must the mirror move to shift the pattern by 50 fringes with 633 nm light?`,R`15.8 μm`,[R`$d = 50(633\text{ nm})/2 = 1.58\times10^{-5}$ m`])]);
})();
