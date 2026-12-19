/* Physicstos · Chapters 14–15: numerical problems; short questions turned into option-based practice questions. Original. g = 9.80 m/s². */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

/* ---------- Chapter 14 conversions ---------- */
M(14,1,[[0,["A large mass","An equilibrium position and a restoring force","Friction","A constant speed"],1],[1,["f = T","f = 1/T","f = 2πT","f = T²"],1]]);
M(14,2,[[0,["Yes, larger amplitude means longer period","No, it depends only on m and k","Yes, larger amplitude means shorter period","Only for heavy masses"],1],[1,["At the turning points","At the equilibrium position","Halfway to a turning point","It is the same everywhere"],1]]);
M(14,3,[[0,["x = A/2","x = A/√2","x = A","x = 0"],1],[1,["It doubles","It becomes four times larger","It stays the same","It halves"],1]]);
M(14,4,[[0,["Yes, it lengthens the period","No, the period does not depend on the bob's mass","Yes, it shortens the period","Only at large angles"],1],[1,["Air resistance grows at large angles","It uses sin θ ≈ θ, valid only for small angles","The string stretches","g changes with angle"],1]]);
M(14,5,[[0,["It is destroyed","It is turned into heat by the damping force","It is stored in the spring forever","It goes into the mass"],1],[1,["To make the car bounce more","To return to level fastest without repeated bouncing","To save fuel","To raise the resonant frequency"],1]]);
M(14,6,[[0,["Any oscillation with large mass","A large response when driven near the natural frequency","Motion with no friction","Damping that stops motion"],1],[1,["It makes the peak taller and sharper","It lowers and broadens the peak","It has no effect","It moves the peak to zero frequency"],1]]);

/* ---------- Chapter 14 numericals ---------- */
N(14,1,[
S(R`A heart beats 72 times per minute. Find the period and frequency.`,R`$T = 0.833$ s, $f = 1.20$ Hz`,[R`$f = 72/60\text{ s} = 1.20$ Hz`,R`$T = 1/f = 0.833$ s`]),
S(R`A tuning fork vibrates at 440 Hz. Find its period and angular frequency.`,R`$T = 2.27$ ms, $\omega = 2.76\times10^3$ rad/s`,[R`$T = 1/440 = 2.27\times10^{-3}$ s`,R`$\omega = 2\pi f = 2\pi(440) = 2.76\times10^3$ rad/s`]),
S(R`A wing flaps 3000 times in 25 s. Find the frequency.`,R`120 Hz`,[R`$f = 3000/25 = 120$ Hz`]),
L(R`A mass moves between $x = -0.12$ m and $x = +0.12$ m and takes 0.80 s to go from one end to the other. Find the amplitude, period, frequency and angular frequency.`,R`$A = 0.12$ m, $T = 1.6$ s, $f = 0.625$ Hz, $\omega = 3.93$ rad/s`,[R`The amplitude is half the full range: $A = 0.12$ m.`,R`End to end is half a cycle, so $T = 2(0.80) = 1.6$ s.`,R`$f = 1/T = 0.625$ Hz.`,R`$\omega = 2\pi f = 3.93$ rad/s.`])]);
N(14,2,[
S(R`A 0.50 kg mass on a spring with $k = 200$ N/m oscillates. Find ω, f and T.`,R`$\omega = 20$ rad/s, $f = 3.18$ Hz, $T = 0.314$ s`,[R`$\omega = \sqrt{k/m} = \sqrt{200/0.50} = 20$ rad/s`,R`$f = \omega/2\pi = 3.18$ Hz`,R`$T = 1/f = 0.314$ s`]),
S(R`What mass on a 400 N/m spring gives a period of 0.50 s?`,R`2.53 kg`,[R`$T = 2\pi\sqrt{m/k}$, so $m = kT^2/4\pi^2$`,R`$m = 400(0.25)/39.48 = 2.53$ kg`]),
S(R`A 2.0 kg mass oscillates with period 1.2 s. Find the spring constant.`,R`54.8 N/m`,[R`$k = 4\pi^2 m/T^2 = 39.48(2.0)/1.44$`,R`$k = 54.8$ N/m`]),
S(R`In SHM, $A = 0.050$ m and $\omega = 12$ rad/s. Find the maximum speed and maximum acceleration.`,R`$v_{\max} = 0.60$ m/s, $a_{\max} = 7.2$ m/s²`,[R`$v_{\max} = \omega A = 12(0.050) = 0.60$ m/s`,R`$a_{\max} = \omega^2A = 144(0.050) = 7.2$ m/s²`]),
S(R`A mass hangs on a spring and stretches it 4.9 cm at rest. Find the period of its vertical oscillations.`,R`0.444 s`,[R`At rest, $kx_0 = mg$, so $k/m = g/x_0 = 9.80/0.049 = 200$ s⁻²`,R`$\omega = \sqrt{200} = 14.1$ rad/s`,R`$T = 2\pi/\omega = 0.444$ s`]),
S(R`A mass in SHM has $x(t) = (0.20\text{ m})\cos(5.0t)$. Find x and v at $t = 0.30$ s.`,R`$x = 0.0141$ m, $v = -0.998$ m/s`,[R`Phase: $5.0(0.30) = 1.50$ rad`,R`$x = 0.20\cos1.50 = 0.20(0.0707) = 0.0141$ m`,R`$v = -A\omega\sin(\omega t) = -0.20(5.0)(0.9975) = -0.998$ m/s`]),
L(R`A 0.25 kg block on a frictionless table is attached to a spring ($k = 100$ N/m). It is pulled 8.0 cm from equilibrium and released from rest at $t = 0$. (a) Write $x(t)$. (b) Find the maximum speed and acceleration. (c) Find the speed and acceleration when $x = 4.0$ cm.`,R`(a) $x = 0.080\cos(20t)$ m (b) 1.6 m/s, 32 m/s² (c) 1.39 m/s, −16 m/s²`,[R`$\omega = \sqrt{k/m} = \sqrt{400} = 20$ rad/s; released from rest at $+A$ so the phase is zero: $x = 0.080\cos(20t)$.`,R`$v_{\max} = \omega A = 1.6$ m/s; $a_{\max} = \omega^2A = 400(0.080) = 32$ m/s².`,R`$v = \omega\sqrt{A^2-x^2} = 20\sqrt{0.0064-0.0016} = 20(0.0693) = 1.39$ m/s.`,R`$a = -\omega^2x = -400(0.040) = -16$ m/s² (pointing back toward equilibrium).`]),
L(R`A mass on a spring has $\omega = 4.0$ rad/s. At $t = 0$ it is at $x = 0.030$ m moving with $v = +0.16$ m/s. Find the amplitude and phase constant φ for $x = A\cos(\omega t+\varphi)$.`,R`$A = 0.050$ m, $\varphi = -0.927$ rad (−53.1°)`,[R`$A = \sqrt{x_0^2 + (v_0/\omega)^2} = \sqrt{0.030^2 + 0.040^2} = 0.050$ m`,R`$\tan\varphi = -v_0/(\omega x_0) = -0.16/0.12 = -1.333$`,R`With $x_0 > 0$, φ is in the fourth quadrant: $\varphi = -0.927$ rad.`,R`Check: $x(0) = 0.050\cos(-0.927) = 0.030$ m ✓`])]);
N(14,3,[
S(R`A spring ($k = 300$ N/m) oscillates with amplitude 0.10 m. Find the total energy.`,R`1.5 J`,[R`$E = \tfrac12kA^2 = \tfrac12(300)(0.010) = 1.5$ J`]),
S(R`A 0.40 kg mass oscillates with total energy 0.80 J. Find its maximum speed.`,R`2.0 m/s`,[R`All energy is kinetic at equilibrium: $\tfrac12mv_{\max}^2 = 0.80$`,R`$v_{\max} = \sqrt{2(0.80)/0.40} = 2.0$ m/s`]),
S(R`For $k = 50$ N/m and $A = 0.20$ m, find the kinetic and potential energy at $x = 0.10$ m.`,R`$U = 0.25$ J, $K = 0.75$ J`,[R`$E = \tfrac12(50)(0.04) = 1.0$ J`,R`$U = \tfrac12(50)(0.01) = 0.25$ J`,R`$K = E-U = 0.75$ J`]),
L(R`A 1.5 kg block on a spring ($k = 600$ N/m) passes through equilibrium at 2.0 m/s. (a) Find the amplitude. (b) Find the speed at $x = 0.05$ m. (c) At what x is $K = U$?`,R`(a) 0.10 m (b) 1.73 m/s (c) ±0.0707 m`,[R`$E = \tfrac12(1.5)(4.0) = 3.0$ J, and $\tfrac12kA^2 = 3.0$ gives $A = \sqrt{6/600} = 0.10$ m.`,R`At $x = 0.05$: $U = \tfrac12(600)(0.0025) = 0.75$ J, so $K = 2.25$ J and $v = \sqrt{2(2.25)/1.5} = 1.73$ m/s.`,R`$K = U$ means $U = E/2$: $\tfrac12kx^2 = 1.5$ so $x = \pm\sqrt{3/600} = \pm0.0707$ m $= \pm A/\sqrt2$.`])]);
N(14,4,[
S(R`Find the period of a simple pendulum 1.00 m long on Earth.`,R`2.01 s`,[R`$T = 2\pi\sqrt{L/g} = 2\pi\sqrt{1.00/9.80}$`,R`$T = 2\pi(0.319) = 2.01$ s`]),
S(R`How long must a pendulum be to have a period of exactly 1.00 s?`,R`0.248 m`,[R`$L = gT^2/4\pi^2 = 9.80(1)/39.48$`,R`$L = 0.248$ m`]),
S(R`A 1.00 m pendulum is taken to the Moon ($g = 1.62$ m/s²). Find its period.`,R`4.94 s`,[R`$T = 2\pi\sqrt{1.00/1.62} = 2\pi(0.786) = 4.94$ s`]),
S(R`A pendulum's length is made four times longer. By what factor does the period change?`,R`It doubles`,[R`$T \propto \sqrt L$`,R`$\sqrt4 = 2$, so the period doubles.`]),
S(R`A student times 20 swings of a 0.750 m pendulum at 34.8 s. Find g.`,R`9.78 m/s²`,[R`$T = 34.8/20 = 1.74$ s`,R`$g = 4\pi^2L/T^2 = 39.48(0.750)/3.028 = 9.78$ m/s²`]),
L(R`A uniform rod 1.20 m long swings from a pivot at one end. Find the period of small oscillations, and the length of the simple pendulum with the same period.`,R`$T = 1.80$ s; equivalent length 0.80 m`,[R`For a physical pendulum, $T = 2\pi\sqrt{I/(mgd)}$.`,R`Rod about its end: $I = \tfrac13mL^2$, and $d = L/2$.`,R`$T = 2\pi\sqrt{\tfrac{2L}{3g}} = 2\pi\sqrt{\tfrac{2(1.20)}{3(9.80)}} = 2\pi(0.2857) = 1.80$ s.`,R`Matching $2\pi\sqrt{L_{eq}/g}$ gives $L_{eq} = 2L/3 = 0.80$ m.`])]);
N(14,5,[
S(R`A damped oscillator's amplitude falls from 10 cm to 5.0 cm in 20 s. Assuming $A = A_0e^{-bt/2m}$ with $m = 0.50$ kg, find b.`,R`0.0347 kg/s`,[R`$e^{-bt/2m} = 0.5$, so $bt/2m = \ln2 = 0.693$`,R`$b = 2m(0.693)/t = 2(0.50)(0.693)/20 = 0.0347$ kg/s`]),
S(R`The amplitude of a damped oscillator halves each minute. What fraction of its energy remains after 2 minutes?`,R`1/16`,[R`After 2 min the amplitude is $(1/2)^2 = 1/4$`,R`Energy ∝ A², so $E/E_0 = 1/16$`]),
L(R`A 2.0 kg mass on a spring ($k = 50$ N/m) has damping constant $b = 2.0$ kg/s. (a) Find the undamped and damped angular frequencies. (b) How long until the amplitude falls to 1/e of its start? (c) What value of b gives critical damping?`,R`(a) 5.00 and 4.97 rad/s (b) 2.0 s (c) 20 kg/s`,[R`$\omega_0 = \sqrt{k/m} = 5.00$ rad/s.`,R`$\omega' = \sqrt{k/m - b^2/4m^2} = \sqrt{25-0.25} = 4.97$ rad/s.`,R`The amplitude falls as $e^{-bt/2m}$; it reaches $1/e$ when $t = 2m/b = 2.0$ s.`,R`Critical damping: $b = 2\sqrt{km} = 2\sqrt{100} = 20$ kg/s.`])]);
N(14,6,[
S(R`A 0.80 kg mass on a 320 N/m spring is driven by a periodic force. At what driving frequency is resonance?`,R`3.18 Hz`,[R`$\omega_0 = \sqrt{320/0.80} = 20$ rad/s`,R`$f_0 = 20/2\pi = 3.18$ Hz`]),
S(R`A child on a swing (length 2.5 m) is pushed once per swing. How often should the pushes come?`,R`every 3.17 s`,[R`Push at the natural period: $T = 2\pi\sqrt{2.5/9.80} = 3.17$ s`]),
L(R`A washing machine drum of mass 30 kg sits on springs of total stiffness $k = 1.2\times10^5$ N/m. (a) At what spin rate (rev/min) does it resonate? (b) Why do machines shake briefly while speeding up to a faster final spin?`,R`(a) 604 rev/min (b) they pass through resonance on the way up`,[R`$\omega_0 = \sqrt{k/m} = \sqrt{4000} = 63.2$ rad/s.`,R`$f_0 = 63.2/2\pi = 10.1$ Hz $= 10.1\times60 = 604$ rev/min.`,R`When spinning up to e.g. 1200 rev/min, the drive frequency sweeps through 604 rev/min, so the machine briefly resonates and shakes, then settles down above it.`])]);

/* ---------- Chapter 15 conversions ---------- */
M(15,1,[[0,["The material travels with the wave","The energy and the pattern travel; the material only oscillates","Nothing travels","Only the crests travel, carrying the material"],1],[1,["Transverse","Longitudinal","Both at once","Neither"],1]]);
M(15,2,[[0,["The source","The medium","The amplitude","The wavelength"],1],[1,["It doubles","It halves","It stays the same","It becomes four times"],1]]);
M(15,3,[[0,["The amplitude","The direction of travel","The frequency","The wavelength"],1],[1,["k = λ/2π","k = 2π/λ","k = 2πf","k = 1/T"],1]]);
M(15,4,[[0,["It decreases the speed","It increases the speed","No change","It reverses the wave"],1],[1,["They are under more tension","They have larger μ, so slower waves and lower frequency","They are longer","They vibrate with larger amplitude"],1]]);
M(15,5,[[0,["It doubles","It becomes four times larger","It stays the same","It halves"],1],[1,["The sound slows down","Its power spreads over a larger area","The frequency drops","The air absorbs all of it within a metre"],1]]);
M(15,6,[[0,["Yes, they bounce off","No, they pass through each other, adding while they overlap","They cancel forever","They merge into one wave"],1],[1,["Waves of different frequency","Equal amplitudes, exactly out of step","Waves in the same direction","Waves with equal speed only"],1]]);
M(15,7,[[0,["The point of largest motion","A point that is always at rest","The end of a string only","A crest of a travelling wave"],1],[1,["It tightens the string","It shortens the vibrating length, so f = v/2L increases","It thickens the string","It lowers the wave speed"],1]]);

/* ---------- Chapter 15 numericals ---------- */
N(15,2,[
S(R`A wave has frequency 50 Hz and wavelength 0.40 m. Find its speed.`,R`20 m/s`,[R`$v = \lambda f = 0.40(50) = 20$ m/s`]),
S(R`Sound at 343 m/s has frequency 686 Hz. Find its wavelength.`,R`0.500 m`,[R`$\lambda = v/f = 343/686 = 0.500$ m`]),
S(R`An FM radio wave travels at $3.00\times10^8$ m/s with frequency 100 MHz. Find its wavelength.`,R`3.00 m`,[R`$\lambda = c/f = 3.00\times10^8/1.00\times10^8 = 3.00$ m`]),
S(R`Ocean waves 12 m apart pass a pier every 4.0 s. Find their speed.`,R`3.0 m/s`,[R`$v = \lambda/T = 12/4.0 = 3.0$ m/s`]),
S(R`Humans hear 20 Hz to 20 kHz. Find the range of wavelengths in air (343 m/s).`,R`17.2 m to 1.72 cm`,[R`$\lambda = 343/20 = 17.2$ m`,R`$\lambda = 343/20000 = 0.0172$ m`])]);
N(15,3,[
S(R`A wave is $y = 0.020\cos(4.0x - 60t)$ (SI). Find amplitude, wavelength, frequency, speed and direction.`,R`$A = 0.020$ m, $\lambda = 1.57$ m, $f = 9.55$ Hz, $v = 15$ m/s, toward +x`,[R`$A = 0.020$ m`,R`$\lambda = 2\pi/k = 2\pi/4.0 = 1.57$ m`,R`$f = \omega/2\pi = 60/2\pi = 9.55$ Hz`,R`$v = \omega/k = 15$ m/s; the minus sign means +x.`]),
L(R`A transverse wave on a string has amplitude 3.0 cm, wavelength 0.80 m and speed 12 m/s, moving toward −x. At $t = 0$, $x = 0$ is at maximum displacement. (a) Write $y(x,t)$. (b) Find the maximum transverse speed of a point on the string.`,R`(a) $y = 0.030\cos(7.85x + 94.2t)$ (b) 2.83 m/s`,[R`$k = 2\pi/0.80 = 7.85$ rad/m; $f = v/\lambda = 15$ Hz, $\omega = 2\pi f = 94.2$ rad/s.`,R`Moving toward −x, use a plus sign: $y = 0.030\cos(7.85x + 94.2t)$ m.`,R`Transverse velocity $\partial y/\partial t$ has maximum $\omega A = 94.2(0.030) = 2.83$ m/s.`,R`Note: this is quite different from the wave speed (12 m/s).`])]);
N(15,4,[
S(R`A string has μ = 0.0050 kg/m under 80 N of tension. Find the wave speed.`,R`126 m/s`,[R`$v = \sqrt{F/\mu} = \sqrt{80/0.0050} = \sqrt{16000} = 126$ m/s`]),
S(R`What tension makes waves travel at 200 m/s on a string with μ = 0.0020 kg/m?`,R`80 N`,[R`$F = \mu v^2 = 0.0020(40000) = 80$ N`]),
S(R`The tension in a string is quadrupled. How does the wave speed change?`,R`It doubles`,[R`$v \propto \sqrt F$; $\sqrt4 = 2$`]),
L(R`A 2.0 m rope of mass 0.40 kg hangs a 10 kg load from a crane, and the rope is struck at the top. (a) Find the wave speed (ignore the rope's own weight). (b) How long does the pulse take to reach the load?`,R`(a) 22.1 m/s (b) 0.090 s`,[R`$\mu = 0.40/2.0 = 0.20$ kg/m; $F = mg = 98$ N.`,R`$v = \sqrt{98/0.20} = \sqrt{490} = 22.1$ m/s.`,R`$t = L/v = 2.0/22.1 = 0.090$ s.`])]);
N(15,5,[
S(R`A speaker radiates 2.0 W uniformly in all directions. Find the intensity 5.0 m away.`,R`6.37 × 10⁻³ W/m²`,[R`$I = P/4\pi r^2 = 2.0/(4\pi\cdot25) = 2.0/314$`,R`$I = 6.37\times10^{-3}$ W/m²`]),
S(R`The intensity 2.0 m from a source is 0.80 W/m². Find it 8.0 m away.`,R`0.050 W/m²`,[R`$I \propto 1/r^2$; distance ×4 means intensity ÷16`,R`$0.80/16 = 0.050$ W/m²`]),
L(R`A string with μ = 0.010 kg/m under 100 N tension carries a sinusoidal wave of amplitude 5.0 mm and frequency 60 Hz. Find the average power carried.`,R`1.78 W`,[R`$v = \sqrt{100/0.010} = 100$ m/s; $\omega = 2\pi(60) = 377$ rad/s.`,R`$P_{av} = \tfrac12\sqrt{\mu F}\,\omega^2A^2$.`,R`$\sqrt{\mu F} = \sqrt{1.0} = 1.0$ kg/s; $\omega^2A^2 = (1.42\times10^5)(2.5\times10^{-5}) = 3.55$ m²/s².`,R`$P_{av} = \tfrac12(1.0)(3.55) = 1.78$ W.`])]);
N(15,6,[
S(R`Two pulses of height +3 cm and −2 cm overlap. What is the combined displacement where they meet?`,R`+1 cm`,[R`Superposition: displacements add, $3 + (-2) = 1$ cm`]),
L(R`Two speakers emit the same 343 Hz tone in phase. You stand 4.0 m from one and 5.5 m from the other (speed of sound 343 m/s). Do you hear loud or quiet sound? What frequency would make it the opposite?`,R`Quiet (destructive); 229 Hz or 457 Hz would make it loud`,[R`$\lambda = 343/343 = 1.00$ m.`,R`Path difference $= 1.5$ m $= 1.5\lambda$, a half-integer number of wavelengths, so destructive: quiet.`,R`For loud sound, need $1.5\text{ m} = n\lambda$: $\lambda = 1.5$ m gives $f = 343/1.5 = 229$ Hz (or $\lambda = 0.75$ m, $f = 457$ Hz).`])]);
N(15,7,[
S(R`A guitar string 0.65 m long has wave speed 286 m/s. Find its fundamental frequency.`,R`220 Hz`,[R`$f_1 = v/2L = 286/1.30 = 220$ Hz`]),
S(R`A string's fundamental is 110 Hz. Find the frequencies of the second and third harmonics.`,R`220 Hz and 330 Hz`,[R`$f_n = nf_1$: 220 Hz, 330 Hz`]),
S(R`Nodes on a standing wave are 0.25 m apart. Find the wavelength.`,R`0.50 m`,[R`Adjacent nodes are λ/2 apart: $\lambda = 0.50$ m`]),
S(R`A violin string plays 440 Hz. Where must you press to play 660 Hz?`,R`At 2/3 of the original length from the bridge`,[R`$f \propto 1/L$, so $L'/L = 440/660 = 2/3$`]),
L(R`A 0.80 m steel string of mass 4.0 g is fixed at both ends under 500 N tension. (a) Find the wave speed. (b) Find the first three normal-mode frequencies. (c) How far apart are the nodes in the third harmonic?`,R`(a) 316 m/s (b) 198, 395, 593 Hz (c) 0.267 m`,[R`$\mu = 0.0040/0.80 = 0.0050$ kg/m; $v = \sqrt{500/0.0050} = 316$ m/s.`,R`$f_1 = v/2L = 316/1.60 = 198$ Hz; $f_2 = 395$ Hz; $f_3 = 593$ Hz.`,R`Third harmonic: $\lambda_3 = 2L/3 = 0.533$ m, so nodes are $\lambda_3/2 = 0.267$ m apart.`])]);
N(15,1,[
S(R`A cork bobs up and down 30 times per minute as water waves pass. Find the wave frequency and period.`,R`0.50 Hz, 2.0 s`,[R`$f = 30/60 = 0.50$ Hz`,R`$T = 1/f = 2.0$ s`]),
S(R`An earthquake P wave (6.0 km/s) arrives 20 s before the S wave (3.5 km/s). How far away was the quake?`,R`168 km`,[R`$d/3.5 - d/6.0 = 20$`,R`$d(0.2857 - 0.1667) = 20$, $d = 20/0.119 = 168$ km`])]);
})();
