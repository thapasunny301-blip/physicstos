/* Physicstos 3D lessons · Chapters 14–15, Oscillations; mechanical waves. Original scenes and narration. */
(()=>{
const SC=window.PT_SCENES=window.PT_SCENES||{},LS=window.PT_LESSONS=window.PT_LESSONS||{};const {C,H,ground,graph,bars}=window.PT_LK;const A14='media/ch14/',A15='media/ch15/';
/* horizontal spring from a wall at x=xw to a block centred at xb */
const spring=(K,y=.6,z=0)=>{const l=K.line(0xdddddd,[K.V(),K.V()]);return{set(xw,xb){const p=[];for(let i=0;i<=90;i++){const u=i/90;p.push(K.V(xw+u*(xb-xw),y+.22*Math.sin(u*Math.PI*26),z+.22*Math.cos(u*Math.PI*26)))}l.setPts(p)}}};
/* a row of beads along x that can be displaced in y or x */
const beads=(K,n,x0,x1,col,y=2,z=0,r=.09)=>{const T=K.T,ms=[];for(let i=0;i<n;i++){const m=new T.Mesh(new T.SphereGeometry(r,10,8),new T.MeshStandardMaterial({color:col,roughness:.4}));K.scene.add(m);ms.push(m)}const l=K.line(col,[K.V(),K.V()]);
 return{ms,set(fy,fx){const p=[];ms.forEach((m,i)=>{const x=x0+(x1-x0)*i/(n-1);m.position.set(x+(fx?fx(x):0),y+(fy?fy(x):0),z);p.push(m.position.clone())});l.setPts(p)},line:l}};

/* 14.1 describing oscillation */
SC.osc1=(K)=>{ground(K);const w=K.box(0x8899cc,.3,1.6,1.6);w.position.set(-6,.8,0);const b=K.box(C.purple,.8,.8,.8),sp=spring(K);const eq=K.line(0x3fe0c5,[K.V(-2,0,.9),K.V(-2,1.6,.9)]);
 const gr=graph(K,{o:K.V(-4,2.4,-1.5),w:8,h:2.6,x0:0,x1:6,y0:-1.3,y1:1.3});const cv=gr.curve(C.gold),dt=gr.dot(C.hot);
 return{view:{r:12,th:.05,ph:.2,ty:2.3},update(t,step,st){const A=1.2,w0=2.2,x=A*Math.cos(w0*t);sp.set(-5.85,-2+x-.4);b.position.set(-2+x,.4,0);const tt=t%6;cv.set(s=>Math.cos(w0*s),0,tt);dt.set(tt,Math.cos(w0*tt));
  const L=[['e',K.V(-2,1.9,.9),'equilibrium',H.green]];if(step>=1){L.push(['A',K.V(-2+A,1.2,0),'A = amplitude',H.gold])}if(step>=2)L.push(['T',gr.at(2.86,1.15),'period T = 1/f',H.white]);return L}}};
LS['14-1']={audio:A14+'14-1.mp3',title:'Describing oscillation',scene:'osc1',steps:[
{h:'Back and forth',say:'A block is attached to a spring on a frictionless track. Pull it aside and let go: it moves back and forth around its resting point, the equilibrium position. Whenever it is displaced, the spring pulls it back. This is a restoring force, and it is what makes oscillation possible.'},
{h:'Amplitude',say:'The largest distance from equilibrium is the amplitude, A. The block overshoots equilibrium because it is moving fastest there, then the spring slows it and pulls it back again.'},
{h:'Period and frequency',eq:String.raw`f = \frac{1}{T},\qquad \omega = 2\pi f`,say:'The graph traces the position over time. The time for one full cycle is the period, T. The number of cycles per second is the frequency, f, measured in hertz, and f equals one over T. The angular frequency omega is two pi times f.'}]};

/* 14.2 SHM as a shadow of circular motion */
SC.shm=(K)=>{ground(K);const T=K.T,R=2;const ring=new T.Mesh(new T.TorusGeometry(R,.025,8,96),new T.MeshBasicMaterial({color:0x7d97ff}));ring.rotation.x=-Math.PI/2;ring.position.y=.05;K.scene.add(ring);
 const p=K.ball(C.gold,.18),sh=K.box(C.purple,.5,.5,.5),rad=K.line(0xffd84a,[K.V(),K.V()]),drop=K.line(0x888888,[K.V(),K.V()]),va=K.arrow(C.green,.06),aa=K.arrow(C.hot,.06);K.line(0xaab4d4,[K.V(-3,.05,-2.9),K.V(3,.05,-2.9)]);
 const gr=graph(K,{o:K.V(-4,.9,-4.6),w:8,h:2.4,x0:0,x1:6,y0:-1.3,y1:1.3});const cx=gr.curve(C.purple),cv=gr.curve(C.green),ca=gr.curve(C.hot);
 return{view:{r:12,th:0,ph:.42,ty:1.2},update(t,step){const w=1.5,a=w*t,x=R*Math.cos(a),z=-R*Math.sin(a);p.position.set(x,.15,z);rad.setPts([K.V(0,.1,0),p.position]);drop.setPts([p.position,K.V(x,.15,-2.9)]);sh.position.set(x,.25,-2.9);
  va.visible=step>=1;aa.visible=step>=1;va.set(K.V(x,.8,-2.9),K.V(-R*w*Math.sin(a)*.45,0,0));aa.set(K.V(x,1.1,-2.9),K.V(-R*w*w*Math.cos(a)*.25,0,0));
  cx.set(s=>Math.cos(w*s),0,6);cv.l.visible=step>=1;ca.l.visible=step>=1;cv.set(s=>-Math.sin(w*s),0,6);ca.set(s=>-Math.cos(w*s)*.9,0,6);
  const L=[['x',gr.at(.2,1.2),'x = A cos ωt',H.purple]];if(step>=1)L.push(['v',gr.at(2.1,-1.2),'v = −ωA sin ωt',H.green],['a',gr.at(4.2,1.2),'a = −ω²x',H.hot]);if(step===0)L.push(['s',K.V(0,.9,3.4),'shadow moves in SHM',H.white]);return L}}};
LS['14-2']={audio:A14+'14-2.mp3',title:'Simple harmonic motion',scene:'shm',steps:[
{h:'A shadow of circular motion',eq:String.raw`x = A\cos(\omega t + \phi)`,say:'When the restoring force is proportional to displacement, F equals minus k x, the motion is simple harmonic. Here is a neat way to see it. A gold ball goes round a circle at steady speed. Its shadow on a straight line, the purple block, moves back and forth exactly in simple harmonic motion: x equals A cos omega t.'},
{h:'Velocity and acceleration',eq:String.raw`a = -\omega^2 x,\qquad \omega = \sqrt{\frac{k}{m}}`,say:'The green arrow is the velocity: greatest at the centre, zero at the ends. The red arrow is the acceleration: always pointing back toward the centre, and greatest at the ends. Acceleration equals minus omega squared x. For a spring, omega is the square root of k over m.'},
{h:'Period does not depend on amplitude',eq:String.raw`T = 2\pi\sqrt{\frac{m}{k}}`,say:'The period is two pi times the square root of m over k. It contains no amplitude: a big swing and a small swing take the same time. This is why oscillators make such good clocks. A heavier mass oscillates more slowly; a stiffer spring, faster.'}]};

/* 14.3 energy */
SC.shmE=(K)=>{ground(K);const w=K.box(0x8899cc,.3,1.6,1.6);w.position.set(-6,.8,0);const b=K.box(C.purple,.8,.8,.8),sp=spring(K);const br=bars(K,K.V(3.2,0,0),[{name:'K',color:C.green,css:H.green},{name:'U',color:C.blue,css:H.blue},{name:'E',color:C.gold,css:H.gold}],{scale:3.2});
 const gr=graph(K,{o:K.V(-5,2.6,-2),w:6.5,h:2.4,x0:-1,x1:1,y0:0,y1:1.1});const pu=gr.curve(C.blue),dt=gr.dot(C.hot),ln=gr.seg(C.gold);pu.set(x=>x*x,-1,1);ln.set(-1,1,1,1);
 return{view:{r:12,th:.15,ph:.2,ty:2},update(t,step){const u=Math.cos(2*t),x=1.2*u;sp.set(-5.85,-2+x-.4);b.position.set(-2+x,.4,0);const U=u*u,Kk=1-U;br.set([Kk,U,1]);dt.set(u,U);gr.g.visible=step>=1;
  const L=br.labels();if(step>=1)L.push(['g',gr.at(0,1.05),'E = ½kA² (constant)',H.gold],['p',gr.at(-.65,.25),'U = ½kx²',H.blue]);return L}}};
LS['14-3']={audio:A14+'14-3.mp3',title:'Energy in simple harmonic motion',scene:'shmE',steps:[
{h:'Energy sloshes back and forth',say:'As the block oscillates, energy moves between two forms. At the ends, the spring is stretched or squashed most and the block stops: all the energy is potential, shown by the blue bar. At the middle, the spring is relaxed and the block is fastest: all the energy is kinetic, the green bar.'},
{h:'The total stays constant',eq:String.raw`E = \tfrac12mv^2 + \tfrac12kx^2 = \tfrac12kA^2`,say:'With no friction, the total, the gold bar, never changes. The graph shows the potential energy curve, a parabola, and the horizontal total energy line. The total equals one half k A squared, so doubling the amplitude gives four times the energy.'},
{h:'Speed anywhere',eq:String.raw`v = \omega\sqrt{A^2 - x^2}`,say:'Using energy, we can find the speed at any position: v equals omega times the square root of A squared minus x squared. Kinetic and potential energy are equal at x equals A over root two, about seventy one percent of the amplitude.'}]};

/* 14.4 pendulums */
SC.pend=(K)=>{ground(K);const T=K.T;const bar=K.box(0x8899cc,9,.15,.3);bar.position.set(0,7.2,0);const P=[{x:-2.5,L:2.5,col:C.gold,r:.22},{x:0,L:2.5,col:C.hot,r:.38},{x:2.5,L:5,col:C.green,r:.22}].map(o=>({...o,s:K.line(0xffffff,[K.V(),K.V()]),b:K.ball(o.col,o.r)}));
 return{view:{r:13,th:0,ph:.1,ty:4.2},update(t,step){P.forEach((p,i)=>{const vis=i===0||(i===1&&step>=1)||(i===2&&step>=2);p.s.line?0:0;p.b.visible=vis;p.s.visible=vis;const th=.35*Math.cos(Math.sqrt(9.8/p.L)*t*1.2);const top=K.V(p.x,7.15,0),bot=K.V(p.x+p.L*Math.sin(th),7.15-p.L*Math.cos(th),0);p.s.setPts([top,bot]);p.b.position.copy(bot)});
  const L=[['a',K.V(-2.2,5.6,0),'L',H.gold]];if(step>=1)L.push(['b',K.V(0,4.1,0),'heavier: same period',H.hot]);if(step>=2)L.push(['c',K.V(3.6,2.3,0),'4× longer: 2× period',H.green]);if(step>=3)L.push(['d',K.V(0,7.9,0),'T = 2π√(I / mgd)',H.white]);return L}}};
LS['14-4']={audio:A14+'14-4.mp3',title:'Simple and physical pendulums',scene:'pend',steps:[
{h:'The simple pendulum',eq:String.raw`T = 2\pi\sqrt{\frac{L}{g}}`,say:'A simple pendulum is a small heavy bob on a light string. For small swings, gravity’s restoring force is nearly proportional to the displacement, because sine theta is almost equal to theta. So the motion is simple harmonic, with period two pi root L over g.'},
{h:'Mass does not matter',say:'This red bob is much heavier, but it swings in perfect step with the gold one. A heavier bob feels a bigger pull of gravity, but it also has more inertia, and the two effects cancel exactly. Galileo noticed this in the sixteenth century.'},
{h:'Length matters',say:'The green pendulum is four times longer, and it takes twice as long to swing, because the period goes as the square root of the length. Measuring the period and length of a pendulum is a simple way to measure g.'},
{h:'Physical pendulums',eq:String.raw`T = 2\pi\sqrt{\frac{I}{mgd}}`,say:'Any rigid object swinging about a pivot is a physical pendulum, like a swinging leg or a door knocker. Its period depends on its moment of inertia I about the pivot and the distance d from the pivot to its centre of mass. For small angles, it also moves in simple harmonic motion.'}]};

/* 14.5 damping */
SC.damp=(K)=>{ground(K);const w=K.box(0x8899cc,.3,1.6,1.6);w.position.set(-6,.8,0);const b=K.box(C.purple,.8,.8,.8),sp=spring(K);
 const gr=graph(K,{o:K.V(-4,2.4,-1.5),w:8,h:3,x0:0,x1:10,y0:-1.1,y1:1.1});const cu=gr.curve(C.gold),cc=gr.curve(C.green),co=gr.curve(C.hot),e1=gr.curve(0x7d97ff),e2=gr.curve(0x7d97ff),dt=gr.dot(C.white);
 const und=s=>Math.exp(-.25*s)*Math.cos(3*s),crit=s=>(1+2*s)*Math.exp(-2*s),over=s=>{const r1=-.35,r2=-6;return(r2*Math.exp(r1*s)-r1*Math.exp(r2*s))/(r2-r1)};
 return{view:{r:12,th:.05,ph:.2,ty:2.6},update(t,step,st){const tt=st%10;const f=step===0||step===1?und:step===2?crit:und;const x=1.2*f(tt);sp.set(-5.85,-2+x-.4);b.position.set(-2+x,.4,0);
  cu.set(und,0,step===0?tt:10);e1.l.visible=e2.l.visible=step===1;e1.set(s=>Math.exp(-.25*s),0,10);e2.set(s=>-Math.exp(-.25*s),0,10);cc.l.visible=co.l.visible=step>=2;cc.set(crit,0,10);co.set(over,0,10);dt.set(tt,f(tt));
  const L=[['u',gr.at(1.1,1),'underdamped',H.gold]];if(step===1)L.push(['e',gr.at(6,.4),'envelope A₀e^(−bt/2m)',H.blue]);if(step>=2)L.push(['c',gr.at(2.2,.55),'critical',H.green],['o',gr.at(6.5,.4),'overdamped',H.hot]);return L}}};
LS['14-5']={audio:A14+'14-5.mp3',title:'Damped oscillations',scene:'damp',steps:[
{h:'Dying away',say:'Real oscillators slowly lose energy to friction and air resistance, so the swings get smaller and smaller. This is damping. The damping force is often proportional to velocity: F equals minus b v.'},
{h:'Exponential decay',eq:String.raw`x = A_0e^{-bt/2m}\cos(\omega' t)`,say:'With light damping the system still oscillates, but its amplitude shrinks exponentially, following the blue envelope curves. The lost energy turns into heat. The oscillation is also very slightly slower than without damping.'},
{h:'Critical and overdamping',eq:String.raw`b_{\rm crit} = 2\sqrt{km}`,say:'With more damping, the system stops oscillating altogether. At critical damping, the green curve, it returns to equilibrium as fast as possible without overshooting. With even more, overdamping, the red curve, it creeps back slowly. Car shock absorbers are designed close to critical damping, so the car settles quickly after a bump.'}]};

/* 14.6 resonance */
SC.reson=(K)=>{ground(K);const gr=graph(K,{o:K.V(-1,1.2,-1),w:6.5,h:3.6,x0:0,x1:2,y0:0,y1:6});const c1=gr.curve(C.gold),c2=gr.curve(C.green),dt=gr.dot(C.hot);
 const Amp=(r,z)=>1/Math.sqrt((1-r*r)**2+(2*z*r)**2);const w=K.box(0x8899cc,1.6,.3,1.6);const b=K.box(C.purple,.7,.7,.7),hand=K.box(C.hot,.6,.2,.6);const sp=K.line(0xdddddd,[K.V(),K.V()]);
 return{view:{r:12,th:.25,ph:.2,ty:2.4,tx:.5},update(t,step,st){const r=step===0?.4:step===1?Math.min(1.9,.2+st*.12):1;const z=.1;const A=Amp(r,z);const ph=Math.atan2(2*z*r,1-r*r);const drv=.25*Math.cos(6*r*t),y=Math.min(1.6,.12*A)*Math.cos(6*r*t-ph);
  hand.position.set(-3.5,5+drv,0);w.position.set(-3.5,4.75+drv,0);b.position.set(-3.5,2.3+y,0);const p=[];const top=4.6+drv,bot=2.65+y;for(let i=0;i<=80;i++){const u=i/80;p.push(K.V(-3.5+.2*Math.sin(u*Math.PI*22),top+(bot-top)*u,.2*Math.cos(u*Math.PI*22)))}sp.setPts(p);
  c1.set(x=>Amp(x,z),0,2);c2.l.visible=step>=2;c2.set(x=>Amp(x,.3),0,2);dt.set(r,Math.min(6,A));
  const L=[['d',K.V(-2.4,5.1,0),'driving',H.hot],['x',gr.at(1,6.3),'resonance: f = f₀',H.gold],['r',gr.at(1.75,.5),'f / f₀',H.white]];if(step>=2)L.push(['g',gr.at(1.35,1.9),'more damping',H.green]);return L}}};
LS['14-6']={audio:A14+'14-6.mp3',title:'Forced oscillations and resonance',scene:'reson',steps:[
{h:'Driving an oscillator',say:'Now we shake the top of the spring with a periodic driving force. At first the driving frequency is low, and the mass simply follows along with a small amplitude.'},
{h:'Resonance',say:'As the driving frequency rises toward the system’s natural frequency, the amplitude grows dramatically. Each push arrives at just the right moment to add energy. This is resonance. The graph shows the amplitude against driving frequency, with a tall peak at the natural frequency. Above it, the amplitude falls again.'},
{h:'Damping and danger',say:'More damping makes the peak lower and broader, the green curve. Resonance is useful in radios, musical instruments and M R I machines, but dangerous in bridges and buildings, which are designed with damping so that wind or earthquakes cannot drive them at their natural frequencies.'}]};

/* 15.1 kinds of waves */
SC.kinds=(K)=>{ground(K);const tr=beads(K,40,-6,6,C.gold,3.6),lo=beads(K,40,-6,6,C.cyan,1.2);lo.line.visible=false;const hi=K.ball(C.hot,.16),hi2=K.ball(C.hot,.16);const fr=K.arrow(C.white,.05);
 return{view:{r:13,th:0,ph:.15,ty:2.4},update(t,step){const k=1.1,w=3;tr.set(x=>.6*Math.sin(k*x-w*t));lo.set(null,x=>.35*Math.sin(k*x-w*t));const i=12;hi.position.copy(tr.ms[i].position);hi2.position.copy(lo.ms[i].position);lo.ms.forEach(m=>m.visible=step>=1);hi2.visible=step>=1;fr.set(K.V(4,5,0),K.V(1.8,0,0));
  const L=[['t',K.V(-4.5,4.6,0),'transverse: moves ⟂ to travel',H.gold],['f',K.V(5,5.4,0),'wave travels',H.white]];if(step>=1)L.push(['l',K.V(-4.5,.4,0),'longitudinal: moves ∥ to travel',H.blue]);return L}}};
LS['15-1']={audio:A15+'15-1.mp3',title:'Kinds of waves',scene:'kinds',steps:[
{h:'What a wave is',say:'A mechanical wave is a disturbance that travels through a medium, such as a rope, water or air. The red bead shows something important: it only moves up and down, while the wave pattern travels to the right. A wave carries energy and the pattern, not the material.'},
{h:'Transverse and longitudinal',say:'On the gold string the particles move at right angles to the direction of travel: a transverse wave. On the blue row they move back and forth along the direction of travel, making compressions and stretched regions: a longitudinal wave. Sound in air is longitudinal. Water waves are a mixture of both.'}]};

/* 15.2 periodic waves */
SC.periodic=(K)=>{ground(K);const s=beads(K,60,-7,7,C.gold,3);const hi=K.ball(C.hot,.18);const lam=K.line(0x3fe0c5,[K.V(),K.V()]),la=K.line(0x3fe0c5,[K.V(),K.V()]),lb=K.line(0x3fe0c5,[K.V(),K.V()]);const crest=K.ball(C.green,.13);
 return{view:{r:13,th:0,ph:.12,ty:2.6},update(t,step,st){const lm=4.6,k=2*Math.PI/lm,w=2.4;s.set(x=>.9*Math.sin(k*x-w*t));hi.position.copy(s.ms[30].position);
  const xc=((w*t/k+lm/4)%lm)-lm;crest.position.set(xc,3.9,0);crest.visible=step>=1;lam.visible=la.visible=lb.visible=step>=1;lam.setPts([K.V(xc,4.4,0),K.V(xc+lm,4.4,0)]);la.setPts([K.V(xc,4.2,0),K.V(xc,4.6,0)]);lb.setPts([K.V(xc+lm,4.2,0),K.V(xc+lm,4.6,0)]);
  const L=[['p',K.V(s.ms[30].position.x+.5,s.ms[30].position.y+.4,0),'one point: SHM',H.hot]];if(step>=1)L.push(['l',K.V(xc+lm/2,4.8,0),'wavelength λ',H.green]);if(step>=2)L.push(['v',K.V(0,5.5,0),'v = λf',H.white]);return L}}};
LS['15-2']={audio:A15+'15-2.mp3',title:'Periodic waves',scene:'periodic',steps:[
{h:'A periodic wave',say:'If one end of a string is moved up and down in simple harmonic motion, a periodic wave travels along it. Every point on the string, like the red bead, then moves in simple harmonic motion too, with the same frequency as the source.'},
{h:'Wavelength',say:'The wavelength, lambda, is the distance from one crest to the next: the length of one complete repeat of the pattern. Watch the green crest move: in one period, it travels exactly one wavelength.'},
{h:'Wave speed',eq:String.raw`v = \lambda f`,say:'Travelling one wavelength in one period means the wave speed is lambda over T, or lambda times f. The speed is set by the medium; the frequency is set by the source. So in a given medium, doubling the frequency halves the wavelength.'}]};

/* 15.3 wave function */
SC.wavefn=(K)=>{ground(K);const gr=graph(K,{o:K.V(-5,1.2,0),w:10,h:3.4,x0:0,x1:10,y0:-1.3,y1:1.3});const c=gr.curve(C.gold),c2=gr.curve(C.cyan),dt=gr.dot(C.hot),ln=gr.seg(C.hot);
 return{view:{r:12,th:0,ph:.1,ty:3},update(t,step){const k=1.2,w=1.8,s=step>=2?1:-1;c.set(x=>Math.cos(k*x+s*w*t),0,10);c2.l.visible=step===1;c2.set(x=>Math.cos(k*x+s*w*(t-.6)),0,10);const yp=Math.cos(k*5+s*w*t);dt.set(5,yp);ln.set(5,0,5,yp);
  const L=[['e',gr.at(5,1.55),step>=2?'y = A cos(kx + ωt): moves −x':'y = A cos(kx − ωt): moves +x',H.gold],['p',gr.at(5.4,yp),'y(5,t)',H.hot]];if(step===1)L.push(['o',gr.at(1.2,-1.05),'earlier snapshot',H.blue]);return L}}};
LS['15-3']={audio:A15+'15-3.mp3',title:'The wave function',scene:'wavefn',steps:[
{h:'One formula for the whole wave',eq:String.raw`y(x,t) = A\cos(kx - \omega t)`,say:'A wave function gives the displacement y of every point x at every time t. For a sinusoidal wave it is A cos of k x minus omega t. Here k is the wave number, two pi over lambda, and omega is the angular frequency.'},
{h:'Snapshots and histories',say:'Freeze the time and you get a snapshot of the whole wave, like a photograph; the blue curve was a moment earlier. Fix one point, like the red dot, and you get its history: it moves up and down in simple harmonic motion.'},
{h:'Direction from the sign',eq:String.raw`v = \frac{\omega}{k}`,say:'The sign tells the direction. With k x minus omega t, the wave moves toward positive x. With k x plus omega t, it moves toward negative x, as it does now. Either way the wave speed is omega over k, which equals lambda times f.'}]};

/* 15.4 wave speed on a string */
SC.string=(K)=>{ground(K);const a=beads(K,70,-7,7,C.gold,3.8),b=beads(K,70,-7,7,C.green,1.4);const pu=(x,c,v,t)=>.8*Math.exp(-((x-c-v*t)**2)/.25);
 return{view:{r:13,th:0,ph:.12,ty:2.6},update(t,step,st){const tt=st%4.5;a.set(x=>pu(x,-6.5,3,tt));b.set(x=>pu(x,-6.5,step>=1?1.5:3,tt));
  return[['a',K.V(-5,5.1,0),step>=1?'tension F':'v = √(F/μ)',H.gold],['b',K.V(-5,2.7,0),step>=1?(step>=2?'heavier string (4μ): half speed':'quarter tension: half speed'):'same string',H.green]]}}};
LS['15-4']={audio:A15+'15-4.mp3',title:'Wave speed on a string',scene:'string',steps:[
{h:'What sets the speed',eq:String.raw`v = \sqrt{\frac{F}{\mu}}`,say:'Flick a stretched string and a pulse races along it. Its speed depends on two things: the tension F pulling the string tight, and mu, the mass per unit length. The speed is the square root of F over mu.'},
{h:'Tension',say:'Loosen the lower string to a quarter of the tension, and its pulse travels at half the speed. Tension provides the restoring force that passes the disturbance along: the tighter the string, the faster the pulse.'},
{h:'Mass per length',say:'Alternatively, use a string four times heavier per metre at the same tension. Again the pulse goes half as fast, because the heavier string has more inertia. That is why the thick bass strings of a guitar play the lowest notes, and why tuning a guitar means adjusting the tension.'}]};

/* 15.5 energy carried */
SC.waveE=(K)=>{const T=K.T;ground(K);const src=K.ball(C.gold,.25);src.position.y=2.5;const shells=[0,1,2,3].map(i=>{const m=new T.Mesh(new T.SphereGeometry(1,40,24),new T.MeshBasicMaterial({color:0x7fd0ff,transparent:true,opacity:.18,wireframe:true}));m.position.y=2.5;K.scene.add(m);return m});
 const br=bars(K,K.V(5,0,0),[{name:'A',color:C.green,css:H.green},{name:'P ∝ A²',color:C.hot,css:H.hot}],{scale:.9,w:.7,gap:.9});
 return{view:{r:14,th:.2,ph:.2,ty:2.5},update(t,step,st){shells.forEach((m,i)=>{const r=.6+((t*1.2+i*1.3)%5.2);m.scale.setScalar(r);m.material.opacity=.3/(r*.6)});const A=step>=1?(st%6<3?1:2):1;br.set([A,A*A]);
  const L=br.labels();if(step>=1)L.push(['x',br.top(1),A===2?'×4':'×1',H.hot]);if(step===0)L.push(['i',K.V(0,5.6,0),'I = P / 4πr²',H.white]);return L}}};
LS['15-5']={audio:A15+'15-5.mp3',title:'Energy carried by waves',scene:'waveE',steps:[
{h:'Waves carry energy',eq:String.raw`I = \frac{P}{4\pi r^2}`,say:'A wave carries energy away from its source, even though the medium does not travel. Waves spreading out in three dimensions spread their power over ever larger spheres. Intensity, the power per square metre, falls as one over r squared: twice as far away means one quarter the intensity.'},
{h:'Power and amplitude',eq:String.raw`P_{\rm av} = \tfrac12\sqrt{\mu F}\,\omega^2A^2`,say:'The power of a wave grows with the square of its amplitude and the square of its frequency. Double the amplitude, and the power becomes four times larger, as the bars show. This is why a tsunami with a slightly bigger amplitude can carry vastly more energy.'}]};

/* 15.6 superposition */
SC.superp=(K)=>{ground(K);const a=beads(K,80,-7,7,C.gold,4.6,0,.06),b=beads(K,80,-7,7,C.cyan,3.4,0,.06),s=beads(K,80,-7,7,C.hot,1.4,0,.08);const g=(x,c)=>Math.exp(-((x-c)**2)/.5);
 return{view:{r:13,th:0,ph:.12,ty:3},update(t,step,st){const tt=(st%6)-3,sgn=step>=1?-1:1;const fa=x=>.7*g(x,2*tt-0),fb=x=>sgn*.7*g(x,-2*tt);a.set(x=>fa(x+0));b.set(fb);s.set(x=>fa(x)+fb(x));
  return[['a',K.V(-6,5.2,0),'wave 1 →',H.gold],['b',K.V(6,4,0),'← wave 2',H.blue],['s',K.V(-5,2.2,0),'sum: y = y₁ + y₂',H.hot]].concat(Math.abs(tt)<.4?[['c',K.V(0,2.8,0),step>=1?'destructive':'constructive',H.white]]:[])}}};
LS['15-6']={audio:A15+'15-6.mp3',title:'Superposition and interference',scene:'superp',steps:[
{h:'Waves add',eq:String.raw`y = y_1 + y_2`,say:'When two waves meet, the total displacement is simply the sum of the two separate displacements. This is the principle of superposition. The red string shows the sum. Two upward pulses add to make a pulse twice as tall: constructive interference. Then they pass straight through each other, unchanged.'},
{h:'Cancelling',say:'Now one pulse is upside down. Where they overlap, they cancel, and for an instant the string is flat: destructive interference. The energy is not lost; it is stored in the moving string, and the pulses reappear. Noise cancelling headphones use exactly this idea, adding an inverted copy of the noise.'}]};

/* 15.7 standing waves */
SC.standing=(K)=>{const T=K.T;ground(K);const s=beads(K,90,-6,6,C.gold,2.8,0,.06);const posts=[-6,6].map(x=>{const m=K.box(0x8899cc,.2,3,.4);m.position.set(x,1.5,0);return m});const nodes=[];for(let i=0;i<4;i++){const m=new T.Mesh(new T.SphereGeometry(.13,12,8),new T.MeshBasicMaterial({color:0x3fe0c5}));K.scene.add(m);nodes.push(m)}const ev=[1,-1].map(()=>K.line(0x7d97ff,[K.V(),K.V()],true));
 return{view:{r:12,th:0,ph:.12,ty:2.4},update(t,step){const n=step===0?1:step===1?2:3,L=12;ev.forEach((l,j)=>{const p=[];for(let i=0;i<=120;i++){const x=-6+12*i/120;p.push(K.V(x,2.8+(j?-1:1)*1.1*Math.sin(n*Math.PI*(x+6)/L),0))}l.setPts(p)});const w=2.2*n;s.set(x=>1.1*Math.sin(n*Math.PI*(x+6)/L)*Math.cos(w*t));nodes.forEach((m,i)=>{m.visible=i<n-1;m.position.set(-6+L*(i+1)/n,2.8,0)});
  return[['n',K.V(0,4.4,0),'n = '+n+':  f = '+n+'f₁',H.gold]].concat(n>1?[['nd',K.V(-6+L/n,2.3,0),'node',H.green]]:[],[['an',K.V(-6+L/(2*n),2.8+1.4,0),'antinode',H.hot]])}}};
LS['15-7']={audio:A15+'15-7.mp3',title:'Standing waves and normal modes',scene:'standing',steps:[
{h:'Standing waves',eq:String.raw`f_1 = \frac{v}{2L}`,say:'A wave on a string fixed at both ends reflects back and forth. The reflections interfere to make a standing wave, which does not seem to travel at all. The simplest pattern has one loop. Its wavelength is twice the string’s length, giving the fundamental frequency, v over two L.'},
{h:'Nodes and antinodes',say:'The second mode has two loops. Points that never move are nodes; points that move the most are antinodes. Adjacent nodes are half a wavelength apart. This mode has twice the fundamental frequency.'},
{h:'Harmonics',eq:String.raw`f_n = n\frac{v}{2L}`,say:'The third mode has three loops and three times the frequency. These are the normal modes, or harmonics. A real guitar string vibrates in many of them at once, and the mix of harmonics gives each instrument its own tone colour.'}]};
})();
