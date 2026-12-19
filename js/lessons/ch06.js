/* Physicstos 3D lessons · Chapters 6–7, Work, energy and power; potential energy. Original scenes and narration. */
(()=>{
const SC=window.PT_SCENES=window.PT_SCENES||{},LS=window.PT_LESSONS=window.PT_LESSONS||{};const {C,H,ground,graph,bars}=window.PT_LK;const A6='media/ch06/',A7='media/ch07/';

/* 6.1 work by a force at an angle */
SC.work=(K)=>{ground(K,30);const box=K.box(C.purple,1.2,1,1);const F=K.arrow(C.hot,.08),Fp=K.arrow(C.green,.06),Fq=K.arrow(C.grey,.05),d=K.arrow(C.gold,.06),fr=K.arrow(C.orange,.07),N=K.arrow(C.cyan,.06);
 return{view:{r:13,th:0,ph:.25,ty:1.2},update(t,step,st){const P=5,u=(st%P)/P,x=-5+8*u;box.position.set(x,.5,0);const ph=step===3?Math.PI/2:.55,c=K.V(x,.6,0);
  F.set(c,K.V(2.2*Math.cos(ph),2.2*Math.sin(ph),0));Fp.visible=step>=1&&step!==3;Fp.set(c.clone().add(K.V(0,-.02,.05)),K.V(2.2*Math.cos(ph),0,0));Fq.visible=step>=1&&step!==3;Fq.set(c.clone().add(K.V(2.2*Math.cos(ph),0,0)),K.V(0,2.2*Math.sin(ph),0));
  d.set(K.V(-5,.05,1.2),K.V(Math.max(.01,x+5),0,0));fr.visible=step===2;fr.set(K.V(x-.6,.15,0),K.V(-1.1,0,0));N.visible=step===3;N.set(K.V(x,1,0),K.V(0,1.2,0));
  const W=(2.2*Math.cos(ph)*(x+5)*10).toFixed(0);const L=[['d',K.V(x/2-2.5,.5,1.2),'displacement s',H.gold],['F',c.clone().add(K.V(2.2*Math.cos(ph),2.2*Math.sin(ph)+.3,0)),'F',H.hot]];
  if(step>=1&&step!==3)L.push(['p',c.clone().add(K.V(1.1*Math.cos(ph),-.4,.4)),'F cos φ does the work',H.green]);if(step===2)L.push(['f',K.V(x-1.4,.6,0),'friction: negative work',H.orange]);if(step===3)L.push(['z',K.V(x,3.2,0),'force ⟂ motion: W = 0',H.white]);return L}}};
LS['6-1']={audio:A6+'6-1.mp3',title:'Work done by a force',scene:'work',steps:[
{h:'Force through a distance',eq:String.raw`W = Fs`,say:'In physics, work is done when a force moves an object through a distance. If a constant force points along the motion, the work is simply force times displacement. Its unit is the joule: one newton acting over one metre.'},
{h:'At an angle',eq:String.raw`W = Fs\cos\phi = \vec F\cdot\vec s`,say:'If the force is at an angle, only the part along the motion does work. Split the pull into components. The green part, F cos phi, moves the box forward. The upward part does no work, because the box does not move upward. So work is F s cos phi: a dot product.'},
{h:'Negative work',say:'Friction points backward, opposite to the motion. Its angle is one hundred eighty degrees, and cosine one eighty is minus one, so friction does negative work. Negative work takes energy away from the moving object.'},
{h:'Zero work',say:'A force at right angles to the motion does no work at all. Carrying a bag across a level room, or gravity on a satellite in a circular orbit: the force is perpendicular to the displacement, so the work is zero, however tired your arms feel.'}]};

/* 6.2 work–energy theorem with energy bars */
SC.workKE=(K)=>{ground(K,30);const cart=K.box(C.gold,1,.6,.8),F=K.arrow(C.hot,.08),v=K.arrow(C.green,.07);const b=bars(K,K.V(-5,.05,-3),[{name:'work done',color:C.hot,css:H.hot},{name:'kinetic energy',color:C.green,css:H.green}],{w:.9,gap:.9,scale:.016});
 return{view:{r:13,th:.1,ph:.25,ty:1.5},update(t,step,st){const P=3.5,tt=st%P,a=2.5,m=4,x=-8+.5*a*tt*tt,vv=a*tt,W=m*a*(.5*a*tt*tt),Kk=.5*m*vv*vv;cart.position.set(x,.3,0);F.visible=step>=0;F.set(K.V(x-1.9,.3,0),K.V(1.4,0,0));v.set(K.V(x,1,0),K.V(vv*.3,0,0));b.set([step>=1?W:0,step>=1?Kk:0]);
  return[['v',K.V(x+vv*.3,1.4,0),'v = '+vv.toFixed(1)+' m/s',H.green],['F',K.V(x-1.4,.9,0),'net force 10 N',H.hot]].concat(step>=1?b.labels():[],step>=1?[['wv',b.top(0),W.toFixed(0)+' J',H.hot],['kv',b.top(1),Kk.toFixed(0)+' J',H.green]]:[])}}};
LS['6-2']={audio:A6+'6-2.mp3',title:'Kinetic energy and the work–energy theorem',scene:'workKE',steps:[
{h:'Pushing a cart',say:'A steady net force of ten newtons pushes a four kilogram cart that starts at rest. As the force acts over a longer and longer distance, the cart goes faster and faster.'},
{h:'Work becomes motion',eq:String.raw`W_{\rm net} = \Delta K`,say:'Watch the two bars. The red bar is the work done by the net force so far. The green bar is the cart’s kinetic energy. They grow together and stay exactly equal. This is the work energy theorem: the net work done on an object equals its change in kinetic energy.'},
{h:'Kinetic energy',eq:String.raw`K = \tfrac12mv^2`,say:'Kinetic energy is one half m v squared. Because speed is squared, doubling the speed makes four times the kinetic energy. That is why a car at twice the speed needs four times the distance to stop.'},
{h:'Using the theorem',say:'The theorem is a powerful shortcut. You do not need the acceleration or the time. Add up the work done by all the forces, and you immediately know how much the kinetic energy changed, and so the final speed.'}]};

/* 6.3 stretching a spring: area under F–x */
SC.spring=(K)=>{ground(K);const T=K.T,wall=K.box(0x8899cc,.3,2,2);wall.position.set(-6,1,0);const blk=K.box(C.purple,.8,.8,.8);const hand=K.arrow(C.hot,.08);const coil=K.line(0xdddddd,[K.V(),K.V()]);
 const gr=graph(K,{o:K.V(-1,1.9,-2.5),w:6,h:3,x0:0,x1:2,y0:0,y1:2.2});const ln=gr.curve(C.gold),ar=gr.area(C.blue),dt=gr.dot(C.hot);
 return{view:{r:12,th:.05,ph:.2,ty:2.2},update(t,step,st){const x=step===0?.7*(.5-.5*Math.cos(st*.9)):Math.min(2,.25*st+.2*(step>=2?2:0))%2.01;const L0=3,xe=-5.85+L0+x*1.2;blk.position.set(xe+.4,.6,0);
  const pts=[];for(let i=0;i<=80;i++){const u=i/80;pts.push(K.V(-5.85+u*(xe+5.85),.6+.25*Math.sin(u*Math.PI*24),.25*Math.cos(u*Math.PI*24)))}coil.setPts(pts);hand.set(K.V(xe+.8,.6,0),K.V(.5+x*.8,0,0));
  ln.set(s=>s,0,2);ar.m.visible=step>=1;ar.set(s=>s,0,x);dt.set(x,x);
  const L=[['F',K.V(xe+1.8+x*.4,1.1,0),'F = kx',H.hot],['g',gr.at(1,2.45),'force vs stretch',H.white]];if(step>=1)L.push(['a',gr.at(x*.65,x*.25),'W = ½kx²',H.white]);return L}}};
LS['6-3']={audio:A6+'6-3.mp3',title:'Work by a varying force',scene:'spring',steps:[
{h:'A spring fights back',eq:String.raw`F = kx`,say:'Stretch a spring and it pulls back. The further you stretch it, the harder you must pull: the force is k times x, where k is the spring constant. A stiff spring has a large k.'},
{h:'Area under the graph',say:'Because the force keeps changing, we cannot just multiply force by distance. Instead, split the stretch into tiny steps. Over each tiny step the force is nearly constant, so the work is a thin strip of area. Adding the strips gives the area under the force against stretch graph.'},
{h:'A triangle',eq:String.raw`W = \int_0^x kx\,dx = \tfrac12kx^2`,say:'For a spring the graph is a straight line, so the area is a triangle: one half times base x times height k x. The work to stretch a spring is one half k x squared. In general, work equals the integral of force over displacement.'}]};

/* 6.4 power: two motors lifting the same load */
SC.power=(K)=>{ground(K);const T=K.T;const mk=(x,col)=>{const top=K.box(0x8899cc,1.6,.2,.6);top.position.set(x,6,0);const m=K.box(col,.8,.8,.8);const r=K.line(0xffffff,[K.V(),K.V()]);return{m,r,x}};const a=mk(-3,C.blue),b=mk(3,C.hot);
 return{view:{r:13,th:0,ph:.15,ty:3},update(t,step,st){const P=8,u=st%P,ya=.4+Math.min(5,u*5/6),yb=.4+Math.min(5,u*5/2);[[a,ya],[b,yb]].forEach(([o,y])=>{o.m.position.set(o.x,y,0);o.r.setPts([K.V(o.x,6,0),K.V(o.x,y+.4,0)])});
  return[['a',K.V(-3,6.6,0),'slow motor: 6 s',H.blue],['b',K.V(3,6.6,0),'fast motor: 2 s',H.hot],['w',K.V(0,.4,2),'both do W = mgh = 2450 J',H.white]].concat(step>=1?[['pa',K.V(-3,-.2,1),'P = 408 W',H.blue],['pb',K.V(3,-.2,1),'P = 1225 W',H.hot]]:[])}}};
LS['6-4']={audio:A6+'6-4.mp3',title:'Power',scene:'power',steps:[
{h:'Same work, different speed',say:'Two motors each lift a fifty kilogram load through five metres. Both do the same work, m g h, two thousand four hundred and fifty joules. But one takes six seconds, and the other only two.'},
{h:'Power is the rate of work',eq:String.raw`P = \frac{W}{t}`,say:'Power measures how fast work is done: work divided by time. The slow motor delivers about four hundred watts. The fast one delivers over twelve hundred watts. One watt is one joule per second.'},
{h:'Power and speed',eq:String.raw`P = Fv`,say:'For a force pushing something at speed v, power equals force times velocity. A car at steady speed must supply power equal to the drag force times its speed, which is why driving fast burns much more fuel.'},
{h:'Kilowatt hours',say:'Electricity companies charge for energy, not power. A kilowatt hour is the energy used by a one kilowatt device running for one hour: three point six million joules.'}]};

/* 7.1 gravitational PE on a roller coaster */
SC.coaster=(K)=>{ground(K,34);const prof=x=>4.5*Math.exp(-(((x+6)/3)**2))+2.4*Math.exp(-(((x-3)/2.5)**2))+.3;const pts=[];for(let x=-10;x<=10;x+=.1)pts.push(K.V(x,prof(x),0));const tr=K.line(0xffffff,pts);
 const car=K.ball(C.gold,.3);const b=bars(K,K.V(6,1,-3),[{name:'U = mgy',color:C.blue,css:H.blue},{name:'K = ½mv²',color:C.green,css:H.green},{name:'total',color:C.gold,css:H.gold}],{w:.7,gap:1.1,scale:.6});
 const E=prof(-5.75);let x=-5.75,v=0,lastT=0;
 return{view:{r:14,th:0,ph:.15,ty:2.2},enter(){x=-5.75;v=0},update(t,step){let dt=t-lastT;lastT=t;if(dt<0||dt>.2)dt=0;for(let k=0;k<4;k++){const h=dt/4,sl=(prof(x+.01)-prof(x-.01))/.02;v+=-9.8*sl/Math.sqrt(1+sl*sl)*h*.35;x+=v*h/Math.sqrt(1+sl*sl);if(x>9.5||x<-9.5){x=-5.75;v=0}}
  const y=prof(x);car.position.set(x,y+.3,0);const U=y,Kk=Math.max(0,E-y);b.set([U,Kk,E]);
  return b.labels().concat([['u',b.top(0),'',H.blue]]).concat(step>=2?[['h',K.V(-6,5.4,0),'start: all U',H.blue]]:[])}}};
LS['7-1']={audio:A7+'7-1.mp3',title:'Gravitational potential energy',scene:'coaster',steps:[
{h:'Stored by height',eq:String.raw`U_{\rm grav} = mgy`,say:'Lifting an object stores energy, called gravitational potential energy: m g y, where y is the height. The higher the roller coaster car, the more energy is stored. The blue bar shows it.'},
{h:'Energy changes form',say:'As the car rolls down, height turns into speed: potential energy falls while kinetic energy, the green bar, rises. Climbing the next hill, the opposite happens.'},
{h:'Conservation of mechanical energy',eq:String.raw`K_1 + U_1 = K_2 + U_2`,say:'Without friction, the total, the gold bar, never changes. Kinetic plus potential energy at any point equals kinetic plus potential at any other point. This gives speeds without knowing the shape of the track.'},
{h:'Only height matters',say:'The speed at a given height depends only on how far the car has dropped, not on the path or its mass. A car that drops twenty metres always moves at about twenty metres per second, however twisty the track.'}]};

/* 7.2 elastic PE: block hits spring */
SC.springE=(K)=>{ground(K);const wall=K.box(0x8899cc,.3,1.6,1.6);wall.position.set(5,.8,0);const blk=K.box(C.purple,.8,.8,.8),coil=K.line(0xdddddd,[K.V(),K.V()]);const b=bars(K,K.V(-4.5,.05,-2),[{name:'K',color:C.green,css:H.green},{name:'U spring',color:C.purple,css:H.purple}],{w:.8,gap:1.1,scale:1.2});
 return{view:{r:12,th:0,ph:.22,ty:1.4},update(t,step,st){const P=6,u=st%P,v0=3,w=2.5,A=v0/w;let c=0,cx,fr=1;if(u<2){cx=-5+v0*u}else{const ph=w*(u-2);if(ph<Math.PI){c=A*Math.sin(ph);cx=1+c;fr=Math.cos(ph)**2}else{cx=1-v0*(u-2-Math.PI/w)}}
  blk.position.set(cx,.4,0);const left=1.4+c,pts=[];for(let i=0;i<=60;i++){const q=i/60;pts.push(K.V(left+q*(4.85-left),.4+.22*Math.sin(q*Math.PI*18),.22*Math.cos(q*Math.PI*18)))}coil.setPts(pts);
  b.set([2*fr,2*(1-fr)]);
  return b.labels().concat(step>=1&&c>.05?[['c',K.V(3,1.6,0),'compressed '+(c*10).toFixed(0)+' cm',H.purple]]:[])}}};
LS['7-2']={audio:A7+'7-2.mp3',title:'Elastic potential energy',scene:'springE',steps:[
{h:'Energy in a spring',eq:String.raw`U_{\rm el} = \tfrac12kx^2`,say:'A stretched or compressed spring stores elastic potential energy, one half k x squared. It is the work you did to deform it, waiting to be given back.'},
{h:'Collision with a spring',say:'A block slides along a smooth floor into a spring. As the spring squeezes, the block slows. Its kinetic energy, green, turns into elastic energy, purple.'},
{h:'Maximum compression',eq:String.raw`\tfrac12mv^2 = \tfrac12kx_{\max}^2`,say:'At the moment of greatest compression the block stops for an instant. All its kinetic energy is stored in the spring. Setting the two equal gives the maximum compression.'},
{h:'Bounce back',say:'Then the spring pushes the block back out, and the energy flows back into motion. Without friction, the block leaves at the same speed it arrived. Stretching and compressing by the same amount store the same energy, because x is squared.'}]};

/* 7.3 conservative vs non-conservative: two ramps */
SC.paths=(K)=>{ground(K,30);const mk=(z,shape)=>{const pts=[];for(let i=0;i<=60;i++){const u=i/60;pts.push(K.V(-6+12*u,shape(u),z))}K.line(0xffffff,pts);return shape};const s1=mk(-1.5,u=>4*(1-u)),s2=mk(1.5,u=>4*(1-u)**2.2+0*u);
 const b1=K.ball(C.blue,.3),b2=K.ball(C.hot,.3);const box=K.box(C.orange,.8,.6,.8);const heat=bars(K,K.V(3,.05,-4),[{name:'K',color:C.green,css:H.green},{name:'thermal',color:C.hot,css:H.hot}],{w:.8,gap:1.1,scale:.6});
 return{view:{r:14,th:.15,ph:.3,ty:1.6},update(t,step,st){const P=4,u=Math.min(1,(st%P)/3);b1.visible=b2.visible=step<=1;box.visible=step>=2;
  if(step<=1){const u1=u*u,u2=Math.min(1,u*1.3)**1.3;b1.position.set(-6+12*u1,s1(u1)+.3,-1.5);b2.position.set(-6+12*u2,s2(u2)+.3,1.5);heat.set([0,0]);
   return[['a',b1.position.clone().add(K.V(0,.6,0)),'straight ramp',H.blue],['b',b2.position.clone().add(K.V(0,.6,0)),'curved ramp',H.hot]].concat(u>=1?[['e',K.V(6,1.2,0),'same speed at the bottom!',H.gold]]:[])}
  box.position.set(-6+12*u,s1(u)+.3,-1.5);const drop=4*u;heat.set([drop*.55,drop*.45]);return heat.labels().concat([['f',box.position.clone().add(K.V(0,.7,0)),'with friction',H.orange]])}}};
LS['7-3']={audio:A7+'7-3.mp3',title:'Conservative and nonconservative forces',scene:'paths',steps:[
{h:'Path does not matter',say:'Two balls roll down from the same height on two different ramps, one straight and one curved, with no friction. They take different times, but reach the bottom at exactly the same speed.'},
{h:'Conservative forces',say:'That happens because gravity is a conservative force. The work it does depends only on the start and end points, not the path. Every conservative force has a potential energy, and energy stored by it can be fully recovered. Springs and electric forces are conservative too.'},
{h:'Friction is different',say:'Now a box slides down with friction. Part of the energy goes into kinetic energy, green, and part becomes thermal energy, red, warming the box and the ramp. The longer the path, the more friction work is done. Friction is nonconservative.'},
{h:'Energy is still conserved',eq:String.raw`K_1 + U_1 + W_{\rm other} = K_2 + U_2`,say:'Mechanical energy is lost to friction, but total energy is not. The missing kinetic and potential energy has become internal energy. Including it, energy is always conserved.'}]};

/* 7.4 force from a potential energy curve: ball on a landscape */
SC.ucurve=(K)=>{ground(K,30);const U=x=>.36*(x*x-9)*(x*x-1)/4+2.4,dU=x=>.36*(4*x*x*x-20*x)/4;const pts=[];for(let x=-3.4;x<=3.4;x+=.05)pts.push(K.V(x*2,U(x),0));K.line(0xffffff,pts);
 const b=K.ball(C.gold,.28),F=K.arrow(C.hot,.08);let x=-2.6,v=0,last=0;
 return{view:{r:13,th:0,ph:.12,ty:2},enter(){x=-2.6;v=0},update(t,step){let dt=t-last;last=t;if(dt<0||dt>.2)dt=0;for(let k=0;k<5;k++){v+=-dU(x)*dt/5;x+=v*dt/5}if(Math.abs(x)>3.3){x=-2.6;v=0}
  b.position.set(x*2,U(x)+.28,0);const f=-dU(x);F.visible=step>=1;F.set(K.V(x*2,U(x)+.9,0),K.V(f*.6,0,0));
  const L=[['f',K.V(x*2+f*1.5,U(x)+1.3,0),'F = −dU/dx',H.hot]];if(step>=2){L.push(['s1',K.V(-4.5,U(-Math.sqrt(5))-.5,0),'valley: stable',H.green],['s2',K.V(4.5,U(Math.sqrt(5))-.5,0),'valley: stable',H.green],['u',K.V(0,U(0)+.6,0),'hilltop: unstable',H.hot])}return L}}};
LS['7-4']={audio:A7+'7-4.mp3',title:'Force from potential energy',scene:'ucurve',steps:[
{h:'An energy landscape',say:'Here is a graph of potential energy against position, drawn as a landscape. A ball placed on it behaves like a particle moving under the conservative force that goes with this potential energy.'},
{h:'Force is minus the slope',eq:String.raw`F_x = -\frac{dU}{dx}`,say:'The force equals minus the slope of the potential energy curve. Where the curve slopes up to the right, the force pushes left. Where it slopes down, the force pushes right. Steeper slopes mean bigger forces. Like a ball on a hill, the force always points toward lower potential energy.'},
{h:'Equilibrium points',say:'Where the curve is flat, the slope is zero, so there is no force. These are equilibrium points. At the bottom of a valley, a small nudge gives a force back toward the bottom: stable equilibrium. On top of a hill, a nudge leads to a force pushing further away: unstable equilibrium.'}]};

/* 7.5 energy diagram: turning points */
SC.ediag=(K)=>{ground(K,30);const U=x=>.35*x*x,pts=[];for(let x=-4;x<=4;x+=.05)pts.push(K.V(x*1.6,U(x),0));K.line(0xffffff,pts);const El=K.line(C.gold,[K.V(-6.4,3.5,0),K.V(6.4,3.5,0)],true);
 const b=K.ball(C.gold,.25),kb=K.arrow(C.green,.07),tp1=K.ball(C.hot,.12),tp2=K.ball(C.hot,.12);
 return{view:{r:12,th:0,ph:.08,ty:2.2},update(t,step){const E=step>=3?1.8:3.5;El.setPts([K.V(-6.4,E,0),K.V(6.4,E,0)]);const A=Math.sqrt(E/.35),x=A*Math.sin(t*1.1);b.position.set(x*1.6,U(x)+.25,0);
  kb.visible=step>=1;kb.set(K.V(x*1.6,U(x)+.05,.4),K.V(0,Math.max(.01,E-U(x)-.05),0));tp1.visible=tp2.visible=step>=2;tp1.position.set(-A*1.6,E,0);tp2.position.set(A*1.6,E,0);
  const L=[['E',K.V(6.8,E,0),'total energy E',H.gold],['U',K.V(-5.6,U(3.5)+.2,0),'U(x)',H.white]];if(step>=1)L.push(['k',K.V(x*1.6+.6,(U(x)+E)/2,.4),'K = E − U',H.green]);if(step>=2)L.push(['t1',K.V(-A*1.6,E+.5,0),'turning point',H.hot],['t2',K.V(A*1.6,E+.5,0),'turning point',H.hot]);return L}}};
LS['7-5']={audio:A7+'7-5.mp3',title:'Energy diagrams',scene:'ediag',steps:[
{h:'The diagram',say:'An energy diagram shows the potential energy curve, here a bowl shape, like a mass on a spring, together with a horizontal line for the total energy E. The total energy stays constant.'},
{h:'Kinetic energy is the gap',eq:String.raw`K = E - U(x)`,say:'At any position, the kinetic energy is the gap between the total energy line and the curve, the green arrow. The gap is largest at the bottom, so the particle moves fastest there.'},
{h:'Turning points',say:'Where the curve meets the energy line, the gap is zero. The particle stops for an instant and turns back. These are turning points. The particle can never go where the curve rises above the energy line, because kinetic energy cannot be negative.'},
{h:'Less energy, smaller swing',say:'Lower the total energy and the turning points move closer together: the particle swings back and forth over a smaller range. Energy diagrams let you see the whole motion at a glance, from atoms in molecules to planets in orbits.'}]};
})();
