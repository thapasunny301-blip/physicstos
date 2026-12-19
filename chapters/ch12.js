/* Physicstos · Chapter 12 · Fluids. Original text written for Physicstos. */
(()=>{const R=String.raw;
window.PT_CH[12]={
intro:R`Fluids, meaning liquids and gases, flow and take the shape of their container. They float ships, lift planes, carry blood around your body and press on you right now with the weight of the whole atmosphere. This chapter covers fluids at rest and in motion.`,
topics:[

{title:"Density and pressure",
notes:R`<p><b>Density</b> is mass per volume: \(\rho = m/V\), in kg/m³. Water is about 1000 kg/m³; air about 1.2 kg/m³; gold 19 300 kg/m³.</p>
<p><b>Pressure</b> is force per area: \(p = F_\perp/A\), in pascals (Pa). A fluid pushes equally in all directions on any surface it touches.</p>
<p>In a fluid at rest, pressure grows with depth, because the fluid above has weight:</p>
\[p = p_0 + \rho gh\]
<p>At sea level, the atmosphere presses with \(p_0 \approx 1.013\times10^5\) Pa (1 atm). Every 10 m of water adds about 1 more atmosphere.</p>
<div class="note"><b>Pascal's principle:</b> pressure applied to an enclosed fluid is passed undiminished to every part of it. Hydraulic lifts use this: a small force on a small piston creates a large force on a large piston.</div>`,
keys:[{t:"Density and pressure",f:R`\rho = \frac{m}{V}, \qquad p = \frac{F_\perp}{A}`},{t:"Pressure at depth h",f:R`p = p_0 + \rho gh`},{t:"Hydraulic lift",f:R`\frac{F_1}{A_1} = \frac{F_2}{A_2}`}],
deriv:[{h:"Why pressure grows with depth",s:[R`Imagine a column of fluid of area \(A\) and height \(h\). Its weight is \(\rho Ahg\).`,R`For the column to stay at rest, the bottom must push up harder than the top pushes down by exactly that weight: \(pA - p_0A = \rho Ahg\).`,R`Divide by \(A\): \(p = p_0 + \rho gh\).`]}],
hist:R`<b>Blaise Pascal</b> (1623–1662) stated his principle in <b>1653</b>, and had his brother-in-law carry a barometer up the Puy de Dôme mountain in <b>1648</b>, showing air pressure falls with height. The SI unit of pressure honours him.`,
worked:[{q:"Find the total pressure 20 m under the sea (ρ = 1030 kg/m³).",s:[R`\(p = 1.013\times10^5 + (1030)(9.80)(20) = 1.013\times10^5 + 2.02\times10^5 = 3.0\times10^5\ \text{Pa}\), about 3 atm.`]},{q:"A hydraulic jack has pistons of area 0.0010 m² and 0.10 m². What force on the small piston lifts a 1500 kg car?",s:[R`\(F_1 = F_2\dfrac{A_1}{A_2} = (1500)(9.80)\dfrac{0.0010}{0.10} = 147\ \text{N}\).`]}],
short:[{q:"Why do your ears hurt at the bottom of a deep pool?",a:"The water pressure increases with depth (ρgh), pushing harder on your eardrums than the air inside your ear pushes back."},{q:"Does the pressure at the bottom of a lake depend on the lake's area?",a:"No, only on the depth (and the fluid's density): p = p₀ + ρgh."}],
mcq:[{q:"The extra pressure 10 m under fresh water is about…",o:["10 Pa","1000 Pa","1 × 10⁵ Pa","1 × 10⁷ Pa"],a:2,s:"ρgh = 1000 × 9.8 × 10 ≈ 9.8 × 10⁴ Pa, about 1 atm."},{q:"A 2 kg object of volume 0.001 m³ has density…",o:["2 kg/m³","200 kg/m³","2000 kg/m³","0.002 kg/m³"],a:2,s:"ρ = 2/0.001 = 2000 kg/m³."},{q:"A hydraulic lift multiplies force by the ratio of…",o:["piston heights","piston areas","fluid densities","pressures"],a:1,s:"Same pressure, so F₂/F₁ = A₂/A₁."}]},

{title:"Buoyancy and Archimedes principle",
notes:R`<p>Why does a steel ship float but a steel nail sink? Because a fluid pushes up on anything in it with a <b>buoyant force</b>.</p>
<div class="note"><b>Archimedes' principle:</b> the buoyant force on an object equals the <b>weight of the fluid it displaces</b>: \(B = \rho_{\text{fluid}}V_{\text{sub}}g\).</div>
<ul><li>If the object's average density is <b>less</b> than the fluid's, it floats, with just enough of it under the surface to displace its own weight.</li><li>If it is <b>greater</b>, it sinks.</li></ul>
<p>A ship's hull is mostly air, so its average density is less than water's. For a floating object, the fraction underwater equals \(\rho_{\text{object}}/\rho_{\text{fluid}}\). Ice (920 kg/m³) floats in seawater with about 90% below the surface: the "tip of the iceberg".</p>`,
keys:[{t:"Buoyant force",f:R`B = \rho_{\text{fluid}}\,V_{\text{sub}}\,g`},{t:"Fraction submerged when floating",f:R`\frac{V_{\text{sub}}}{V} = \frac{\rho_{\text{object}}}{\rho_{\text{fluid}}}`}],
deriv:[{h:"Why the buoyant force equals the displaced weight",s:[R`Picture a block of height \(h\) and top area \(A\) under water. The water pushes down on the top with \(p_{\text{top}}A\) and up on the bottom with \(p_{\text{bottom}}A\).`,R`The bottom is deeper by \(h\): \(p_{\text{bottom}} - p_{\text{top}} = \rho gh\).`,R`Net upward force: \(B = \rho ghA = \rho Vg\), the weight of water that would fill the block's volume.`]}],
anim:"buoyancy",
hist:R`Legend says <b>Archimedes</b> (c. 287–212 BC) discovered his principle in the bath while working out whether King Hiero's crown was pure gold, then ran through Syracuse shouting "Eureka!" ("I have found it!").`,
worked:[{q:"A 0.50 m³ wooden raft (ρ = 600 kg/m³) floats in fresh water. What fraction is submerged, and what extra mass can it carry before it sinks?",s:[R`Fraction submerged: \(600/1000 = 0.60\) (60%).`,R`Fully submerged, it displaces \(1000 \times 0.50 = 500\) kg of water. It weighs \(600 \times 0.50 = 300\) kg, so it can carry 200 kg more.`]}],
short:[{q:"Why does a steel ship float?",a:"Its hollow hull displaces a large volume of water. Its average density (steel plus air inside) is less than water, so the buoyant force can equal its weight."},{q:"Does an object feel a buoyant force in air?",a:"Yes, equal to the weight of air displaced. It is small for most objects, but large enough to lift balloons filled with helium or hot air."}],
mcq:[{q:"A fully submerged 0.002 m³ stone in water feels a buoyant force of about…",o:["2 N","20 N","200 N","0.2 N"],a:1,s:"B = 1000 × 0.002 × 9.8 ≈ 20 N."},{q:"An object of density 800 kg/m³ in water will…",o:["sink","float with 80% submerged","float with 20% submerged","hover"],a:1,s:"Fraction submerged = 800/1000 = 0.8."},{q:"The buoyant force depends on…",o:["the object's mass","the object's density","the displaced fluid's weight","the depth"],a:2,s:"Archimedes: B = weight of displaced fluid."}]},

{title:"Fluid flow and continuity",
notes:R`<p>For an <b>ideal fluid</b> (incompressible, no internal friction, smooth flow), what goes into a pipe must come out. If the pipe narrows, the fluid has to speed up:</p>
\[A_1v_1 = A_2v_2\]
<p>This is the <b>continuity equation</b>. The quantity \(Av\) is the <b>volume flow rate</b>, in m³/s.</p>
<div class="note">Put your thumb over the end of a garden hose: you make the opening smaller, so the water shoots out faster. Rivers flow faster through narrow gorges for the same reason.</div>`,
keys:[{t:"Continuity equation",f:R`A_1v_1 = A_2v_2, \qquad \frac{dV}{dt} = Av`}],
deriv:[{h:"Mass in equals mass out",s:[R`In time \(dt\), fluid entering section 1 sweeps a volume \(A_1v_1\,dt\); leaving section 2 it sweeps \(A_2v_2\,dt\).`,R`The fluid is incompressible and none collects in between, so the volumes are equal: \(A_1v_1\,dt = A_2v_2\,dt\).`,R`Cancel \(dt\): \(A_1v_1 = A_2v_2\).`]}],
hist:R`<b>Leonardo da Vinci</b> noticed around <b>1500</b> that a river flows faster where it is narrower. <b>Benedetto Castelli</b>, a student of Galileo, stated the law clearly in <b>1628</b>.`,
worked:[{q:"Water flows at 2.0 m/s in a pipe of radius 3.0 cm, which narrows to 1.0 cm. How fast does it flow in the narrow part?",s:[R`\(v_2 = v_1\dfrac{A_1}{A_2} = v_1\dfrac{r_1^2}{r_2^2} = 2.0 \times \dfrac{9}{1} = 18\ \text{m/s}\).`]}],
short:[{q:"Why does water speed up when you squeeze a hose?",a:"The flow rate Av stays the same, so a smaller area A forces a larger speed v."},{q:"Does continuity hold for a gas that is compressed?",a:"Not in this simple form. For compressible fluids, it is mass flow rate (ρAv) that stays constant."}],
mcq:[{q:"A pipe's area halves. The flow speed…",o:["halves","doubles","quadruples","stays the same"],a:1,s:"Av is constant."},{q:"Halving a pipe's radius makes the speed…",o:["2×","4×","½×","¼×"],a:1,s:"Area ∝ r², so the speed goes up by 4."},{q:"Volume flow rate is measured in…",o:["m/s","m²/s","m³/s","kg/s"],a:2,s:"Area × speed = m³/s."}]},

{title:"Bernoulli equation",
notes:R`<p>When a fluid speeds up, where does the extra kinetic energy come from? From a drop in <b>pressure</b>. <b>Bernoulli's equation</b> is energy conservation for a flowing fluid:</p>
\[p_1 + \rho gy_1 + \tfrac12\rho v_1^2 = p_2 + \rho gy_2 + \tfrac12\rho v_2^2\]
<div class="note">Where a fluid moves <b>faster</b>, its pressure is <b>lower</b>. This helps explain lift on aircraft wings, the curve of a spinning ball, and why a shower curtain gets sucked inward.</div>`,
keys:[{t:"Bernoulli equation",f:R`p + \rho gy + \tfrac12\rho v^2 = \text{constant along a streamline}`},{t:"Torricelli's law (hole in a tank, depth h)",f:R`v = \sqrt{2gh}`}],
deriv:[{h:"Work–energy for a slice of fluid",s:[R`A small volume \(dV\) of fluid moves from section 1 to section 2. The pressure behind it does work \(p_1\,dV\); the pressure ahead does work \(-p_2\,dV\).`,R`Net work: \((p_1 - p_2)\,dV\). This changes its kinetic energy \(\tfrac12\rho\,dV(v_2^2 - v_1^2)\) and gravitational energy \(\rho\,dV\,g(y_2 - y_1)\).`,R`Set them equal and divide by \(dV\): \(p_1 - p_2 = \tfrac12\rho(v_2^2 - v_1^2) + \rho g(y_2 - y_1)\).`,R`Rearrange to put each side's terms together: \(p_1 + \rho gy_1 + \tfrac12\rho v_1^2 = p_2 + \rho gy_2 + \tfrac12\rho v_2^2\).`]}],
hist:R`<b>Daniel Bernoulli</b> (1700–1782) published the idea in <i>Hydrodynamica</i> (<b>1738</b>). <b>Evangelista Torricelli</b> had found the speed of water leaving a tank, \(\sqrt{2gh}\), in <b>1643</b>.`,
worked:[{q:"Water flows through a horizontal pipe at 2.0 m/s with pressure 2.0 × 10⁵ Pa. In a narrower part it moves at 6.0 m/s. What is the pressure there?",s:[R`Same height: \(p_2 = p_1 + \tfrac12\rho(v_1^2 - v_2^2)\).`,R`\(p_2 = 2.0\times10^5 + \tfrac12(1000)(4 - 36) = 2.0\times10^5 - 16\,000 = 1.84\times10^5\ \text{Pa}\).`]},{q:"Water leaks from a hole 1.8 m below the surface of a big tank. How fast does it come out?",s:[R`\(v = \sqrt{2gh} = \sqrt{2(9.80)(1.8)} = 5.9\ \text{m/s}\), the same as if it fell 1.8 m.`]}],
short:[{q:"Where is the pressure lower: in the wide or the narrow part of a horizontal pipe?",a:"In the narrow part, where the fluid moves faster."},{q:"What principle is Bernoulli's equation based on?",a:"Conservation of energy (the work–energy theorem) for a moving fluid."}],
mcq:[{q:"In a horizontal pipe, where the fluid speeds up, the pressure…",o:["increases","decreases","stays the same","becomes zero"],a:1,s:"Higher v means lower p."},{q:"Water leaves a hole 5.0 m below the surface at about…",o:["5 m/s","10 m/s","49 m/s","98 m/s"],a:1,s:"√(2 × 9.8 × 5) ≈ 9.9 m/s."},{q:"Bernoulli's equation expresses conservation of…",o:["mass","momentum","energy","charge"],a:2,s:"It is the work–energy theorem for fluids."}]},

{title:"Viscosity and turbulence",
notes:R`<p>Real fluids have internal friction called <b>viscosity</b>. Honey is very viscous; water much less; air hardly at all. Viscosity makes fluid near a pipe wall move slower than fluid in the middle.</p>
<p>For smooth (<b>laminar</b>) flow in a pipe, the flow rate depends very strongly on the radius, as \(r^4\). This is <b>Poiseuille's law</b>. Halving the radius of an artery cuts blood flow by a factor of 16.</p>
<p>At high speeds, smooth flow breaks up into chaotic swirls: <b>turbulence</b>. Whether flow is laminar or turbulent depends on the <b>Reynolds number</b>; above about 2000 in a pipe, turbulence usually sets in.</p>`,
keys:[{t:"Poiseuille's law",f:R`\frac{dV}{dt} = \frac{\pi r^4}{8\eta}\frac{\Delta p}{L}`},{t:"Reynolds number",f:R`Re = \frac{\rho vD}{\eta}`}],
hist:R`The French physician <b>Jean Poiseuille</b> (1797–1869) studied blood flow through tubes in <b>1838</b>. <b>Osborne Reynolds</b> showed the switch from smooth to turbulent flow with dye in a glass pipe in <b>1883</b>.`,
worked:[{q:"Plaque narrows an artery's radius by 20%. If the pressure difference stays the same, by what factor does blood flow drop?",s:[R`Flow \(\propto r^4\): \((0.80)^4 = 0.41\).`,R`Blood flow falls to 41% of normal. To compensate, the heart must push harder, raising blood pressure.`]}],
short:[{q:"What is viscosity?",a:"Internal friction in a fluid that resists layers sliding past one another."},{q:"Why is turbulence a problem for aircraft and pipes?",a:"It increases drag and energy loss, and causes vibration and noise."}],
mcq:[{q:"Doubling a pipe's radius changes laminar flow rate by…",o:["2×","4×","8×","16×"],a:3,s:"Flow ∝ r⁴, so 2⁴ = 16."},{q:"Which fluid is most viscous?",o:["air","water","honey","helium"],a:2,s:"Honey flows slowly because of high viscosity."},{q:"Turbulence becomes likely when the Reynolds number is…",o:["very small","around 1","large","negative"],a:2,s:"High Re (above about 2000 in pipes) means turbulence."}]}
]};
})();
