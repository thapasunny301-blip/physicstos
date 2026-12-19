/* Physicstos 3D lessons · Chapters 12–13, Fluid mechanics; gravitation. Original scenes and narration. */
(()=>{
const SC=window.PT_SCENES=window.PT_SCENES||{},LS=window.PT_LESSONS=window.PT_LESSONS||{};const {C,H,ground,graph,bars}=window.PT_LK;const A12='media/ch12/',A13='media/ch13/';
const water=(K,w,h,d,x=0,y=0,z=0)=>{const T=K.T;const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshPhysicalMaterial({color:0x2a7fd6,transparent:true,opacity:.45,roughness:.1}));m.position.set(x,y+h/2,z);K.scene.add(m);const e=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w,h,d)),new T.LineBasicMaterial({color:0xaad4ff}));e.position.copy(m.position);K.scene.add(e);return m};

/* 12.1 pressure grows with depth */
SC.depth=(K)=>{ground(K);water(K,4,5,3,0,0,0);const arrows=[];for(let i=0;i<5;i++){const d=.5+i;const a=[K.arrow(C.hot,.05),K.arrow(C.hot,.05),K.arrow(C.hot,.05)];arrows.push({d,a})}const diver=K.ball(C.gold,.25);
 return{view:{r:12,th:.5,ph:.2,ty:2.4},update(t,step,st){arrows.forEach(({d,a})=>{const y=5-d,len=.25+d*.22;a.forEach(o=>o.visible=step>=1);a[0].set(K.V(-1.9-len,y,0),K.V(len,0,0));a[1].set(K.V(1.9+len,y,0),K.V(-len,0,0));a[2].set(K.V(0,y-len-.05,1.4),K.V(0,len,0))});
  const dy=4.5-((st*.4)%4);diver.position.set(.8,dy,0);const p=1.01e5+1000*9.8*(5-dy);
  return[['p',K.V(.8,dy+.5,0),'p = '+(p/1000).toFixed(0)+' kPa',H.gold]].concat(step>=1?arrows.map(({d},i)=>['a'+i,K.V(-3.2-d*.22,5-d,0),'depth '+d.toFixed(1)+' m',H.hot]):[],step>=2?[['eq',K.V(0,5.6,0),'p = p₀ + ρgh',H.white]]:[])}}};
LS['12-1']={audio:A12+'12-1.mp3',title:'Density and pressure',scene:'depth',steps:[
{h:'Density and pressure',eq:String.raw`\rho = \frac{m}{V},\quad p = \frac{F}{A}`,say:'Density is mass per unit volume: water is one thousand kilograms per cubic metre. Pressure is force per unit area, measured in pascals. A fluid pushes on every surface it touches, at right angles to that surface.'},
{h:'Deeper means more pressure',say:'Watch a diver sink in this tank. The deeper she goes, the more water is stacked above her, and the harder the water pushes. The arrows show that at any depth the push is the same in every direction: sideways, up and down.'},
{h:'The formula',eq:String.raw`p = p_0 + \rho gh`,say:'The pressure at depth h is the pressure at the surface plus rho g h, the weight of the column of fluid above each square metre. Every ten metres of water adds about one atmosphere. The shape and width of the container do not matter, only the depth.'}]};

/* 12.2 buoyancy on a spring scale */
SC.buoy=(K)=>{ground(K);water(K,4,3,3,0,0,0);const blk=K.box(0x8a5a3a,1,1,1),line=K.line(0xffffff,[K.V(),K.V()]),scale=K.box(0xdddddd,.4,.8,.3);scale.position.set(0,6.4,0);const Bf=K.arrow(C.green,.08),Wf=K.arrow(0xffffff,.08);
 const disp=new K.T.Mesh(new K.T.BoxGeometry(1,1,1),new K.T.MeshBasicMaterial({color:0x7fd0ff,transparent:true,opacity:.5}));disp.position.set(3.4,.5,0);K.scene.add(disp);
 return{view:{r:12,th:.25,ph:.12,ty:3},update(t,step,st){const y=step===0?4.5:Math.max(1.2,4.5-st*.5);blk.position.set(0,y,0);line.setPts([K.V(0,6,0),K.V(0,y+.5,0)]);const sub=Math.max(0,Math.min(1,3-(y-.5)));const W=60,B=sub*25;
  Bf.visible=step>=1&&sub>0;Bf.set(K.V(.7,y,0),K.V(0,B*.04,0));Wf.set(K.V(.7,y,0),K.V(0,-W*.04,0));disp.visible=step>=2;disp.scale.set(1,Math.max(.01,sub),1);disp.position.y=sub/2;
  return[['r',K.V(.8,6.6,0),'scale reads '+(W-B).toFixed(0)+' N',H.gold],['w',K.V(1.5,y-1.2,0),'weight 60 N',H.white]].concat(Bf.visible?[['b',K.V(1.4,y+B*.04,0),'buoyant force '+B.toFixed(0)+' N',H.green]]:[],step>=2?[['d',K.V(3.4,sub+.4,0),'water displaced: weighs '+B.toFixed(0)+' N',H.blue]]:[])}}};
LS['12-2']={audio:A12+'12-2.mp3',title:'Buoyancy and Archimedes’ principle',scene:'buoy',steps:[
{h:'Lighter in water',say:'A block hangs from a spring scale, which reads its weight: sixty newtons. Now we lower it into water.'},
{h:'The buoyant force',say:'As the block goes under, the reading drops. The water pushes up on the block. Pressure is greater at the bottom of the block than at its top, because the bottom is deeper, so the net push is upward. This is the buoyant force.'},
{h:'Archimedes’ principle',eq:String.raw`B = \rho_{\rm fluid}V_{\rm sub}g`,say:'How big is it? Exactly the weight of the fluid the block pushes aside, shown as the pale blue block. This is Archimedes’ principle. A fully submerged block feels a buoyant force equal to the density of the fluid times its volume times g.'},
{h:'Floating',say:'If an object’s average density is less than the fluid’s, the buoyant force can equal its weight before it is fully under, so it floats. A steel ship floats because its hollow hull displaces a huge volume of water.'}]};

/* 12.3 continuity: particles speed up in a narrow pipe */
const pipeR=x=>x<-1?1.2:x>1?.6:1.2-.3*(x+1);
SC.cont=(K)=>{const T=K.T;ground(K);const pts=[];for(let x=-7;x<=7;x+=.1){pts.push(K.V(x,2+pipeR(x),0))}K.line(0xaad4ff,pts);K.line(0xaad4ff,pts.map(p=>K.V(p.x,4-p.y,0)));
 const P=[];for(let i=0;i<90;i++){const m=new T.Mesh(new T.SphereGeometry(.08,8,6),new T.MeshBasicMaterial({color:0x7fd0ff}));m.userData={x:-7+Math.random()*14,f:Math.random()*2-1,z:Math.random()*2-1};K.scene.add(m);P.push(m)}const s1=K.box(C.hot,.05,2.4,.05),s2=K.box(C.hot,.05,1.2,.05);
 return{view:{r:12,th:0,ph:.15,ty:2},update(t,step,st){P.forEach(m=>{const r=pipeR(m.userData.x),v=1.44/(r*r);m.userData.x+=v*.016;if(m.userData.x>7)m.userData.x=-7;m.position.set(m.userData.x,2+m.userData.f*r*.9,m.userData.z*r*.5)});
  s1.visible=s2.visible=step>=1;const u=(st*1)%3;s1.position.set(-6+u*1,2,0);s2.position.set(2+u*4,2,0);
  return[['a',K.V(-4,3.6,0),'wide: slow',H.blue],['b',K.V(4,3,0),'narrow: fast',H.hot]].concat(step>=1?[['eq',K.V(0,4.6,0),'A₁v₁ = A₂v₂',H.white]]:[])}}};
LS['12-3']={audio:A12+'12-3.mp3',title:'Fluid flow and continuity',scene:'cont',steps:[
{h:'Steady flow',say:'Water flows steadily through a pipe that narrows. Follow the particles: in the wide part they drift slowly, and in the narrow part they race.'},
{h:'The continuity equation',eq:String.raw`A_1v_1 = A_2v_2`,say:'Water cannot pile up or disappear, so the same volume must pass every section each second. The flow rate, area times speed, is the same everywhere. Halve the diameter and the area drops to a quarter, so the speed goes up four times.'},
{h:'Everyday examples',say:'That is why putting your thumb over a hose makes the water spray faster, why rivers rush through narrow gorges, and why blood slows down in the huge total area of the capillaries.'}]};

/* 12.4 Bernoulli: pressure columns along the pipe */
SC.bern=(K)=>{const T=K.T;ground(K);const pts=[];for(let x=-7;x<=7;x+=.1)pts.push(K.V(x,2+pipeR(x),0));K.line(0xaad4ff,pts);K.line(0xaad4ff,pts.map(p=>K.V(p.x,4-p.y,0)));
 const P=[];for(let i=0;i<70;i++){const m=new T.Mesh(new T.SphereGeometry(.08,8,6),new T.MeshBasicMaterial({color:0x7fd0ff}));m.userData={x:-7+Math.random()*14,f:Math.random()*2-1};K.scene.add(m);P.push(m)}
 const cols=[[-4,1.2],[4,.6]].map(([x,r])=>{const tube=K.line(0xffffff,[K.V(x,2+r,0),K.V(x,7,0)]);const w=K.box(0x2a7fd6,.25,1,.25);return{x,r,w}});
 return{view:{r:13,th:0,ph:.1,ty:3.2},update(t,step){P.forEach(m=>{const r=pipeR(m.userData.x);m.userData.x+=1.44/(r*r)*.016;if(m.userData.x>7)m.userData.x=-7;m.position.set(m.userData.x,2+m.userData.f*r*.9,0)});
  cols.forEach(c=>{const h=c.r>1?3.4:1.2;c.w.visible=step>=1;c.w.scale.y=h;c.w.position.set(c.x,2+c.r+h/2,0)});
  return step>=1?[['a',K.V(-4,6.9,0),'slow: high pressure',H.blue],['b',K.V(4,4.2,0),'fast: low pressure',H.hot]].concat(step>=2?[['eq',K.V(0,7.6,0),'p + ½ρv² + ρgy = constant',H.white]]:[]):[]}}};
LS['12-4']={audio:A12+'12-4.mp3',title:'Bernoulli’s equation',scene:'bern',steps:[
{h:'A surprise',say:'Water flows from a wide pipe into a narrow one, speeding up as it goes. Thin vertical tubes measure the pressure at each place: the water rises higher where the pressure is greater.'},
{h:'Faster means lower pressure',say:'The column is high above the slow, wide part, and low above the fast, narrow part. Where a fluid moves faster, its pressure is lower. That surprises most people at first.'},
{h:'Energy explains it',eq:String.raw`p + \tfrac12\rho v^2 + \rho gy = \text{constant}`,say:'To speed the water up, something must push it forward: the higher pressure behind it. Applying the work energy theorem to a moving parcel of fluid gives Bernoulli’s equation: pressure plus kinetic energy per volume plus potential energy per volume stays constant along a streamline.'},
{h:'Uses',say:'Bernoulli’s equation explains Venturi flow meters, perfume sprayers, why a strong wind can lift a roof, and part of how aircraft wings and spinning balls get their sideways push.'}]};

/* 12.5 viscosity: laminar profile vs turbulence */
SC.visc=(K)=>{const T=K.T;ground(K);K.line(0xaad4ff,[K.V(-7,3.2,0),K.V(7,3.2,0)]);K.line(0xaad4ff,[K.V(-7,.8,0),K.V(7,.8,0)]);
 const lay=[];for(let j=0;j<9;j++){const y=.95+j*.26,u=(y-2)/1.2,v=1-u*u;lay.push({y,v,ms:Array.from({length:10},(_,i)=>{const m=new T.Mesh(new T.SphereGeometry(.07,8,6),new T.MeshBasicMaterial({color:0x7fd0ff}));m.userData={x:-7+i*1.4};K.scene.add(m);return m})})}
 const arr=lay.map(l=>K.arrow(C.gold,.03));const tp=[];for(let i=0;i<120;i++){const m=new T.Mesh(new T.SphereGeometry(.07,8,6),new T.MeshBasicMaterial({color:0xff9a7a}));m.userData={x:Math.random()*14-7,y:1+Math.random()*2,ph:Math.random()*6};K.scene.add(m);tp.push(m)}
 return{view:{r:12,th:0,ph:.08,ty:2},update(t,step){const turb=step>=2;lay.forEach((l,j)=>{l.ms.forEach(m=>{m.visible=!turb;m.userData.x+=l.v*.05;if(m.userData.x>7)m.userData.x=-7;m.position.set(m.userData.x,l.y,0)});arr[j].visible=step===1;arr[j].set(K.V(-6.8,l.y,.2),K.V(l.v*2.2+.01,0,0))});
  tp.forEach(m=>{m.visible=turb;const d=m.userData;d.x+=.09;d.ph+=.15;if(d.x>7)d.x=-7;m.position.set(d.x,Math.max(.9,Math.min(3.1,d.y+.35*Math.sin(d.ph+d.x))),.3*Math.cos(d.ph*1.3))});
  return turb?[['t',K.V(0,3.8,0),'turbulent: eddies and swirls (high Reynolds number)',H.hot]]:[['l',K.V(0,3.8,0),'laminar: smooth layers',H.blue]].concat(step===1?[['p',K.V(-4,2,0),'fastest in the middle',H.gold]]:[])}}};
LS['12-5']={audio:A12+'12-5.mp3',title:'Viscosity and turbulence',scene:'visc',steps:[
{h:'Internal friction',say:'Real fluids have viscosity: internal friction between layers sliding past each other. Honey is very viscous; air hardly at all. In slow flow through a pipe, the fluid moves in smooth layers. This is laminar flow.'},
{h:'The speed profile',say:'The layer touching the wall is held still, and each layer drags on its neighbours. So the speed is greatest in the middle of the pipe and falls to zero at the walls. A pressure difference is needed to keep the fluid moving against this friction.'},
{h:'Turbulence',eq:String.raw`Re = \frac{\rho vD}{\eta}`,say:'At higher speeds the smooth layers break up into chaotic swirls and eddies: turbulent flow. The Reynolds number predicts when this happens. In pipes, flow is usually laminar below about two thousand and turbulent above. Turbulence wastes energy, which is why aircraft and cars are shaped to delay it.'}]};

/* 13.1 inverse-square gravitation */
SC.grav=(K)=>{ground(K);const a=K.ball(C.gold,.8),b=K.ball(C.blue,.5),fa=K.arrow(C.hot,.08),fb=K.arrow(C.hot,.08);
 return{view:{r:12,th:0,ph:.2,ty:1.5},update(t,step,st){const d=step===0?4:step===1?(st%8<4?4:8):3+2*(1+Math.sin(st*.6));a.position.set(-d/2,1.4,0);b.position.set(d/2,1.4,0);const F=16/(d*d)*2.5;fa.set(K.V(-d/2+.85,1.4,0),K.V(F,0,0));fb.set(K.V(d/2-.55,1.4,0),K.V(-F,0,0));
  return[['m1',K.V(-d/2,2.6,0),'m₁',H.gold],['m2',K.V(d/2,2.3,0),'m₂',H.blue],['r',K.V(0,.3,1),'r = '+d.toFixed(1)+' m',H.white],['F',K.V(0,3.4,0),'F ∝ 1/r²: '+(16/(d*d)).toFixed(2)+' units',H.hot]]}}};
LS['13-1']={audio:A13+'13-1.mp3',title:'Newton’s law of gravitation',scene:'grav',steps:[
{h:'Every mass attracts every mass',eq:String.raw`F_g = \frac{Gm_1m_2}{r^2}`,say:'Every particle of matter attracts every other particle. Newton’s law of gravitation says the force is proportional to the product of the two masses, and inversely proportional to the square of the distance between their centres.'},
{h:'The inverse square',say:'Double the distance and the force drops to a quarter. Triple it, and the force drops to a ninth. The two forces are always equal and opposite, a third law pair, even when one mass is much bigger.'},
{h:'Very weak',eq:String.raw`G = 6.67\times10^{-11}\ \text{N m}^2/\text{kg}^2`,say:'The gravitational constant G is tiny. Two people a metre apart attract each other with less than a millionth of a newton. Gravity only becomes strong when at least one mass is enormous, like a planet or a star. Henry Cavendish first measured G in 1798.'}]};

/* 13.2 g weakens with height */
SC.gfield=(K)=>{const T=K.T;const e=new T.Mesh(new T.SphereGeometry(3,64,40),K.mat(0x2a6fd6,{roughness:.6}));K.scene.add(e);const at=new T.Mesh(new T.SphereGeometry(3.15,48,32),new T.MeshBasicMaterial({color:0x7fb0ff,transparent:true,opacity:.12}));K.scene.add(at);
 const arr=[1,1.5,2,3].map(f=>({f,a:K.arrow(C.hot,.07),o:K.ball(C.gold,.15)}));const iss=K.ball(0xdddddd,.18);
 return{view:{r:16,th:.3,ph:.2,ty:0},update(t,step){arr.forEach(({f,a,o})=>{const p=K.V(3*f,0,0);o.position.copy(p);a.set(p,K.V(-2.2/(f*f),0,0))});const ang=t*.4;iss.visible=step>=2;iss.position.set(3.2*Math.cos(ang),3.2*Math.sin(ang)*.3,3.2*Math.sin(ang));
  return arr.map(({f},i)=>['g'+i,K.V(3*f,.6,0),(f===1?'surface ':'')+'g = '+(9.8/(f*f)).toFixed(1)+' m/s²',H.hot]).concat(step>=2?[['i',iss.position.clone().add(K.V(0,.4,0)),'ISS: g ≈ 8.7 m/s², falling around Earth',H.white]]:[])}}};
LS['13-2']={audio:A13+'13-2.mp3',title:'Weight and gravity',scene:'gfield',steps:[
{h:'Weight is gravity',eq:String.raw`g = \frac{GM_E}{R_E^2}`,say:'Your weight is the gravitational pull of the whole Earth on you. Treating Earth as a point at its centre, g equals G times Earth’s mass divided by its radius squared: nine point eight metres per second squared.'},
{h:'Further away, weaker',say:'Move away from Earth and g falls with the square of the distance from the centre. At two Earth radii from the centre it is a quarter as strong; at three, a ninth. The arrows show the shrinking pull.'},
{h:'Weightless, not gravity-less',say:'The International Space Station orbits only four hundred kilometres up, where g is still almost nine metres per second squared. The astronauts float because they and the station are falling around Earth together, not because gravity has vanished.'}]};

/* 13.3 gravity well */
SC.well=(K)=>{const T=K.T;const geo=new T.PlaneGeometry(20,20,120,120);const pos=geo.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),r=Math.max(.9,Math.hypot(x,y));pos.setZ(i,-6/r)}geo.computeVertexNormals();
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:0x2448d8,wireframe:true}));m.rotation.x=-Math.PI/2;m.position.y=4;K.scene.add(m);const b=K.ball(C.gold,.25),pl=K.ball(C.blue,.9);pl.position.set(0,4-6/.9+.5,0);
 return{view:{r:16,th:.4,ph:.5,ty:0},update(t,step,st){const r=step===0?8:step===1?Math.max(1.4,8-st*.7):1.4+((st*1.2)%6.6);const y=4-6/r+.25;b.position.set(r,y,0);
  return[['u',K.V(r,y+.6,0),'U = −GMm/r',H.gold],['z',K.V(-9,4.4,0),'U = 0 far away',H.white]].concat(step>=2?[['e',K.V(0,5.4,0),'to climb out: add energy',H.green]]:[])}}};
LS['13-3']={audio:A13+'13-3.mp3',title:'Gravitational potential energy',scene:'well',steps:[
{h:'A gravity well',eq:String.raw`U = -\frac{GMm}{r}`,say:'Far from Earth, the simple formula m g y no longer works, because g changes with distance. The general gravitational potential energy is minus G M m over r. This surface shows it as a well: the depth at each point is the potential energy there.'},
{h:'Why negative',say:'We choose U equals zero infinitely far away. As an object falls toward the planet, gravity does positive work, so its potential energy drops below zero. The closer it gets, the deeper in the well, and the more negative U becomes.'},
{h:'Climbing out',say:'To lift an object back out, you must supply energy. The total energy needed to escape completely from a planet’s surface equals G M m over R. Near the surface, the change in this potential energy for a small height reduces to m g times the height, so the two formulas agree.'}]};

/* 13.4 Newton's cannon */
SC.cannon=(K)=>{const T=K.T;const e=new T.Mesh(new T.SphereGeometry(3,64,40),K.mat(0x2a6fd6,{roughness:.7}));K.scene.add(e);const mt=new T.Mesh(new T.ConeGeometry(.5,.8,16),K.mat(0x777777));mt.position.set(0,3.25,0);K.scene.add(mt);
 const tr=[0,1,2,3].map(i=>K.trail([C.hot,C.orange,C.gold,C.green][i],900));const balls=[0,1,2,3].map(i=>K.ball([C.hot,C.orange,C.gold,C.green][i],.12));const GM=9.8*9;
 const st0=()=>[.45,.65,.85,1].map(f=>({p:K.V(0,3.65,0),v:K.V(f*Math.sqrt(GM/3.65),0,0),done:false}));let S=st0(),last=0;
 return{view:{r:15,th:0,ph:.05,ty:-.5},enter(){S=st0();tr.forEach(x=>x.clear())},update(t,step){let dt=Math.max(0,Math.min(.05,t-last));last=t;S.forEach((s,i)=>{if(s.done||i>step)return;for(let k=0;k<8;k++){const r=s.p.length(),a=s.p.clone().multiplyScalar(-GM/(r*r*r));s.v.add(a.multiplyScalar(dt/8));s.p.add(s.v.clone().multiplyScalar(dt/8));if(s.p.length()<3.05){s.done=true;break}}balls[i].position.copy(s.p);balls[i].visible=true;tr[i].push(s.p)});
  balls.forEach((b,i)=>{if(i>step)b.visible=false});return[['m',K.V(0,4.3,0),'cannon on a high mountain',H.white]].concat(step>=3?[['o',K.V(0,-4.3,0),'fast enough: it never lands',H.green]]:[])}}};
LS['13-4']={audio:A13+'13-4.mp3',title:'Satellites and orbits',scene:'cannon',steps:[
{h:'Newton’s cannon',say:'Newton imagined a cannon on top of a very high mountain, firing balls horizontally. A slow ball curves down and lands near the mountain.'},
{h:'Faster',say:'Fire faster and the ball lands further away, because Earth’s surface curves away beneath it as it falls.'},
{h:'Faster still',say:'Faster again, and the ball travels a large part of the way round the planet before it lands.'},
{h:'Orbit',eq:String.raw`v = \sqrt{\frac{GM}{r}}`,say:'At the right speed, the ground curves away exactly as fast as the ball falls. It falls forever without ever landing: it is in orbit. For a circular orbit, gravity provides the centripetal force, which gives v equals the square root of G M over r. Low Earth orbit needs about seven point seven kilometres per second, whatever the satellite’s mass.'}]};

/* 13.5 Kepler: equal areas */
SC.kepler=(K)=>{const T=K.T;const sun=new T.Mesh(new T.SphereGeometry(.6,32,20),new T.MeshBasicMaterial({color:0xffcc33}));K.scene.add(sun);const a=6,e=.6,b=a*Math.sqrt(1-e*e),c=a*e;
 const pts=[];for(let i=0;i<=200;i++){const E=i/200*2*Math.PI;pts.push(K.V(a*Math.cos(E)-c,0,b*Math.sin(E)))}K.line(0xffffff,pts);const pl=K.ball(C.blue,.25);
 const wedges=[0,1].map(i=>{const m=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({color:i?0xff5a36:0x3fe0c5,transparent:true,opacity:.45,side:2}));K.scene.add(m);return m});
 const posAt=M=>{let E=M;for(let k=0;k<8;k++)E=E-(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return K.V(a*Math.cos(E)-c,0,b*Math.sin(E))};
 const fan=(m,M0,M1)=>{const v=[];for(let i=0;i<30;i++){const p=posAt(M0+(M1-M0)*i/30),q=posAt(M0+(M1-M0)*(i+1)/30);v.push(0,0,0,p.x,p.y,p.z,q.x,q.y,q.z)}m.geometry.setAttribute('position',new T.Float32BufferAttribute(v,3))};
 fan(wedges[0],-.35,.35);fan(wedges[1],Math.PI-.35,Math.PI+.35);
 return{view:{r:21,th:0,ph:1.05,ty:0,tx:-3.6},update(t,step){const p=posAt(t*.5);pl.position.copy(p);wedges.forEach(w=>w.visible=step>=1);
  return[['s',K.V(0,.9,0),'Sun at a focus',H.gold]].concat(step>=1?[['a',K.V(a-c+.5,0,1.5),'fast near the Sun',H.green],['b',K.V(-a-c-.4,0,1.5),'slow far away',H.hot],['eq',K.V(-2,0,-b-1),'equal times → equal areas',H.white]]:[],step>=2?[['t',K.V(-2,0,b+1.2),'T² ∝ a³',H.gold]]:[])}}};
LS['13-5']={audio:A13+'13-5.mp3',title:'Kepler’s laws',scene:'kepler',steps:[
{h:'First law: ellipses',say:'Johannes Kepler found three rules for planetary motion. First: each planet moves in an ellipse, with the Sun at one focus, not at the centre. This orbit is drawn very stretched so you can see the effect.'},
{h:'Second law: equal areas',say:'Second: the line from the Sun to the planet sweeps out equal areas in equal times. The two coloured wedges take the same time and have the same area. Near the Sun the planet moves fast; far away, it moves slowly. This follows from conservation of angular momentum.'},
{h:'Third law: periods',eq:String.raw`T^2 = \frac{4\pi^2}{GM}a^3`,say:'Third: the square of the orbital period is proportional to the cube of the orbit’s size. Newton showed that all three laws follow from his law of gravitation, and the third law lets astronomers weigh the Sun, planets and even distant black holes.'}]};

/* 13.6 escape speed */
SC.escape=(K)=>{const T=K.T;const e=new T.Mesh(new T.SphereGeometry(2.5,64,40),K.mat(0x8a8f9c,{roughness:.9}));K.scene.add(e);const GM=9.8*6.25,R=2.5;const sp=[.7,.9,1,1.15],col=[C.hot,C.orange,C.green,C.gold],hc=[H.hot,H.orange,H.green,H.gold];const bs=sp.map((f,i)=>K.ball(col[i],.15));
 const rAt=(f,tau)=>{let r=R,v=f*Math.sqrt(2*GM/R);const dt=.01;for(let k=0;k*dt<tau;k++){v-=GM/(r*r)*dt;r+=v*dt;if(r<=R)return R;if(r>1e4)return 1e4}return r};const Y=r=>R+8.5*(1-R/r);
 return{view:{r:22,th:0,ph:.05,ty:7.5},update(t,step,st){const tau=1+(st*.6)%10;const out=[];bs.forEach((b,i)=>{const show=step>=(i<2?0:i-1);b.visible=show;if(!show)return;const r=rAt(sp[i],tau);const y=Y(r),x=-4.5+i*3;b.position.set(x,y,0);out.push(['b'+i,K.V(x,y+.5,0),(sp[i]*11.2).toFixed(1)+' km/s'+(i>=2&&y>10.3?' ↑':''),hc[i]])});return out}}};
LS['13-6']={audio:A13+'13-6.mp3',title:'Escape speed',scene:'escape',steps:[
{h:'Up and back',say:'Launch balls straight up from a planet. The slower ones rise, stop, and fall back. Faster launches go higher, but gravity still pulls them home.'},
{h:'The escape speed',eq:String.raw`v_{\rm esc} = \sqrt{\frac{2GM}{R}}`,say:'There is a special speed at which the ball keeps going forever, slowing down but never quite stopping. Its kinetic energy exactly matches the energy needed to climb out of the gravity well: one half m v squared equals G M m over R. For Earth, the escape speed is eleven point two kilometres per second.'},
{h:'Faster than escape',say:'Launch faster still and the ball leaves with speed to spare. Escape speed does not depend on the object’s mass or the direction of launch. Small worlds like the Moon have low escape speeds, which is why they could not hold on to an atmosphere.'}]};

/* 13.7 black hole */
SC.bhole=(K)=>{const T=K.T;const bh=new T.Mesh(new T.SphereGeometry(1.2,48,32),new T.MeshBasicMaterial({color:0x000000}));K.scene.add(bh);const disk=new T.Mesh(new T.RingGeometry(1.8,4.2,96),new T.MeshBasicMaterial({color:0xff9a3a,transparent:true,opacity:.55,side:2}));disk.rotation.x=-Math.PI/2+.25;K.scene.add(disk);
 const hz=new T.Mesh(new T.SphereGeometry(1.25,32,20),new T.MeshBasicMaterial({color:0x7b2ff2,wireframe:true,transparent:true,opacity:.4}));K.scene.add(hz);
 const rays=[2.2,3,4.5,1.6].map((b,i)=>{const pts=[];let x=-9,y=b,vx=1,vy=0;for(let k=0;k<400;k++){const r=Math.hypot(x,y);if(r<1.2)break;const a=3/(r*r);vx-=a*x/r*.05;vy-=a*y/r*.05;const n=Math.hypot(vx,vy);vx/=n;vy/=n;x+=vx*.05;y+=vy*.05;pts.push(K.V(x,y,0))}return K.line(0xfff2a8,pts)});
 return{view:{r:13,th:0,ph:.15,ty:0},update(t,step){disk.rotation.z=t*.3;rays.forEach(r=>r.visible=step>=1);hz.visible=step>=2;return[['bh',K.V(0,-1.9,0),'black hole',H.white]].concat(step>=1?[['l',K.V(-5,3.6,0),'light bends',H.gold]]:[],step>=2?[['h',K.V(1.9,1.4,0),'event horizon R_S = 2GM/c²',H.purple]]:[])}}};
LS['13-7']={audio:A13+'13-7.mp3',title:'Black holes',scene:'bhole',steps:[
{h:'Extreme gravity',say:'If a large star collapses at the end of its life, its gravity can crush it so small that its escape speed exceeds the speed of light. Nothing can get out. It becomes a black hole. Gas swirling around it heats up and glows in a bright disk.'},
{h:'Bending light',say:'Even light is pulled by gravity. Rays passing near the black hole are bent; those that come too close spiral in and are lost. Einstein’s general relativity describes this as the curving of space and time itself.'},
{h:'The event horizon',eq:String.raw`R_S = \frac{2GM}{c^2}`,say:'The boundary of no return is the event horizon, at the Schwarzschild radius, two G M over c squared. For the Sun it would be only three kilometres. In 2019, the Event Horizon Telescope made the first image of the shadow of a black hole.'}]};
})();
