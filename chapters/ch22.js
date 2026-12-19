/* Physicstos · Chapter 22 · Gauss's Law. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[22]={
intro:R`Adding up the fields of many tiny charges is often hard work. Gauss's law offers a shortcut: instead of building the field piece by piece, count how much field "flows" out through a closed surface. When the charge is arranged symmetrically, the answer drops out in a few lines.`,
topics:[

{title:"Electric flux",
notes:R`<p>Imagine the electric field as something flowing, like water through a net. The <b>electric flux</b> \(\Phi_E\) through a surface measures how much field passes through it.</p>
<ul><li>Through a flat area \(A\) in a uniform field, at angle \(\phi\) between the field and the surface's <b>normal</b> (the direction straight out of the surface): \(\Phi_E = EA\cos\phi\).</li><li>Field straight through the surface (\(\phi = 0\)): maximum flux \(EA\). Field skimming along it (\(\phi = 90°\)): zero flux.</li><li>For a <b>closed</b> surface, the normal points <b>outwards</b>: field leaving counts as positive flux, field entering as negative.</li></ul>
<p>In field-line language, flux is proportional to the <b>number of field lines</b> crossing the surface.</p>`,
keys:[{t:"Flux through a flat surface (uniform field)",f:R`\Phi_E = \vec E\cdot\vec A = EA\cos\phi`},{t:"General flux",f:R`\Phi_E = \int \vec E\cdot d\vec A`}],
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="Uniform field lines passing through a flat surface. The surface's normal makes an angle phi with the field; tilting the surface lets fewer lines through">
<rect width="520" height="220" rx="16" fill="var(--soft)"/>
${[40,70,100,130,160,190].map(y=>`<line x1="20" y1="${y}" x2="500" y2="${y}" stroke="#7b2ff2" stroke-width="2" opacity=".55"/><path d="M490 ${y-5} L500 ${y} L490 ${y+5}" fill="none" stroke="#7b2ff2" stroke-width="2"/>`).join('')}
<path d="M200 50 L260 30 L260 170 L200 190 Z" fill="#2448d8" opacity=".35" stroke="#2448d8" stroke-width="3"/>
<g stroke="#ff5a36" stroke-width="3" fill="#ff5a36"><line x1="230" y1="110" x2="300" y2="86"/><path d="M292 80 L304 85 L296 94z"/></g>
<path d="M270 110 A40 40 0 0 0 266 98" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="306" y="80" fill="#ff5a36">normal (area vector A)</text><text x="276" y="118" fill="currentColor">φ</text><text x="430" y="212" fill="#7b2ff2">E</text><text x="150" y="212" fill="#2448d8">surface, area A</text></g></svg>`,
cap:"Flux depends on how squarely the surface faces the field: Φ = EA cos φ.",
hist:R`The flux idea comes from fluid flow. <b>Carl Friedrich Gauss</b> (1777–1855) used it in his work on gravitation and magnetism in <b>1813</b> and <b>1839</b>, and <b>Michael Faraday</b> thought of flux as the number of "lines of force" through a surface.`,
worked:[{q:"A flat disk of radius 0.10 m sits in a uniform 2.0 × 10³ N/C field. Its normal makes 30° with the field. Find the flux.",s:[R`\(A = \pi r^2 = \pi(0.10)^2 = 0.0314\ \text{m}^2\).`,R`\(\Phi_E = EA\cos\phi = (2.0\times10^3)(0.0314)\cos30° = 54\ \text{N\,m}^2/\text{C}\).`]},
{q:"A cube of side L sits in a uniform field E pointing along +x. What is the total flux through the cube?",s:[R`Right face: \(+EL^2\) (field leaves). Left face: \(-EL^2\) (field enters). Other four faces: 0 (field runs along them).`,R`Total: zero. As much field goes in as comes out, because there is no charge inside.`]}],
short:[{q:"When is the flux through a flat surface zero even though the field is not?",a:"When the field lies along the surface (φ = 90°), so no field lines pass through it."},{q:"For a closed surface, what sign does flux have where field lines leave?",a:"Positive, because the normal points outwards."}],
mcq:[{q:"Flux through area A at φ = 60° in field E is…",o:["EA","EA/2","EA√3/2","0"],a:1,s:"cos 60° = ½."},{q:"The unit of electric flux is…",o:["N/C","N·m²/C","C/m²","V"],a:1,s:"E × A."},{q:"Total flux of a uniform field through a closed box with no charge inside is…",o:["EA","2EA","zero","negative"],a:2,s:"In = out."}]},

{title:"Calculating flux",
notes:R`<p>For a curved surface, or a field that changes from place to place, break the surface into tiny patches \(dA\), find the flux through each, and add them up:</p>
\[\Phi_E = \oint \vec E\cdot d\vec A\]
<p>The circle on the integral sign means a <b>closed</b> surface. The key example is a point charge at the centre of a sphere. The answer turns out not to depend on the size of the sphere at all.</p>`,
keys:[{t:"Point charge enclosed by any sphere",f:R`\Phi_E = \frac{q}{\epsilon_0}`}],
deriv:[{h:"Deriving the flux of a point charge through a sphere",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="A point charge at the centre of a sphere of radius r. Field lines go straight out, perpendicular to the sphere everywhere, with the same strength at every point of the sphere">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<circle cx="200" cy="120" r="90" fill="#2448d8" fill-opacity=".1" stroke="#2448d8" stroke-width="3"/>
${Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,c=Math.cos(a),s=Math.sin(a);return `<line x1="${200+14*c}" y1="${120+14*s}" x2="${200+112*c}" y2="${120+112*s}" stroke="#ff5a36" stroke-width="2"/>`}).join('')}
<circle cx="200" cy="120" r="12" fill="#ff5a36"/><text x="200" y="126" font-size="16" font-weight="700" fill="#fff" text-anchor="middle" font-family="Inter,sans-serif">q</text>
<rect x="282" y="84" width="16" height="22" fill="#0f9d8a" opacity=".8" transform="rotate(-10 290 95)"/>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="310" y="90" fill="#0f9d8a">patch dA: E ⟂ surface</text><text x="210" y="168" fill="currentColor">r</text><text x="330" y="190" fill="#2448d8">area 4πr²</text></g>
<line x1="200" y1="120" x2="263" y2="184" stroke="currentColor" stroke-width="2"/></svg>`,
cap:"Everywhere on the sphere the field points straight out and has the same size.",
given:[R`Field of a point charge: \(E = \dfrac{1}{4\pi\epsilon_0}\dfrac{q}{r^2}\), pointing radially outward.`,R`Surface area of a sphere: \(4\pi r^2\).`],
s:[R`<b>Angle between E and each patch's normal.</b> Both point radially outward, so \(\phi = 0\) and \(\vec E\cdot d\vec A = E\,dA\).`,R`<b>Same E everywhere on the sphere.</b> Every point is distance \(r\) from the charge, so \(E\) can come out of the integral:\[\Phi_E = \oint E\,dA = E\oint dA = E\,(4\pi r^2)\]`,R`<b>Put in E.</b>\[\Phi_E = \frac{1}{4\pi\epsilon_0}\frac{q}{r^2}\cdot4\pi r^2\]`,R`<b>Cancel.</b> Both \(4\pi\) and \(r^2\) cancel:\[\Phi_E = \frac{q}{\epsilon_0}\]`],
result:R`\Phi_E = \frac{q}{\epsilon_0}`,rnote:"The radius dropped out. A bigger sphere has more area but a weaker field, and the two effects cancel exactly because the field falls as 1/r²."}],
hist:R`<b>Joseph-Louis Lagrange</b> worked on this surface-integral idea for gravity in <b>1773</b>. The general flux theorem is also linked to <b>Mikhail Ostrogradsky</b>, who proved it in <b>1826</b>.`,
worked:[{q:"A 3.0 μC charge sits at the centre of a sphere of radius 0.50 m. Find the flux through the sphere. What if the radius is doubled?",s:[R`\(\Phi_E = \dfrac{q}{\epsilon_0} = \dfrac{3.0\times10^{-6}}{8.854\times10^{-12}} = 3.4\times10^5\ \text{N\,m}^2/\text{C}\).`,R`Doubling the radius changes nothing: the flux is still \(3.4\times10^5\ \text{N\,m}^2/\text{C}\).`]},
{q:"The same charge is at the centre of a cube. What is the flux through one face?",s:[R`Total flux is still \(q/\epsilon_0\) (any closed surface works).`,R`By symmetry each of the 6 faces gets one sixth: \(\Phi = \dfrac{3.4\times10^5}{6} = 5.6\times10^4\ \text{N\,m}^2/\text{C}\).`]}],
short:[{q:"Why doesn't the flux of a point charge depend on the sphere's radius?",a:"The area grows as r² while the field weakens as 1/r², so their product stays the same."},{q:"What does the circle on ∮ mean?",a:"The integral is over a closed surface."}],
mcq:[{q:"Flux of q through a sphere of radius 2R, compared with radius R, is…",o:["¼","½","the same","4×"],a:2,s:"q/ε₀ regardless of size."},{q:"Flux of a 1 nC charge through a surrounding sphere is about…",o:["8.85 N·m²/C","113 N·m²/C","9 × 10⁹ N·m²/C","1 N·m²/C"],a:1,s:"10⁻⁹ / 8.854 × 10⁻¹² ≈ 113."},{q:"A charge q is at the centre of a cube. Flux through one face:",o:["q/ε₀","q/6ε₀","6q/ε₀","0"],a:1,s:"Shared equally by 6 faces."}]},

{title:"Gauss's law",
notes:R`<p><b>Gauss's law</b>: the total electric flux out of <b>any</b> closed surface equals the total charge <b>enclosed</b> by that surface, divided by \(\epsilon_0\):</p>
\[\oint \vec E\cdot d\vec A = \frac{Q_{\text{encl}}}{\epsilon_0}\]
<ul><li>The closed surface (called a <b>Gaussian surface</b>) is imaginary; you choose it.</li><li>Only charge <b>inside</b> counts. Charges outside send in as much flux as they send out: zero net.</li><li>The \(\vec E\) in the integral is the <b>total</b> field (from charges inside and outside), even though only inside charges affect the total flux.</li><li>Gauss's law is exactly equivalent to Coulomb's law, and it is one of <b>Maxwell's four equations</b>.</li></ul>`,
keys:[{t:"Gauss's law",f:R`\oint \vec E\cdot d\vec A = \frac{Q_{\text{encl}}}{\epsilon_0}`}],
deriv:[{h:"Why Gauss's law works for any surface",
fig:R`<svg viewBox="0 0 520 240" role="img" aria-label="A point charge inside an irregular closed surface, with a small sphere around it. Every field line that crosses the small sphere also crosses the irregular surface. A charge outside the surface has lines entering and leaving">
<rect width="520" height="240" rx="14" fill="var(--soft)"/>
<path d="M60 120 C 50 40, 200 20, 250 70 C 300 110, 320 200, 200 210 C 110 220, 70 190, 60 120 Z" fill="#2448d8" fill-opacity=".12" stroke="#2448d8" stroke-width="3"/>
<circle cx="160" cy="120" r="34" fill="none" stroke="#0f9d8a" stroke-width="2.5" stroke-dasharray="5 4"/>
${Array.from({length:10},(_,i)=>{const a=i*Math.PI/5,c=Math.cos(a),s=Math.sin(a);return `<line x1="${160+10*c}" y1="${120+10*s}" x2="${160+130*c}" y2="${120+130*s}" stroke="#ff5a36" stroke-width="1.8"/>`}).join('')}
<circle cx="160" cy="120" r="9" fill="#ff5a36"/>
<circle cx="420" cy="120" r="9" fill="#ff5a36"/>
<path d="M340 30 L340 210" stroke="#7b2ff2" stroke-width="3"/>
${[-60,-30,0,30,60].map(d=>`<line x1="410" y1="${120+d*.15}" x2="300" y2="${120+d*1.3}" stroke="#ff5a36" stroke-width="1.6"/>`).join('')}
<g font-family="Inter,sans-serif" font-size="13" font-weight="700"><text x="196" y="90" fill="#0f9d8a">small sphere</text><text x="70" y="228" fill="#2448d8">any closed surface</text><text x="350" y="30" fill="#7b2ff2">surface edge</text><text x="300" y="228" fill="currentColor">outside charge: lines in = lines out</text></g></svg>`,
cap:"Every line from the inside charge crosses the outer surface (net) exactly once. Lines from an outside charge enter and leave, adding nothing.",
given:[R`For a sphere around a point charge, \(\Phi_E = q/\epsilon_0\) (previous topic).`,R`Flux counts field lines (net outward).`,R`Fields of separate charges add (superposition).`],
s:[R`<b>Charge inside an odd-shaped surface.</b> Draw a small sphere around the charge, inside the odd surface. All lines leaving the charge pass through the small sphere: flux \(q/\epsilon_0\).`,R`<b>Follow the lines out.</b> Field lines don't start or end in empty space, so every line through the small sphere also leaves the odd surface. Where a line wiggles back in and out again, the extra crossings cancel (one in, one out). Net flux: also \(q/\epsilon_0\).`,R`<b>Charge outside.</b> Every line from an outside charge that enters the surface must also leave it. Net contribution: zero.`,R`<b>Many charges.</b> Flux adds charge by charge (superposition). Only inside charges contribute:\[\oint \vec E\cdot d\vec A = \frac{q_1 + q_2 + \cdots}{\epsilon_0} = \frac{Q_{\text{encl}}}{\epsilon_0}\]`],
result:R`\oint \vec E\cdot d\vec A = \frac{Q_{\text{encl}}}{\epsilon_0}`,rnote:"The argument rests on two facts: field lines only begin and end on charges, and the field falls off as 1/r²."}],
anim:"gauss",
hist:R`<b>Carl Friedrich Gauss</b> formulated the law in <b>1835</b> (published <b>1867</b>, after his death). <b>James Clerk Maxwell</b> made it one of his four equations of electromagnetism in <b>1865</b>.`,
worked:[{q:"A closed surface encloses +5.0 nC and −2.0 nC, with +7.0 nC just outside. Find the net flux.",s:[R`Only inside charges count: \(Q_{\text{encl}} = 5.0 - 2.0 = 3.0\ \text{nC}\).`,R`\(\Phi_E = \dfrac{3.0\times10^{-9}}{8.854\times10^{-12}} = 339\ \text{N\,m}^2/\text{C}\).`]}],
short:[{q:"If the net flux through a closed surface is zero, must the field be zero everywhere on it?",a:"No. It only means the net enclosed charge is zero; field can enter in one place and leave in another."},{q:"Does a charge outside a Gaussian surface affect the field on the surface?",a:"Yes, it changes E, but its net flux through the closed surface is zero."}],
mcq:[{q:"A Gaussian surface encloses no charge. The net flux is…",o:["positive","negative","zero","infinite"],a:2,s:"Q_encl = 0."},{q:"Gauss's law is one of…",o:["Newton's laws","Kepler's laws","Maxwell's equations","Kirchhoff's rules"],a:2,s:"It is Maxwell's first equation."},{q:"A surface encloses +2q and −3q. Net flux:",o:["5q/ε₀","q/ε₀","−q/ε₀","0"],a:2,s:"(2q − 3q)/ε₀."}]},

{title:"Using Gauss's law",
notes:R`<p>Gauss's law always holds, but it only gives the field easily when the charge has strong <b>symmetry</b>. The recipe:</p>
<ol><li>Spot the symmetry (spherical, cylindrical or flat) and decide which way \(\vec E\) must point.</li><li>Choose a Gaussian surface that matches it, so that on each part \(E\) is either constant and perpendicular to the surface, or parallel to it (zero flux).</li><li>Work out \(\oint\vec E\cdot d\vec A\) (usually \(E\) × area) and the enclosed charge.</li><li>Set them equal and solve for \(E\).</li></ol>
<div class="scroll"><table><tr><th>Charge</th><th>Gaussian surface</th><th>Field</th></tr>
<tr><td>Point / outside a sphere</td><td>sphere</td><td>\(\dfrac{Q}{4\pi\epsilon_0r^2}\)</td></tr>
<tr><td>Inside a uniform solid sphere</td><td>sphere</td><td>\(\dfrac{Qr}{4\pi\epsilon_0R^3}\)</td></tr>
<tr><td>Long line (λ per metre)</td><td>cylinder</td><td>\(\dfrac{\lambda}{2\pi\epsilon_0r}\)</td></tr>
<tr><td>Large flat sheet (σ per m²)</td><td>pillbox</td><td>\(\dfrac{\sigma}{2\epsilon_0}\)</td></tr>
<tr><td>Between two opposite sheets</td><td>pillbox</td><td>\(\dfrac{\sigma}{\epsilon_0}\)</td></tr></table></div>`,
keys:[{t:"Infinite line of charge",f:R`E = \frac{\lambda}{2\pi\epsilon_0r}`},{t:"Infinite sheet of charge",f:R`E = \frac{\sigma}{2\epsilon_0}`},{t:"Uniform solid sphere (radius R)",f:R`E = \frac{Qr}{4\pi\epsilon_0R^3}\ (r < R), \qquad E = \frac{Q}{4\pi\epsilon_0r^2}\ (r \ge R)`}],
deriv:[{h:"Field of a long line of charge",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A long charged wire through the centre of a cylindrical Gaussian surface of radius r and length l. Field points radially outward through the curved side; no flux through the flat ends">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<line x1="20" y1="110" x2="500" y2="110" stroke="#ff5a36" stroke-width="5"/>
<ellipse cx="160" cy="110" rx="18" ry="60" fill="#2448d8" fill-opacity=".1" stroke="#2448d8" stroke-width="2.5"/>
<ellipse cx="360" cy="110" rx="18" ry="60" fill="#2448d8" fill-opacity=".15" stroke="#2448d8" stroke-width="2.5"/>
<line x1="160" y1="50" x2="360" y2="50" stroke="#2448d8" stroke-width="2.5"/><line x1="160" y1="170" x2="360" y2="170" stroke="#2448d8" stroke-width="2.5"/>
${[200,260,320].map(x=>`<g stroke="#7b2ff2" stroke-width="2.5" fill="#7b2ff2"><line x1="${x}" y1="104" x2="${x}" y2="30"/><path d="M${x-5} 36 L${x} 26 L${x+5} 36z"/><line x1="${x}" y1="116" x2="${x}" y2="190"/><path d="M${x-5} 184 L${x} 194 L${x+5} 184z"/></g>`).join('')}
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="400" y="100" fill="#ff5a36">λ (C/m)</text><text x="166" y="86" fill="currentColor">r</text><text x="244" y="212" fill="currentColor">length l</text><text x="370" y="40" fill="#7b2ff2">E outward</text></g><line x1="160" y1="110" x2="160" y2="52" stroke="currentColor" stroke-width="2"/></svg>`,
cap:"A cylinder around the wire: the field crosses the curved side at right angles and skims past the ends.",
given:[R`A very long straight wire with charge \(\lambda\) per metre.`,R`By symmetry \(\vec E\) points straight away from the wire and has the same size at the same distance \(r\).`],
s:[R`<b>Choose the surface.</b> A cylinder of radius \(r\) and length \(l\), centred on the wire.`,R`<b>Flux through the ends.</b> \(\vec E\) runs along the end faces, so their flux is zero.`,R`<b>Flux through the curved side.</b> \(\vec E\) is perpendicular to it and constant, so \(\Phi = E\times(\text{area}) = E(2\pi rl)\).`,R`<b>Enclosed charge.</b> The cylinder holds length \(l\) of wire: \(Q_{\text{encl}} = \lambda l\).`,R`<b>Apply Gauss's law.</b>\[E(2\pi rl) = \frac{\lambda l}{\epsilon_0} \;\Rightarrow\; E = \frac{\lambda}{2\pi\epsilon_0r}\]`],
result:R`E = \frac{\lambda}{2\pi\epsilon_0 r}`,rnote:"A line's field falls as 1/r, more slowly than a point charge's 1/r²."},
{h:"Field of a large flat sheet of charge",
fig:R`<svg viewBox="0 0 520 210" role="img" aria-label="A flat charged sheet seen edge-on, with a small cylindrical pillbox passing through it. The field points away from the sheet on both sides and passes through both flat ends of the pillbox">
<rect width="520" height="210" rx="14" fill="var(--soft)"/>
<line x1="260" y1="20" x2="260" y2="190" stroke="#ff5a36" stroke-width="6"/>
<rect x="200" y="75" width="120" height="60" fill="#2448d8" fill-opacity=".15" stroke="#2448d8" stroke-width="2.5"/>
<g stroke="#7b2ff2" stroke-width="3" fill="#7b2ff2"><line x1="320" y1="105" x2="400" y2="105"/><path d="M394 99 L404 105 L394 111z"/><line x1="200" y1="105" x2="120" y2="105"/><path d="M126 99 L116 105 L126 111z"/></g>
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="270" y="34" fill="#ff5a36">sheet, σ (C/m²)</text><text x="330" y="96" fill="#7b2ff2">E</text><text x="160" y="96" fill="#7b2ff2">E</text><text x="206" y="155" fill="#2448d8">end area A on each side</text></g></svg>`,
cap:"The pillbox's two flat ends catch the field on both sides of the sheet; its curved side catches none.",
given:[R`A very large flat sheet with charge \(\sigma\) per square metre.`,R`By symmetry \(\vec E\) points straight away from the sheet on both sides, with the same size at equal distances.`],
s:[R`<b>Choose a pillbox</b>: a short cylinder through the sheet, with flat ends of area \(A\).`,R`<b>Flux.</b> Through each end: \(EA\) (field leaves both ends). Through the curved side: 0. Total: \(2EA\).`,R`<b>Enclosed charge.</b> The pillbox cuts an area \(A\) of the sheet: \(Q_{\text{encl}} = \sigma A\).`,R`<b>Apply Gauss's law.</b>\[2EA = \frac{\sigma A}{\epsilon_0} \;\Rightarrow\; E = \frac{\sigma}{2\epsilon_0}\]`],
result:R`E = \frac{\sigma}{2\epsilon_0}`,rnote:"Distance does not appear: the field of a huge sheet is uniform. Two opposite sheets (a capacitor) give σ/ε₀ between them and zero outside."}],
hist:R`<b>Siméon Denis Poisson</b> (1781–1840) and <b>Pierre-Simon Laplace</b> applied flux methods to electricity in the early <b>1810s</b>, and Gauss's elegant symmetry arguments became standard in physics teaching in the <b>1900s</b>.`,
worked:[{q:"A long wire carries 5.0 nC/m. Find E 0.20 m from it.",s:[R`\(E = \dfrac{\lambda}{2\pi\epsilon_0r} = \dfrac{5.0\times10^{-9}}{2\pi(8.854\times10^{-12})(0.20)} = 449\ \text{N/C}\).`]},
{q:"A solid insulating sphere of radius 0.10 m carries 5.0 nC spread uniformly. Find E at r = 0.05 m and at the surface.",s:[R`Inside: \(E = \dfrac{kQr}{R^3} = \dfrac{(8.988\times10^9)(5.0\times10^{-9})(0.05)}{(0.10)^3} = 2.2\times10^3\ \text{N/C}\).`,R`Surface: \(E = \dfrac{kQ}{R^2} = 4.5\times10^3\ \text{N/C}\), twice as much.`]},
{q:"Two large parallel plates carry ±2.0 μC/m². Find the field between them.",s:[R`\(E = \dfrac{\sigma}{\epsilon_0} = \dfrac{2.0\times10^{-6}}{8.854\times10^{-12}} = 2.3\times10^5\ \text{N/C}\), uniform between the plates.`]}],
short:[{q:"Why can't Gauss's law easily give the field of a short charged rod?",a:"There is not enough symmetry; no surface keeps E constant and perpendicular, so E can't be pulled out of the integral."},{q:"Why is the field of a large charged sheet independent of distance?",a:"Moving away, each piece's field weakens, but more of the sheet lies at useful angles; for an infinite sheet these exactly balance."},{q:"How does E vary inside a uniformly charged solid sphere?",a:"It grows linearly with r, from zero at the centre to its maximum at the surface."}],
mcq:[{q:"The field of a long line of charge varies as…",o:["1/r³","1/r²","1/r","constant"],a:2,s:"E = λ/2πε₀r."},{q:"The field of an infinite sheet is…",o:["σ/ε₀","σ/2ε₀","σ/4πε₀r²","zero"],a:1,s:"Derived with a pillbox."},{q:"At the centre of a uniformly charged solid sphere, E = …",o:["0","maximum","kQ/R²","infinite"],a:0,s:"No charge enclosed."}]},

{title:"Charges on conductors",
notes:R`<p>In a conductor in <b>electrostatic equilibrium</b> (no charges moving), Gauss's law leads to some striking facts:</p>
<ul><li>The field <b>inside</b> the conductor's material is <b>zero</b>. If it weren't, free charges would move.</li><li>Any excess charge lives entirely on the <b>outer surface</b>.</li><li>Just outside the surface, \(\vec E\) is <b>perpendicular</b> to the surface, with size \(E = \sigma/\epsilon_0\).</li><li>A hollow conductor shields its inside from outside fields: a <b>Faraday cage</b>. This is why you are safe in a car struck by lightning, and why phones lose signal in metal lifts.</li><li>Charge crowds at <b>sharp points</b>, where the field gets strong enough to ionise the air; that is how lightning rods work.</li></ul>`,
keys:[{t:"Field just outside a conductor",f:R`E = \frac{\sigma}{\epsilon_0}, \quad \text{perpendicular to the surface}`}],
deriv:[{h:"Why excess charge sits on the surface",
fig:R`<svg viewBox="0 0 520 220" role="img" aria-label="A charged conductor with a Gaussian surface drawn just inside its outer surface. Since E is zero everywhere inside the metal, the enclosed charge must be zero, so all excess charge is on the outer surface">
<rect width="520" height="220" rx="14" fill="var(--soft)"/>
<path d="M90 110 C 90 40, 260 30, 330 60 C 420 90, 430 180, 300 190 C 180 200, 90 180, 90 110 Z" fill="#9aa5c4" fill-opacity=".45" stroke="currentColor" stroke-width="3"/>
<path d="M110 110 C 110 55, 255 48, 322 75 C 400 100, 405 168, 296 174 C 186 182, 110 165, 110 110 Z" fill="none" stroke="#0f9d8a" stroke-width="2.5" stroke-dasharray="6 5"/>
${[[92,90],[120,48],[200,36],[280,42],[360,72],[420,130],[380,182],[300,192],[200,195],[110,170]].map(([x,y])=>`<text x="${x}" y="${y}" font-size="18" font-weight="700" fill="#ff5a36" font-family="Inter,sans-serif">+</text>`).join('')}
<g font-family="Inter,sans-serif" font-size="14" font-weight="700"><text x="190" y="118" fill="currentColor">E = 0 in the metal</text><text x="190" y="140" fill="#0f9d8a">Gaussian surface: Q_encl = 0</text><text x="300" y="22" fill="#ff5a36">excess charge: on the outside</text></g></svg>`,
cap:"A Gaussian surface just inside the metal has zero field on it, so it encloses zero charge.",
given:[R`In equilibrium, \(\vec E = 0\) everywhere inside the conducting material.`,R`Gauss's law.`],
s:[R`<b>Draw a Gaussian surface inside the metal</b>, just below the outer surface.`,R`<b>Flux through it.</b> \(\vec E = 0\) at every point of it, so \(\oint\vec E\cdot d\vec A = 0\).`,R`<b>Enclosed charge.</b> Gauss's law gives \(Q_{\text{encl}} = \epsilon_0 \times 0 = 0\).`,R`<b>Conclusion.</b> The surface can be as close to the outside as we like, so all excess charge must sit on the outer surface itself.`,R`<b>Field just outside.</b> A tiny pillbox poking through the surface: flux \(EA\) through the outer end only (zero inside the metal), enclosing \(\sigma A\). So \(EA = \sigma A/\epsilon_0\) and \(E = \sigma/\epsilon_0\).`],
result:R`E_{\text{inside}} = 0, \qquad E_{\text{surface}} = \frac{\sigma}{\epsilon_0}`,rnote:"This is the basis of electrostatic shielding."}],
hist:R`<b>Michael Faraday</b> sat inside a large metal-foil-covered room in <b>1836</b> while it was charged until sparks flew from it, and detected no field inside. <b>Benjamin Franklin</b> invented the lightning rod in <b>1752</b>.`,
worked:[{q:"Earth's surface has a fair-weather field of about 150 N/C pointing down. Find the surface charge density and Earth's total charge (R = 6.37 × 10⁶ m).",s:[R`\(\sigma = \epsilon_0E = (8.854\times10^{-12})(150) = 1.33\times10^{-9}\ \text{C/m}^2\), negative (the field points in).`,R`\(Q = \sigma(4\pi R^2) = (1.33\times10^{-9})(4\pi)(6.37\times10^6)^2 = 6.8\times10^5\ \text{C}\) (negative).`]}],
short:[{q:"Why is E zero inside a conductor in equilibrium?",a:"If it weren't, the free charges would feel a force and move, so it wouldn't be in equilibrium."},{q:"Why are you safe in a car during a lightning strike?",a:"The metal body acts as a Faraday cage: charge stays on the outside and the field inside stays near zero."},{q:"Why does a lightning rod have a sharp point?",a:"Charge concentrates at points, making a strong field there that can safely discharge into the air."}],
mcq:[{q:"Excess charge on a conductor in equilibrium resides…",o:["at the centre","spread through the volume","on the outer surface","only at points"],a:2,s:"Gauss's law with E = 0 inside."},{q:"The field just outside a conductor is…",o:["parallel to the surface","perpendicular to the surface","zero","σ/2ε₀"],a:1,s:"Perpendicular, σ/ε₀."},{q:"A Faraday cage works because…",o:["metal absorbs charge","E = 0 inside a closed conductor","it is grounded only","of magnetism"],a:1,s:"Shielding."}]}
]};
})();
