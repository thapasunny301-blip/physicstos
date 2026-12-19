/* Physicstos 3D lessons · Chapter 3, Motion in two and three dimensions. Original scenes and narration. */
(()=>{
const SC=window.PT_SCENES=window.PT_SCENES||{},LS=window.PT_LESSONS=window.PT_LESSONS||{};
const C={blue:0x2448d8,green:0x0f9d8a,hot:0xff5a36,purple:0x7b2ff2,orange:0xe8590c,gold:0xf2c200,grey:0x9aa5c4,white:0xffffff};
const H={blue:'#7d97ff',green:'#3fe0c5',hot:'#ff8a6e',purple:'#b48cff',orange:'#ffa066',gold:'#ffd84a',white:'#ffffff'};
function ground(K,size=24,color=0x1b2442){const T=K.T,m=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshStandardMaterial({color,roughness:1}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;K.scene.add(m);const g=new T.GridHelper(size,size,0x3a4a80,0x26304f);g.position.y=.01;K.scene.add(g);return m}
function axes(K,len=5){const a=[K.arrow(0xff6b6b,.035).set(K.V(),K.V(len,0,0)),K.arrow(0x6bff9e,.035).set(K.V(),K.V(0,len,0)),K.arrow(0x6bb8ff,.035).set(K.V(),K.V(0,0,len))];return a}
const show=(objs,on)=>objs.forEach(o=>o.visible=on);

/* ---------- 3.1 position, displacement and velocity vectors ---------- */
SC.path3d=(K)=>{ground(K);const ax=axes(K,4.5);const P=u=>K.V(4*Math.cos(u),2.2+1.2*Math.sin(2*u),3*Math.sin(u)),dP=u=>K.V(-4*Math.sin(u),2.4*Math.cos(2*u),3*Math.cos(u));
 const b=K.ball(C.gold,.28),tr=K.trail(C.gold,600),r=K.arrow(C.blue),r0=K.arrow(0x5566aa,.04),dr=K.arrow(C.orange),v=K.arrow(C.green);
 const comps=[K.arrow(0xff6b6b,.04),K.arrow(0x6bff9e,.04),K.arrow(0x6bb8ff,.04)];
 return{autoTurn:true,view:{r:14,ph:.45,ty:1.8},update(t,step,st){const u=t*.45,p=P(u);b.position.copy(p);tr.push(p);
  r.visible=step>=1;r.set(K.V(),p);r0.visible=dr.visible=step===2;if(step===2){const q=P(u-.9);r0.set(K.V(),q);dr.set(q,p.clone().sub(q))}
  v.visible=step>=3;const vel=dP(u).multiplyScalar(.45);v.set(p,vel.clone().multiplyScalar(1.6));
  show(comps,step===4);if(step===4){const s=1.6;comps[0].set(p,K.V(vel.x*s,0,0));comps[1].set(p,K.V(0,vel.y*s,0));comps[2].set(p,K.V(0,0,vel.z*s))}
  const L=[['x',K.V(4.8,0,0),'x','#ff8a8a'],['y',K.V(0,4.8,0),'y','#8affb0'],['z',K.V(0,0,4.8),'z','#8ac8ff'],['o',K.V(0,-.4,0),'origin','#aab']];
  if(step>=1)L.push(['r',p.clone().multiplyScalar(.5).add(K.V(0,.35,0)),'r (position)',H.blue]);
  if(step===2)L.push(['dr',p.clone().add(P(u-.9)).multiplyScalar(.5).add(K.V(0,.4,0)),'Δr',H.orange]);
  if(step>=3)L.push(['v',p.clone().add(vel.clone().multiplyScalar(1.7)),'v (tangent)',H.green]);
  return L}}};
LS['3-1']={audio:'media/ch03/3-1.mp3',title:'Position, displacement and velocity in 3D',scene:'path3d',steps:[
{h:'The path',say:'Here is a ball moving through space along a curved path. To describe where it is, we choose an origin and three axes: x, y and z, each at right angles to the others.'},
{h:'Position vector',eq:String.raw`\vec r = x\,\hat\imath + y\,\hat\jmath + z\,\hat k`,say:'The position vector r is an arrow from the origin to the ball. Its three components are just the ball’s x, y and z coordinates. As the ball moves, the arrow follows it, changing in both length and direction.'},
{h:'Displacement',eq:String.raw`\Delta\vec r = \vec r_2 - \vec r_1,\quad \vec v_{\rm av} = \frac{\Delta\vec r}{\Delta t}`,say:'Compare the position now with the position a moment ago. The orange arrow joining them is the displacement, delta r. It is the change in position: the new position vector minus the old one. Average velocity is this displacement divided by the time it took.'},
{h:'Velocity',eq:String.raw`\vec v = \frac{d\vec r}{dt}`,say:'Now let the time gap shrink towards zero. The displacement arrow gets shorter and turns until it lies along the path. That limit is the instantaneous velocity, v, the green arrow. So velocity always points along the tangent to the path, in the direction of motion.'},
{h:'Components',eq:String.raw`v_x = \frac{dx}{dt},\ v_y = \frac{dy}{dt},\ v_z = \frac{dz}{dt}`,say:'Velocity also has three components: v x, v y and v z, the small coloured arrows. Each one is the rate of change of one coordinate. You can treat the three directions separately, which is the key idea of this whole chapter.'}]};

/* ---------- 3.2 acceleration: along the path and across it ---------- */
SC.accel=(K)=>{ground(K);const R=5;const road=new K.T.Mesh(new K.T.RingGeometry(R-.6,R+.6,96),new K.T.MeshStandardMaterial({color:0x333a55,side:2}));road.rotation.x=-Math.PI/2;road.position.y=.02;K.scene.add(road);
 const car=K.box(C.hot,1.1,.5,.6),tr=K.trail(C.gold,500),v=K.arrow(C.green,.09),a=K.arrow(C.hot,.09),ap=K.arrow(C.purple,.09),an=K.arrow(C.orange,.09);
 let ph=0,sp=1,lastT=0;
 return{view:{r:13,ph:.8,ty:0},update(t,step){let dt=t-lastT;lastT=t;if(dt<0||dt>.5){dt=0;sp=1;tr.clear()}const acc=.55;sp+=acc*dt;if(sp>4.2){sp=1;tr.clear()}ph+=sp/R*dt;
  const p=K.V(R*Math.cos(ph),.45,-R*Math.sin(ph)),tan=K.V(-Math.sin(ph),0,-Math.cos(ph)),inw=p.clone().setY(0).multiplyScalar(-1/R);
  car.position.copy(p);car.rotation.y=ph+Math.PI/2;tr.push(p.clone().setY(.05));
  const vv=tan.clone().multiplyScalar(sp*.9),apar=tan.clone().multiplyScalar(acc*2.2),aper=inw.clone().multiplyScalar(sp*sp/R*2.2),atot=apar.clone().add(aper);
  const top=p.clone().add(K.V(0,.5,0));v.visible=step>=1;v.set(top,vv);a.visible=step===2||step===5;a.set(top,atot);ap.visible=step>=3;ap.set(top.clone().add(K.V(0,.02,0)),apar);an.visible=step>=4;an.set(top,aper);
  const L=[];if(step>=1)L.push(['v',top.clone().add(vv),'v',H.green]);if(step===2||step===5)L.push(['a',top.clone().add(atot),'a',H.hot]);if(step>=3)L.push(['ap',top.clone().add(apar).add(K.V(0,.4,0)),'a∥ (speeds up)',H.purple]);if(step>=4)L.push(['an',top.clone().add(aper),'a⊥ (turns)',H.orange]);
  L.push(['s',K.V(0,3.2,0),'speed '+sp.toFixed(1)+' m/s',H.white]);return L}}};
LS['3-2']={audio:'media/ch03/3-2.mp3',title:'The acceleration vector',scene:'accel',steps:[
{h:'Speeding up on a curve',say:'A car drives round a circular track, pressing the accelerator, so it goes faster and faster. Two things are changing at once: how fast it goes, and which way it is heading.'},
{h:'Velocity',say:'The green arrow is the velocity. It always points along the track, and it grows longer as the car speeds up.'},
{h:'Acceleration',eq:String.raw`\vec a = \frac{d\vec v}{dt}`,say:'Acceleration is the rate of change of velocity. Because the velocity changes in both size and direction, the red acceleration arrow does not point along the track. It points forward and inward at the same time.'},
{h:'The part along the path',eq:String.raw`a_\parallel = \frac{d|\vec v|}{dt}`,cam:{r:10,ph:.6},say:'Split the acceleration in two. The purple part lies along the velocity. This part changes only the speed. Here it points forward, so the car speeds up. If the driver braked, it would point backward.'},
{h:'The part across the path',eq:String.raw`a_\perp = \frac{v^2}{R}`,cam:{r:10,ph:.6},say:'The orange part points across the path, towards the centre of the curve. It changes only the direction. It equals v squared over R, so it grows quickly as the car goes faster.'},
{h:'Summary',say:'So any acceleration can be split into a part along the motion, which changes speed, and a part at right angles, which bends the path. Moving at constant speed round a curve still means accelerating.'}]};

/* ---------- 3.3 projectile motion ---------- */
SC.projectile=(K)=>{ground(K,28);const g=9.8,v0=10,al=50*Math.PI/180,vx=v0*Math.cos(al),vy0=v0*Math.sin(al),TF=2*vy0/g,X0=-5;
 const b=K.ball(C.gold,.25),tr=K.trail(C.gold,400),sh=K.ball(C.blue,.18),up=K.ball(C.hot,.22),post=K.box(0x555f80,.1,.1,.1);
 const ax=K.arrow(C.blue,.08),ay=K.arrow(C.hot,.08),av=K.arrow(C.green,.08),hl=K.line(0xffffff,[K.V(),K.V()],true),rl=K.line(0xffffff,[K.V(),K.V()],true);
 const launcher=K.arrow(0x8899cc,.05).set(K.V(X0,0,0),K.V(Math.cos(al),Math.sin(al),0).multiplyScalar(1.4));
 let cyc=-1;
 return{view:{r:12.5,th:.12,ph:.18,tx:0,ty:2.4},update(t,step){const sim=t*.55,per=TF+1.3,k=Math.floor(sim/per),tt=Math.min(sim-k*per,TF);if(k!==cyc){cyc=k;tr.clear()}
  const x=X0+vx*tt,y=vy0*tt-.5*g*tt*tt,vY=vy0-g*tt;b.position.set(x,y+.25,0);tr.push(b.position);
  sh.visible=step===1||step>=4;sh.position.set(x,.18,1.2);up.visible=step===2||step>=4;up.position.set(X0-1.8,y+.22,0);
  const s=.42,o=b.position;ax.visible=step>=1;ax.set(o,K.V(vx*s,0,0));ay.visible=step>=2;ay.set(o,K.V(0,vY*s,0));av.visible=step===0||step>=3;av.set(o,K.V(vx*s,vY*s,0));
  const H=vy0*vy0/(2*g),R=vx*TF;hl.visible=rl.visible=step>=4;hl.setPts([K.V(X0+R/2,0,0),K.V(X0+R/2,H+.25,0)]);rl.setPts([K.V(X0,.05,-.8),K.V(X0+R,.05,-.8)]);
  const L=[];if(step===0||step>=3)L.push(['v',o.clone().add(K.V(vx*s,vY*s+.4,0)),'v',H_.green]);if(step>=1)L.push(['vx',o.clone().add(K.V(vx*s+.3,-.3,0)),'vx = '+vx.toFixed(1)+' m/s (steady)',H_.blue]);if(step>=2)L.push(['vy',o.clone().add(K.V(-.3,vY*s,0)),'vy = '+vY.toFixed(1)+' m/s',H_.hot]);
  if(step>=4){L.push(['H',K.V(X0+R/2+.3,H/2,0),'h = '+H.toFixed(1)+' m',H_.white]);L.push(['R',K.V(X0+R/2,.3,-1.2),'range = '+R.toFixed(1)+' m',H_.white])}
  if(step===1||step>=4)L.push(['sh',sh.position.clone().add(K.V(0,-.7,.6)),'shadow: steady speed',H_.blue]);if(step===2||step>=4)L.push(['up',up.position.clone().add(K.V(-.4,0,0)),'same up–down motion',H_.hot]);
  L.push(['t',K.V(0,5.2,0),'t = '+tt.toFixed(2)+' s (slowed down)',H_.white]);return L}}};
const H_=H;
LS['3-3']={audio:'media/ch03/3-3.mp3',title:'Projectile motion',scene:'projectile',steps:[
{h:'Launch',say:'A ball is launched at ten metres per second, fifty degrees above the horizontal. We ignore air resistance. Watch the path: it is a smooth curve called a parabola. The motion is slowed down so you can follow it.'},
{h:'Sideways motion',eq:String.raw`x = v_{0x}\,t \quad (v_x\ \text{constant})`,say:'Look first at the blue shadow on the ground. It moves at a perfectly steady speed. Nothing pushes the ball sideways, so the horizontal velocity, v x, stays the same all the way: about six point four metres per second.'},
{h:'Up and down motion',eq:String.raw`v_y = v_{0y} - g\,t`,say:'Now the vertical part. The red ball on the left is thrown straight up with the same upward speed. It rises and falls exactly in step with our projectile. Gravity removes nine point eight metres per second of upward speed every second.'},
{h:'The top of the path',eq:String.raw`v_y = 0,\quad v = v_x`,say:'At the highest point, the vertical velocity is zero for an instant, but the horizontal velocity is still there. So the ball is never completely at rest. Its speed is smallest at the top.'},
{h:'Height and range',eq:String.raw`h = \frac{v_0^2\sin^2\alpha_0}{2g},\quad R = \frac{v_0^2\sin 2\alpha_0}{g}`,cam:{r:14,ph:.3},say:'Put the two motions together. The maximum height is v zero squared sine squared alpha, over two g: about three metres here. The range is v zero squared sine two alpha over g: about ten metres. On level ground, forty five degrees would give the longest range.'},
{h:'Summary',say:'The big idea: horizontal and vertical motions are independent. Steady speed sideways, plus constant acceleration downwards, makes a parabola. Every projectile problem is solved by treating x and y separately and linking them through time.'}]};

/* ---------- 3.4 uniform circular motion ---------- */
SC.circle=(K)=>{ground(K);const R=4,w=1.1,hgt=1.2;const pole=K.box(0x8899cc,.15,hgt*2,.15);pole.position.set(0,hgt,0);
 const b=K.ball(C.gold,.3),str=K.line(0xffffff,[K.V(0,hgt,0),K.V()]),tr=K.trail(C.gold,700),v=K.arrow(C.green),a=K.arrow(C.hot);
 const ring=K.line(0x5566aa,Array.from({length:97},(_,i)=>K.V(R*Math.cos(i/96*6.2832),hgt,R*Math.sin(i/96*6.2832))),true);
 let rel=null;
 return{autoTurn:true,view:{r:13,ph:.6,ty:1},enter(step){if(step!==3)rel=null;tr.clear()},update(t,step,st){
  let p,vel;if(step===3&&st>2.5){if(!rel){const ph=w*t;rel={p:K.V(R*Math.cos(ph),hgt,R*Math.sin(ph)),v:K.V(-Math.sin(ph),0,Math.cos(ph)).multiplyScalar(w*R),t0:st}}
   const d=Math.min(st-rel.t0,3.5);p=rel.p.clone().add(rel.v.clone().multiplyScalar(d));vel=rel.v}else{const ph=w*t;p=K.V(R*Math.cos(ph),hgt,R*Math.sin(ph));vel=K.V(-Math.sin(ph),0,Math.cos(ph)).multiplyScalar(w*R)}
  b.position.copy(p);tr.push(p);str.visible=!rel;str.setPts([K.V(0,hgt,0),p]);
  v.visible=step>=1;v.set(p,vel.clone().multiplyScalar(.55));const acc=p.clone().setY(hgt).multiplyScalar(-1).add(K.V(0,hgt,0)).normalize().multiplyScalar(w*w*R*.55);a.visible=(step===2||step>=4)&&!rel;a.set(p,acc);
  const L=[];if(step>=1)L.push(['v',p.clone().add(vel.clone().multiplyScalar(.6)).add(K.V(0,.3,0)),'v (tangent)',H.green]);if((step===2||step>=4)&&!rel)L.push(['a',p.clone().add(acc.clone().multiplyScalar(.6)).add(K.V(0,.4,0)),'a = v²/R (to centre)',H.hot]);
  if(rel)L.push(['c',p.clone().add(K.V(0,.6,0)),'string cut: straight line!',H.gold]);L.push(['R',K.V(R/2,hgt+.4,0),'R',H.white]);return L}}};
LS['3-4']={audio:'media/ch03/3-4.mp3',title:'Uniform circular motion',scene:'circle',steps:[
{h:'Round and round',say:'A ball on a string whirls round a post in a horizontal circle at a steady speed. Its speed never changes. But is it accelerating?'},
{h:'Velocity',say:'The green arrow shows the velocity. Its length stays the same, but its direction keeps turning. At every moment it points along the tangent to the circle.'},
{h:'Acceleration',eq:String.raw`a_{\rm rad} = \frac{v^2}{R}`,say:'A changing direction means a changing velocity, so the ball is accelerating. The red arrow shows the acceleration. It always points to the centre of the circle. This is called centripetal acceleration, and its size is v squared over R.'},
{h:'Cut the string',eq:String.raw`\text{no force} \Rightarrow \text{straight line}`,cam:{r:19,ph:.75},say:'Watch what happens if we cut the string. Nothing pulls the ball inward any more, so it does not fly outward. It moves off in a straight line along the tangent, exactly the direction its velocity pointed at that moment.'},
{h:'The formula',eq:String.raw`a = \frac{v^2}{R} = \frac{4\pi^2R}{T^2}`,say:'The inward acceleration is v squared over R, or four pi squared R over T squared. Double the speed and you need four times the inward pull. That is why fast cars need gently curving roads.'}]};

/* ---------- 3.5 relative velocity: crossing a river ---------- */
SC.river=(K)=>{const T=K.T;ground(K,30,0x24401f);const W=8,len=30;const water=new T.Mesh(new T.PlaneGeometry(len,W),new T.MeshStandardMaterial({color:0x1d5fa8,roughness:.3}));water.rotation.x=-Math.PI/2;water.position.y=.03;K.scene.add(water);
 const fl=[];for(let i=0;i<60;i++){const m=new T.Mesh(new T.BoxGeometry(.5,.02,.06),new T.MeshBasicMaterial({color:0x9fd0ff}));m.position.set(Math.random()*len-len/2,.06,Math.random()*W-W/2);K.scene.add(m);fl.push(m)}
 const boat=K.box(C.hot,1.2,.4,.7),tr=K.trail(C.gold,800),vbw=K.arrow(0xff66cc,.12),vwe=K.arrow(0x3fe0c5,.12),vbe=K.arrow(C.gold,.14),cur=1.5,bs=2;
 let pos=null,last=0,mode=0;
 return{view:{r:13,ph:1.2,th:.05,ty:0,tx:0},enter(step){const m=step>=4?1:0;if(m!==mode||!pos){mode=m;pos=K.V(-6,.3,W/2-.6);tr.clear()}},update(t,step){let dt=t-last;last=t;if(dt<0||dt>.5)dt=0;
  fl.forEach(m=>{m.position.x+=cur*dt;if(m.position.x>len/2)m.position.x-=len});
  if(!pos)pos=K.V(-6,.3,W/2-.6);
  const head=mode?K.V(-cur,0,-Math.sqrt(bs*bs-cur*cur)):K.V(0,0,-bs);const vel=head.clone().add(K.V(cur,0,0));
  if(step>=1){pos.add(vel.clone().multiplyScalar(dt));if(pos.z<-W/2+.6){pos=K.V(-6,.3,W/2-.6);tr.clear()}}
  boat.position.copy(pos);boat.rotation.y=Math.atan2(-head.x,-head.z)+Math.PI/2;tr.push(pos.clone().setY(.1));
  const o=pos.clone().add(K.V(0,.9,0));vbw.visible=step>=1;vbw.set(o,head.clone().multiplyScalar(1.2));vwe.visible=step>=2;vwe.set(o.clone().add(head.clone().multiplyScalar(1.2)),K.V(cur*1.2,0,0));vbe.visible=step>=3;vbe.set(o,vel.clone().multiplyScalar(1.2));
  const L=[['w',K.V(-7,.3,-3),'current → 1.5 m/s',H.green]];if(step>=1)L.push(['bw',o.clone().add(head.clone().multiplyScalar(.7)).add(K.V(-.6,.3,0)),'boat rel. water','#ff8ad8']);if(step>=2)L.push(['we',o.clone().add(head.clone().multiplyScalar(1.2)).add(K.V(cur*.6,.4,0)),'water rel. bank',H.green]);if(step>=3)L.push(['be',o.clone().add(vel.clone().multiplyScalar(1.3)),'boat rel. bank',H.gold]);return L}}};
LS['3-5']={audio:'media/ch03/3-5.mp3',title:'Relative velocity: crossing a river',scene:'river',steps:[
{h:'The river',say:'A river flows to the right at one point five metres per second. A boat that can move at two metres per second through the water wants to cross from the near bank to the far bank.'},
{h:'Aim straight across',say:'The boat points straight across. The pink arrow is its velocity relative to the water: two metres per second, straight across.'},
{h:'The current',say:'But the water itself is moving. The green arrow is the velocity of the water relative to the bank, one point five metres per second downstream. The boat is carried along with the water.'},
{h:'Add them',eq:String.raw`\vec v_{B/E} = \vec v_{B/W} + \vec v_{W/E}`,say:'The boat’s velocity relative to the bank is the vector sum: pink plus green, the gold arrow. Its size is the square root of two squared plus one point five squared, which is two point five metres per second. So the boat crosses faster than it could alone, but it lands downstream.'},
{h:'Aim upstream',eq:String.raw`v = \sqrt{2^2 - 1.5^2} = 1.3\ \text{m/s}`,cam:{r:12,ph:1.35},say:'To land directly opposite, the boat must point partly upstream, so that the sideways part of its velocity cancels the current. Now the gold arrow points straight across, but the crossing speed drops to the square root of two squared minus one point five squared: about one point three metres per second.'},
{h:'Summary',eq:String.raw`\vec v_{A/C} = \vec v_{A/B} + \vec v_{B/C}`,say:'Velocities add like vectors: velocity of A relative to C equals velocity of A relative to B plus velocity of B relative to C. Pilots use exactly this rule to fly in a crosswind.'}]};
})();
