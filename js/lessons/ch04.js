/* Physicstos 3D lessons · Chapter 4, Newton's laws of motion. Original scenes and narration. */
(()=>{
const SC=window.PT_SCENES=window.PT_SCENES||{},LS=window.PT_LESSONS=window.PT_LESSONS||{};const {C,H,ground,graph}=window.PT_LK;const A='media/ch04/';
const person=(K,col=C.blue)=>{const T=K.T,g=new T.Group();const b=new T.Mesh(new T.CapsuleGeometry(.32,.9,6,16),K.mat(col));b.position.y=.95;const h=new T.Mesh(new T.SphereGeometry(.25,24,16),K.mat(0xf0c8a0));h.position.y=1.85;b.castShadow=h.castShadow=true;g.add(b,h);K.scene.add(g);return g};

/* 4.1 forces on a box */
SC.forces=(K)=>{ground(K);const box=K.box(C.purple,1.6,1.2,1.2);box.position.set(0,.6,0);const push=K.arrow(C.hot,.09),pull=K.arrow(C.gold,.09),w=K.arrow(0xffffff,.08),n=K.arrow(C.green,.08),f=K.arrow(C.orange,.08),net=K.arrow(C.cyan,.11);const rope=K.line(0xffffff,[K.V(.8,.8,0),K.V(3.3,2.1,0)]);
 return{view:{r:11,th:.3,ph:.28,ty:1},update(t,step){const s=step;push.visible=s>=1;push.set(K.V(-3,.6,0),K.V(2.15,0,0));rope.visible=pull.visible=s>=2;pull.set(K.V(.8,.8,0),K.V(2.4,1.25,0));w.visible=n.visible=s>=3;w.set(K.V(0,.6,0),K.V(0,-1.8,0));n.set(K.V(0,1.2,0),K.V(0,1.8,0));f.visible=s>=3;f.set(K.V(-.8,.12,.5),K.V(-.9,0,0));net.visible=s>=4;net.set(K.V(0,2.6,0),K.V(2.15+2.4-.9,1.25,0).multiplyScalar(.45));
  const L=[];if(s>=1)L.push(['p',K.V(-2.2,1.1,0),'push (contact)',H.hot]);if(s>=2)L.push(['r',K.V(3.3,2.6,0),'tension (contact)',H.gold]);if(s>=3){L.push(['w',K.V(.5,-1.4,0),'weight (long-range)',H.white],['n',K.V(.5,3.1,0),'normal force',H.green],['f',K.V(-1.6,.5,.5),'friction',H.orange])}if(s>=4)L.push(['net',K.V(1.8,3.4,0),'net force ΣF (vector sum)',H.green]);return L}}};
LS['4-1']={audio:A+'4-1.mp3',title:'Force and interactions',scene:'forces',steps:[
{h:'A force is an interaction',say:'A force is a push or a pull, and it always comes from an interaction between two objects. Here is a box resting on the floor. Nothing about the box itself creates a force on it.'},
{h:'Contact forces',say:'If you push the box, your hand exerts a contact force, shown in red. Contact forces need the two objects to touch.'},
{h:'Tension',say:'A rope tied to the box pulls along the rope. The pull of a rope or cable is called tension. It is another contact force.'},
{h:'Weight, normal force and friction',say:'Gravity pulls the box down even without touching it: weight is a long range force. The floor pushes up at right angles to its surface: that is the normal force. And friction from the floor acts along the surface, opposing sliding.'},
{h:'Adding forces',eq:String.raw`\vec R = \sum\vec F = \vec F_1 + \vec F_2 + \cdots`,say:'Forces are vectors, so they add like vectors. The cyan arrow is the net force, the vector sum of every force on the box. It is the net force that decides how the box moves.'}]};

/* 4.2 inertia: ice vs carpet, and the braking bus */
SC.inertia=(K)=>{ground(K,30);const T=K.T;const ice=new T.Mesh(new T.BoxGeometry(20,.05,1.6),K.mat(0xbfe3ff,{roughness:.05,clearcoat:1}));ice.position.set(0,.03,-1.5);K.scene.add(ice);const rug=new T.Mesh(new T.BoxGeometry(20,.05,1.6),K.mat(0x8a5a3a,{roughness:1}));rug.position.set(0,.03,1.5);K.scene.add(rug);
 const p1=K.ball(C.gold,.3),p2=K.ball(C.hot,.3);const bus=K.box(C.blue,4,1.6,2);const rider=K.ball(C.gold,.3);
 return{view:{r:14,th:0,ph:.4,ty:.5},update(t,step,st){const P=7,tt=t%P;const a=step<=1;p1.visible=p2.visible=a;bus.visible=rider.visible=!a;
  if(a){p1.position.set(-9+3*tt,.33,-1.5);const s=Math.min(tt,3);p2.position.set(-9+3*s-.5*s*s,.33,1.5)}
  else{const u=st%6;const vb=u<2?4:Math.max(0,4-4*(u-2)),xb=u<2?-8+4*u:-8+8+4*Math.min(u-2,1)-2*Math.min(u-2,1)**2;bus.position.set(xb,1,0);const rel=u<2?0:Math.min(1.4,(4*Math.min(u-2,1)-(4*Math.min(u-2,1)-2*Math.min(u-2,1)**2))*1.2);rider.position.set(xb+rel,2.1,0)}
  const L=[];if(a){L.push(['i',K.V(-7,1,-1.5),'ice: almost no friction',H.blue],['c',K.V(-7,1,1.5),'carpet: friction',H.hot]);if(step>=1)L.push(['n',p1.position.clone().add(K.V(0,.7,0)),'keeps going',H.gold])}else{L.push(['b',bus.position.clone().add(K.V(0,1.6,0)),step===2?'bus brakes…':'',H.white],['r',rider.position.clone().add(K.V(0,.6,0)),'passenger keeps moving',H.gold])}return L}}};
LS['4-2']={audio:A+'4-2.mp3',title:'Newton’s first law and inertia',scene:'inertia',steps:[
{h:'Why things stop',say:'Push two pucks at the same speed: one on ice, one on carpet. The one on carpet quickly stops. For centuries people thought that motion naturally dies away, but it is friction that stops it.'},
{h:'The first law',eq:String.raw`\sum\vec F = 0 \Rightarrow \vec v = \text{constant}`,say:'On nearly frictionless ice the puck keeps going at the same speed in the same direction. Newton’s first law says: if the net force on an object is zero, its velocity stays constant. At rest stays at rest; moving keeps moving in a straight line.'},
{h:'Inertia on a bus',say:'This tendency to keep moving is called inertia. When a bus brakes suddenly, the bus slows down, but nothing slows the passenger at first. The passenger keeps moving forward and seems to lurch toward the front.'},
{h:'Equilibrium',say:'An object with zero net force is in equilibrium. That includes a book resting on a table and a car cruising at steady speed on a straight road. Equilibrium means no acceleration, not necessarily no motion.'}]};

/* 4.3 second law: same force, different masses */
SC.newton2=(K)=>{ground(K,30);const T=K.T;const tr=(z)=>{const m=new T.Mesh(new T.BoxGeometry(20,.04,1.4),K.mat(0x2b3150));m.position.set(0,.02,z);K.scene.add(m)};tr(-1.8);tr(1.8);
 const c1=K.box(C.gold,.8,.6,.8),c2=K.box(C.purple,1.4,1,1),f1=K.arrow(C.hot,.08),f2=K.arrow(C.hot,.08),gr=graph(K,{o:K.V(-4,2.3,-3.5),w:8,h:3,x0:0,x1:4,y0:0,y1:16});const cA=gr.curve(C.gold),cB=gr.curve(C.purple);
 return{view:{r:14,th:0,ph:.3,ty:1.8,tx:-1},update(t,step){const P=4,tt=t%P,F=step>=3?2:1;const a1=3*F,a2=1*F;const x1=-6.5+.5*a1*tt*tt*.25,x2=-6.5+.5*a2*tt*tt*.25;c1.position.set(Math.min(9,x1),.3,-1.8);c2.position.set(Math.min(9,x2),.5,1.8);
  f1.visible=f2.visible=step>=1;f1.set(K.V(c1.position.x-.4-1.2*F,.3,-1.8),K.V(1.2*F,0,0));f2.set(K.V(c2.position.x-.7-1.2*F,.5,1.8),K.V(1.2*F,0,0));
  cA.set(s=>a1*s,0,tt+.001);cB.set(s=>a2*s,0,tt+.001);
  return[['1',c1.position.clone().add(K.V(0,.8,0)),'1 kg: a = '+a1+' m/s²',H.gold],['2',c2.position.clone().add(K.V(0,1.1,0)),'3 kg: a = '+a2+' m/s²',H.purple],['F',K.V(-6,1.3,0),step>=1?'same force F = '+(3*F)+' N on each':'',H.hot],['g',gr.at(2,17.5),'velocity vs time',H.white]]}}};
LS['4-3']={audio:A+'4-3.mp3',title:'Newton’s second law',scene:'newton2',steps:[
{h:'A race of carts',say:'Two carts start from rest: a light one of one kilogram, and a heavy one of three kilograms.'},
{h:'Same push',say:'We push each with the same force, three newtons. The light cart races ahead. Its velocity grows three times as fast, as the graph shows.'},
{h:'The law',eq:String.raw`\sum\vec F = m\vec a`,say:'Newton’s second law: the net force equals mass times acceleration. For the same force, acceleration is inversely proportional to mass. Three times the mass gives one third of the acceleration.'},
{h:'Double the force',say:'Now double the force on both carts. Both accelerations double. Acceleration is proportional to the net force, and it always points in the direction of the net force.'},
{h:'Units',eq:String.raw`1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2`,say:'This law defines the newton: the force that gives one kilogram an acceleration of one metre per second squared. Remember to use the net force: the sum of all the forces, not just one of them.'}]};

/* 4.4 mass and weight: scales on Earth, Moon, and in a lift */
SC.weight=(K)=>{ground(K);const T=K.T;const pad=(x)=>{const s=K.box(0xdddddd,1.2,.15,1.2);s.position.set(x,.08,0);return s};pad(-3);pad(3);const p1=person(K,C.blue),p2=person(K,C.blue);p1.position.set(-3,.15,0);p2.position.set(3,.15,0);
 const moon=new T.Mesh(new T.CircleGeometry(2.6,48),new T.MeshStandardMaterial({color:0x777777}));moon.rotation.x=-Math.PI/2;moon.position.set(3,.02,0);K.scene.add(moon);const w1=K.arrow(0xffffff,.08),w2=K.arrow(0xffffff,.08);
 const lift=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(2,3,2)),new T.LineBasicMaterial({color:0xffffff}));K.scene.add(lift);const p3=person(K,C.gold),pad3=K.box(0xdddddd,1.2,.15,1.2),la=K.arrow(C.purple,.08),nN=K.arrow(C.green,.08);
 return{view:{r:12,th:0,ph:.22,ty:1.5},update(t,step,st){const a=step<=1;[p1,p2,w1,w2,moon].forEach(o=>o.visible=a);lift.visible=p3.visible=pad3.visible=la.visible=nN.visible=!a;
  if(a){w1.set(K.V(-3,1,.6),K.V(0,-1.96,0));w2.set(K.V(3,1,.6),K.V(0,-.32,0));return[['e',K.V(-3,2.7,0),'Earth: 70 kg, weight 686 N',H.white],['m',K.V(3,2.7,0),'Moon: 70 kg, weight 113 N',H.white]]}
  const ph=st%9;let acc=ph<3?2:ph<6?0:-2,y=ph<3?ph*ph*.1:ph<6?.9+.6*(ph-3):2.7+.6*(ph-6)-.1*(ph-6)**2;if(step>=3){const u=st%1.2;acc=-9.8;y=3-4.9*u*u*.55}lift.position.set(0,1.5+y,0);pad3.position.set(0,.08+y,0);p3.position.set(0,.15+y,0);la.visible=acc!==0;la.set(K.V(1.5,1.5+y,0),K.V(0,acc*.5,0));const Nv=70*(9.8+acc);nN.set(K.V(-.7,.15+y,.6),K.V(0,Nv/350,0));
  return[['s',K.V(0,3.6+y,0),'scale reads '+Math.max(0,Math.round(Nv))+' N',H.green],['a',K.V(2.4,1.5+y,0),acc===-9.8?'free fall: a = −g':acc?'a = '+(acc>0?'+':'')+acc+' m/s²':'steady speed',H.purple]]}}};
LS['4-4']={audio:A+'4-4.mp3',title:'Mass and weight',scene:'weight',steps:[
{h:'Two different ideas',say:'Mass and weight are often confused. Mass is the amount of matter in an object, and it measures inertia: how hard it is to change its motion. It is measured in kilograms.'},
{h:'Weight depends on place',eq:String.raw`w = mg`,say:'Weight is the gravitational force on an object: w equals m g, in newtons. A seventy kilogram astronaut weighs six hundred eighty six newtons on Earth, but only about one hundred thirteen newtons on the Moon, where g is weaker. Her mass is seventy kilograms in both places.'},
{h:'Scales in a lift',eq:String.raw`N = m(g + a)`,say:'Bathroom scales do not measure weight directly. They measure how hard you press on them, the normal force. In a lift accelerating upward, the scale reads more than your weight. At steady speed it reads exactly your weight. Accelerating downward, it reads less.'},
{h:'Weightless',say:'If the lift cable snapped and everything fell freely, the scale would read zero. Gravity would still act, but you and the scale would fall together. This is why astronauts in orbit feel weightless: they are in free fall around Earth.'}]};

/* 4.5 third law: skaters push apart; rocket */
SC.thirdlaw=(K)=>{ground(K,30);const a=person(K,C.blue),b=person(K,C.hot);const fa=K.arrow(C.gold,.08),fb=K.arrow(C.gold,.08);const rk=new K.T.Mesh(new K.T.CylinderGeometry(.35,.35,2.2,24),K.mat(0xdddddd));rk.castShadow=true;K.scene.add(rk);const flame=[];for(let i=0;i<12;i++){const m=K.ball(C.orange,.15);flame.push(m)}const ru=K.arrow(C.gold,.08),rd=K.arrow(C.gold,.08);
 return{view:{r:13,th:0,ph:.22,ty:1.4},update(t,step,st){const sk=step<=2;[a,b,fa,fb].forEach(o=>o.visible=sk);rk.visible=ru.visible=rd.visible=!sk;flame.forEach(f=>f.visible=!sk);
  if(sk){const u=Math.max(0,(st%5)-1),xa=-.5-(step>=1?.5*u*u*1.1:0),xb=.5+(step>=1?.5*u*u*1.1*(step>=2?1.5:1):0);a.position.set(Math.max(-9,xa),0,0);b.position.set(Math.min(9,xb),0,0);b.scale.setScalar(step>=2?.8:1);const on=(st%5)<1.2;fa.visible=fb.visible=on;fa.set(K.V(0,1.2,0),K.V(-1.5,0,0));fb.set(K.V(0,1.4,0),K.V(1.5,0,0));
   return[['a',a.position.clone().add(K.V(0,2.5,0)),step>=2?'60 kg':'skater A',H.blue],['b',b.position.clone().add(K.V(0,2.3,0)),step>=2?'40 kg':'skater B',H.hot],['f',K.V(0,2.1,0),on?'equal and opposite pushes':'',H.gold]]}
  const y=1.1+((st%6)**2)*.15;rk.position.set(0,y,0);flame.forEach((f,i)=>{const k=((st*3+i/12)%1);f.position.set((Math.sin(i*7)*.2),y-1.2-k*2,(Math.cos(i*5)*.2));f.scale.setScalar(1-k)});ru.set(K.V(.7,y,0),K.V(0,1.4,0));rd.set(K.V(-.7,y-1,0),K.V(0,-1.4,0));
  return[['u',K.V(1.8,y+1,0),'gas pushes rocket up',H.gold],['d',K.V(-2,y-1.8,0),'rocket pushes gas down',H.gold]]}}};
LS['4-5']={audio:A+'4-5.mp3',title:'Newton’s third law',scene:'thirdlaw',steps:[
{h:'Forces come in pairs',say:'Two skaters stand face to face on smooth ice. When skater A pushes skater B, skater B pushes back on A. You cannot push without being pushed.'},
{h:'Equal and opposite',eq:String.raw`\vec F_{A\,\text{on}\,B} = -\vec F_{B\,\text{on}\,A}`,say:'Newton’s third law: if A exerts a force on B, then B exerts a force on A that is equal in size and opposite in direction. Both skaters move apart.'},
{h:'Different masses',say:'If the skaters have different masses, the forces are still equal. But the lighter skater gets the larger acceleration, because a equals F over m. The pair of forces never cancel, because they act on different objects.'},
{h:'How rockets work',say:'A rocket pushes hot gas downward out of its engine. By the third law, the gas pushes the rocket upward with an equal force. Rockets do not need air to push against: they push on their own exhaust, so they work in space.'}]};

/* 4.6 free-body diagram */
SC.fbd=(K)=>{ground(K);const box=K.box(C.purple,1.4,1,1);box.position.set(0,.5,0);const rope=K.line(0xffffff,[K.V(.7,.7,0),K.V(3.2,2.4,0)]);const hand=K.ball(0xf0c8a0,.25);hand.position.set(3.2,2.4,0);
 const T_=K.arrow(C.gold,.08),W=K.arrow(0xffffff,.08),N=K.arrow(C.green,.08),F=K.arrow(C.orange,.08),ax=K.arrow(0xff6b6b,.03),ay=K.arrow(0x6bff9e,.03);
 return{view:{r:10,th:0,ph:.2,ty:1.2},update(t,step){const iso=step>=1;rope.visible=hand.visible=!iso;const c=K.V(0,.5,0);
  T_.visible=W.visible=N.visible=F.visible=step>=2;T_.set(c,K.V(1.9,1.3,0));W.set(c,K.V(0,-1.9,0));N.set(c,K.V(0,1.4,0));F.set(c,K.V(-.9,0,0));ax.visible=ay.visible=step>=3;ax.set(K.V(-3,.2,0),K.V(1.2,0,0));ay.set(K.V(-3,.2,0),K.V(0,1.2,0));
  const L=[];if(step===1)L.push(['i',K.V(0,1.6,0),'isolate the object',H.white]);if(step>=2)L.push(['t',K.V(2.2,2,0),'T',H.gold],['w',K.V(.3,-1.6,0),'w = mg',H.white],['n',K.V(.3,2.1,0),'N',H.green],['f',K.V(-1.1,.8,0),'f',H.orange]);if(step>=3)L.push(['x',K.V(-1.6,.2,0),'x',H.hot],['y',K.V(-3,1.6,0),'y',H.green]);return L}}};
LS['4-6']={audio:A+'4-6.mp3',title:'Free-body diagrams',scene:'fbd',steps:[
{h:'The problem',say:'A person pulls a box across the floor with a rope. To use Newton’s laws, we first draw a free body diagram.'},
{h:'Isolate the object',say:'Step one: choose one object, the box, and imagine it alone in space. Remove the rope, the hand and the floor from the picture. We keep only what they do to the box.'},
{h:'Draw every force on it',say:'Step two: draw every force that acts on the box. Ask what touches it: the rope gives tension, the floor gives a normal force and friction. Then add the one long range force, its weight. Do not draw forces the box exerts on other things.'},
{h:'Choose axes and apply the law',eq:String.raw`\sum F_x = ma_x,\quad \sum F_y = ma_y`,say:'Step three: choose axes, usually one along the motion. Split each force into components and write Newton’s second law for x and for y separately. Never add m a as an extra force arrow. It is the result of the forces, not one of them.'}]};
})();
