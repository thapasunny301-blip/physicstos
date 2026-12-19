/* Physicstos 3D lessons · Chapter 2, Motion in a Straight Line. Original scenes and narration. */
(()=>{
const SC=window.PT_SCENES=window.PT_SCENES||{},LS=window.PT_LESSONS=window.PT_LESSONS||{};const {C,H,ground,graph}=window.PT_LK;
const A='media/ch02/';
function road(K){const T=K.T;const r=new T.Mesh(new T.BoxGeometry(22,.06,2.4),K.mat(0x2b3150));r.position.set(0,.03,0);r.receiveShadow=true;K.scene.add(r);
 for(let x=-10;x<=10;x+=2){const m=new T.Mesh(new T.BoxGeometry(.05,.07,2.4),new T.MeshBasicMaterial({color:x===0?0xffd84a:0x8899cc}));m.position.set(x,.05,0);K.scene.add(m)}}
function car(K,col=C.hot){const T=K.T,g=new T.Group();const b=new T.Mesh(new T.BoxGeometry(1.3,.45,.8),K.mat(col));b.position.y=.42;b.castShadow=true;const top=new T.Mesh(new T.BoxGeometry(.7,.3,.7),K.mat(col));top.position.set(-.1,.78,0);top.castShadow=true;g.add(b,top);
 [[.4,.35],[-.4,.35],[.4,-.35],[-.4,-.35]].forEach(([x,z])=>{const w=new T.Mesh(new T.CylinderGeometry(.18,.18,.12,20),K.mat(0x111111));w.rotation.x=Math.PI/2;w.position.set(x,.18,z);g.add(w)});K.scene.add(g);return g}
const marks=K=>[-10,-6,-2,0,2,6,10].map(x=>['m'+x,K.V(x,-.05,1.6),x+' m',x===0?H.gold:H.grey]);

/* generic road scene: motion x(t) with optional v(t), a(t); graph of chosen quantity */
const mk=(opt)=>(K)=>{ground(K,30);road(K);const c=car(K);const P=opt.P;const gr=graph(K,{o:K.V(-5,2.2,-3),w:10,h:3.4,x0:0,x1:P,y0:opt.y0,y1:opt.y1});const cur=gr.curve(C.gold),dot=gr.dot(C.hot),tan=gr.seg(C.cyan),area=gr.area(C.blue);
 const va=K.arrow(C.green,.08),aa=K.arrow(C.purple,.08),dsp=K.arrow(C.gold,.06),ghosts=[];for(let i=0;i<8;i++){const g=car(K,0x7d97ff);g.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.35}});g.visible=false;ghosts.push(g)}
 let dist=0,lastT=0,lastX=null;
 return{view:{r:15,th:.05,ph:.28,ty:2.4,tx:0},update(t,step,st){const tt=t%P;const x=opt.x(tt),v=opt.v(tt),a=opt.a?opt.a(tt):0;c.position.set(x,0,0);
  dist=opt.dist?opt.dist(tt):0;
  const q=opt.plot(step);cur.set(q.f,0,Math.min(P,q.full?P:tt+.001));dot.set(tt,q.f(tt));
  tan.l.visible=!!q.tan&&step>=q.tan;if(tan.l.visible){const h=.8,s=q.slope(tt);tan.set(tt-h,q.f(tt)-s*h,tt+h,q.f(tt)+s*h)}
  area.m.visible=!!q.area&&step>=q.area;if(area.m.visible)area.set(q.f,0,tt);
  va.visible=opt.showV(step);va.set(K.V(x,1.4,0),K.V(v*.35,0,0));aa.visible=!!opt.showA&&opt.showA(step);aa.set(K.V(x,1.9,0),K.V(a*.6,0,0));
  dsp.visible=!!opt.showD&&opt.showD(step);dsp.set(K.V(opt.x(0),.25,-1.6),K.V(x-opt.x(0),0,0));
  ghosts.forEach((g,i)=>{const tg=i*1;g.visible=!!opt.ghost&&step>=opt.ghost&&tg<=tt&&tg<P;if(g.visible)g.position.set(opt.x(tg),0,-.01)});
  const L=marks(K).concat([['t',K.V(-6,6.2,-3),'t = '+tt.toFixed(1)+' s',H.white],['gl',gr.at(P*.5,opt.y1+(opt.y1-opt.y0)*.12),q.label,H.gold]]);
  if(va.visible)L.push(['v',K.V(x+v*.35,1.75,0),'v = '+v.toFixed(1)+' m/s',H.green]);if(aa.visible)L.push(['a',K.V(x+a*.6,2.7,0),'a = '+a.toFixed(1)+' m/s²',H.purple]);
  if(dsp.visible)L.push(['d',K.V((x+opt.x(0))/2,.6,-1.6),'displacement '+(x-opt.x(0)).toFixed(1)+' m',H.gold],['ds',K.V(x,2.4,0),'distance '+dist.toFixed(1)+' m',H.white]);
  if(q.tan&&step>=q.tan)L.push(['s',gr.at(tt,q.f(tt)+(opt.y1-opt.y0)*.15),'slope = '+q.slope(tt).toFixed(1),H.green]);return L}}};

/* 2.1 there and back */
const x21=t=>t<5?-6+12*(1-Math.cos(Math.PI*t/5))/2:6-4*(1-Math.cos(Math.PI*(t-5)/4))/2*(t<9?1:1),v21=t=>t<5?12*Math.PI/10*Math.sin(Math.PI*t/5):-4*Math.PI/8*Math.sin(Math.PI*(t-5)/4);
SC.track21=mk({P:10,dist:t=>t<5?x21(t)+6:t<9?12+(6-x21(t)):16,y0:-8,y1:8,x:t=>t<9?x21(t):2,v:t=>t<9?v21(t):0,showV:s=>s>=3,showD:s=>s>=1,plot:s=>({f:t=>t<9?x21(t):2,label:'x–t graph (position)',tan:9,slope:t=>v21(t)})});
LS['2-1']={audio:A+'2-1.mp3',title:'Displacement and average velocity',scene:'track21',steps:[
{h:'Position',say:'To describe straight line motion, we pick an origin, the yellow line, and measure position x along the road. Positive is to the right. The graph above plots the car’s position against time.'},
{h:'Displacement',eq:String.raw`\Delta x = x_2 - x_1`,say:'Displacement is the change in position: final position minus starting position. The gold arrow shows it. The car drives to plus six metres, then reverses back to plus two, so its displacement ends at eight metres.'},
{h:'Distance is different',say:'Distance is the total length of road covered. Going out twelve metres and back four gives sixteen metres of distance, but only eight metres of displacement. Distance is never negative; displacement has a direction.'},
{h:'Average velocity',eq:String.raw`v_{\text{av}} = \frac{\Delta x}{\Delta t}`,say:'Average velocity is displacement divided by the time taken. On the graph, it is the slope of the straight line joining the start and end points. Here it is eight metres in ten seconds: zero point eight metres per second, even though the car went much faster at times.'}]};

/* 2.2 instantaneous velocity */
const x22=t=>-8+1.6*t+.9*Math.sin(1.1*t),v22=t=>1.6+.99*Math.cos(1.1*t);
SC.track22=mk({P:10,y0:-9,y1:9,x:x22,v:v22,showV:s=>s>=2,plot:s=>({f:x22,label:'x–t graph',tan:1,slope:v22})});
LS['2-2']={audio:A+'2-2.mp3',title:'Instantaneous velocity',scene:'track22',steps:[
{h:'Changing speed',say:'This car speeds up and slows down as it goes. An average velocity over the whole trip hides all of that. We want the velocity at each instant.'},
{h:'The tangent',eq:String.raw`v_x = \lim_{\Delta t\to0}\frac{\Delta x}{\Delta t} = \frac{dx}{dt}`,say:'Take the average velocity over a shorter and shorter time. The secant line on the graph turns into the tangent line, shown in cyan. The slope of the tangent is the instantaneous velocity: the derivative of x with respect to time.'},
{h:'What the speedometer shows',say:'The green arrow on the car shows that velocity. Where the graph is steep, the arrow is long. Where the graph flattens, the car is slow. If the tangent were ever flat, the car would be momentarily at rest.'},
{h:'Speed and velocity',say:'Speed is just the size of the velocity, so it is never negative. In one dimension, the sign of the velocity tells you the direction: positive to the right, negative to the left.'}]};

/* 2.3 acceleration: speed up, cruise, brake */
const v23=t=>t<3?1.5*t:t<5?4.5:Math.max(0,4.5-2.25*(t-5)),x23=t=>{if(t<3)return -10+.75*t*t;if(t<=5)return -10+6.75+4.5*(t-3);const u=Math.min(t-5,2);return -10+15.75+4.5*u-1.125*u*u},a23=t=>t<3?1.5:t<5?0:t<7?-2.25:0;
SC.track23=mk({P:9,y0:-.5,y1:5.5,x:x23,v:v23,a:a23,showV:s=>s>=0,showA:s=>s>=1,plot:s=>({f:v23,label:'v–t graph (velocity)',tan:2,slope:a23})});
LS['2-3']={audio:A+'2-3.mp3',title:'Acceleration',scene:'track23',steps:[
{h:'Changing velocity',say:'Now watch the velocity itself. The car speeds up, cruises, then brakes to a stop. The graph now shows velocity against time.'},
{h:'Acceleration',eq:String.raw`a_x = \frac{dv_x}{dt}`,say:'Acceleration is how fast the velocity changes. The purple arrow shows it. While the car speeds up, acceleration points forward. While it cruises at steady speed, there is no acceleration at all.'},
{h:'Slope of v–t',say:'On the velocity graph, acceleration is the slope. A steep rise means strong acceleration, a flat line means none, and a falling line means the velocity is decreasing.'},
{h:'Braking',say:'When the car brakes, the acceleration arrow points backward, opposite to the velocity, so the car slows down. Be careful: negative acceleration does not always mean slowing down. If the velocity were also negative, the car would be speeding up to the left.'}]};

/* 2.4 constant acceleration with ghost cars every second */
SC.track24=mk({P:6,y0:0,y1:8,x:t=>-10+.6*t*t,v:t=>1.2*t,a:()=>1.2,showV:s=>s>=1,showA:s=>s>=1,ghost:2,plot:s=>s<3?{f:t=>1.2*t,label:'v–t graph: a straight line',area:4}:{f:t=>1.2*t,label:'area under v–t = distance',area:3,full:false}});
LS['2-4']={audio:A+'2-4.mp3',title:'Motion with constant acceleration',scene:'track24',steps:[
{h:'Steady push',say:'This car starts from rest and speeds up with a constant acceleration of one point two metres per second squared. Constant acceleration is the most common motion problem in physics.'},
{h:'Velocity grows evenly',eq:String.raw`v = v_0 + at`,say:'Each second, the velocity grows by the same amount. So the velocity graph is a straight line, and v equals v zero plus a t.'},
{h:'Snapshots every second',say:'The faint cars are snapshots taken once every second. The gaps get bigger and bigger, because the car covers more ground each second as it speeds up.'},
{h:'Area gives distance',eq:String.raw`x = x_0 + v_0t + \tfrac12at^2`,say:'The distance travelled is the area under the velocity graph, shaded blue. For a straight line from zero, that is a triangle: one half a t squared. Add v zero t if the car was already moving.'},
{h:'Without time',eq:String.raw`v^2 = v_0^2 + 2a(x - x_0)`,say:'Combine the two equations to remove time, and you get v squared equals v zero squared plus two a times the distance. Use it when you are not told how long the motion takes, for example in braking distance problems.'}]};

/* 2.5 free fall: vertical throw */
SC.freefall=(K)=>{ground(K);const T=K.T,v0=9,g=9.8,P=2*v0/g+.8;const tower=K.box(0x2b3150,.3,5.2,.3);tower.position.set(-1.2,2.6,0);for(let h=0;h<=5;h++){const m=new T.Mesh(new T.BoxGeometry(.5,.03,.05),new T.MeshBasicMaterial({color:0x8899cc}));m.position.set(-1.2,h,.18);K.scene.add(m)}
 const b=K.ball(C.gold,.22),va=K.arrow(C.green,.07),aa=K.arrow(C.purple,.07),gh=[];for(let i=0;i<10;i++){const m=new T.Mesh(new T.SphereGeometry(.16,20,12),new T.MeshBasicMaterial({color:0x7d97ff,transparent:true,opacity:.45}));m.visible=false;K.scene.add(m);gh.push(m)}
 const gr=graph(K,{o:K.V(1.6,.5,-1.5),w:5,h:3.6,x0:0,x1:2*v0/g,y0:-v0,y1:v0});const cur=gr.curve(C.green),dt=gr.dot(C.hot);
 return{view:{r:11,th:.15,ph:.18,ty:2.6,tx:1.5},update(t,step){const tt=Math.min(t%P,2*v0/g),y=.22+v0*tt-.5*g*tt*tt,v=v0-g*tt;b.position.set(0,y,0);
  va.visible=step>=1;va.set(K.V(.45,y,0),K.V(0,v*.18,0));aa.visible=step>=2;aa.set(K.V(-.45,y,0),K.V(0,-g*.12,0));
  gh.forEach((m,i)=>{const tg=i*.2;m.visible=step>=3&&tg<=tt;if(m.visible)m.position.set(0,.22+v0*tg-.5*g*tg*tg,0)});
  cur.set(s=>v0-g*s,0,step>=3?2*v0/g:tt+.001);dt.set(tt,v);
  const L=[['h',K.V(-1.9,5,0),'5 m',H.grey],['g0',gr.at(v0/g*1.1,v0*.85),'v–t: straight line, slope −g',H.green]];if(va.visible)L.push(['v',K.V(1.4,y+v*.09,0),'v = '+v.toFixed(1)+' m/s',H.green]);if(aa.visible)L.push(['a',K.V(-1.7,y-.6,0),'a = −9.8 m/s²',H.purple]);if(step>=3)L.push(['top',K.V(.9,.22+v0*v0/(2*g)+.3,0),'top: v = 0, a still −g',H.gold]);return L}}};
LS['2-5']={audio:A+'2-5.mp3',title:'Free fall',scene:'freefall',steps:[
{h:'Thrown straight up',say:'A ball is thrown straight up at nine metres per second. Once it leaves the hand, only gravity acts on it, if we ignore air. This is called free fall, even on the way up.'},
{h:'Velocity',say:'The green arrow is the velocity. It shrinks as the ball rises, becomes zero at the very top, then grows downward as the ball falls back.'},
{h:'Acceleration never changes',eq:String.raw`a_y = -g = -9.8\ \text{m/s}^2`,say:'The purple arrow is the acceleration. It is the same the whole time: nine point eight metres per second squared, straight down. Gravity removes nine point eight metres per second of upward speed every second, then adds downward speed at the same rate.'},
{h:'The top of the path',eq:String.raw`h = \frac{v_0^2}{2g}`,say:'The faint balls are snapshots every fifth of a second. They bunch up near the top, where the ball is slowest. At the top the velocity is zero, but the acceleration is still g downward. The height reached is v zero squared over two g: about four point one metres here.'},
{h:'Same speed back',say:'The trip down mirrors the trip up. The ball returns to the hand at the same speed it left, nine metres per second, and the velocity graph is one straight line with slope minus g from start to finish.'}]};

/* 2.6 integration: area under a–t builds v */
SC.integrate=(K)=>{ground(K,30);road(K);const c=car(K);const P=10,a=t=>2.4*Math.sin(Math.PI*t/5),v=t=>2.4*5/Math.PI*(1-Math.cos(Math.PI*t/5)),x=t=>-10+2.4*5/Math.PI*(t-5/Math.PI*Math.sin(Math.PI*t/5));
 const ga=graph(K,{o:K.V(-9.5,2.2,-3),w:8,h:3,x0:0,x1:P,y0:-3,y1:3}),gv=graph(K,{o:K.V(1.2,2.2,-3),w:8,h:3,x0:0,x1:P,y0:0,y1:8});const ca=ga.curve(C.purple),ar=ga.area(C.purple),cv=gv.curve(C.green),dv=gv.dot(C.hot),da=ga.dot(C.hot);
 return{view:{r:16,th:0,ph:.2,ty:3,tx:0},update(t,step){const tt=t%P;c.position.set(-10+(x(tt)+10)*.5,0,0);ca.set(a,0,P);da.set(tt,a(tt));ar.m.visible=step>=1;ar.set(a,0,tt);cv.set(v,0,step>=2?tt+.001:.001);dv.m.visible=step>=2;dv.set(tt,v(tt));
  return[['la',ga.at(5,3.6),'a–t graph',H.purple],['lv',gv.at(5,9.6),'v–t graph',H.green],['ar',ga.at(Math.max(1,tt/2),1),step>=1?'area = Δv = '+v(tt).toFixed(1)+' m/s':'',H.white],['t',K.V(0,6.6,-3),'t = '+tt.toFixed(1)+' s',H.white]]}}};
LS['2-6']={audio:A+'2-6.mp3',title:'Velocity and position by integration',scene:'integrate',steps:[
{h:'Changing acceleration',say:'Sometimes acceleration is not constant. Here the car’s acceleration rises and falls smoothly, then reverses. The left graph shows acceleration against time.'},
{h:'Area under a–t',eq:String.raw`v = v_0 + \int_0^t a\,dt`,say:'Over a tiny time dt, the velocity changes by a times dt: a thin strip under the curve. Adding all the strips, which is integrating, gives the total change in velocity. Watch the purple area grow.'},
{h:'Building the velocity',say:'The right graph is drawn from that area. Every value of velocity equals the starting velocity plus the area so far. When the acceleration becomes negative, the area starts to subtract, and the velocity falls.'},
{h:'One more step to position',eq:String.raw`x = x_0 + \int_0^t v\,dt`,say:'In the same way, the area under the velocity graph gives the change in position. Integrate acceleration to get velocity, then integrate velocity to get position. With constant acceleration this method gives back the familiar equations.'}]};
})();
