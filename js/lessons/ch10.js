/* Physicstos 3D lessons · Chapters 10–11, Dynamics of rotation; equilibrium and elasticity. Original scenes and narration. */
(()=>{
const SC=window.PT_SCENES=window.PT_SCENES||{},LS=window.PT_LESSONS=window.PT_LESSONS||{};const {C,H,ground,graph,bars}=window.PT_LK;const A10='media/ch10/',A11='media/ch11/';

/* 10.1 torque on a door */
SC.door=(K)=>{ground(K);const T=K.T;const hinge=K.box(0x8899cc,.15,3.2,.15);hinge.position.set(-2,1.6,0);const g=new T.Group();g.position.set(-2,1.6,0);K.scene.add(g);const d=new T.Mesh(new T.BoxGeometry(3,3,.1),K.mat(0x9c6b3e));d.position.x=1.5;d.castShadow=true;g.add(d);
 const F=K.arrow(C.hot,.08),lev=K.line(C.gold,[K.V(),K.V()],true);let ang=0,w=0,last=0;
 return{view:{r:10,th:.9,ph:.6,ty:1.2},enter(){ang=0;w=0},update(t,step,st){let dt=t-last;last=t;if(dt<0||dt>.2)dt=0;const r=step===0?2.7:step===1?.6:2.7,phi=step===2?.5:Math.PI/2;const tau=r*Math.sin(phi);
  w+=tau*.25*dt;ang+=w*dt;if(ang>1.4||st<.1){ang=0;w=0}g.rotation.y=-ang;const p=K.V(-2+r*Math.cos(ang),1.6,r*Math.sin(ang)),n=K.V(Math.sin(ang),0,-Math.cos(ang)),a=K.V(Math.cos(ang),0,Math.sin(ang));
  const dir=n.clone().multiplyScalar(-Math.sin(phi)).add(a.clone().multiplyScalar(-Math.cos(phi)));F.set(p.clone().sub(dir.clone().multiplyScalar(1.6)),dir.clone().multiplyScalar(1.5));
  return[['F',p.clone().sub(dir.clone().multiplyScalar(1.7)).add(K.V(0,.4,0)),'F',H.hot],['r',K.V(-2,3.5,0),'r = '+r.toFixed(1)+' m from the hinge',H.white],['tau',K.V(-2,4,0),'τ = rF sin φ ∝ '+tau.toFixed(2),H.gold]]}}};
LS['10-1']={audio:A10+'10-1.mp3',title:'Torque',scene:'door',steps:[
{h:'Turning effect',eq:String.raw`\tau = rF\sin\phi`,say:'A force can make an object turn. Its turning effect is called torque. Push a door at its handle, far from the hinge, with the force at right angles: the door swings open easily.'},
{h:'Distance matters',say:'Now push equally hard, but close to the hinge. The door barely moves. Torque equals the distance from the axis times the force, so a short distance gives a small torque. That is why handles are far from hinges and spanners are long.'},
{h:'Angle matters',say:'Push at the handle again, but at a shallow angle. Only the part of the force at right angles to the door turns it, F sine phi. A force pointing straight at the hinge gives no torque at all.'},
{h:'Torque as a vector',eq:String.raw`\vec\tau = \vec r\times\vec F`,say:'Torque is the cross product of the position vector and the force. Its direction lies along the axis of rotation, given by the right hand rule. Its unit is the newton metre.'}]};

/* 10.2 τ = Iα: falling block unwinding a pulley */
SC.pulley=(K)=>{ground(K);const T=K.T;const stand=K.box(0x8899cc,.2,5.4,.2);stand.position.set(0,2.7,-.5);const wh=new T.Mesh(new T.CylinderGeometry(1,1,.3,48),K.mat(0x445599));wh.rotation.x=Math.PI/2;wh.position.set(0,5,0);K.scene.add(wh);const spk=new T.Mesh(new T.BoxGeometry(1.9,.15,.32),K.mat(C.gold));wh.add(spk);
 const blk=K.box(C.hot,.6,.6,.6),str=K.line(0xffffff,[K.V(),K.V()]),Ta=K.arrow(C.gold,.06),Wa=K.arrow(0xffffff,.06);
 return{view:{r:10,th:.2,ph:.1,ty:3},update(t,step,st){const u=st%3.2,a=4.9*.5,y=4.2-.5*a*u*u;blk.position.set(1,Math.max(.3,y),0);const ang=(4.2-Math.max(.3,y));wh.rotation.y=ang;str.setPts([K.V(1,5,0),K.V(1,Math.max(.3,y)+.3,0)]);
  Ta.visible=Wa.visible=step>=1;Ta.set(K.V(1.5,Math.max(.3,y),0),K.V(0,.8,0));Wa.set(K.V(1.5,Math.max(.3,y),0),K.V(0,-1.6,0));
  return[['tau',K.V(0,6.4,0),'torque τ = TR spins the pulley',H.gold],['b',K.V(2.2,Math.max(.3,y),0),'block falls with a < g',H.hot]]}}};
LS['10-2']={audio:A10+'10-2.mp3',title:'Torque and angular acceleration',scene:'pulley',steps:[
{h:'Newton’s law for rotation',eq:String.raw`\sum\tau = I\alpha`,say:'A block hangs from a string wrapped round a heavy pulley. The tension in the string pulls on the pulley’s rim and makes a torque. Just as net force causes linear acceleration, net torque causes angular acceleration: sum of torques equals I alpha.'},
{h:'Two linked motions',say:'The block falls, and the pulley spins up. Their motions are linked: the string does not slip, so the block’s acceleration equals the pulley’s alpha times its radius. Write Newton’s second law for the block, and the rotational version for the pulley.'},
{h:'Slower than free fall',eq:String.raw`a = \frac{mg}{m + I/R^2}`,say:'Solving the two equations gives the block’s acceleration: m g divided by m plus I over R squared. The pulley’s moment of inertia acts like extra mass that must be accelerated, so the block falls more slowly than in free fall.'}]};

/* 10.3 rolling: velocities of points */
SC.roll=(K)=>{ground(K,30);const T=K.T;const w=new T.Group();K.scene.add(w);const tyre=new T.Mesh(new T.TorusGeometry(1.2,.18,16,64),K.mat(0x222222));w.add(tyre);for(let i=0;i<4;i++){const s=new T.Mesh(new T.BoxGeometry(2.3,.08,.08),K.mat(0xaaaaaa));s.rotation.z=i*Math.PI/4;w.add(s)}
 const top=K.arrow(C.green,.08),mid=K.arrow(C.green,.08),bot=K.ball(C.hot,.12),tr=K.trail(C.gold,900),pt=K.ball(C.gold,.12);
 return{view:{r:13,th:0,ph:.12,ty:1.6},enter(){tr.clear()},update(t,step,st){const v=1.5,R=1.38,x=-8+((v*st)%16),ang=-(x+8)/R;w.position.set(x,R,0);w.rotation.z=ang;
  mid.set(K.V(x,R,.3),K.V(v,0,0));top.set(K.V(x,2*R,.3),K.V(2*v,0,0));bot.position.set(x,.05,.3);top.visible=mid.visible=bot.visible=step>=1;
  const p=K.V(x+R*Math.sin(-ang+Math.PI),R+R*Math.cos(-ang+Math.PI),.3);pt.position.copy(p);pt.visible=step>=2;if(step>=2)tr.push(p);
  const L=[];if(step>=1)L.push(['t',K.V(x+2*v,2*R+.3,0),'top: 2v',H.green],['m',K.V(x+v+.5,R+.3,0),'centre: v',H.green],['b',K.V(x,-.4,.3),'contact: 0',H.hot]);if(step>=3)L.push(['e',K.V(0,4.2,0),'K = ½Mv² + ½Iω²',H.gold]);return L}}};
LS['10-3']={audio:A10+'10-3.mp3',title:'Rolling without slipping',scene:'roll',steps:[
{h:'Rolling',eq:String.raw`v_{\rm cm} = R\omega`,say:'A wheel rolling without slipping moves forward exactly one circumference for every turn. So the speed of its centre equals R omega.'},
{h:'Speeds of different points',say:'Each point’s velocity is the centre’s velocity plus its velocity from spinning. At the top they add: two v. At the bottom they cancel: the point touching the ground is momentarily at rest. That is why rolling tyres do not skid.'},
{h:'The path of a point',say:'A point on the rim traces a looping curve called a cycloid. It comes down, touches the ground, pauses for an instant, then rises again.'},
{h:'Energy of rolling',eq:String.raw`K = \tfrac12Mv_{\rm cm}^2 + \tfrac12I_{\rm cm}\omega^2`,say:'A rolling object has two kinds of kinetic energy: moving along and spinning round. Racing down a slope, objects with less moment of inertia for their mass, like a solid sphere, win against a hoop, because less energy goes into spinning.'}]};

/* 10.4 work and power: winch */
SC.winch=(K)=>{ground(K);const T=K.T;const drum=new T.Mesh(new T.CylinderGeometry(.6,.6,1.6,40),K.mat(0x8899cc,{metalness:.6}));drum.rotation.x=Math.PI/2;drum.position.set(0,5,0);K.scene.add(drum);const mk=new T.Mesh(new T.BoxGeometry(1.2,.12,1.62),K.mat(C.gold));drum.add(mk);
 const load=K.box(C.hot,.8,.8,.8),rope=K.line(0xffffff,[K.V(),K.V()]),eb=bars(K,K.V(3,.05,-1),[{name:'work by torque',color:C.gold,css:H.gold},{name:'gain in mgh',color:C.hot,css:H.hot}],{w:.7,gap:1.3,scale:.8});
 return{view:{r:11,th:.15,ph:.15,ty:2.8},update(t,step,st){const u=st%5,h=Math.min(3.6,u*.9),ang=h/.6;drum.rotation.y=-ang;load.position.set(.6,.4+h,0);rope.setPts([K.V(.6,5,0),K.V(.6,.8+h,0)]);eb.set([h,h]);
  return eb.labels().concat([['p',K.V(0,6.2,0),'P = τω',H.gold],['th',K.V(-1.6,5,0),'Δθ = '+ang.toFixed(1)+' rad',H.white]])}}};
LS['10-4']={audio:A10+'10-4.mp3',title:'Work and power in rotation',scene:'winch',steps:[
{h:'Work by a torque',eq:String.raw`W = \tau\,\Delta\theta`,say:'A motor turns a drum and winds up a rope, lifting a load. The torque on the drum does work. For a constant torque, the work equals torque times the angle turned, in radians.'},
{h:'Where the work goes',say:'The two bars stay equal: the work done by the torque goes into the load’s gravitational potential energy. In general, the work done by torques changes rotational kinetic energy, just as work by forces changes translational kinetic energy.'},
{h:'Rotational power',eq:String.raw`P = \tau\omega`,say:'Power is work per second. For rotation, power equals torque times angular velocity. That is why engines are described by both torque and rotation speed: the same power can come from a big torque at low speed or a small torque at high speed. Gears trade one for the other.'}]};

/* 10.5 angular momentum: skater */
SC.skater=(K)=>{ground(K);const T=K.T;const g=new T.Group();K.scene.add(g);const body=new T.Mesh(new T.CapsuleGeometry(.35,1.6,6,16),K.mat(C.purple));body.position.y=1.5;const head=new T.Mesh(new T.SphereGeometry(.28,20,14),K.mat(0xf0c8a0));head.position.y=2.75;g.add(body,head);
 const arms=[0,1].map(i=>{const a=new T.Mesh(new T.CapsuleGeometry(.1,1.3,4,8),K.mat(C.purple));a.rotation.z=Math.PI/2;g.add(a);const h=new T.Mesh(new T.SphereGeometry(.2,12,10),K.mat(C.gold));g.add(h);return{a,h,s:i?1:-1}});
 const Lb=bars(K,K.V(3,.05,-1.5),[{name:'L = Iω',color:C.gold,css:H.gold},{name:'ω',color:C.green,css:H.green}],{w:.7,gap:1.2,scale:1});let ang=0,last=0;
 return{view:{r:10,th:0,ph:.15,ty:1.6},update(t,step,st){let dt=t-last;last=t;if(dt<0||dt>.2)dt=0;const ext=step===1?Math.max(.35,1.4-st*.25):step>=2?(st%6<3?1.4:.35):1.4;const I=1.2+2*ext*ext,Lm=1.2+2*1.96,w=Lm*1.6/I;ang+=w*dt;g.rotation.y=ang;
  arms.forEach(o=>{o.a.position.set(o.s*(.3+ext/2),2,0);o.a.scale.set(1,ext/1.4,1);o.h.position.set(o.s*(.35+ext),2,0)});Lb.set([1.6,w*.4]);
  return Lb.labels().concat([['w',K.V(0,3.5,0),'ω = '+w.toFixed(1)+' rad/s',H.green],['i',K.V(0,3.9,0),ext>1?'arms out: large I':'arms in: small I',H.white]])}}};
LS['10-5']={audio:A10+'10-5.mp3',title:'Angular momentum and its conservation',scene:'skater',steps:[
{h:'Angular momentum',eq:String.raw`L = I\omega`,say:'A spinning skater has angular momentum, L equals I omega: moment of inertia times angular velocity. It is the rotational version of momentum.'},
{h:'Pulling in',say:'With no outside torque, angular momentum stays constant. As the skater pulls her arms in, her mass moves closer to the axis and her moment of inertia drops. To keep I omega the same, her spin speeds up dramatically. The gold bar, L, never changes.'},
{h:'Out and in',eq:String.raw`I_1\omega_1 = I_2\omega_2`,say:'Arms out, she slows down; arms in, she speeds up. Divers, gymnasts and cats use the same trick. Her kinetic energy is not conserved, though: her muscles do work to pull her arms in.'},
{h:'Torque changes L',eq:String.raw`\sum\vec\tau = \frac{d\vec L}{dt}`,say:'An outside torque is the only thing that can change angular momentum. This is Newton’s second law for rotation in its most general form, and conservation of angular momentum keeps planets, galaxies and spinning stars turning for billions of years.'}]};

/* 10.6 gyroscope precession */
SC.gyro=(K)=>{ground(K);const T=K.T;const post=K.box(0x8899cc,.15,3,.15);post.position.set(0,1.5,0);const g=new T.Group();g.position.set(0,3,0);K.scene.add(g);const axle=new T.Mesh(new T.CylinderGeometry(.05,.05,2.4,8),K.mat(0xdddddd));axle.rotation.z=Math.PI/2;axle.position.x=1.2;g.add(axle);
 const disk=new T.Mesh(new T.CylinderGeometry(.8,.8,.18,48),K.mat(C.blue));disk.rotation.z=Math.PI/2;disk.position.x=2.1;g.add(disk);const mark=new T.Mesh(new T.BoxGeometry(.2,1.5,.12),K.mat(C.gold));disk.add(mark);
 const La=K.arrow(C.gold,.07),ta=K.arrow(C.hot,.07),wa=K.arrow(0xffffff,.06);
 return{view:{r:10,th:.6,ph:.45,ty:2.4},update(t,step){const prec=step>=1?t*.35:0;g.rotation.y=prec;disk.rotation.x=t*12;const dir=K.V(Math.cos(prec),0,-Math.sin(prec)),c=K.V(0,3,0).add(dir.clone().multiplyScalar(2.1));
  La.set(c,dir.clone().multiplyScalar(1.8));wa.visible=step>=1;wa.set(c,K.V(0,-1.2,0));ta.visible=step>=1;ta.set(K.V(0,3,0).add(dir.clone().multiplyScalar(1.1)),K.V(-dir.z,0,dir.x).multiplyScalar(-1.2));
  return[['L',c.clone().add(dir.clone().multiplyScalar(2.1)),'L (spin)',H.gold]].concat(step>=1?[['w',c.clone().add(K.V(.3,-1.3,0)),'weight',H.white],['t',K.V(0,3.6,0).add(dir.clone().multiplyScalar(1)),'torque τ (sideways)',H.hot]]:[],step>=2?[['p',K.V(0,4.6,0),'precession Ω = τ/L',H.green]]:[])}}};
LS['10-6']={audio:A10+'10-6.mp3',title:'Gyroscopes and precession',scene:'gyro',steps:[
{h:'A spinning wheel',say:'A wheel spins fast on the end of an axle. Its other end rests on a post. Its angular momentum points along the axle, shown in gold.'},
{h:'It does not fall',say:'Gravity pulls the wheel down, making a torque about the pivot. But the torque points sideways, horizontally. Torque changes angular momentum in its own direction, so the angular momentum swings sideways instead of tipping down. The axle turns slowly round the post. This motion is called precession.'},
{h:'Precession rate',eq:String.raw`\Omega = \frac{mgr}{I\omega}`,say:'The precession rate is the torque divided by the angular momentum. The faster the wheel spins, the slower it precesses. As a spinning top slows down, its precession speeds up and its wobble grows until it falls over.'}]};

/* 11.1 plank on two supports with a walking person */
SC.plank=(K)=>{ground(K);const p=K.box(0x9c6b3e,8,.25,1.2);p.position.set(0,1.6,0);const s1=K.box(0x8899cc,.4,1.5,1),s2=K.box(0x8899cc,.4,1.5,1);s1.position.set(-3.8,.75,0);s2.position.set(3.8,.75,0);
 const per=new K.T.Mesh(new K.T.CapsuleGeometry(.28,1,6,12),K.mat(C.purple));per.castShadow=true;K.scene.add(per);const N1=K.arrow(C.green,.08),N2=K.arrow(C.green,.08),W=K.arrow(0xffffff,.06),Wp=K.arrow(C.purple,.06);
 return{view:{r:12,th:0,ph:.15,ty:2},update(t,step,st){const x=step===0?-1.8:-3.2+6.4*(.5-.5*Math.cos(st*.6));per.position.set(x,2.5,0);const mp=60,mb=20,L=7.6;const R2=(mb*3.8+mp*(x+3.8))/L,R1=mb+mp-R2;
  N1.set(K.V(-3.8,1.6,.7),K.V(0,R1*.035,0));N2.set(K.V(3.8,1.6,.7),K.V(0,R2*.035,0));W.set(K.V(0,1.6,.7),K.V(0,-mb*.035,0));Wp.set(K.V(x,1.75,.7),K.V(0,-mp*.035,0));
  return[['1',K.V(-3.8,1.9+R1*.035,.7),'N₁ = '+(R1*9.8).toFixed(0)+' N',H.green],['2',K.V(3.8,1.9+R2*.035,.7),'N₂ = '+(R2*9.8).toFixed(0)+' N',H.green],['p',K.V(x,3.5,0),'60 kg',H.purple]].concat(step>=2?[['eq',K.V(0,4.6,0),'ΣF = 0 and Στ = 0',H.gold]]:[])}}};
LS['11-1']={audio:A11+'11-1.mp3',title:'Conditions for equilibrium',scene:'plank',steps:[
{h:'Two conditions',eq:String.raw`\sum\vec F = 0,\quad \sum\vec\tau = 0`,say:'A plank rests on two supports, with a person standing on it. For an extended object to stay at rest, two things must be true: the net force must be zero, so it does not move off, and the net torque must be zero, so it does not start to turn.'},
{h:'Watch the supports',say:'As the person walks along the plank, the support forces change. Near the left support, the left one carries most of the load. Walking right, the load shifts. But the two support forces always add up to the total weight.'},
{h:'Choosing the pivot',say:'To find the support forces, take torques about one support. That support’s own force then has zero lever arm and drops out, leaving one unknown. Then the force equation gives the other. Choosing the pivot where an unknown force acts is the key trick of every statics problem.'}]};

/* 11.2 centre of gravity: tipping a box */
SC.tip=(K)=>{ground(K);const T=K.T;const g=new T.Group();K.scene.add(g);const b=new T.Mesh(new T.BoxGeometry(1.2,2.4,1.2),K.mat(C.blue,{transparent:true,opacity:.8}));b.position.set(-.6,1.2,0);g.add(b);g.position.set(.6,0,0);const cg=K.ball(C.gold,.12),vl=K.line(C.gold,[K.V(),K.V()],true),W=K.arrow(0xffffff,.06);
 return{view:{r:9,th:0,ph:.15,ty:1.5},update(t,step,st){const crit=Math.atan(.6/1.2);let a=step===0?0:step===1?Math.min(crit*.95,st*.08):Math.min(crit+.03+(Math.max(0,st-1)**2)*.4,Math.PI/2);if(step===1&&a>=crit*.95)a=crit*.95;g.rotation.z=-a;
  const c=K.V(.6-.6*Math.cos(a)+1.2*Math.sin(a),.6*Math.sin(a)+1.2*Math.cos(a),0);cg.position.copy(c);vl.setPts([c,K.V(c.x,0,0)]);W.set(c,K.V(0,-1,0));
  return[['cg',c.clone().add(K.V(-.6,.2,0)),'centre of gravity',H.gold],['e',K.V(.6,-.3,.7),'pivot edge',H.white]].concat(c.x>.6?[['f',K.V(1.5,2.6,0),'line falls outside the base: it tips!',H.hot]]:[['s',K.V(1.5,2.6,0),'line inside the base: stable',H.green]])}}};
LS['11-2']={audio:A11+'11-2.mp3',title:'Centre of gravity',scene:'tip',steps:[
{h:'One point for weight',say:'Gravity pulls on every part of an object, but all those small weights add up to act as one force at a single point: the centre of gravity. In uniform gravity it is the same as the centre of mass.'},
{h:'Tilting slowly',say:'Tilt a tall box onto one edge. As long as the vertical line through its centre of gravity falls inside its base, the weight’s torque pulls it back down. Let go, and it settles back.'},
{h:'Past the tipping point',eq:String.raw`\tan\theta_c = \frac{\text{half width}}{\text{half height}}`,say:'Once the line through the centre of gravity passes beyond the edge, the weight’s torque reverses and the box topples. Wide, low objects are hard to tip; tall, narrow ones tip easily. That is why buses are tilt tested and racing cars sit low.'}]};

/* 11.3 stress and strain: wire with weights */
SC.wire=(K)=>{ground(K);const top=K.box(0x8899cc,2,.2,1);top.position.set(-2,5.4,0);const w=K.line(0xdddddd,[K.V(),K.V()]);const hang=K.box(C.hot,.6,.5,.6);const gr=graph(K,{o:K.V(.5,1.2,-1),w:5,h:3.4,x0:0,x1:1,y0:0,y1:1});const ln=gr.curve(C.gold),dt=gr.dot(C.hot);
 return{view:{r:11,th:0,ph:.12,ty:2.8},update(t,step,st){const load=step===0?.2:Math.min(.9,.2+st*.1),stretch=load*.5;w.setPts([K.V(-2,5.3,0),K.V(-2,2.6-stretch,0)]);hang.position.set(-2,2.35-stretch,0);hang.scale.set(1,load/.4+.5,1);ln.set(x=>x,0,load);dt.set(load,load);
  return[['s',K.V(-3.2,1.8-stretch,0),'stretch ΔL',H.hot],['g',gr.at(.5,1.1),'stress vs strain',H.white],['x',gr.at(.85,-.12),'strain ΔL/L',H.grey],['y',gr.at(-.12,.9),'stress F/A',H.grey]].concat(step>=2?[['Y',gr.at(.45,.65),'slope = Young’s modulus Y',H.gold]]:[])}}};
LS['11-3']={audio:A11+'11-3.mp3',title:'Stress, strain and elastic moduli',scene:'wire',steps:[
{h:'Stress and strain',eq:String.raw`\text{stress} = \frac{F}{A},\quad \text{strain} = \frac{\Delta L}{L}`,say:'Hang a load on a steel wire and it stretches a tiny amount. Stress is the force per unit cross section area. Strain is the fractional change in length: the stretch divided by the original length, a pure number with no units.'},
{h:'Proportional',say:'Add more load and the stretch grows in proportion. For small deformations, stress is proportional to strain: Hooke’s law for materials. The graph is a straight line.'},
{h:'Young’s modulus',eq:String.raw`Y = \frac{F/A}{\Delta L/L}`,say:'The slope of the line is Young’s modulus, a property of the material. Steel’s is about two hundred billion pascals, rubber’s about a hundred thousand times smaller. Squeezing from all sides uses the bulk modulus, and sideways shearing uses the shear modulus.'}]};

/* 11.4 stress–strain to fracture */
SC.fracture=(K)=>{ground(K);const gr=graph(K,{o:K.V(-5,.6,-1),w:9,h:4.4,x0:0,x1:1,y0:0,y1:1});const f=x=>x<.12?x*5.5:x<.22?.66+(x-.12)*.6:x<.8?.72+.22*Math.sin((x-.22)/.58*Math.PI/2):.94-(x-.8)*1.2;const c=gr.curve(C.gold),d=gr.dot(C.hot),rec=gr.seg(C.cyan);
 return{view:{r:11,th:0,ph:.1,ty:2.8},update(t,step,st){const x=step===0?Math.min(.12,st*.04):step===1?Math.min(.5,.12+st*.06):Math.min(.95,.5+st*.06);c.set(f,0,x);d.set(x,f(x));rec.l.visible=step===1&&x>.3;if(rec.l.visible)rec.set(x,f(x),x-f(x)/5.5,0);
  const L=[['g',gr.at(.5,1.08),'stress vs strain for a metal',H.white],['p',gr.at(.06,.75),'elastic: springs back',H.green]];if(step>=1)L.push(['y',gr.at(.25,.88),'yield: permanent stretch begins',H.gold]);if(step===1&&x>.3)L.push(['r',gr.at(x-.08,.2),'unload: shorter, but not back to zero',H.green]);if(step>=2)L.push(['u',gr.at(.6,1),'ultimate strength',H.hot]);if(x>.9)L.push(['f',gr.at(.88,.6),'fracture',H.hot]);return L}}};
LS['11-4']={audio:A11+'11-4.mp3',title:'Elastic and plastic behaviour',scene:'fracture',steps:[
{h:'The elastic region',say:'Here is a stress strain graph for a metal bar being stretched. At first the graph is a straight line. In this elastic region, the bar springs back to its original length when the load is removed.'},
{h:'Yielding',say:'Beyond the elastic limit, or yield point, the metal starts to flow. If you now remove the load, the bar shortens along a parallel line, but it does not return to zero. It is permanently stretched. This is plastic deformation, like a bent paper clip.'},
{h:'Breaking',say:'Keep pulling and the stress reaches a maximum, the ultimate tensile strength. Then the bar narrows at one spot and breaks. Ductile materials like copper stretch a lot before breaking. Brittle materials like glass break almost as soon as they leave the elastic region.'}]};
})();
