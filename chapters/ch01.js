/* Physicstos · Chapter 1 · Measurement, Units and Vectors. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[1]={
intro:R`Before we can describe how anything moves, we need a common language: units to measure with, honest rules for how exact a number is, and vectors to handle quantities that point somewhere. This chapter builds that toolkit, one idea at a time.`,
topics:[

/* 1.1 */
{title:'What physics is and how it works',
notes:R`<p><b>Physics</b> is the study of matter, energy, space and time, and of the rules that connect them. It asks simple questions with deep answers: why does a ball fall, why does ice melt, why do stars shine?</p>
<p>Physics is an <b>experimental science</b>. Every idea must survive a test against nature. The work goes round a loop:</p>
<ol><li><b>Observe</b> something in nature.</li><li><b>Ask</b> a clear question about it.</li><li><b>Build a model</b>, a simplified picture we can calculate with.</li><li><b>Predict</b> what should happen.</li><li><b>Test</b> the prediction with an experiment. If it fails, improve the model and go round again.</li></ol>
<p>A <b>model</b> leaves out details that do not matter much. To study a thrown baseball we might treat it as a single point, ignore air and ignore Earth's rotation. That is an <b>idealization</b>, and it is the key skill of a physicist: knowing what you can safely ignore.</p>
<div class="note">A <b>theory</b> is a well-tested explanation that covers many observations. A <b>law</b> is a short statement, often an equation, of a pattern nature follows. Neither is ever "proven forever". Each has a <b>range of validity</b> where it works. Newton's laws, for example, fail for objects moving close to the speed of light.</div>`,
fig:R`<svg viewBox="0 0 520 250" role="img" aria-label="The scientific loop: observe, question, model, predict, test, then back to observe">
<rect width="520" height="250" rx="16" fill="var(--soft)"/>
<g font-family="Inter,sans-serif" font-size="15" font-weight="600" text-anchor="middle">
<circle cx="260" cy="125" r="84" fill="none" stroke="#2448d8" stroke-width="3" stroke-dasharray="7 7"/>
<g fill="#2448d8"><rect x="200" y="20" width="120" height="36" rx="18"/><rect x="350" y="70" width="120" height="36" rx="18"/><rect x="330" y="170" width="120" height="36" rx="18"/><rect x="70" y="170" width="120" height="36" rx="18"/><rect x="50" y="70" width="120" height="36" rx="18"/></g>
<g fill="#fff"><text x="260" y="43">1 Observe</text><text x="410" y="93">2 Ask</text><text x="390" y="193">3 Model</text><text x="130" y="193">4 Predict</text><text x="110" y="93">5 Test</text></g>
<text x="260" y="130" fill="currentColor" font-size="14" font-weight="500">repeat until the</text><text x="260" y="148" fill="currentColor" font-size="14" font-weight="500">model works</text>
</g></svg>`,
cap:'Physics moves forward in a loop. A failed test is not a failure; it tells us how to improve the model.',
hist:R`<b>Galileo Galilei</b> (1564–1642) made the controlled experiment the final judge of an idea. <b>Isaac Newton</b> (1643–1727) then joined experiment and mathematics in his <i>Principia</i> (1687), the model for physics ever since.`,
short:[
 {q:'What is a physical model?',a:'A simplified version of a real system that keeps the important features and ignores the rest, so we can calculate with it. Example: treating a car as a single point.'},
 {q:'Can a physical theory ever be proved true for all time?',a:'No. A theory is accepted because its predictions keep agreeing with experiments, but a new experiment could always show its limits. Every theory has a range of validity.'},
 {q:'What is the difference between a law and a theory?',a:'A law is a compact statement of a pattern, often one equation (like F = ma). A theory is a broader, well-tested explanation that ties many laws and observations together.'}],
mcq:[
 {q:'Treating a thrown ball as a single point with no air resistance is an example of…',o:['a physical law','an idealized model','a unit of measurement','an experimental error'],a:1,s:'We keep what matters (where the ball goes) and drop details that change the answer only a little. That is an idealized model.'},
 {q:'A physical theory is accepted mainly because…',o:['a famous scientist proposed it','it looks mathematically beautiful','its predictions agree with experiments','nobody has questioned it'],a:2,s:'In physics, nature is the judge. A theory earns trust only by passing experimental tests again and again.'},
 {q:"Newton's laws stop giving accurate answers for…",o:['falling apples','planets orbiting the Sun','objects moving close to the speed of light','cars on a highway'],a:2,s:"Near the speed of light, Einstein's special relativity (Chapter 37) is needed. Newton's laws work very well everywhere else in this list."}]},

/* 1.2 */
{title:'SI units and standards',
notes:R`<p>A <b>physical quantity</b> is anything we can measure: length, mass, time, temperature. Every measurement is a <b>number times a unit</b>. "5" means nothing; "5 metres" means something.</p>
<p>Scientists everywhere use the <b>International System of Units (SI)</b>. It has seven <b>base units</b>. Mechanics needs only three of them:</p>
<ul><li><b>Second (s)</b>: defined by the vibration of a caesium-133 atom. One second is exactly 9 192 631 770 of its vibrations.</li>
<li><b>Metre (m)</b>: the distance light travels in vacuum in exactly 1/299 792 458 of a second.</li>
<li><b>Kilogram (kg)</b>: since 2019, defined by fixing the exact value of Planck's constant, \(h = 6.62607015\times10^{-34}\ \text{J\,s}\).</li></ul>
<p>Every other unit is a <b>derived unit</b>, built from base units. Speed is in metres per second (m/s). Force is in newtons, where \(1\ \text{N} = 1\ \text{kg\,m/s}^2\).</p>
<p>For very large or very small numbers we use <b>prefixes</b> that stand for powers of ten: kilo (k) = 10³, mega (M) = 10⁶, milli (m) = 10⁻³, micro (μ) = 10⁻⁶, nano (n) = 10⁻⁹. The full list is in the Toolkit.</p>`,
keys:[{t:'Every measurement',f:R`\text{quantity} = (\text{number}) \times (\text{unit})`},{t:'A derived unit',f:R`1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2`}],
fig:R`<svg viewBox="0 0 520 200" role="img" aria-label="Prefix ladder from nano, ten to the minus nine, up to giga, ten to the nine">
<rect width="520" height="200" rx="16" fill="var(--soft)"/>
<g font-family="Inter,sans-serif" font-size="13" text-anchor="middle">
<line x1="40" y1="120" x2="480" y2="120" stroke="currentColor" stroke-width="2"/>
<g fill="#2448d8"><circle cx="60" cy="120" r="7"/><circle cx="130" cy="120" r="7"/><circle cx="200" cy="120" r="7"/><circle cx="260" cy="120" r="9" fill="#ff5a36"/><circle cx="320" cy="120" r="7"/><circle cx="390" cy="120" r="7"/><circle cx="460" cy="120" r="7"/></g>
<g fill="currentColor" font-weight="600"><text x="60" y="95">nano</text><text x="130" y="95">micro</text><text x="200" y="95">milli</text><text x="260" y="93">base unit</text><text x="320" y="95">kilo</text><text x="390" y="95">mega</text><text x="460" y="95">giga</text></g>
<g fill="currentColor" opacity=".8"><text x="60" y="150">10⁻⁹</text><text x="130" y="150">10⁻⁶</text><text x="200" y="150">10⁻³</text><text x="260" y="150">10⁰ = 1</text><text x="320" y="150">10³</text><text x="390" y="150">10⁶</text><text x="460" y="150">10⁹</text></g>
<text x="260" y="182" fill="currentColor" opacity=".7">each step is a factor of 1000</text></g></svg>`,
cap:'The most common prefixes, each a thousand times the one before.',
hist:R`The metric system was born in France in <b>1795</b>, after the French Revolution. It was renamed the <b>SI</b> in <b>1960</b>. In <b>2019</b> every base unit was redefined using fixed constants of nature, so no unit depends on a physical object any more.`,
worked:[
 {q:'Write 4.7 GHz (a phone processor speed) in hertz.',s:[R`Giga means \(10^9\).`,R`\(4.7\ \text{GHz} = 4.7\times10^{9}\ \text{Hz}\).`]},
 {q:'Write 350 nm (the wavelength of ultraviolet light) in metres.',s:[R`Nano means \(10^{-9}\).`,R`\(350\ \text{nm} = 350\times10^{-9}\ \text{m} = 3.50\times10^{-7}\ \text{m}\).`]}],
short:[
 {q:'Why does science need agreed standards for units?',a:'So that a measurement made in one lab means exactly the same thing in every other lab in the world, and results can be compared and repeated.'},
 {q:'Which SI base unit is defined using the speed of light?',a:'The metre: the distance light travels in vacuum in 1/299 792 458 of a second.'},
 {q:'Is the newton a base unit or a derived unit?',a:'Derived. 1 N = 1 kg·m/s², built from the kilogram, metre and second.'}],
mcq:[
 {q:'Which of these is NOT an SI base unit?',o:['metre','kilogram','newton','second'],a:2,s:'The newton is a derived unit (kg·m/s²). The other three are base units.'},
 {q:'One microsecond (1 μs) equals…',o:['10⁻³ s','10⁻⁶ s','10⁻⁹ s','10⁻¹² s'],a:1,s:'Micro (μ) means one millionth, 10⁻⁶.'},
 {q:'Since 2019, the kilogram is defined by fixing the value of…',o:["Planck's constant",'the mass of a metal cylinder in Paris','the density of water','the speed of sound'],a:0,s:"The 2019 redefinition fixed Planck's constant h exactly. The old metal cylinder is no longer the standard."},
 {q:'5.0 km equals…',o:['50 m','500 m','5000 m','50 000 m'],a:2,s:'Kilo means 1000, so 5.0 × 1000 m = 5000 m.'}]},

/* 1.3 */
{title:'Unit consistency and conversions',
notes:R`<p><b>Rule 1: you can only add or compare quantities with the same units.</b> Adding 5 metres to 3 seconds makes no sense. Every term in a correct equation must have the same units. This is called <b>dimensional consistency</b>.</p>
<p>We write the basic dimensions as length [L], mass [M] and time [T]. Speed has dimensions [L]/[T] and acceleration [L]/[T]². Checking dimensions is a quick way to catch mistakes in a formula.</p>
<p><b>Rule 2: to convert units, multiply by a fraction that equals 1.</b> Because 1 km = 1000 m, the fraction (1000 m / 1 km) equals exactly 1. Multiplying by it changes the units but not the actual amount.</p>`,
keys:[{t:'Speed conversion shortcut',f:R`\text{(speed in km/h)} \div 3.6 = \text{(speed in m/s)}`},{t:'Dimensions',f:R`[v] = \frac{[L]}{[T]}, \qquad [a] = \frac{[L]}{[T]^2}`}],
deriv:[
 {h:'Where does the 3.6 come from?',s:[R`Start with 1 km/h and multiply by two fractions that each equal 1: \[1\ \frac{\text{km}}{\text{h}}\times\frac{1000\ \text{m}}{1\ \text{km}}\times\frac{1\ \text{h}}{3600\ \text{s}}\]`,R`The units km and h cancel, leaving m/s: \[=\frac{1000}{3600}\ \frac{\text{m}}{\text{s}} = \frac{1}{3.6}\ \text{m/s}\]`,R`So to go from km/h to m/s, divide by 3.6. To go back, multiply by 3.6.`]},
 {h:'Checking a formula with dimensions',s:[R`Test \(x = v_0t + \tfrac12at^2\). Left side: \([L]\).`,R`First term: \(\frac{[L]}{[T]}\cdot[T] = [L]\). Second term: \(\frac{[L]}{[T]^2}\cdot[T]^2 = [L]\). (The ½ has no dimensions.)`,R`Every term is a length, so the formula is dimensionally consistent.`]}],
anim:'convert',
hist:R`<b>Joseph Fourier</b> (1768–1830) introduced the idea of dimensions in his book on heat, <i>Théorie analytique de la chaleur</i> (<b>1822</b>).`,
worked:[
 {q:'A car travels at 65 mi/h. What is this in m/s? (1 mi = 1609 m)',s:[R`\(65\ \frac{\text{mi}}{\text{h}}\times\frac{1609\ \text{m}}{1\ \text{mi}}\times\frac{1\ \text{h}}{3600\ \text{s}}\)`,R`\(=\frac{65\times1609}{3600}\ \text{m/s} = 29\ \text{m/s}\)`]},
 {q:R`Is the formula \(v = at^2\) dimensionally correct?`,s:[R`Left: \([v] = [L]/[T]\).`,R`Right: \([a][t^2] = \frac{[L]}{[T]^2}[T]^2 = [L]\).`,R`\([L]/[T] \ne [L]\), so the formula must be wrong. (The correct one is \(v = at\) when starting from rest.)`]}],
short:[
 {q:'Can you add 5 m and 3 s? Why or why not?',a:'No. They are different kinds of quantities (length and time), so the sum has no meaning. Only like quantities can be added.'},
 {q:'Why does multiplying by (1000 m / 1 km) not change a measurement?',a:'Because 1000 m and 1 km are the same length, the fraction equals exactly 1. Multiplying by 1 changes only the units, not the amount.'}],
mcq:[
 {q:'72 km/h equals…',o:['7.2 m/s','20 m/s','26 m/s','259 m/s'],a:1,s:'72 ÷ 3.6 = 20 m/s.'},
 {q:'The dimensions of acceleration are…',o:['[L][T]','[L]/[T]','[L]/[T]²','[M][L]/[T]²'],a:2,s:'Acceleration is change in velocity per time: ([L]/[T])/[T] = [L]/[T]². The last option is force.'},
 {q:'Which equation is dimensionally WRONG?',o:['v = v₀ + at','x = vt','v² = 2ax','x = at'],a:3,s:'at has dimensions [L]/[T], a speed, not a length. All the others balance.'},
 {q:'1 m² equals…',o:['100 cm²','1000 cm²','10⁴ cm²','10⁶ cm²'],a:2,s:'1 m = 100 cm, so 1 m² = (100 cm)² = 10 000 cm². Square the conversion factor too!'}]},

/* 1.4 */
{title:'Uncertainty and significant figures',
notes:R`<p>No measurement is perfect. A good measurement states its <b>uncertainty</b>: a rod measured as 56.47 ± 0.02 mm is probably between 56.45 and 56.49 mm. The <b>percent uncertainty</b> compares the uncertainty to the value.</p>
<p><b>Accuracy</b> means close to the true value. <b>Precision</b> means repeated measurements agree with each other. A scale that always reads 2 kg too heavy is precise but not accurate.</p>
<p>When uncertainty is not written, the number of <b>significant figures</b> shows it. The rules:</p>
<ul><li>All non-zero digits count: 4.56 has 3.</li><li>Zeros between non-zero digits count: 3.05 has 3.</li><li>Leading zeros never count: 0.0042 has 2.</li><li>Trailing zeros after a decimal point count: 2.50 has 3.</li></ul>
<div class="note"><b>Multiplying or dividing:</b> keep as many significant figures as the <i>least precise</i> number. <b>Adding or subtracting:</b> keep as many <i>decimal places</i> as the number with the fewest.</div>
<p><b>Scientific notation</b> makes this clear: 0.00420 = 4.20 × 10⁻³ (3 significant figures).</p>`,
keys:[{t:'Percent uncertainty',f:R`\%\ \text{uncertainty} = \frac{\text{uncertainty}}{\text{measured value}}\times100\%`}],
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="Three targets: accurate and precise, precise but not accurate, and neither">
<rect width="520" height="210" rx="16" fill="var(--soft)"/>
<g fill="none" stroke="currentColor" opacity=".55"><circle cx="95" cy="95" r="60"/><circle cx="95" cy="95" r="38"/><circle cx="95" cy="95" r="16"/><circle cx="260" cy="95" r="60"/><circle cx="260" cy="95" r="38"/><circle cx="260" cy="95" r="16"/><circle cx="425" cy="95" r="60"/><circle cx="425" cy="95" r="38"/><circle cx="425" cy="95" r="16"/></g>
<g fill="#12a150"><circle cx="92" cy="92" r="5"/><circle cx="99" cy="97" r="5"/><circle cx="94" cy="100" r="5"/><circle cx="100" cy="90" r="5"/></g>
<g fill="#ff5a36"><circle cx="288" cy="62" r="5"/><circle cx="295" cy="68" r="5"/><circle cx="286" cy="71" r="5"/><circle cx="293" cy="58" r="5"/></g>
<g fill="#2448d8"><circle cx="390" cy="70" r="5"/><circle cx="455" cy="88" r="5"/><circle cx="410" cy="135" r="5"/><circle cx="440" cy="60" r="5"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="600" fill="currentColor" text-anchor="middle"><text x="95" y="185">accurate + precise</text><text x="260" y="185">precise, not accurate</text><text x="425" y="185">neither</text></g></svg>`,
cap:'The centre of each target is the true value. Tight groups mean precision; landing on the centre means accuracy.',
hist:R`<b>Carl Friedrich Gauss</b> (1777–1855) developed the bell-shaped "normal" curve of random errors in <b>1809</b>, while working out the orbits of planets and asteroids from imperfect observations.`,
worked:[
 {q:'A rectangle measures 12.3 cm by 4.5 cm. What is its area?',s:[R`\(12.3 \times 4.5 = 55.35\ \text{cm}^2\) on a calculator.`,R`4.5 has only 2 significant figures, so round to 2: area \(= 55\ \text{cm}^2\).`]},
 {q:'Add 12.31 m and 0.5 m.',s:[R`\(12.31 + 0.5 = 12.81\).`,R`0.5 has one decimal place, so round to one: \(12.8\ \text{m}\).`]},
 {q:'A length is 2.00 ± 0.02 m. What is the percent uncertainty?',s:[R`\(\frac{0.02}{2.00}\times100\% = 1\%\).`]}],
short:[
 {q:'What is the difference between accuracy and precision?',a:'Accuracy is how close a measurement is to the true value. Precision is how closely repeated measurements agree with each other.'},
 {q:'How many significant figures are in 0.00420?',a:'Three (4, 2 and the final 0). The leading zeros only place the decimal point.'}],
mcq:[
 {q:'How many significant figures does 0.0305 have?',o:['2','3','4','5'],a:1,s:'Leading zeros do not count. The 3, the zero between, and the 5 do: 3 significant figures.'},
 {q:'3.14 × 2.0 = 6.28 on a calculator. How should it be reported?',o:['6.28','6.3','6','6.280'],a:1,s:'2.0 has 2 significant figures, so the answer gets 2: 6.3.'},
 {q:'A mass is 25.1 ± 0.1 g. Its percent uncertainty is about…',o:['0.1%','0.4%','4%','10%'],a:1,s:'0.1 / 25.1 × 100% ≈ 0.4%.'},
 {q:'Repeated readings are tightly grouped but far from the true value. The measurements are…',o:['accurate and precise','precise but not accurate','accurate but not precise','neither'],a:1,s:'Tight grouping is precision. Being far from the true value means they are not accurate (often a calibration error).'}]},

/* 1.5 */
{title:'Estimates and orders of magnitude',
notes:R`<p>Sometimes a rough answer, quickly, is worth more than an exact answer slowly. The <b>order of magnitude</b> of a number is the power of ten closest to it: 230 is about 10², and 0.008 is about 10⁻².</p>
<p>An <b>estimate</b> breaks a hard question into small factors you can guess sensibly, then multiplies them. Errors in the guesses partly cancel, so the final answer is often within a factor of a few of the truth.</p>
<p>Estimates are also your <b>safety check</b>. If you calculate that a person is 300 m tall, you know something went wrong.</p>`,
deriv:[{h:'Estimate: heartbeats in a lifetime',s:[R`A resting heart beats about 70 times per minute.`,R`Minutes in a year: \(60\times24\times365 \approx 5\times10^5\).`,R`Beats per year: \(70\times5\times10^5 \approx 3.7\times10^7\).`,R`Over about 80 years: \(80\times3.7\times10^7 \approx 3\times10^9\) beats. A few billion.`]}],
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Scale of the universe in powers of ten, from a proton at ten to the minus fifteen metres to the observable universe at ten to the twenty-six metres">
<rect width="520" height="230" rx="16" fill="var(--soft)"/>
<line x1="30" y1="120" x2="490" y2="120" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="12" fill="currentColor" text-anchor="middle">
<g fill="#2448d8"><circle cx="40" cy="120" r="5"/><circle cx="104" cy="120" r="5"/><circle cx="168" cy="120" r="5"/><circle cx="232" cy="120" r="7" fill="#ff5a36"/><circle cx="296" cy="120" r="5"/><circle cx="360" cy="120" r="5"/><circle cx="424" cy="120" r="5"/><circle cx="480" cy="120" r="5"/></g>
<g font-weight="600"><text x="40" y="96">proton</text><text x="104" y="76">atom</text><text x="168" y="96">cell</text><text x="232" y="76">you</text><text x="296" y="96">Earth</text><text x="360" y="76">Earth–Sun</text><text x="424" y="96">galaxy</text><text x="480" y="76">universe</text></g>
<g opacity=".85"><text x="40" y="146">10⁻¹⁵ m</text><text x="104" y="166">10⁻¹⁰ m</text><text x="168" y="146">10⁻⁵ m</text><text x="232" y="166">10⁰ m</text><text x="296" y="146">10⁷ m</text><text x="360" y="166">10¹¹ m</text><text x="424" y="146">10²¹ m</text><text x="480" y="166">10²⁶ m</text></g>
<text x="260" y="210" opacity=".7">sizes in the universe span more than 40 powers of ten</text></g></svg>`,
cap:'Orders of magnitude let you place anything on one scale, from a proton to the whole observable universe.',
hist:R`Quick estimates are called <b>Fermi problems</b> after <b>Enrico Fermi</b> (1901–1954). At the first atomic bomb test in <b>1945</b>, he estimated its energy by dropping scraps of paper and seeing how far the blast wave pushed them.`,
worked:[{q:'Roughly how many seconds are in one year?',s:[R`\(365\times24\times3600 = 31\,536\,000\ \text{s}\).`,R`\(\approx 3.2\times10^7\ \text{s}\). A handy memory trick: about \(\pi\times10^7\) s.`]}],
short:[
 {q:'What is the order of magnitude of 230?',a:'10², because 230 is closer to 100 than to 1000 on a powers-of-ten scale.'},
 {q:'Why are rough estimates useful even when exact answers are possible?',a:'They are fast, they show whether an idea is even possible, and they catch mistakes: if a calculation disagrees wildly with an estimate, something is wrong.'}],
mcq:[
 {q:'The order of magnitude of an adult human height in metres is…',o:['10⁻²','10⁰','10²','10⁴'],a:1,s:'About 1.7 m, closest to 10⁰ = 1 m.'},
 {q:'The number of seconds in a year is roughly…',o:['3 × 10⁵','3 × 10⁷','3 × 10⁹','3 × 10¹¹'],a:1,s:'365 × 24 × 3600 ≈ 3.2 × 10⁷ s.'},
 {q:'The diameter of an atom is about…',o:['10⁻⁵ m','10⁻¹⁰ m','10⁻¹⁵ m','10⁻²⁰ m'],a:1,s:'Atoms are about 10⁻¹⁰ m across. 10⁻¹⁵ m is the size of a nucleus.'}]},

/* 1.6 */
{title:'Vectors and vector addition',
notes:R`<p>Some quantities need only a number and unit. These are <b>scalars</b>: mass, time, temperature, energy, speed. Others also need a <b>direction</b>. These are <b>vectors</b>: displacement, velocity, acceleration, force.</p>
<p>We draw a vector as an arrow. Its length shows the <b>magnitude</b> and the arrowhead shows the <b>direction</b>. In print a vector is written in bold or with an arrow: \(\vec A\). Its magnitude is written \(A\) or \(|\vec A|\).</p>
<p><b>Adding vectors (head to tail):</b> draw \(\vec A\), then start \(\vec B\) at the tip of \(\vec A\). The <b>resultant</b> \(\vec R = \vec A + \vec B\) goes from the tail of \(\vec A\) to the tip of \(\vec B\).</p>
<ul><li>Order does not matter: \(\vec A + \vec B = \vec B + \vec A\) (commutative).</li><li>\(-\vec B\) has the same length as \(\vec B\) but points the opposite way.</li><li>Subtracting means adding the negative: \(\vec A - \vec B = \vec A + (-\vec B)\).</li></ul>
<div class="note">The magnitude of a sum is usually <b>not</b> the sum of the magnitudes. Walk 3 km east and 4 km north and you end up only 5 km from the start, not 7.</div>`,
keys:[{t:'Vector sum and difference',f:R`\vec R = \vec A + \vec B, \qquad \vec A - \vec B = \vec A + (-\vec B)`},{t:'Range of the resultant',f:R`|A - B| \le R \le A + B`}],
anim:'vecadd',
hist:R`<b>Simon Stevin</b> (1548–1620), a Flemish engineer, used the triangle and parallelogram of forces in his book on statics (<b>1586</b>), one of the first clear uses of vector addition.`,
worked:[{q:'You walk 3.0 km east, then 4.0 km north. What is your displacement?',s:[R`The two legs are perpendicular, so use Pythagoras: \(R = \sqrt{3.0^2 + 4.0^2} = 5.0\ \text{km}\).`,R`Direction: \(\theta = \tan^{-1}(4.0/3.0) = 53^\circ\) north of east.`]}],
short:[
 {q:'Is speed a vector or a scalar? What about velocity?',a:'Speed is a scalar (how fast only). Velocity is a vector (how fast and in which direction).'},
 {q:'Can two vectors with different magnitudes add up to zero?',a:'No. To cancel, they must have equal magnitudes and point in exactly opposite directions.'}],
mcq:[
 {q:'Which quantity is a vector?',o:['mass','temperature','velocity','energy'],a:2,s:'Velocity has a direction. The others are scalars.'},
 {q:'Two vectors have magnitudes 6 and 8. Which resultant magnitude is impossible?',o:['2','10','14','16'],a:3,s:'The resultant must lie between |8 − 6| = 2 and 8 + 6 = 14. 16 is too big.'},
 {q:'The rule A + B = B + A is called the…',o:['associative law','commutative law','distributive law','inverse law'],a:1,s:'Commutative means the order can be swapped.'}]},

/* 1.7 */
{title:'Components of vectors',
notes:R`<p>Drawing arrows is slow and not very exact. Instead we split each vector into <b>components</b> along the x and y axes. A vector \(\vec A\) at angle \(\theta\) (measured from the +x axis) has an x-component \(A_x\) and a y-component \(A_y\).</p>
<p>Components are just numbers with signs. They can be <b>negative</b>: a vector pointing left has \(A_x < 0\), and one pointing down has \(A_y < 0\).</p>
<p>The big win: <b>to add vectors, add their components.</b> No drawing needed.</p>`,
deriv:[
 {h:'Finding the components',s:[R`The vector and its two components form a right triangle, with \(A\) as the hypotenuse.`,R`Cosine is adjacent over hypotenuse: \(\cos\theta = \dfrac{A_x}{A}\), so \[A_x = A\cos\theta\]`,R`Sine is opposite over hypotenuse: \(\sin\theta = \dfrac{A_y}{A}\), so \[A_y = A\sin\theta\]`]},
 {h:'Getting the vector back from its components',s:[R`Pythagoras on the same triangle: \[A = \sqrt{A_x^2 + A_y^2}\]`,R`Divide the two component equations: \(\dfrac{A_y}{A_x} = \dfrac{\sin\theta}{\cos\theta} = \tan\theta\), so \[\theta = \tan^{-1}\!\frac{A_y}{A_x}\]`,R`Careful: a calculator gives an angle between −90° and 90°. If \(A_x\) is negative, add 180°.`]},
 {h:'Adding with components',s:[R`If \(\vec R = \vec A + \vec B\), each component adds separately: \[R_x = A_x + B_x, \qquad R_y = A_y + B_y\]`]}],
keys:[{t:'Components',f:R`A_x = A\cos\theta, \qquad A_y = A\sin\theta`},{t:'Magnitude and direction',f:R`A = \sqrt{A_x^2 + A_y^2}, \qquad \tan\theta = \frac{A_y}{A_x}`}],
anim:'components',
hist:R`<b>René Descartes</b> (1596–1650) introduced the x–y coordinate system in <i>La Géométrie</i> (<b>1637</b>), which is why it is called the <b>Cartesian</b> system.`,
worked:[
 {q:'A vector has magnitude 10.0 m at 30.0° above the +x axis. Find its components.',s:[R`\(A_x = 10.0\cos30.0^\circ = 8.66\ \text{m}\).`,R`\(A_y = 10.0\sin30.0^\circ = 5.00\ \text{m}\).`]},
 {q:R`Add the vector above to \(\vec B\) with \(B_x = -3.00\ \text{m}\), \(B_y = 4.00\ \text{m}\).`,s:[R`\(R_x = 8.66 + (-3.00) = 5.66\ \text{m}\), \(R_y = 5.00 + 4.00 = 9.00\ \text{m}\).`,R`\(R = \sqrt{5.66^2 + 9.00^2} = 10.6\ \text{m}\).`,R`\(\theta = \tan^{-1}(9.00/5.66) = 57.8^\circ\) above the +x axis.`]}],
short:[
 {q:'When is the x-component of a vector negative?',a:'When the vector points partly to the left, which means its angle from the +x axis is between 90° and 270°.'},
 {q:'Why can tan⁻¹(Aᵧ/Aₓ) give a wrong angle?',a:'Because vectors in opposite quadrants have the same ratio Aᵧ/Aₓ. A calculator returns an angle in the first or fourth quadrant, so you must check the signs of the components and add 180° if needed.'}],
mcq:[
 {q:'A vector of magnitude 20 points at 60° from the +x axis. Its x-component is…',o:['10','17.3','20','0'],a:0,s:'Aₓ = 20 cos 60° = 20 × 0.5 = 10.'},
 {q:'A vector has Aₓ = −3 and Aᵧ = 4. Its magnitude is…',o:['1','5','7','25'],a:1,s:'√((−3)² + 4²) = √25 = 5.'},
 {q:'A vector pointing straight down (−y direction) has…',o:['Aₓ < 0, Aᵧ = 0','Aₓ = 0, Aᵧ < 0','Aₓ = 0, Aᵧ > 0','both negative'],a:1,s:'It has no sideways part, so Aₓ = 0, and it points down, so Aᵧ is negative.'},
 {q:'A vector with Aₓ = −5 and Aᵧ = −5 points at…',o:['45°','135°','225°','315°'],a:2,s:'Both components are negative: third quadrant. tan⁻¹(1) = 45°, plus 180° gives 225°.'}]},

/* 1.8 */
{title:'Unit vectors',
notes:R`<p>A <b>unit vector</b> has magnitude exactly 1 and no units. It only points. We use three special ones: \(\hat\imath\) along +x, \(\hat\jmath\) along +y and \(\hat k\) along +z.</p>
<p>Any vector can be written as its components times these unit vectors:</p>
\[\vec A = A_x\hat\imath + A_y\hat\jmath + A_z\hat k\]
<p>This makes adding and subtracting very neat: just collect the \(\hat\imath\) terms, the \(\hat\jmath\) terms and the \(\hat k\) terms.</p>
<p>To make a unit vector that points along any vector \(\vec A\), divide it by its own magnitude: \(\hat A = \vec A / A\).</p>`,
keys:[{t:'Vector in 3D',f:R`\vec A = A_x\hat\imath + A_y\hat\jmath + A_z\hat k, \qquad A = \sqrt{A_x^2 + A_y^2 + A_z^2}`},{t:'Unit vector along A',f:R`\hat A = \frac{\vec A}{A}`}],
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="Three-dimensional axes with unit vectors i along x, j along y and k along z">
<rect width="520" height="240" rx="16" fill="var(--soft)"/>
<defs><marker id="ah1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker></defs>
<g stroke="currentColor" stroke-width="2" opacity=".6"><line x1="200" y1="160" x2="400" y2="160"/><line x1="200" y1="160" x2="200" y2="30"/><line x1="200" y1="160" x2="110" y2="225"/></g>
<g stroke="#ff5a36" stroke-width="5" marker-end="url(#ah1)"><line x1="200" y1="160" x2="270" y2="160"/><line x1="200" y1="160" x2="200" y2="92"/><line x1="200" y1="160" x2="158" y2="190"/></g>
<g font-family="Inter,sans-serif" font-size="16" fill="currentColor" font-weight="600"><text x="410" y="165">x</text><text x="195" y="24">y</text><text x="95" y="235">z</text><text x="262" y="182" fill="#ff5a36">î</text><text x="208" y="100" fill="#ff5a36">ĵ</text><text x="140" y="180" fill="#ff5a36">k̂</text></g>
<text x="330" y="80" font-family="Inter,sans-serif" font-size="14" fill="currentColor" opacity=".8">each has length 1</text></svg>`,
cap:'The three unit vectors point along the axes. Every vector is a mix of them.',
hist:R`The letters \(\hat\imath, \hat\jmath, \hat k\) come from <b>William Rowan Hamilton</b> (1805–1865), who invented quaternions in <b>1843</b>. Legend says he carved the key formula into a bridge in Dublin when the idea struck him.`,
worked:[
 {q:R`Find the magnitude of \(\vec A = 2\hat\imath + 3\hat\jmath - 6\hat k\).`,s:[R`\(A = \sqrt{2^2 + 3^2 + (-6)^2} = \sqrt{49} = 7\).`]},
 {q:R`Add \(\vec A\) above to \(\vec B = \hat\imath - \hat\jmath + 2\hat k\).`,s:[R`Collect terms: \((2+1)\hat\imath + (3-1)\hat\jmath + (-6+2)\hat k\).`,R`\(\vec A + \vec B = 3\hat\imath + 2\hat\jmath - 4\hat k\).`]}],
short:[
 {q:'What is the magnitude of any unit vector, and what are its units?',a:'Exactly 1, with no units. Units belong to the components.'},
 {q:'How do you find a unit vector pointing in the same direction as a vector A?',a:'Divide the vector by its own magnitude: Â = A / |A|.'}],
mcq:[
 {q:'The magnitude of 3î + 4ĵ is…',o:['5','7','12','25'],a:0,s:'√(3² + 4²) = √25 = 5.'},
 {q:'The unit vector in the direction of 6î + 8ĵ is…',o:['0.6î + 0.8ĵ','6î + 8ĵ','î + ĵ','0.8î + 0.6ĵ'],a:0,s:'The magnitude is 10, so divide each component by 10.'},
 {q:'|î| equals…',o:['0','1','√2','it depends on the units'],a:1,s:'Every unit vector has magnitude exactly 1.'}]},

/* 1.9 */
{title:'Dot and cross products',
notes:R`<p>There are two useful ways to multiply two vectors.</p>
<p>The <b>dot product</b> (scalar product) gives a <b>number</b>. It measures how much two vectors point the same way. If they are perpendicular, it is zero. We will use it for <b>work</b> in Chapter 6.</p>
<p>The <b>cross product</b> (vector product) gives a <b>new vector</b>, perpendicular to both. Its size is largest when the two vectors are perpendicular and zero when they are parallel. Its direction comes from the <b>right-hand rule</b>: point your fingers along \(\vec A\), curl them toward \(\vec B\), and your thumb points along \(\vec A\times\vec B\). We will use it for <b>torque</b> in Chapter 10.</p>
<div class="note">Order matters for the cross product: \(\vec B\times\vec A = -\,\vec A\times\vec B\). For the dot product it does not: \(\vec A\cdot\vec B = \vec B\cdot\vec A\).</div>`,
keys:[{t:'Dot product',f:R`\vec A\cdot\vec B = AB\cos\phi = A_xB_x + A_yB_y + A_zB_z`},{t:'Cross product (size)',f:R`|\vec A\times\vec B| = AB\sin\phi`},{t:'Cross product (components)',f:R`\vec A\times\vec B = (A_yB_z - A_zB_y)\hat\imath + (A_zB_x - A_xB_z)\hat\jmath + (A_xB_y - A_yB_x)\hat k`}],
deriv:[
 {h:'Dot product from components',s:[R`Unit vectors are perpendicular to each other and have length 1, so \(\hat\imath\cdot\hat\imath = \hat\jmath\cdot\hat\jmath = \hat k\cdot\hat k = 1\) and \(\hat\imath\cdot\hat\jmath = \hat\jmath\cdot\hat k = \hat k\cdot\hat\imath = 0\).`,R`Expand \((A_x\hat\imath + A_y\hat\jmath + A_z\hat k)\cdot(B_x\hat\imath + B_y\hat\jmath + B_z\hat k)\). That gives nine terms.`,R`The six mixed terms are zero. Only the matching pairs survive: \[\vec A\cdot\vec B = A_xB_x + A_yB_y + A_zB_z\]`]},
 {h:'Cross product from components',s:[R`Any vector crossed with itself is zero, so \(\hat\imath\times\hat\imath = \hat\jmath\times\hat\jmath = \hat k\times\hat k = 0\).`,R`Going round the cycle \(\hat\imath\to\hat\jmath\to\hat k\to\hat\imath\) gives +: \(\hat\imath\times\hat\jmath = \hat k\), \(\hat\jmath\times\hat k = \hat\imath\), \(\hat k\times\hat\imath = \hat\jmath\). Going backwards gives −.`,R`Expand the product term by term and group by unit vector to get the component formula in the box above.`]}],
fig:R`<svg viewBox="0 0 520 230" role="img" aria-label="Vector A and vector B in a plane, with A cross B pointing straight up out of the plane">
<rect width="520" height="230" rx="16" fill="var(--soft)"/>
<defs><marker id="ah2a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2448d8"/></marker><marker id="ah2b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0f9d8a"/></marker><marker id="ah2c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff5a36"/></marker></defs>
<path d="M120 170 L330 170 L410 120 L200 120 Z" fill="#2448d8" opacity=".12"/>
<g stroke-width="5"><line x1="200" y1="160" x2="320" y2="160" stroke="#2448d8" marker-end="url(#ah2a)"/><line x1="200" y1="160" x2="270" y2="125" stroke="#0f9d8a" marker-end="url(#ah2b)"/><line x1="200" y1="160" x2="200" y2="40" stroke="#ff5a36" marker-end="url(#ah2c)"/></g>
<path d="M245 160 A45 45 0 0 0 238 141" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="16" font-weight="600"><text x="325" y="176" fill="#2448d8">A</text><text x="276" y="122" fill="#0f9d8a">B</text><text x="210" y="50" fill="#ff5a36">A × B</text><text x="252" y="152" fill="currentColor" font-size="14">φ</text></g>
<text x="300" y="60" font-family="Inter,sans-serif" font-size="14" fill="currentColor" opacity=".8">right hand: fingers A → B, thumb up</text></svg>`,
cap:'A × B is perpendicular to the plane that holds A and B.',
hist:R`Modern vector notation, with the dot and the cross, was created independently by <b>Josiah Willard Gibbs</b> (1839–1903) in the USA and <b>Oliver Heaviside</b> (1850–1925) in England during the <b>1880s</b>.`,
worked:[{q:R`For \(\vec A = 2\hat\imath + 3\hat\jmath\) and \(\vec B = 4\hat\imath - \hat\jmath\), find \(\vec A\cdot\vec B\), the angle between them, and \(\vec A\times\vec B\).`,s:[R`Dot: \(\vec A\cdot\vec B = (2)(4) + (3)(-1) = 8 - 3 = 5\).`,R`Magnitudes: \(A = \sqrt{13}\), \(B = \sqrt{17}\). So \(\cos\phi = \dfrac{5}{\sqrt{13}\sqrt{17}} = 0.336\) and \(\phi = 70.4^\circ\).`,R`Cross: only the \(\hat k\) part survives (no z-components): \((A_xB_y - A_yB_x)\hat k = (2\cdot(-1) - 3\cdot4)\hat k = -14\hat k\).`]}],
short:[
 {q:'What is the dot product of two perpendicular vectors?',a:'Zero, because cos 90° = 0.'},
 {q:'What is A × A for any vector A?',a:'Zero, because the angle between a vector and itself is 0° and sin 0° = 0.'}],
mcq:[
 {q:'If A and B are perpendicular, A · B equals…',o:['AB','0','−AB','1'],a:1,s:'A · B = AB cos 90° = 0.'},
 {q:'î × ĵ equals…',o:['k̂','−k̂','0','1'],a:0,s:'Following the cycle î → ĵ → k̂ gives +k̂.'},
 {q:'(î + ĵ) · (î − ĵ) equals…',o:['0','1','2','−1'],a:0,s:'(1)(1) + (1)(−1) = 0. The two vectors are perpendicular.'},
 {q:'|A × B| is largest when the angle between A and B is…',o:['0°','45°','90°','180°'],a:2,s:'|A × B| = AB sin φ, and sin φ is largest (1) at 90°.'}]}
]};
})();
