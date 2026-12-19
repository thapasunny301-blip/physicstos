/* Physicstos 3D lessons · Chapters 16–17, Sound; temperature and heat. Original scenes and narration. */
(()=>{
const SC=window.PT_SCENES=window.PT_SCENES||{},LS=window.PT_LESSONS=window.PT_LESSONS||{};const {C,H,ground,graph,bars}=window.PT_LK;const A16='media/ch16/',A17='media/ch17/';
const circ=(K,col)=>{const l=K.line(col,[K.V(),K.V()]);return{l,set(cx,cz,r,y=.1){const p=[];for(let i=0;i<=72;i++){const a=i/72*2*Math.PI;p.push(K.V(cx+r*Math.cos(a),y,cz+r*Math.sin(a)))}l.setPts(p)}}};
const tcol=(K,f)=>new K.T.Color().setHSL(.66-.66*Math.max(0,Math.min(1,f)),.85,.5);

/* 16.1 sound as pressure wave */
SC.sound=(K)=>{const T=K.T;ground(K);const spk=K.box(0x333a55,.5,2.4,2.4);spk.position.set(-6.6,1.6,0);const cone=K.box(0x8899cc,.15,1.6,1.6);const ps=[];for(let i=0;i<26;i++)for(let j=0;j<6;j++){const m=new T.Mesh(new T.SphereGeometry(.07,8,6),new T.MeshBasicMaterial({color:0x7fd0ff}));m.userData={x0:-6+i*.5,y:.6+j*.38};K.scene.add(m);ps.push(m)}
 const gr=graph(K,{o:K.V(-6,3.4,-.8),w:12.5,h:1.8,x0:-6,x1:6.5,y0:-1.2,y1:1.2});const cp=gr.curve(C.hot);
 return{view:{r:12,th:0,ph:.1,ty:2.6},update(t,step){const k=1.3,w=3.5,A=.22;cone.position.set(-6.3+A*Math.sin(-w*t+k*-6),1.6,0);ps.forEach(m=>{const d=A*Math.sin(k*m.userData.x0-w*t);m.position.set(m.userData.x0+d,m.userData.y,0);const pr=-Math.cos(k*m.userData.x0-w*t);m.material.color.setHSL(.55-.08*pr,.9,.55+.2*pr)});
  gr.g.visible=step>=1;cp.set(x=>-Math.cos(k*x-w*t),-6,6.5);
  const L=[['c',K.V(-6.6,3.1,0),'speaker',H.white]];if(step>=1)L.push(['p',gr.at(-5.5,1.45),'pressure: high at compressions',H.hot]);if(step>=2)L.push(['f',K.V(2,5.4,0),'pitch ↔ frequency; loudness ↔ amplitude',H.gold]);return L}}};
LS['16-1']={audio:A16+'16-1.mp3',title:'Sound as a pressure wave',scene:'sound',steps:[
{h:'Squeezes in the air',say:'A loudspeaker cone pushes back and forth. Each push squeezes the air in front of it into a compression; each pull leaves a stretched-out region, a rarefaction. These travel outward as a longitudinal wave. Each bit of air only jiggles back and forth; the pattern travels.'},
{h:'A pressure wave',eq:String.raw`p(x,t) = p_{\max}\sin(kx - \omega t)`,say:'We can also describe sound by how much the pressure differs from normal air pressure. The red curve shows it: highest at the compressions, lowest at the rarefactions. The pressure changes are tiny: normal conversation changes the pressure by only about a hundredth of a pascal.'},
{h:'Pitch and loudness',say:'The frequency of the wave sets the pitch we hear: a higher frequency is a higher note. The amplitude sets the loudness. Human hearing covers roughly twenty hertz to twenty thousand hertz. Because sound needs a medium, it cannot cross empty space.'}]};

/* 16.2 speed of sound in media */
SC.vsound=(K)=>{const T=K.T;ground(K);const tr=[{n:'air 343 m/s',v:.343,c:C.cyan,h:H.blue},{n:'water 1480 m/s',v:1.48,c:C.blue,h:H.blue},{n:'steel 5940 m/s',v:5.94,c:C.grey,h:H.grey}].map((o,i)=>{const b=K.box(o.c,13,.15,.6);b.position.set(0,.6+i*1.4,0);b.material.transparent=true;b.material.opacity=.5;const p=K.ball(C.gold,.2);return{...o,b,p,y:.6+i*1.4}});
 return{view:{r:12,th:0,ph:.15,ty:2},update(t,step,st){const tt=st%4;tr.forEach((o,i)=>{const x=-6.5+Math.min(13,o.v*tt*(step>=1?1:3.2)*(i===0?3:1));o.p.position.set(x,o.y+.3,0);o.p.visible=step>=1||i===0});
  return tr.map((o,i)=>['n'+i,K.V(-5,o.y+.75,0),o.n,o.h]).filter((_,i)=>step>=1||i===0)}}};
LS['16-2']={audio:A16+'16-2.mp3',title:'Speed of sound',scene:'vsound',steps:[
{h:'How fast is sound?',say:'In air at room temperature, sound travels at about three hundred and forty three metres per second, roughly a kilometre every three seconds. That is why you can count the seconds between lightning and thunder to judge how far away a storm is.'},
{h:'Different materials',say:'Sound travels about four times faster in water, and around seventeen times faster in steel. Solids and liquids are much harder to squeeze than air, so they push back faster, even though they are denser.'},
{h:'The formulas',eq:String.raw`v = \sqrt{\frac{B}{\rho}},\qquad v_{\rm gas} = \sqrt{\frac{\gamma RT}{M}}`,say:'The speed is the square root of the bulk modulus, the stiffness, divided by the density. For a gas this becomes the square root of gamma R T over M. Pressure does not appear, but temperature does: sound is faster on a hot day. Newton first estimated this speed, but got it fifteen percent too low because he ignored the heating of the air in each squeeze.'}]};

/* 16.3 decibels */
SC.db=(K)=>{ground(K);const lad=[[0,'threshold of hearing'],[30,'whisper'],[60,'conversation'],[90,'heavy traffic'],[120,'threshold of pain']];const pole=K.box(0x445,.15,6.2,.15);pole.position.set(-1,3.1,0);const mk=K.box(C.gold,.7,.12,.5);lad.forEach(([d])=>{const m=K.box(0x8899cc,.5,.05,.3);m.position.set(-1,.5+d/120*5,0)});
 const src=K.ball(C.hot,.3);src.position.set(3.5,1,0);const rings=[0,1,2].map(()=>circ(K,0x7fd0ff));
 return{view:{r:12,th:.1,ph:.15,ty:3},update(t,step,st){const d=step===0?60:step===1?(st%8<4?60:70):60+30*(.5+.5*Math.sin(st*.7));mk.position.set(-1,.5+d/120*5,0);rings.forEach((r,i)=>{r.set(3.5,0,.4+((t*1.5+i*1.4)%4.2),.05)});
  const I=Math.pow(10,d/10-12);return lad.map(([db,n],i)=>['l'+i,K.V(-3.6,.55+db/120*5,0),db+' dB '+n,H.white]).concat([['m',K.V(1.5,.5+d/120*5+.3,0),d.toFixed(0)+' dB  →  I = '+I.toExponential(1)+' W/m²',H.gold]],step>=1?[['x',K.V(4.2,5.8,0),'+10 dB = 10× intensity',H.hot]]:[])}}};
LS['16-3']={audio:A16+'16-3.mp3',title:'Intensity and decibels',scene:'db',steps:[
{h:'An enormous range',eq:String.raw`\beta = 10\log_{10}\frac{I}{I_0}`,say:'Our ears respond to an astonishing range of intensities, from about ten to the minus twelve watts per square metre at the threshold of hearing, to around one watt per square metre at the threshold of pain: a factor of a million million. So we use a logarithmic scale, the decibel, where I zero is the threshold intensity.'},
{h:'Ten times the intensity',say:'Every ten decibels means ten times the intensity. Seventy decibels is ten times as intense as sixty. Doubling the intensity adds only three decibels. Our sense of loudness roughly doubles for every ten decibels.'},
{h:'Protecting your hearing',say:'Normal conversation is around sixty decibels. Long exposure above about eighty five decibels can permanently damage hearing, and a hundred and twenty decibels is painful. Intensity also falls with the square of distance, so stepping back from a loud source quickly helps.'}]};

/* 16.4 pipes */
SC.pipes=(K)=>{const T=K.T;ground(K);const mk=(y,closed)=>{const tube=new T.Mesh(new T.CylinderGeometry(.7,.7,10,32,1,true),new T.MeshPhysicalMaterial({color:0x8899cc,transparent:true,opacity:.18,side:2}));tube.rotation.z=Math.PI/2;tube.position.set(0,y,0);K.scene.add(tube);if(closed){const c=K.box(0x8899cc,.15,1.5,1.5);c.position.set(5,y,0)}const e=[1,-1].map(()=>K.line(C.gold,[K.V(),K.V()]));const d=[];for(let i=0;i<40;i++){const m=new T.Mesh(new T.SphereGeometry(.06,8,6),new T.MeshBasicMaterial({color:0x7fd0ff}));K.scene.add(m);d.push(m)}return{y,closed,e,d}};
 const P=[mk(4.7,false),mk(2.3,true)];
 return{view:{r:12,th:0,ph:.12,ty:3.4},update(t,step){P.forEach(p=>{const n=p.closed?(step===0?1:3):(step===0?1:2);const amp=s=>p.closed?Math.cos(n*Math.PI*(s+5)/20):Math.cos(n*Math.PI*(s+5)/10);p.e.forEach((l,j)=>{const pts=[];for(let i=0;i<=100;i++){const s=-5+i/10;pts.push(K.V(s,p.y+(j?-1:1)*.6*amp(s),.75))}l.setPts(pts)});
   p.d.forEach((m,i)=>{const s=-5+i*.25+.1;m.position.set(s+.35*amp(s)*Math.cos(4*t),p.y+((i%3)-1)*.3,0)})});
  return[['o',K.V(-3,5.8,0),step===0?'open pipe: f₁ = v/2L':'open: all harmonics (2nd shown)',H.gold],['c',K.V(-3,3.4,0),step===0?'stopped pipe: f₁ = v/4L':'stopped: odd harmonics only (3rd shown)',H.gold],['n',K.V(5.3,3.2,0),'node',H.green]]}}};
LS['16-4']={audio:A16+'16-4.mp3',title:'Standing sound waves and resonance',scene:'pipes',steps:[
{h:'Air columns',eq:String.raw`f_1^{\rm open} = \frac{v}{2L},\qquad f_1^{\rm stopped} = \frac{v}{4L}`,say:'Sound can form standing waves in a pipe, just like waves on a string. The gold lines show how far the air moves along the pipe. At an open end the air moves freely, a displacement antinode. At a closed end it cannot move, a displacement node. So an open pipe holds half a wavelength in its fundamental, and a stopped pipe only a quarter: it sounds an octave lower.'},
{h:'Harmonics',eq:String.raw`\begin{aligned}\text{open: }&f_n = n\tfrac{v}{2L}\\ \text{stopped: }&f_n = n\tfrac{v}{4L},\ n\text{ odd}\end{aligned}`,say:'An open pipe can resonate at every whole-number multiple of its fundamental. A stopped pipe needs a node at one end and an antinode at the other, so only odd multiples fit. This is why a clarinet, which behaves like a stopped pipe, sounds so different from a flute. Wind instruments, organs and even your voice work by these resonances.'}]};

/* 16.5 beats */
SC.beats=(K)=>{ground(K);const g1=graph(K,{o:K.V(-6,4.1,0),w:12,h:1.3,x0:0,x1:4,y0:-1.2,y1:1.2}),g2=graph(K,{o:K.V(-6,2.3,0),w:12,h:1.3,x0:0,x1:4,y0:-1.2,y1:1.2}),g3=graph(K,{o:K.V(-6,.3,0),w:12,h:1.6,x0:0,x1:4,y0:-2.3,y1:2.3});
 const a=g1.curve(C.gold),b=g2.curve(C.cyan),s=g3.curve(C.hot),e1=g3.curve(0x7d97ff),e2=g3.curve(0x7d97ff);const f1=10,f2=11;
 return{view:{r:12,th:0,ph:.05,ty:2.6},update(t,step){const o=t*.5;a.set(x=>Math.sin(2*Math.PI*f1*(x+o)),0,4,600);b.set(x=>Math.sin(2*Math.PI*f2*(x+o)),0,4,600);s.set(x=>Math.sin(2*Math.PI*f1*(x+o))+Math.sin(2*Math.PI*f2*(x+o)),0,4,600);
  e1.l.visible=e2.l.visible=step>=1;e1.set(x=>2*Math.abs(Math.cos(Math.PI*(f2-f1)*(x+o))),0,4);e2.set(x=>-2*Math.abs(Math.cos(Math.PI*(f2-f1)*(x+o))),0,4);
  return[['a',g1.at(.1,1.6),'f₁',H.gold],['b',g2.at(.1,1.6),'f₂ (slightly higher)',H.blue],['s',g3.at(.1,2.9),'sum',H.hot]].concat(step>=1?[['e',g3.at(2.4,2.9),'loud–soft–loud: f_beat = |f₁ − f₂|',H.blue]]:[])}}};
LS['16-5']={audio:A16+'16-5.mp3',title:'Beats',scene:'beats',steps:[
{h:'Two close notes',say:'Two sounds of slightly different frequency play together. The top two traces show them separately. At some moments their crests line up and they add; a little later, the faster one has gained half a cycle and they cancel. The red trace is the sum.'},
{h:'The beat frequency',eq:String.raw`f_{\rm beat} = |f_1 - f_2|`,say:'We hear a tone at the average frequency whose loudness rises and falls, following the blue envelope. These are beats. The number of beats per second is the difference of the two frequencies. Musicians tune by playing against a reference note and adjusting until the beats slow down and vanish.'}]};

/* 16.6 Doppler */
SC.doppler=(K)=>{ground(K);const src=K.ball(C.hot,.3);const R=[];for(let i=0;i<9;i++)R.push(circ(K,0x7fd0ff));const L1=K.ball(C.green,.25),L2=K.ball(C.gold,.25);L1.position.set(6.5,.25,0);L2.position.set(-6.5,.25,0);
 return{view:{r:13,th:0,ph:1.0,ty:0},update(t,step){const vs=step===0?0:.75,v=1.2,T0=.8,now=t%11;const x0=-4;R.forEach((r,i)=>{const te=now-i*T0;if(te<0){r.l.visible=false;return}r.l.visible=true;r.set(x0+vs*te,0,v*(now-te),.06)});const xs=x0+vs*now;src.position.set(xs,.3,0);
  return[['s',K.V(xs,0,-1),'source',H.hot]].concat(step>=1?[['a',K.V(6.5,0,-.8),'ahead: crests bunched → higher pitch',H.green],['b',K.V(-6.5,0,-.8),'behind: spread out → lower pitch',H.gold]]:[])}}};
LS['16-6']={audio:A16+'16-6.mp3',title:'The Doppler effect',scene:'doppler',steps:[
{h:'A still source',say:'Seen from above, a stationary source sends out circular wavefronts, evenly spaced in every direction. A listener anywhere hears the same frequency.'},
{h:'A moving source',eq:String.raw`f_L = \frac{v + v_L}{v + v_S}\,f_S`,say:'Now the source moves to the right. Each new wavefront is emitted from further along, so the crests bunch up ahead and spread out behind. A listener ahead hears a higher pitch; a listener behind, a lower one. That is the familiar rising then falling note of a passing siren. A moving listener also hears a shift, because they meet the crests more or less often.'},
{h:'Uses',say:'The Doppler effect is used in police radar, weather radar, ultrasound scans of blood flow, and by bats hunting insects. With light, the same effect lets astronomers measure how fast stars and galaxies move toward us or away.'}]};

/* 16.7 shock waves */
SC.shock=(K)=>{ground(K);const src=K.ball(C.hot,.25);const R=[];for(let i=0;i<14;i++)R.push(circ(K,0x7fd0ff));const c1=K.line(C.gold,[K.V(),K.V()]),c2=K.line(C.gold,[K.V(),K.V()]);
 return{view:{r:14,th:0,ph:1.05,ty:0},update(t,step){const M=step===0?1:step===1?2:3;const v=.8,vs=M*v,T0=.35,span=8;const now=t%span;const xs=-6+vs*now/2;src.position.set(xs,.3,0);
  R.forEach((r,i)=>{const te=now-i*T0;if(te<0){r.l.visible=false;return}r.l.visible=true;r.set(-6+vs*te/2,0,v*(now-te)/2,.06)});const a=Math.asin(Math.min(1,1/M)),Lc=6;c1.visible=c2.visible=M>1;c1.setPts([K.V(xs,.06,0),K.V(xs-Lc*Math.cos(a),.06,Lc*Math.sin(a))]);c2.setPts([K.V(xs,.06,0),K.V(xs-Lc*Math.cos(a),.06,-Lc*Math.sin(a))]);
  return[['m',K.V(0,0,-4.5),'Mach '+M+(M>1?':  sin α = 1/M,  α = '+(a*180/Math.PI).toFixed(0)+'°':' (sound barrier)'),H.gold]]}}};
LS['16-7']={audio:A16+'16-7.mp3',title:'Shock waves',scene:'shock',steps:[
{h:'At the speed of sound',say:'If a source moves exactly at the speed of sound, Mach one, its wavefronts pile up at its nose and cannot get ahead of it. Early aircraft met violent buffeting here, which is why it was called the sound barrier.'},
{h:'Faster than sound',eq:String.raw`\sin\alpha = \frac{v}{v_S} = \frac{1}{M}`,say:'Faster than sound, the source outruns its own waves. The wavefronts overlap along a cone, a shock wave, shown by the gold lines. The half angle of the cone obeys sine alpha equals one over the Mach number. When the cone sweeps over you, you hear a sudden sonic boom.'},
{h:'Narrower cones',say:'At Mach three the cone is much narrower. A supersonic plane drags its cone the whole time, so the boom is heard all along its path, not just once. The crack of a whip and the snap of a bullet are tiny sonic booms. A boat’s V-shaped wake is the same effect on water.'}]};

/* 17.1 thermal equilibrium */
SC.equil=(K)=>{ground(K);const a=K.box(C.hot,2,2,2),b=K.box(C.blue,2,2,2);a.position.set(-1.05,1,0);b.position.set(1.05,1,0);const arr=K.arrow(C.gold,.08);const gr=graph(K,{o:K.V(-4,3.4,-2.5),w:8,h:2.2,x0:0,x1:10,y0:0,y1:100});const ca=gr.curve(C.hot),cb=gr.curve(C.blue);
 return{view:{r:11,th:.3,ph:.2,ty:2.6},update(t,step,st){const tt=step===0?0:Math.min(10,st*1.4);const Ta=50+40*Math.exp(-.4*tt),Tb=50-40*Math.exp(-.4*tt);a.material.color.copy(tcol(K,Ta/100));b.material.color.copy(tcol(K,Tb/100));const fl=Ta-Tb;arr.visible=fl>2&&step>=1;arr.set(K.V(-.9,2.4,0),K.V(1.8*fl/80+.01,0,0));
  ca.set(s=>50+40*Math.exp(-.4*s),0,Math.max(.01,tt));cb.set(s=>50-40*Math.exp(-.4*s),0,Math.max(.01,tt));
  const L=[['a',K.V(-1.6,2.55,0),Ta.toFixed(0)+' °C',H.hot],['b',K.V(1.6,2.55,0),Tb.toFixed(0)+' °C',H.blue]];if(arr.visible)L.push(['q',K.V(0,3.1,0),'heat flows hot → cold',H.gold]);if(step>=2)L.push(['e',gr.at(5,92),'equilibrium: same temperature',H.white]);return L}}};
LS['17-1']={audio:A17+'17-1.mp3',title:'Thermal equilibrium',scene:'equil',steps:[
{h:'Hot and cold',say:'Temperature measures how hot or cold something is; at the microscopic level, it reflects the average kinetic energy of its atoms. Here a hot block at ninety degrees Celsius is placed against a cold one at ten.'},
{h:'Heat flows',say:'Energy flows from the hot block to the cold one. This energy transfer, caused by a temperature difference, is what physicists call heat. The hot block cools, the cold one warms, and the flow slows as their temperatures approach each other.'},
{h:'Equilibrium and the zeroth law',say:'Eventually they reach the same temperature and the flow stops: thermal equilibrium. The zeroth law of thermodynamics says that if two objects are each in equilibrium with a third, they are in equilibrium with each other. That is why a thermometer works: it comes to equilibrium with what it touches.'}]};

/* 17.2 temperature scales */
SC.scales=(K)=>{const T=K.T;ground(K);const th=[{x:-3,n:'Celsius',lo:0,hi:100,u:'°C'},{x:0,n:'Fahrenheit',lo:32,hi:212,u:'°F'},{x:3,n:'Kelvin',lo:273,hi:373,u:'K'}].map(o=>{const g=new T.Mesh(new T.CylinderGeometry(.3,.3,5,24,1,true),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.15,side:2}));g.position.set(o.x,3,0);K.scene.add(g);const bulb=K.ball(C.hot,.45);bulb.position.set(o.x,.5,0);const col=K.box(C.hot,.22,1,.22);return{...o,col}});
 return{view:{r:14,th:0,ph:.1,ty:2.2},update(t,step,st){const c=step===0?(st%6<3?0:100):step===1?20+30*Math.sin(st*.6)+30:-40+0*st;const f=(c+40)/150;th.forEach(o=>{const h=.1+4.6*f;o.col.scale.y=h;o.col.position.set(o.x,.7+h/2,0)});
  const v=[c,c*9/5+32,c+273.15];return th.map((o,i)=>['n'+i,K.V(o.x,6.1,0),o.n,H.white]).concat(th.map((o,i)=>['v'+i,K.V(o.x+.6,.9+4.6*f,0),v[i].toFixed(0)+' '+o.u,H.gold]))}}};
LS['17-2']={audio:A17+'17-2.mp3',title:'Thermometers and temperature scales',scene:'scales',steps:[
{h:'Three scales',eq:String.raw`\begin{aligned}T_F &= \tfrac95T_C + 32\\ T_K &= T_C + 273.15\end{aligned}`,say:'A thermometer uses some property that changes with temperature, such as the expansion of a liquid. On the Celsius scale water freezes at zero and boils at one hundred. On the Fahrenheit scale those points are thirty two and two hundred and twelve, so each Celsius degree is nine fifths of a Fahrenheit degree.'},
{h:'The kelvin scale',say:'The kelvin scale has the same step size as Celsius, but starts at absolute zero, minus two hundred and seventy three point one five degrees Celsius, the lowest temperature possible. Physics formulas use kelvin, because quantities like gas pressure are proportional to absolute temperature.'},
{h:'A curious coincidence',say:'At minus forty, the Celsius and Fahrenheit scales give the same reading. Notice also that a change of ten Celsius degrees is exactly a change of ten kelvins.'}]};

/* 17.3 thermal expansion */
SC.expand=(K)=>{const T=K.T;ground(K);const at=[];for(let i=0;i<10;i++)for(let j=0;j<3;j++){const m=K.ball(C.gold,.15);at.push({m,i,j})}const bar=K.box(0x8899cc,1,.9,.4);bar.material.transparent=true;bar.material.opacity=.2;const ruler=K.line(C.white,[K.V(-3.2,.2,.6),K.V(3.2,.2,.6)]);
 const strip=[0,1].map(i=>K.line(i?C.hot:C.cyan,[K.V(),K.V()]));
 return{view:{r:11,th:0,ph:.15,ty:1.3},update(t,step,st){const h=step===0?.5+.5*Math.sin(st*.8):1;const sp=.6*(1+.08*h),amp=.03+.08*h;at.forEach(({m,i,j},k)=>{m.position.set((i-4.5)*sp+amp*Math.sin(t*13+k),1.4+j*.4+amp*Math.cos(t*11+k*2),0);m.material.color.copy(tcol(K,h))});bar.scale.set(10*sp,1,1);bar.position.set(0,1.8,0);
  strip.forEach(s=>s.visible=step>=2);const bend=step>=2?.06+.05*Math.sin(st):0;strip.forEach((s,k)=>{const p=[];for(let i=0;i<=40;i++){const x=i/40*6,r=1/Math.max(.001,bend);const y=bend?r-Math.sqrt(Math.max(0,r*r-x*x)):0;p.push(K.V(-3+x,4-y+k*.1,0))}s.setPts(p)});
  const L=[['l',K.V(0,.6,.8),'L₀ → L₀(1 + αΔT)',H.gold]];if(step>=1)L.push(['v',K.V(4.6,1.8,0),'volume: ΔV = βV₀ΔT, β = 3α',H.white]);if(step>=2)L.push(['b',K.V(3.8,4.2,0),'bimetal strip bends',H.hot]);return L}}};
LS['17-3']={audio:A17+'17-3.mp3',title:'Thermal expansion',scene:'expand',steps:[
{h:'Why things expand',eq:String.raw`\Delta L = \alpha L_0\,\Delta T`,say:'Heat a solid and its atoms vibrate more strongly. Because the forces between atoms are lopsided, pushing back harder when squeezed than when stretched, the average spacing grows. The whole object gets longer, by an amount proportional to its length and the temperature change. Alpha is the coefficient of linear expansion.'},
{h:'Volume expansion',eq:String.raw`\Delta V = \beta V_0\,\Delta T,\qquad \beta \approx 3\alpha`,say:'The object grows in every direction, so its volume increases too, with a volume coefficient beta, about three times alpha for a solid. Liquids expand more than solids, which is how liquid thermometers work. Water is unusual: it contracts as it warms from zero to four degrees, so lakes freeze from the top.'},
{h:'Using expansion',say:'Bridges have expansion joints, and railways have gaps, to avoid huge stresses on hot days. A bimetallic strip bonds two metals that expand by different amounts, so it bends as the temperature changes. Such strips switch thermostats and kettles on and off.'}]};

/* 17.4 heat capacity */
SC.calor=(K)=>{ground(K);const w=K.box(C.blue,2,1.6,2),s=K.box(C.gold,2,1.6,2);w.position.set(-2.5,.8,0);s.position.set(2.5,.8,0);const fl=[K.arrow(C.hot,.08),K.arrow(C.hot,.08)];
 const gr=graph(K,{o:K.V(-4,2.6,-2.5),w:8,h:2.6,x0:0,x1:10,y0:20,y1:60});const cw=gr.curve(C.blue),cs=gr.curve(C.gold);
 return{view:{r:11,th:0,ph:.2,ty:1.6},update(t,step,st){const tt=Math.min(10,st*1.2);const Tw=20+tt*.6,Ts=20+tt*3.8;w.material.color.copy(tcol(K,(Tw-20)/45));s.material.color.copy(tcol(K,(Ts-20)/45));fl.forEach((a,i)=>a.set(K.V(i?2.5:-2.5,3.6+.3*Math.sin(t*4),0),K.V(0,-1.1,0)));
  cw.set(x=>20+x*.6,0,Math.max(.01,tt));cs.set(x=>20+x*3.8,0,Math.max(.01,tt));
  const L=[['w',K.V(-2.5,2.2,0),'water: '+Tw.toFixed(0)+' °C',H.blue],['s',K.V(2.5,2.2,0),'sand: '+Ts.toFixed(0)+' °C',H.gold],['q',K.V(0,4.1,0),'same heat Q each',H.hot]];if(step>=1)L.push(['f',gr.at(5,57),'Q = mcΔT',H.white]);if(step>=2)L.push(['c',K.V(0,5.6,0),'calorimetry: Σ Q = 0',H.green]);return L}}};
LS['17-4']={audio:A17+'17-4.mp3',title:'Heat capacity and calorimetry',scene:'calor',steps:[
{h:'Same heat, different rise',say:'Two equal masses, water and sand, absorb the same amount of heat each second. The sand’s temperature shoots up, while the water warms only slowly. That is why beach sand burns your feet while the sea stays cool.'},
{h:'Specific heat',eq:String.raw`Q = mc\,\Delta T`,say:'The heat needed is the mass times the specific heat c times the temperature change. Water’s specific heat is very large, about four thousand one hundred and ninety joules per kilogram per kelvin, more than five times that of sand. Its huge heat capacity makes oceans moderate the climate.'},
{h:'Calorimetry',eq:String.raw`\sum Q = 0`,say:'When hot and cold things are mixed in an insulated container, the heat lost by the hot parts equals the heat gained by the cold ones, so the sum of all the heats is zero. This lets us find an unknown specific heat or a final temperature. This method is called calorimetry.'}]};

/* 17.5 phase changes */
SC.phase=(K)=>{const T=K.T;ground(K);const gr=graph(K,{o:K.V(-1.5,1,-1),w:7,h:3.6,x0:0,x1:10,y0:-30,y1:130});const cu=gr.curve(C.gold),dt=gr.dot(C.hot);
 const curve=q=>q<1?-20+20*q:q<3?0:q<6?(q-3)*100/3:q<9.5?100:100+(q-9.5)*40;
 const ps=[];for(let i=0;i<36;i++){const m=K.ball(0x7fd0ff,.12);ps.push(m)}
 return{view:{r:12,th:.1,ph:.12,ty:1.6,tx:.5},update(t,step,st){const q=step===0?Math.min(3,st*.45):step===1?Math.min(10,3+st*.6):10;cu.set(curve,0,Math.max(.01,q));dt.set(q,curve(q));
  const ph=q<1?0:q<3?(q-1)/2:q<6?1:q<9.5?1+(q-6)/3.5:2;ps.forEach((m,i)=>{const gx=(i%6-2.5)*.32,gy=Math.floor(i/6)*.32+.3,j=.03+.05*Math.min(1,ph);
   if(ph<=1){const melt=ph;const lx=gx+(Math.sin(i*7.1+t)*.4)*melt,ly=gy*(1-.45*melt)+.15*melt;m.position.set(-5+lx+j*Math.sin(t*15+i),ly+j*Math.cos(t*13+i),0)}else{const g=ph-1;const ang=i*2.4+t*(1+g*2),r=g*2.6;m.position.set(-5+gx*(1-g)+r*Math.cos(ang)*.8,gy*(1-g)+.3+g*(1.6+1.4*Math.sin(ang*1.3+i)),r*Math.sin(ang)*.3)}});
  const L=[['a',gr.at(1.6,15),'melting',H.blue],['b',gr.at(7.4,115),'boiling',H.hot],['s',K.V(-5,2.6,0),q<1?'solid':q<3?'melting: T fixed':q<6?'liquid':q<9.5?'boiling: T fixed':'gas',H.white]];if(step>=1)L.push(['f',gr.at(5,-12),'Q = mL during a change',H.gold]);return L}}};
LS['17-5']={audio:A17+'17-5.mp3',title:'Phase changes',scene:'phase',steps:[
{h:'Melting',say:'Heat a block of ice steadily from minus twenty degrees. Its temperature rises until it reaches zero. Then something surprising happens: the ice melts, but its temperature stays at zero, even though heat keeps flowing in. The energy goes into breaking the bonds that hold the molecules in the solid.'},
{h:'Latent heat',eq:String.raw`Q = \pm mL`,say:'The heat needed to change the phase is the mass times the latent heat, L. Melting ice takes three hundred and thirty four thousand joules per kilogram. Then the water warms to one hundred degrees, and boils, again at constant temperature. Boiling takes over two million joules per kilogram, nearly seven times as much.'},
{h:'Everyday effects',say:'Phase changes explain why sweating cools you: evaporating sweat carries away its heat of vaporisation. Steam burns are severe because the steam releases that same large energy as it condenses on skin. Some solids, like dry ice, turn straight into gas: sublimation.'}]};

/* 17.6 heat transfer */
SC.transfer=(K)=>{const T=K.T;ground(K);const rod=[];for(let i=0;i<12;i++){const m=K.box(C.grey,.36,.36,.36);m.position.set(-6.6+i*.37,1.2,0);rod.push(m)}const flame=K.ball(C.hot,.35);flame.position.set(-7,1.2,0);
 const pot=new T.Mesh(new T.CylinderGeometry(1.2,1.2,2.4,32,1,true),new T.MeshPhysicalMaterial({color:0x8899cc,transparent:true,opacity:.2,side:2}));pot.position.set(0,1.4,0);K.scene.add(pot);const bur=K.box(C.hot,2.4,.15,2.4);bur.position.set(0,.1,0);const cv=[];for(let i=0;i<24;i++)cv.push(K.ball(0x7fd0ff,.08));
 const sun=new T.Mesh(new T.SphereGeometry(.7,32,20),new T.MeshBasicMaterial({color:0xffcc33}));sun.position.set(5.5,2.2,0);K.scene.add(sun);const rays=[];for(let i=0;i<10;i++)rays.push(K.arrow(C.gold,.04));
 return{view:{r:12,th:0,ph:.15,ty:1.8},update(t,step){rod.forEach((m,i)=>{const f=Math.max(0,1-i/11*(1/(Math.min(1,t*.15)+.01))*.9);m.material.color.copy(tcol(K,f))});
  cv.forEach((m,i)=>{const a=(t*.8+i/24*2*Math.PI),side=i%2?1:-1;const u=(Math.sin(a)+1)/2;m.position.set(side*(.2+.7*Math.abs(Math.cos(a))),.4+1.8*u,((i*.37)%1-.5)*.6);m.material.color.copy(tcol(K,Math.cos(a)>0===(side>0)?.9:.3))});
  rays.forEach((r,i)=>{const a=i/10*2*Math.PI,d=.9+((t*1.4+i*.3)%2);r.set(K.V(5.5+d*Math.cos(a),2.2+d*Math.sin(a),0),K.V(.4*Math.cos(a),.4*Math.sin(a),0))});
  const L=[['c',K.V(-4.8,2.2,0),'conduction',H.white],['v',K.V(0,3.2,0),'convection',H.white],['r',K.V(5.5,4.4,0),'radiation',H.white]];if(step>=1)L.push(['h',K.V(-4.8,.3,1),'H = kA ΔT / L',H.gold]);if(step>=2)L.push(['p',K.V(5.5,.3,1),'P = eσAT⁴',H.gold]);return L}}};
LS['17-6']={audio:A17+'17-6.mp3',title:'Conduction, convection and radiation',scene:'transfer',steps:[
{h:'Three ways heat travels',say:'Heat moves in three ways. In conduction, on the left, energy passes from atom to atom through a material, so the far end of the rod slowly warms. In convection, in the middle, a warm fluid rises and cool fluid sinks, carrying heat around in a loop. In radiation, on the right, energy travels as electromagnetic waves, which need no medium at all.'},
{h:'Conduction',eq:String.raw`H = kA\frac{T_H - T_C}{L}`,say:'The rate of conduction is proportional to the area and the temperature difference, and inversely proportional to the thickness. The thermal conductivity k is large for metals and tiny for still air. That is why a metal bench feels colder than a wooden one, and why trapped air in fur, foam and double glazing insulates so well.'},
{h:'Radiation',eq:String.raw`P = e\sigma AT^4`,say:'Every object radiates energy, at a rate proportional to the fourth power of its absolute temperature: double the temperature and it radiates sixteen times more. This is how the Sun warms the Earth across empty space, and why a thermal camera can see warm bodies in the dark.'}]};
})();
