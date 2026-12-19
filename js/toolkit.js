/* Physicstos Toolkit: reference tables (facts and standard values). */
window.PT_TOOLKIT = [
 {id:'base', title:'SI base units', cols:['Quantity','Unit','Symbol'], rows:[
  ['Length','metre','m'],['Mass','kilogram','kg'],['Time','second','s'],['Electric current','ampere','A'],
  ['Temperature','kelvin','K'],['Amount of substance','mole','mol'],['Luminous intensity','candela','cd']]},
 {id:'prefix', title:'Powers-of-ten prefixes', cols:['Prefix','Symbol','Factor'], rows:[
  ['tera','T','10¹²'],['giga','G','10⁹'],['mega','M','10⁶'],['kilo','k','10³'],['centi','c','10⁻²'],
  ['milli','m','10⁻³'],['micro','μ','10⁻⁶'],['nano','n','10⁻⁹'],['pico','p','10⁻¹²'],['femto','f','10⁻¹⁵']]},
 {id:'const', title:'Physical constants', cols:['Constant','Symbol','Value'], rows:[
  ['Speed of light in vacuum','c','2.99792458 × 10⁸ m/s (exact)'],
  ['Gravitational constant','G','6.674 × 10⁻¹¹ N·m²/kg²'],
  ['Free-fall acceleration (Earth)','g','9.80 m/s²'],
  ['Planck constant','h','6.62607015 × 10⁻³⁴ J·s (exact)'],
  ['Elementary charge','e','1.602176634 × 10⁻¹⁹ C (exact)'],
  ['Electron mass','mₑ','9.109 × 10⁻³¹ kg'],
  ['Proton mass','mₚ','1.673 × 10⁻²⁷ kg'],
  ['Avogadro number','N_A','6.02214076 × 10²³ /mol (exact)'],
  ['Boltzmann constant','k_B','1.380649 × 10⁻²³ J/K (exact)'],
  ['Gas constant','R','8.314 J/(mol·K)'],
  ['Permittivity of free space','ε₀','8.854 × 10⁻¹² C²/(N·m²)'],
  ['Permeability of free space','μ₀','1.257 × 10⁻⁶ T·m/A'],
  ['Coulomb constant','k = 1/4πε₀','8.988 × 10⁹ N·m²/C²']]},
 {id:'astro', title:'Earth, Sun and space', cols:['Quantity','Value'], rows:[
  ['Mass of Earth','5.97 × 10²⁴ kg'],['Radius of Earth','6.37 × 10⁶ m'],['Mass of the Sun','1.99 × 10³⁰ kg'],
  ['Radius of the Sun','6.96 × 10⁸ m'],['Mass of the Moon','7.35 × 10²² kg'],['Earth–Sun distance (1 AU)','1.496 × 10¹¹ m'],
  ['Earth–Moon distance','3.84 × 10⁸ m'],['One light-year','9.46 × 10¹⁵ m']]},
 {id:'conv', title:'Unit conversions', cols:['From','Equals'], rows:[
  ['1 inch','2.54 cm (exact)'],['1 foot','0.3048 m'],['1 mile','1.609 km'],['1 km/h','0.2778 m/s'],['1 mi/h','0.4470 m/s'],
  ['1 hour','3600 s'],['1 day','86 400 s'],['1 year','3.156 × 10⁷ s'],['1 pound (force)','4.448 N'],['1 kg (on Earth)','weighs 2.205 lb'],
  ['1 calorie','4.186 J'],['1 electron-volt','1.602 × 10⁻¹⁹ J'],['1 atmosphere','1.013 × 10⁵ Pa'],['1 horsepower','746 W'],['1 litre','10⁻³ m³']]},
 {id:'greek', title:'Greek letters in physics', cols:['Letter','Name','Often used for'], rows:[
  ['α','alpha','angular acceleration, alpha particle'],['β','beta','speed ratio v/c, beta decay'],['γ','gamma','Lorentz factor, gamma ray'],
  ['δ / Δ','delta','small change / change in'],['ε','epsilon','permittivity, strain'],['η','eta','efficiency, viscosity'],
  ['θ','theta','angle'],['κ','kappa','dielectric constant'],['λ','lambda','wavelength, decay constant'],['μ','mu','friction coefficient, micro'],
  ['ν','nu','frequency'],['π','pi','3.14159…'],['ρ','rho','density, resistivity'],['σ / Σ','sigma','charge density / sum'],
  ['τ','tau','torque, time constant'],['φ','phi','angle, phase, flux'],['ψ','psi','wave function'],['ω / Ω','omega','angular speed / ohm']]},
 {id:'math', title:'Math you will need', cols:['Idea','Rule'], rows:[
  ['Quadratic formula','For ax² + bx + c = 0: x = (−b ± √(b² − 4ac)) / 2a'],
  ['Pythagoras','c² = a² + b²'],
  ['Basic trig','sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent'],
  ['Trig identity','sin²θ + cos²θ = 1'],
  ['Small angles (radians)','sin θ ≈ tan θ ≈ θ, cos θ ≈ 1 − θ²/2'],
  ['Degrees to radians','180° = π rad'],
  ['Derivative of a power','d(xⁿ)/dx = n·xⁿ⁻¹'],
  ['Integral of a power','∫xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1)'],
  ['Exponentials and logs','d(eˣ)/dx = eˣ,  ln(ab) = ln a + ln b'],
  ['Circle and sphere','Circumference 2πr, area πr², sphere surface 4πr², sphere volume (4/3)πr³']]}
];
