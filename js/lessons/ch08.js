/* Physicstos 3D lessons · Chapters 8–9, Momentum; rotation of rigid bodies. Original scenes and narration. */
(()=>{
const SC=window.PT_SCENES=window.PT_SCENES||{},LS=window.PT_LESSONS=window.PT_LESSONS||{};const {C,H,ground,graph,bars}=window.PT_LK;const A8='media/ch08/',A9='media/ch09/';

/* 8.1 impulse: hard floor vs cushion */
SC.impulse=(K)=>{ground(K);const pad=K.box(0x5a6aa8,2.4,.6,2.4);pad.position.set(3,.3,0);const floor=K.box(0x999999,2.4,.08,2.4);floor.position.set(-3,.04,0);const e1=K.ball(0xf4efe0,.35),e2=K.ball(0xf4efe0,.35);
 const gr=graph(K,{o:K.V(-4,3.1,-2.5),w:8,h:2.6,x0:0,x1:1,y0:0,y1:10});const c1=gr.curve(C.hot),c2=gr.curve(C.cyan),a1=gr.area(C.hot),a2=gr.area(C.cyan);
 return{view:{r:12,th:0,ph:.2,ty:2.6},update(t,step,st){const P=3,u=st%P,y0=3,tf=Math.sqrt(2*y0/9.8)*.8;const fall=u<tf,y=fall?y0-4.9*(u/.8)**2:0;
  e1.position.set(-3,Math.max(.39,y+.39),0);const sq=fall?1:Math.max(.55,1-(u-tf)*3);e1.scale.set(1/sq**.5,sq,1/sq**.5);e2.position.set(3,Math.max(.95-Math.min(.35,Math.max(0,u-tf)*.9),y+.95),0);
  const f1=x=>9*Math.exp(-(((x-.3)/.03)**2)),f2=x=>1.6*Math.exp(-(((x-.45)/.17)**2));c1.set(f1,0,1);c2.visible=step>=1;c2.l.visible=step>=1;c2.set(step>=1?f2:()=>NaN,0,1);a1.m.visible=a2.m.visible=step>=2;a1.set(f1,0,1);a2.set(f2,0,1);
  return[['a',K.V(-3,1.4,0),'hard floor: short, huge force',H.hot],['b',K.V(3,1.9,0),step>=1?'cushion: longer, gentler force':'cushion',H.green],['g',gr.at(.5,11),'force vs time',H.white]].concat(step>=2?[['ar',gr.at(.75,5),'same area = same impulse',H.white]]:[])}}};
LS['8-1']={audio:A8+'8-1.mp3',title:'Momentum and impulse',scene:'impulse',steps:[
{h:'Momentum',eq:String.raw`\vec p = m\vec v`,say:'Momentum is mass times velocity. It is a vector, pointing the same way as the velocity. A heavy truck and a fast bullet can both have large momentum.'},
{h:'Stopping takes impulse',eq:String.raw`\vec J = \int\vec F\,dt = \Delta\vec p`,say:'Two identical eggs fall from the same height: one onto a hard floor, one onto a cushion. Each must lose the same momentum. The change in momentum equals the impulse: force multiplied by the time it acts, the area under the force time graph.'},
{h:'Same area, different shape',say:'The hard floor stops the egg in a tiny fraction of a second, so the force spike is enormous, and the egg breaks. The cushion stretches the stopping time, so the same area needs only a gentle force. Airbags, crumple zones, helmets, and bending your knees when you land all work this way.'}]};

/* 8.2 conservation: carts pushed apart by a spring */
SC.recoil=(K)=>{ground(K,30);const a=K.box(C.blue,1.6,.8,1),b=K.box(C.hot,.9,.6,.8),pa=K.arrow(C.blue,.08),pb=K.arrow(C.hot,.08);const bb=bars(K,K.V(-1.4,.05,-3),[{name:'p (light)',color:C.hot,css:H.hot},{name:'p (heavy)',color:C.blue,css:H.blue},{name:'total',color:C.gold,css:H.gold}],{w:.7,gap:1.2,scale:.5});
 return{view:{r:13,th:0,ph:.3,ty:1},update(t,step,st){const u=Math.max(0,(st%5)-1.2),ma=3,mb=1,vb=3,va=-vb*mb/ma;const xa=-.85+va*u,xb=.5+vb*u;a.position.set(Math.max(-9,xa),.4,0);b.position.set(Math.min(9,xb),.3,0);const go=u>0;
  pa.visible=pb.visible=go&&step>=1;pa.set(K.V(xa,1.2,0),K.V(va*ma*.5,0,0));pb.set(K.V(xb,1.2,0),K.V(vb*mb*.5,0,0));bb.set(step>=2&&go?[3,3,.02]:[.02,.02,.02]);
  return[['a',K.V(xa,1.9,0),'3 kg',H.blue],['b',K.V(xb,1.9,0),'1 kg',H.hot]].concat(step>=1&&go?[['pa',K.V(xa-1,1.6,0),'p = −3 kg·m/s',H.blue],['pb',K.V(xb+.8,1.6,0),'p = +3 kg·m/s',H.hot]]:[],step>=2?bb.labels().concat([['t',bb.top(2),'total = 0',H.gold]]):[])}}};
LS['8-2']={audio:A8+'8-2.mp3',title:'Conservation of momentum',scene:'recoil',steps:[
{h:'At rest',say:'Two carts, three kilograms and one kilogram, sit at rest with a squeezed spring between them. The total momentum is zero.'},
{h:'Push apart',say:'Release the spring. It pushes the carts apart with equal and opposite forces, for the same time. So they get equal and opposite impulses, and equal and opposite momenta. The light cart moves three times as fast as the heavy one.'},
{h:'The total stays zero',eq:String.raw`\sum\vec p_{\rm before} = \sum\vec p_{\rm after}`,say:'Add the momenta: plus three and minus three make zero, the same as before. When no outside net force acts, the total momentum of a system never changes. This is the law of conservation of momentum.'},
{h:'Recoil everywhere',say:'This explains why a gun recoils, why you drift backward when you throw something from a skateboard, and why a rocket accelerates. Internal forces can move parts of a system around, but they cannot change its total momentum.'}]};

/* 8.3 collisions */
SC.collide=(K)=>{ground(K,30);const a=K.ball(C.blue,.45),b=K.ball(C.hot,.45);const kb=bars(K,K.V(4.5,.05,-3),[{name:'KE before',color:C.green,css:H.green},{name:'KE after',color:C.cyan,css:H.green}],{w:.7,gap:1.2,scale:.08});
 return{view:{r:13,th:0,ph:.3,ty:1},update(t,step,st){const u=st%5,v=3,tc=1.6,elastic=step<=1;let xa,xb;const x0=-6;if(u<tc){xa=x0+v*u;xb=x0+v*tc+.9}else{if(elastic){xa=x0+v*tc;xb=x0+v*tc+.9+v*(u-tc)}else{xa=x0+v*tc+v/2*(u-tc);xb=xa+.9}}
  a.position.set(xa,.45,0);b.position.set(xb,.45,0);const after=u>=tc;kb.set([9,!after?.02:elastic?9:4.5]);
  return[['a',K.V(xa,1.3,0),'2 kg',H.blue],['b',K.V(xb,1.3,0),'2 kg',H.hot],['m',K.V(0,3.4,0),elastic?'elastic: kinetic energy conserved':'perfectly inelastic: they stick',H.gold]].concat(kb.labels())}}};
LS['8-3']={audio:A8+'8-3.mp3',title:'Elastic and inelastic collisions',scene:'collide',steps:[
{h:'Momentum is always conserved',say:'In any collision, the forces between the objects are internal and huge, so outside forces hardly matter. Total momentum is conserved in every collision. Kinetic energy is a different story.'},
{h:'Elastic',say:'Here a moving ball hits an identical ball at rest, head on. In a perfectly elastic collision, kinetic energy is also conserved. With equal masses, the first ball stops dead and the second moves off with all its speed, like a perfect pool shot.'},
{h:'Perfectly inelastic',eq:String.raw`m_Av_A = (m_A + m_B)v`,say:'Now the balls stick together. Momentum is still conserved: they move off together at half the speed. But half the kinetic energy has gone, turned into heat, sound and deformation. When objects stick together, the most kinetic energy possible is lost.'},
{h:'Real collisions',say:'Most real collisions are in between: partly inelastic. Use momentum conservation in every case. Use kinetic energy conservation only when you are told the collision is elastic.'}]};

/* 8.4 centre of mass of a thrown spinning dumbbell */
SC.cm=(K)=>{ground(K,30);const g=new K.T.Group();K.scene.add(g);const m1=K.ball(C.blue,.35),m2=K.ball(C.hot,.22);const rod=K.line(0xffffff,[K.V(),K.V()]);const cm=K.ball(C.gold,.12),tr=K.trail(C.gold,600);
 return{view:{r:15,th:0,ph:.15,ty:3},enter(){tr.clear()},update(t,step,st){const u=st%3.2,vx=4,vy=8.5,x=-7+vx*u,y=.6+vy*u-4.9*u*u;const ang=u*5,r1=.33,r2=1;
  const c=K.V(x,Math.max(.6,y),0),d=K.V(Math.cos(ang),Math.sin(ang),0);m1.position.copy(c.clone().add(d.clone().multiplyScalar(-r1)));m2.position.copy(c.clone().add(d.clone().multiplyScalar(r2)));rod.setPts([m1.position,m2.position]);cm.position.copy(c);cm.visible=step>=1;if(step>=1)tr.push(c);
  return step>=1?[['c',c.clone().add(K.V(0,.6,0)),'centre of mass',H.gold]]:[]}}};
LS['8-4']={audio:A8+'8-4.mp3',title:'Centre of mass',scene:'cm',steps:[
{h:'A tumbling object',say:'A dumbbell with a heavy blue end and a light red end is thrown, spinning as it flies. Each end follows a complicated looping path.'},
{h:'The centre of mass',eq:String.raw`x_{\rm cm} = \frac{\sum m_ix_i}{\sum m_i}`,say:'But one special point, the centre of mass, follows a perfect parabola, just like a simple thrown ball. The centre of mass is the average position of the mass, weighted by how much mass is where. It sits closer to the heavy end.'},
{h:'Why it works',eq:String.raw`\sum\vec F_{\rm ext} = M\vec a_{\rm cm}`,say:'Internal forces between the parts cancel in pairs. Only outside forces, here gravity, change how the centre of mass moves. So the total outside force equals the total mass times the acceleration of the centre of mass. That is why we can treat a whole car, or a planet, as a single point.'}]};

/* 8.5 rocket */
SC.rocket=(K)=>{const T=K.T;const stars=new T.Points(new T.BufferGeometry().setFromPoints(Array.from({length:400},()=>K.V((Math.random()-.5)*80,(Math.random()-.5)*50,-20-Math.random()*20))),new T.PointsMaterial({color:0xffffff,size:.08}));K.scene.add(stars);
 const body=new T.Mesh(new T.CylinderGeometry(.45,.45,2.6,24),K.mat(0xe6e9f2));body.rotation.z=-Math.PI/2;K.scene.add(body);const nose=new T.Mesh(new T.ConeGeometry(.45,.9,24),K.mat(C.hot));nose.rotation.z=-Math.PI/2;K.scene.add(nose);
 const gas=[];for(let i=0;i<30;i++){const m=K.ball(C.orange,.12);gas.push(m)}const vA=K.arrow(C.green,.08),fuel=bars(K,K.V(-8,1.3,0),[{name:'mass',color:C.blue,css:H.blue},{name:'speed',color:C.green,css:H.green}],{w:.7,gap:1.2,scale:1});
 return{autoTurn:false,view:{r:11,th:0,ph:.05,ty:0},update(t,step,st){const u=Math.min(1,(st%8)/7),m=1-.75*u,v=Math.log(1/m);body.position.set(0,0,0);nose.position.set(1.75,0,0);
  gas.forEach((g,i)=>{const k=(st*2+i/30)%1;g.position.set(-1.3-k*5,(Math.sin(i*7)*.35)*k,(Math.cos(i*3)*.35)*k);g.scale.setScalar(1-k*.6)});stars.position.x=-(st*3*(1+v))%40;
  vA.set(K.V(0,1.2,0),K.V(.6+v*1.6,0,0));fuel.set([m*2.4,v*1.6+.02]);return[['v',K.V(1.2+v*1.6,1.7,0),'velocity grows',H.green],['ex',K.V(-4,1,0),'exhaust thrown back',H.orange]].concat(fuel.labels())}}};
LS['8-5']={audio:A8+'8-5.mp3',title:'Rocket propulsion',scene:'rocket',steps:[
{h:'Nothing to push on',say:'Out in space there is no ground and no air. So how does a rocket speed up? It throws mass backward. Each bit of exhaust carries momentum backward, so the rocket gains equal momentum forward.'},
{h:'Thrust',eq:String.raw`F = v_{\rm ex}\left|\frac{dm}{dt}\right|`,say:'The thrust is the exhaust speed times the rate at which mass is thrown out. Throw out more gas each second, or throw it faster, and the push is bigger.'},
{h:'The rocket equation',eq:String.raw`\Delta v = v_{\rm ex}\ln\frac{m_0}{m}`,say:'As fuel burns, the rocket gets lighter, so the same thrust gives more and more acceleration. Adding up all the small pushes gives the rocket equation: the speed gain is the exhaust speed times the natural log of the starting mass over the final mass.'},
{h:'Why stages',say:'Because of the logarithm, huge amounts of fuel are needed. To reach orbit, most of a rocket’s launch mass must be fuel. Dropping empty tanks and engines in stages means the remaining fuel has less dead weight to push.'}]};

/* 9.1 angular quantities on a spinning wheel */
SC.wheel=(K)=>{ground(K);const T=K.T;const w=new T.Group();K.scene.add(w);const rim=new T.Mesh(new T.TorusGeometry(2,.1,16,64),K.mat(0xdddddd));w.add(rim);for(let i=0;i<6;i++){const s=new T.Mesh(new T.CylinderGeometry(.04,.04,2,8),K.mat(0xaaaaaa));s.rotation.z=i*Math.PI/3;s.position.set(Math.sin(-i*Math.PI/3),Math.cos(-i*Math.PI/3)*1,0);w.add(s)}
 const mark=new T.Mesh(new T.SphereGeometry(.16,16,12),K.mat(C.hot));w.add(mark);mark.position.set(2,0,0);w.position.set(0,2.6,0);const om=K.arrow(C.green,.08),arc=K.line(C.gold,[K.V(),K.V()]),ref=K.line(0xffffff,[K.V(0,2.6,.05),K.V(2.6,2.6,.05)],true);
 return{view:{r:10,th:.35,ph:.15,ty:2.4},update(t,step){const th=(t*.8)%(2*Math.PI);w.rotation.z=th;const pts=[];for(let i=0;i<=40;i++){const a=th*i/40;pts.push(K.V(2*Math.cos(a),2.6+2*Math.sin(a),.12))}arc.setPts(pts);om.visible=step>=2;om.set(K.V(0,2.6,0),K.V(0,0,2.2));
  const L=[['th',K.V(2.4*Math.cos(th/2),2.6+2.4*Math.sin(th/2),.2),'θ = '+th.toFixed(2)+' rad',H.gold]];if(step>=1)L.push(['s',K.V(0,5.2,0),'s = rθ',H.white]);if(step>=2)L.push(['w',K.V(0,2.9,2.4),'ω along the axis (right-hand rule)',H.green]);return L}}};
LS['9-1']={audio:A9+'9-1.mp3',title:'Angular position, velocity and acceleration',scene:'wheel',steps:[
{h:'Angle in radians',eq:String.raw`\theta = \frac{s}{r}`,say:'To describe rotation, we measure the angle theta that a line on the wheel has turned through. In physics we use radians: the arc length divided by the radius. A full turn is two pi radians, about six point two eight.'},
{h:'Angular velocity',eq:String.raw`\omega = \frac{d\theta}{dt}`,say:'Angular velocity, omega, is how fast the angle changes, in radians per second. Every point on a rigid wheel turns through the same angle in the same time, so the whole wheel shares one omega.'},
{h:'Direction of rotation',say:'Omega is a vector along the axis. Curl the fingers of your right hand in the direction of spin: your thumb points along omega. Here it points out of the wheel, toward you.'},
{h:'Angular acceleration',eq:String.raw`\alpha = \frac{d\omega}{dt}`,say:'If the wheel speeds up or slows down, omega changes. The rate of change is the angular acceleration, alpha, in radians per second squared. These three quantities match position, velocity and acceleration in a straight line.'}]};

/* 9.2 constant angular acceleration */
SC.spinup=(K)=>{ground(K);const T=K.T;const disk=new T.Mesh(new T.CylinderGeometry(2,2,.3,64),K.mat(0x334488));disk.rotation.x=Math.PI/2;disk.position.set(-3,2.4,0);K.scene.add(disk);const mk=new T.Mesh(new T.BoxGeometry(1.9,.18,.34),K.mat(C.gold));disk.add(mk);mk.position.set(.95,0,0);mk.rotation.x=0;
 const gr=graph(K,{o:K.V(.5,1,-1),w:5.5,h:3.4,x0:0,x1:6,y0:0,y1:12});const cv=gr.curve(C.green),ar=gr.area(C.blue),dt=gr.dot(C.hot);let ang=0,last=0;
 return{view:{r:12,th:0,ph:.12,ty:2.6},update(t,step,st){const tt=st%6,al=2,w=al*tt;let dtt=t-last;last=t;if(dtt<0||dtt>.2)dtt=0;ang+=w*dtt*.5;disk.rotation.y=ang;cv.set(s=>al*s,0,tt+.001);dt.set(tt,w);ar.m.visible=step>=2;ar.set(s=>al*s,0,tt);
  return[['w',K.V(-3,5,0),'ω = '+w.toFixed(1)+' rad/s',H.green],['g',gr.at(3,13),'ω–t graph',H.white]].concat(step>=2?[['a',gr.at(tt*.66,w*.3),'area = θ',H.white]]:[])}}};
LS['9-2']={audio:A9+'9-2.mp3',title:'Rotation with constant angular acceleration',scene:'spinup',steps:[
{h:'Steady spin-up',say:'This disk starts from rest and speeds up with a constant angular acceleration of two radians per second squared.'},
{h:'Same equations, new letters',eq:String.raw`\omega = \omega_0 + \alpha t`,say:'Every second, omega grows by the same amount, so the angular velocity graph is a straight line. The equations are exactly those for straight line motion with constant acceleration: replace x by theta, v by omega and a by alpha.'},
{h:'Angle turned',eq:String.raw`\theta = \theta_0 + \omega_0t + \tfrac12\alpha t^2`,say:'The angle turned is the area under the omega graph. And the third equation, omega squared equals omega zero squared plus two alpha delta theta, links speed and angle without time.'}]};

/* 9.3 linking linear and angular */
SC.linkv=(K)=>{ground(K);const T=K.T;const disk=new T.Mesh(new T.CylinderGeometry(3,3,.2,64),K.mat(0x223366));disk.position.set(0,.5,0);K.scene.add(disk);const p1=K.ball(C.gold,.18),p2=K.ball(C.hot,.18),v1=K.arrow(C.gold,.07),v2=K.arrow(C.hot,.07),ar=K.arrow(C.purple,.06);
 return{autoTurn:false,view:{r:12.5,th:.4,ph:.75,ty:-.6},update(t,step){const w=.6,a=t*w,r1=1.2,r2=2.8;const P=(r)=>K.V(r*Math.cos(a),.75,-r*Math.sin(a)),D=K.V(-Math.sin(a),0,-Math.cos(a));p1.position.copy(P(r1));p2.position.copy(P(r2));disk.rotation.y=a;
  v1.visible=v2.visible=step>=1;v1.set(P(r1),D.clone().multiplyScalar(r1*w*1.2));v2.set(P(r2),D.clone().multiplyScalar(r2*w*1.2));ar.visible=step>=2;ar.set(P(r2),P(r2).clone().setY(0).multiplyScalar(-.45));
  const L=[['1',P(r1).clone().add(K.V(0,.5,0)),'r = 1.2 m',H.gold],['2',P(r2).clone().add(K.V(0,.5,0)),'r = 2.8 m',H.hot]];if(step>=1)L.push(['v',P(r2).clone().add(D.clone().multiplyScalar(r2*w*1.3)).add(K.V(0,.3,0)),'v = rω',H.hot]);if(step>=2)L.push(['ar',P(r2).clone().multiplyScalar(.75).add(K.V(0,.5,0)),'a = ω²r',H.purple]);return L}}};
LS['9-3']={audio:A9+'9-3.mp3',title:'Linking linear and angular quantities',scene:'linkv',steps:[
{h:'Same ω, different speeds',say:'Two points sit on a turning disk, one near the centre and one near the edge. Both turn through the same angle each second: they share the same angular velocity.'},
{h:'Speed grows with radius',eq:String.raw`v = r\omega`,say:'But the outer point travels a bigger circle in the same time, so it moves faster. Its speed is r times omega. On a merry go round, the outer horses race while the inner ones stroll.'},
{h:'Accelerations',eq:String.raw`a_{\rm tan} = r\alpha,\quad a_{\rm rad} = \omega^2r`,say:'Every point is accelerating toward the centre, with centripetal acceleration omega squared r. If the disk also speeds up, each point gets a tangential acceleration, r alpha, along its path. Remember: these formulas only work with angles in radians.'}]};

/* 9.4 rotational KE of a flywheel */
SC.flywheel=(K)=>{ground(K);const T=K.T;const fw=new T.Mesh(new T.CylinderGeometry(1.8,1.8,.6,64),K.mat(0x8899cc,{metalness:.8,roughness:.25}));fw.rotation.x=Math.PI/2;fw.position.set(-2,2.2,0);K.scene.add(fw);const st_=new T.Mesh(new T.BoxGeometry(1.4,.25,.25),K.mat(C.hot));fw.add(st_);st_.position.set(.9,.31,0);
 const kb=bars(K,K.V(3,.05,0),[{name:'K = ½Iω²',color:C.green,css:H.green}],{w:1,gap:1,scale:.06});let ang=0,last=0;
 return{view:{r:11,th:.2,ph:.15,ty:2},update(t,step,st){let dt=t-last;last=t;if(dt<0||dt>.2)dt=0;const w=step===0?3:step===1?Math.min(12,3+st*1.5):12;ang+=w*dt;fw.rotation.y=ang;kb.set([.5*.6*w*w*1.6]);
  return kb.labels().concat([['w',K.V(-2,4.6,0),'ω = '+w.toFixed(1)+' rad/s',H.white],['k',kb.top(0),(.5*.6*w*w).toFixed(0)+' J',H.green]])}}};
LS['9-4']={audio:A9+'9-4.mp3',title:'Rotational kinetic energy',scene:'flywheel',steps:[
{h:'Spinning stores energy',eq:String.raw`K = \tfrac12I\omega^2`,say:'A spinning wheel has kinetic energy even though its centre does not move, because every bit of it is moving in a circle. Adding up one half m v squared for all the pieces gives one half I omega squared, where I is the moment of inertia.'},
{h:'Faster spin',say:'Watch the energy bar as the flywheel speeds up. Doubling omega makes four times the energy, just as doubling speed does for straight line motion.'},
{h:'Flywheels',say:'Engineers use heavy, fast flywheels to store energy and release it later. Some buses and power grids store energy this way, and potter’s wheels keep turning smoothly between pushes.'}]};

/* 9.5 moment of inertia: hoop vs disk race */
SC.moi=(K)=>{ground(K);const T=K.T;const mk=(x,hoop)=>{const m=hoop?new T.Mesh(new T.TorusGeometry(1.3,.18,16,64),K.mat(C.hot)):new T.Mesh(new T.CylinderGeometry(1.3,1.3,.36,64),K.mat(C.blue));if(!hoop)m.rotation.x=Math.PI/2;m.position.set(x,2.2,0);K.scene.add(m);const mk=K.box(0xffffff,.15,.15,.4);mk.position.set(x,2.2+1.3,0);return{m,mk,x}};
 const hp=mk(-3,true),dk=mk(3,false);let a1=0,a2=0,last=0;
 return{view:{r:11,th:0,ph:.12,ty:2.2},update(t,step,st){let dt=t-last;last=t;if(dt<0||dt>.2)dt=0;const tt=st%6;if(tt<dt*1.5){a1=0;a2=0}const al1=1,al2=2;a1+=al1*tt*dt;a2+=al2*tt*dt;
  hp.m.rotation.z=-a1;dk.m.rotation.y=a2;hp.mk.position.set(hp.x+1.3*Math.sin(a1),2.2+1.3*Math.cos(a1),0);dk.mk.position.set(dk.x+1.3*Math.sin(a2),2.2+1.3*Math.cos(a2),0);
  return[['h',K.V(-3,4.3,0),'hoop: I = MR²',H.hot],['d',K.V(3,4.3,0),'disk: I = ½MR²',H.blue],['s',K.V(0,.4,2),'same mass, same radius, same twist',H.white]].concat(step>=1?[['f',K.V(3,.9,0),'spins up twice as fast',H.blue]]:[])}}};
LS['9-5']={audio:A9+'9-5.mp3',title:'Moment of inertia',scene:'moi',steps:[
{h:'Resistance to turning',eq:String.raw`I = \sum m_ir_i^2`,say:'The moment of inertia, I, measures how hard it is to change an object’s rotation. It adds up each bit of mass times the square of its distance from the axis. Mass far from the axis counts much more than mass close in.'},
{h:'Hoop versus disk',say:'A hoop and a solid disk have the same mass and radius, and receive the same twisting push. The hoop has all its mass at the rim, so its I is M R squared. The disk has much of its mass near the centre: I is one half M R squared. So the disk spins up twice as fast.'},
{h:'It depends on the axis',say:'An object does not have just one moment of inertia: it depends on which axis it turns about. A skater spins fast with arms pulled in, because her mass is close to the axis and her I is small.'}]};

/* 9.6 parallel-axis: rod about centre and end */
SC.paxis=(K)=>{ground(K);const T=K.T;const mk=(x,end)=>{const g=new T.Group();g.position.set(x,2.4,0);K.scene.add(g);const r=new T.Mesh(new T.BoxGeometry(3,.2,.2),K.mat(end?C.hot:C.blue));r.position.x=end?1.5:0;g.add(r);const ax=new T.Mesh(new T.CylinderGeometry(.05,.05,3,8),K.mat(0xffffff));ax.position.set(0,0,0);ax.rotation.x=Math.PI/2;g.add(ax);return g};
 const a=mk(-4,false),b=mk(2,true);const cm=K.ball(C.gold,.12),dl=K.line(C.gold,[K.V(),K.V()]);
 return{view:{r:12,th:0,ph:.2,ty:2.4},update(t,step){a.rotation.z=t*1.2;b.rotation.z=t*.6;const c=K.V(2+1.5*Math.cos(t*.6),2.4+1.5*Math.sin(t*.6),0);cm.position.copy(c);cm.visible=dl.visible=step>=1;dl.setPts([K.V(2,2.4,0),c]);
  return[['a',K.V(-4,4.6,0),'about centre: ML²/12',H.blue],['b',K.V(3,4.6,0),'about end: ML²/3',H.hot]].concat(step>=1?[['d',c.clone().add(K.V(0,.5,0)),'d = L/2',H.gold]]:[],step>=2?[['eq',K.V(3,-0.2,1),'ML²/12 + M(L/2)² = ML²/3',H.white]]:[])}}};
LS['9-6']={audio:A9+'9-6.mp3',title:'The parallel-axis theorem',scene:'paxis',steps:[
{h:'Two axes',say:'The same rod can spin about its centre, or about one end. Spinning about the end is harder, and turns more slowly for the same push, because more of the mass is far from the axis.'},
{h:'The theorem',eq:String.raw`I_P = I_{\rm cm} + Md^2`,say:'The parallel axis theorem connects the two. The moment of inertia about any axis equals the moment of inertia about a parallel axis through the centre of mass, plus the total mass times the square of the distance between the axes.'},
{h:'Checking with the rod',say:'For the rod, the distance is half its length. M L squared over twelve, plus M times L over two squared, gives M L squared over three: exactly the result for the end. The smallest moment of inertia is always about the centre of mass.'}]};
})();
