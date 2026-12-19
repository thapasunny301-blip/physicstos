/* Physicstos 3D lessons · Chapter 5, Applying Newton's laws. Original scenes and narration. */
(()=>{
const SC=window.PT_SCENES=window.PT_SCENES||{},LS=window.PT_LESSONS=window.PT_LESSONS||{};const {C,H,ground,graph}=window.PT_LK;const A='media/ch05/';

/* 5.1 traffic light in equilibrium */
SC.equil=(K)=>{ground(K);const p1=K.box(0x8899cc,.25,5,.25),p2=K.box(0x8899cc,.25,5,.25);p1.position.set(-5,2.5,0);p2.position.set(5,2.5,0);const P=K.V(.8,3.2,0),a1=K.V(-5,4.8,0),a2=K.V(5,4.8,0);
 const c1=K.line(0xffffff,[a1,P]),c2=K.line(0xffffff,[a2,P]);const light=K.box(0x222222,.6,1.4,.5);light.position.set(P.x,P.y-.8,0);['#ff3b30','#ffcc00','#34c759'].forEach((c,i)=>{const m=K.ball(parseInt(c.slice(1),16),.14);m.position.set(P.x,P.y-.35-i*.42,.27)});
 const t1=K.arrow(C.hot,.08),t2=K.arrow(C.blue,.08),w=K.arrow(0xffffff,.08),h1=K.arrow(C.hot,.04),v1=K.arrow(C.hot,.04),h2=K.arrow(C.blue,.04),v2=K.arrow(C.blue,.04);
 return{view:{r:12,th:0,ph:.1,ty:2.8},update(t,step){const d1=a1.clone().sub(P).normalize(),d2=a2.clone().sub(P).normalize();const W=1.3,T2=W*(-d1.x)/((-d1.x)*d2.y+d2.x*d1.y),T1=T2*d2.x/(-d1.x);
  w.visible=step>=1;w.set(P,K.V(0,-W,0));t1.visible=t2.visible=step>=1;t1.set(P,d1.clone().multiplyScalar(T1));t2.set(P,d2.clone().multiplyScalar(T2));
  [h1,v1,h2,v2].forEach(o=>o.visible=step>=2);h1.set(P.clone().add(K.V(0,-.02,0)),K.V(d1.x*T1,0,0));v1.set(P.clone().add(K.V(d1.x*T1,0,0)),K.V(0,d1.y*T1,0));h2.set(P,K.V(d2.x*T2,0,0));v2.set(P.clone().add(K.V(d2.x*T2,0,0)),K.V(0,d2.y*T2,0));
  const L=[['w',P.clone().add(K.V(.4,-W,0)),'weight',H.white]];if(step>=1)L.push(['1',P.clone().add(d1.clone().multiplyScalar(T1+.3)),'T₁',H.hot],['2',P.clone().add(d2.clone().multiplyScalar(T2+.3)),'T₂',H.blue]);if(step>=2)L.push(['h',P.clone().add(K.V(0,-.5,0)),'sideways parts cancel',H.white]);if(step>=3)L.push(['v',P.clone().add(K.V(0,1.4,0)),'upward parts = weight',H.gold]);return L}}};
LS['5-1']={audio:A+'5-1.mp3',title:'Objects in equilibrium',scene:'equil',steps:[
{h:'At rest',say:'A traffic light hangs from two cables tied between two poles. It is at rest, so it is in equilibrium. The net force on it is zero.'},
{h:'The forces',say:'Three forces act on the knot: the weight pulling down, and the two cable tensions pulling along the cables. Notice the cables are not equally steep.'},
{h:'Components',eq:String.raw`\sum F_x = 0:\ T_1\cos\alpha_1 = T_2\cos\alpha_2`,say:'Split each tension into horizontal and vertical parts. For equilibrium, the horizontal parts must cancel: the left pull equals the right pull.'},
{h:'Holding the weight',eq:String.raw`\sum F_y = 0:\ T_1\sin\alpha_1 + T_2\sin\alpha_2 = w`,say:'And the upward parts must add up to the weight. Two equations, two unknown tensions: solve them together. The steeper cable carries more of the load.'},
{h:'Shallow cables',say:'If the cables were nearly horizontal, only a tiny part of each tension would point up. To hold the same weight, the tensions would have to become huge. That is why a washing line pulled tight can snap under a small load.'}]};

/* 5.2 Atwood machine */
SC.atwood=(K)=>{ground(K);const T=K.T;const post=K.box(0x8899cc,.2,6,.2);post.position.set(0,3,-.6);const wheel=new T.Mesh(new T.TorusGeometry(.6,.08,12,40),K.mat(0xdddddd));wheel.position.set(0,5.6,0);K.scene.add(wheel);
 const m1=K.box(C.blue,.7,.7,.7),m2=K.box(C.hot,.8,1,.8),s1=K.line(0xffffff,[K.V(),K.V()]),s2=K.line(0xffffff,[K.V(),K.V()]);const T1=K.arrow(C.gold,.06),T2=K.arrow(C.gold,.06),W1=K.arrow(0xffffff,.06),W2=K.arrow(0xffffff,.06),acc=K.arrow(C.purple,.06);
 return{view:{r:10,th:0,ph:.1,ty:3},update(t,step,st){const g=9.8,ma=3,mb=5,a=(mb-ma)*g/(ma+mb),tt=step>=1?(st%2.6):0,d=.5*a*tt*tt*.12;const y1=2+d,y2=3.6-d;m1.position.set(-.6,y1,0);m2.position.set(.6,y2,0);s1.setPts([K.V(-.6,5.6,0),K.V(-.6,y1+.35,0)]);s2.setPts([K.V(.6,5.6,0),K.V(.6,y2+.5,0)]);wheel.rotation.z=-d/.6;
  const sh=step>=2;[T1,T2,W1,W2].forEach(o=>o.visible=sh);T1.set(K.V(-1.1,y1,0),K.V(0,1.1,0));T2.set(K.V(1.15,y2,0),K.V(0,1.1,0));W1.set(K.V(-1.1,y1,0),K.V(0,-.88,0));W2.set(K.V(1.15,y2,0),K.V(0,-1.47,0));acc.visible=step>=1;acc.set(K.V(2,y2+.3,0),K.V(0,-.9,0));
  const L=[['1',K.V(-.6,y1-.7,0),'3 kg',H.blue],['2',K.V(.6,y2-.8,0),'5 kg',H.hot]];if(step>=1)L.push(['a',K.V(2.9,y2,0),'a = '+a.toFixed(2)+' m/s²',H.purple]);if(sh)L.push(['t',K.V(-2,y1+.8,0),'T = 36.8 N',H.gold],['w1',K.V(-2,y1-.6,0),'29.4 N',H.white],['w2',K.V(2.2,y2-1.2,0),'49.0 N',H.white]);return L}}};
LS['5-2']={audio:A+'5-2.mp3',title:'Objects that accelerate',scene:'atwood',steps:[
{h:'An Atwood machine',say:'Two masses, three kilograms and five kilograms, hang on either side of a light pulley, joined by one string. Released from rest, the heavier mass falls and the lighter one rises.'},
{h:'The acceleration',eq:String.raw`a = \frac{(m_2 - m_1)g}{m_1 + m_2}`,say:'Only the difference in weights drives the motion, but both masses have to be accelerated. So the acceleration is the weight difference divided by the total mass: two times nine point eight over eight, which is two point four five metres per second squared. Much less than g.'},
{h:'Free-body diagrams',say:'Draw a free body diagram for each mass. The same string tension pulls up on both. For the light mass, tension minus weight equals m a. For the heavy mass, weight minus tension equals m a. Solving gives a tension of thirty six point eight newtons.'},
{h:'Checking the answer',say:'The tension lies between the two weights, twenty nine point four and forty nine newtons, as it must: it is enough to lift the light mass, but not enough to hold up the heavy one. Always check that an answer makes sense.'}]};

/* 5.3 friction on a tilting ramp */
SC.friction=(K)=>{ground(K);const T=K.T;const hinge=K.V(-4,0,0),Lr=8;const ramp=new T.Mesh(new T.BoxGeometry(Lr,.15,2),K.mat(0x8a6a4a,{roughness:.9}));ramp.receiveShadow=true;K.scene.add(ramp);const blk=K.box(C.purple,.9,.6,.9);
 const f=K.arrow(C.orange,.07),wp=K.arrow(C.hot,.07);const gr=graph(K,{o:K.V(1,2.5,-3),w:5,h:3,x0:0,x1:35,y0:0,y1:6});const cf=gr.curve(C.orange),dot=gr.dot(C.hot);
 return{view:{r:12,th:.1,ph:.25,ty:1.8},update(t,step,st){const ms=.5,mk=.35,thc=Math.atan(ms)*57.3;let th=step===0?8:step===1?Math.min(25,8+st*2.2):step===2?Math.min(30,25+st):30;const slide=th>thc;const r=th/57.3;
  ramp.position.set(hinge.x+Lr/2*Math.cos(r),Lr/2*Math.sin(r),0);ramp.rotation.z=r;const s=!slide?0:step===2?Math.min(5,Math.max(0,st-1.6)**2*.35):Math.min(5,(st%3.5)**2*.4),u=6-s;
  blk.position.set(hinge.x+u*Math.cos(r)-.4*Math.sin(r),u*Math.sin(r)+.4*Math.cos(r),0);blk.rotation.z=r;const dir=K.V(-Math.cos(r),-Math.sin(r),0);
  const fs=slide?mk*Math.cos(r)*9.8:9.8*Math.sin(r),pull=9.8*Math.sin(r);wp.visible=f.visible=step>=1;wp.set(blk.position,dir.clone().multiplyScalar(pull*.3));f.set(blk.position.clone().add(K.V(0,.05,0)),dir.clone().multiplyScalar(-fs*.3));
  cf.set(a=>{const rr=a/57.3;return a<=thc?9.8*Math.sin(rr):mk*9.8*Math.cos(rr)},0,th);dot.set(th,fs);
  return[['f',blk.position.clone().add(dir.clone().multiplyScalar(-fs*.3)).add(K.V(0,.5,0)),slide?'kinetic friction μₖN':'static friction',H.orange],['p',blk.position.clone().add(dir.clone().multiplyScalar(pull*.3)).add(K.V(0,-.4,0)),'mg sin θ',H.hot],['a',K.V(-3,.5,1.3),'θ = '+th.toFixed(0)+'°',H.white],['g',gr.at(17,7),'friction per kg vs angle',H.white]].concat(slide?[['s',gr.at(26,5.2),'slips! (tan θ = μₛ)',H.hot]]:[])}}};
LS['5-3']={audio:A+'5-3.mp3',title:'Friction',scene:'friction',steps:[
{h:'Grip between surfaces',say:'Friction is the force that resists sliding between two surfaces. Here a block rests on a ramp. Even on a slope, it does not slide, because static friction holds it.'},
{h:'Static friction adjusts',eq:String.raw`f_s \le \mu_s N`,say:'Now we tilt the ramp. The pull down the slope, m g sine theta, grows, and static friction grows to match it exactly. Static friction is as large as it needs to be, up to a limit: mu s times the normal force.'},
{h:'The slip',eq:String.raw`\tan\theta = \mu_s`,say:'At about twenty seven degrees the limit is reached and the block breaks free. At that angle tan theta equals mu s, which gives a simple way to measure the coefficient of static friction.'},
{h:'Kinetic friction',eq:String.raw`f_k = \mu_k N`,say:'Once sliding, friction drops to the kinetic value, mu k times N, which is usually smaller. That is why it is harder to start pushing a heavy box than to keep it moving. The graph shows the sudden drop.'}]};

/* 5.4 banked curve */
SC.banked=(K)=>{ground(K,34);const T=K.T,R=7,beta=.4;const track=new T.Mesh(new T.CylinderGeometry(R+1.4,R-1.4,Math.tan(beta)*2.8,64,1,true),K.mat(0x333a55,{side:2}));track.position.y=Math.tan(beta)*1.4;K.scene.add(track);
 const car=K.box(C.hot,1.8,.6,1);const N=K.arrow(C.green,.08),W=K.arrow(0xffffff,.08),Nh=K.arrow(C.green,.04),Nv=K.arrow(C.green,.04),tr=K.trail(C.gold,600);
 return{view:{r:21,th:.2,ph:.62,ty:0},enter(){tr.clear()},update(t,step){const ph=t*.45,p=K.V(R*Math.cos(ph),Math.tan(beta)*1.4+.3,R*Math.sin(ph));car.position.copy(p);car.rotation.y=-ph;car.rotateX(0);tr.push(p.clone().setY(p.y-.25));
  const inw=K.V(-Math.cos(ph),0,-Math.sin(ph)),n=inw.clone().multiplyScalar(Math.sin(beta)).add(K.V(0,Math.cos(beta),0)).multiplyScalar(2.2);N.visible=W.visible=step>=1;N.set(p,n);W.set(p,K.V(0,-n.y,0));
  Nh.visible=Nv.visible=step>=2;Nh.set(p.clone().add(K.V(0,n.y,0)),K.V(n.x,0,n.z));Nv.set(p,K.V(0,n.y,0));
  const L=[];if(step>=1)L.push(['n',p.clone().add(n).add(K.V(0,.3,0)),'normal force N',H.green],['w',p.clone().add(K.V(0,-n.y-.3,0)),'weight',H.white]);if(step>=2)L.push(['h',p.clone().add(K.V(n.x*.5,n.y+.5,n.z*.5)),'N sin β → centre',H.green]);if(step>=3)L.push(['eq',K.V(0,4,0),'ideal speed: tan β = v²/gR',H.gold]);return L}}};
LS['5-4']={audio:A+'5-4.mp3',title:'Dynamics of circular motion',scene:'banked',steps:[
{h:'Turning needs a force',eq:String.raw`F_{\rm net} = \frac{mv^2}{R}`,say:'To move in a circle, an object needs a net force pointing toward the centre, of size m v squared over R. This is not a new kind of force. It must be supplied by real forces: tension, gravity, friction or a normal force.'},
{h:'A banked track',say:'This car drives round a banked track: the road tilts inward. The forces on the car are its weight, straight down, and the normal force from the road, at right angles to the tilted surface.'},
{h:'The normal force turns the car',say:'Because the road is tilted, the normal force leans toward the centre. Its vertical part balances the weight. Its horizontal part points to the centre and provides the turning force, even with no friction at all.'},
{h:'The design speed',eq:String.raw`\tan\beta = \frac{v^2}{gR}`,say:'Dividing the two equations gives tan beta equals v squared over g R. Engineers choose the banking angle for the typical speed on the road. Go faster, and friction must help hold you in. On a flat road, friction alone does the job, so icy roads are dangerous on bends.'}]};

/* 5.5 the four fundamental forces */
SC.four=(K)=>{ground(K,30);const T=K.T;const pos=[[-7.5,'gravity'],[-2.5,'electromagnetic'],[2.5,'strong'],[7.5,'weak']];
 const sun=K.ball(C.gold,.7),pl=K.ball(C.blue,.25);sun.position.set(-7.5,1.5,0);const nuc=K.ball(C.hot,.25),el=K.ball(C.cyan,.12);nuc.position.set(-2.5,1.5,0);
 const q=[];for(let i=0;i<6;i++){const m=K.ball(i%2?C.blue:C.hot,.28);q.push(m)}const n2=K.ball(C.grey,.3),e2=K.ball(C.cyan,.12),nu=K.ball(0xffffff,.08);
 return{view:{r:17,th:0,ph:.2,ty:1.6},update(t,step){const on=i=>step===0||step-1===i||step===5;
  pl.position.set(-7.5+1.8*Math.cos(t),1.5,1.8*Math.sin(t));el.position.set(-2.5+.9*Math.cos(t*3),1.5+.9*Math.sin(t*3)*.5,.9*Math.sin(t*3));
  q.forEach((m,i)=>{const a=i*Math.PI/3+t*.6,r=.42+.05*Math.sin(t*5+i);m.position.set(2.5+r*Math.cos(a),1.5+r*Math.sin(a),.2*Math.sin(a*2))});
  const u=(t*.6)%2;n2.position.set(7.5,1.5,0);n2.material.color.setHex(u>1?C.hot:0x9aa5c4);e2.visible=nu.visible=u>1;e2.position.set(7.5+(u-1)*2.5,1.5+(u-1),0);nu.position.set(7.5-(u-1)*2.5,1.5+(u-1)*.6,0);
  [sun,pl].forEach(o=>o.visible=on(0));[nuc,el].forEach(o=>o.visible=on(1));q.forEach(o=>o.visible=on(2));n2.visible=on(3);if(!on(3)){e2.visible=nu.visible=false}
  return pos.map(([x,n],i)=>['l'+i,K.V(x,3.3,0),on(i)?n:'',[H.gold,H.green,H.hot,H.purple][i]])}}};
LS['5-5']={audio:A+'5-5.mp3',title:'The fundamental forces of nature',scene:'four',steps:[
{h:'Only four',say:'Every force you have met so far, pushes, pulls, friction, tension, comes from just four fundamental interactions in nature.'},
{h:'Gravity',cam:{tx:-7.5,r:8,ty:1.6},say:'Gravity attracts every mass to every other mass. It is by far the weakest, but it is always attractive and reaches across space, so it holds planets in orbit and galaxies together.'},
{h:'Electromagnetism',cam:{tx:-2.5,r:8,ty:1.6},say:'The electromagnetic force acts between electric charges. It holds electrons in atoms and atoms in molecules. Friction, the normal force, tension and the force of your muscles are all electromagnetism between atoms.'},
{h:'The strong force',cam:{tx:2.5,r:8,ty:1.6},say:'The strong force binds quarks into protons and neutrons, and holds the nucleus together against the electric repulsion of its protons. It is the strongest force, but it only reaches about one femtometre.'},
{h:'The weak force',cam:{tx:7.5,r:8,ty:1.6},say:'The weak force changes one kind of particle into another, as in beta decay, where a neutron becomes a proton and gives out an electron and a neutrino. It helps power the Sun.'},
{h:'Unification',say:'Physicists have shown that electromagnetism and the weak force are two sides of one electroweak interaction. Joining all four forces into a single theory is still one of the great open problems of physics.'}]};
})();
