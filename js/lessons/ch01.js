/* Physicstos 3D lessons · Chapter 1, Measurement, Units and Vectors. Original scenes and narration. */
(()=>{
const SC=window.PT_SCENES=window.PT_SCENES||{},LS=window.PT_LESSONS=window.PT_LESSONS||{};const {C,H,ground,axes,graph}=window.PT_LK;
const A='media/ch01/';

/* 1.1 the scientific method with a pendulum */
SC.method=(K)=>{ground(K);const T=K.T,Lp=3,top=K.V(-3,4.6,0);const sup=K.box(0x8899cc,2,.15,.4);sup.position.copy(top).add(K.V(0,.1,0));
 const bob=K.ball(C.gold,.32),str=K.line(0xffffff,[top,top]);const gr=graph(K,{o:K.V(1.2,.6,-1),w:5.5,h:3.6,x0:0,x1:4,y0:0,y1:4.2});const model=gr.curve(C.cyan),dots=[0.5,1,1.5,2,2.5,3,3.5].map(()=>gr.dot(C.hot));const meas=[[.5,1.45],[1,2.03],[1.5,2.42],[2,2.86],[2.5,3.2],[3,3.46],[3.5,3.8]];
 return{view:{r:13,th:.15,ph:.22,ty:2.6,tx:0},update(t,step){const th=.45*Math.cos(Math.sqrt(9.8/Lp)*t*.8),p=top.clone().add(K.V(Lp*Math.sin(th),-Lp*Math.cos(th),0));bob.position.copy(p);str.setPts([top,p]);
  if(step>=2)model.set(L=>2*Math.PI*Math.sqrt(L/9.8),.05,4);else model.set(()=>NaN,0,1);dots.forEach((d,i)=>{d.m.visible=step>=3;d.set(meas[i][0],meas[i][1])});
  const L=[['p',top.clone().add(K.V(0,.7,0)),'pendulum, L = 3 m',H.white]];const names=['1 Observe','2 Model','3 Predict','4 Test','5 Improve'];L.push(['st',K.V(-3,6.2,0),names[Math.min(step,4)],H.gold]);
  if(step>=2){L.push(['gx',gr.at(2,-.45),'length L (m)',H.grey]);L.push(['gy',gr.at(-.45,4.4),'period T (s)',H.grey]);L.push(['m',gr.at(2.6,4.0),'model: T = 2π√(L/g)',H.green])}if(step>=3)L.push(['d',gr.at(1,3),'measured',H.hot]);return L}}};
LS['1-1']={audio:A+'1-1.mp3',title:'How physics works',scene:'method',steps:[
{h:'Observe',say:'Physics starts by watching nature carefully. Here a pendulum swings back and forth. We notice that its swing repeats in a steady rhythm. The time for one full swing is called the period.'},
{h:'Make a model',say:'Next we build a model: a simpler version of the real thing. We treat the bob as a single point, the string as weightless, and we ignore air. The model keeps what matters and drops the rest.'},
{h:'Predict',eq:String.raw`T = 2\pi\sqrt{L/g}`,say:'From the model, mathematics gives a prediction: the period equals two pi times the square root of length over g. The green curve shows what the model predicts for different lengths.'},
{h:'Test',say:'Now we test it. The red points are measurements of real pendulums. They sit right on the curve, so the model passes the test, for small swings at least.'},
{h:'Improve',say:'If a measurement ever disagrees, we do not hide it. We improve the model, for example by adding air resistance or large swings. Physics moves forward in this loop: observe, model, predict, test, and improve.'}]};

/* 1.2 SI base units */
SC.units=(K)=>{ground(K);const bar=K.box(0xc8ced8,6,.12,.3);bar.position.set(-1,1.2,0);const pulse=K.ball(0xfff2a8,.14);
 const kg=new K.T.Mesh(new K.T.CylinderGeometry(.4,.4,.8,40),K.mat(0xd9a441,{metalness:.9,roughness:.25}));kg.position.set(4,.4,2);kg.castShadow=true;K.scene.add(kg);
 const dial=new K.T.Mesh(new K.T.CylinderGeometry(.9,.9,.1,48),K.mat(0xf4f6fc));dial.rotation.x=Math.PI/2;dial.position.set(4,2.2,-2);K.scene.add(dial);const hand=K.arrow(C.hot,.04);
 const atom=K.ball(C.cyan,.18),ring=K.line(0x3fe0c5,Array.from({length:65},(_,i)=>K.V(5.6+.6*Math.cos(i/64*6.283),2.2+.6*Math.sin(i/64*6.283),-2)));
 const blk=K.box(C.blue,1,1,1),push=K.arrow(C.hot,.08);
 return{view:{r:15,th:.35,ph:.32,ty:1.4,tx:1},update(t,step){const u=(t*.9)%1;pulse.visible=step===1;pulse.position.set(-4+6*u,1.42,0);
  const a=-t*1.2;hand.set(K.V(4,2.2,-1.92),K.V(.7*Math.sin(-a),.7*Math.cos(-a),0));atom.position.set(5.6+.6*Math.cos(t*6),2.2+.6*Math.sin(t*6),-2);
  blk.visible=push.visible=step>=3;const x=-5+((t*.35)%1)**2*6;blk.position.set(x,.5,4);push.set(K.V(x-1.6,.5,4),K.V(1.05,0,0));
  const L=[['m',K.V(-1,1.75,0),'1 metre',H.white],['kg',K.V(4,1.3,2),'1 kilogram',H.gold],['s',K.V(4,3.4,-2),'1 second',H.white]];
  if(step===1)L.push(['c',K.V(-1,.6,0),'light travels 1 m in 1/299 792 458 s',H.gold]);if(step===2)L.push(['cs',K.V(5.6,3.1,-2),'caesium atom ticks',H.green]);
  if(step>=3){L.push(['n',K.V(x,1.6,4),'1 N = 1 kg·m/s²',H.hot])}return L}}};
LS['1-2']={audio:A+'1-2.mp3',title:'SI units and standards',scene:'units',steps:[
{h:'Why standards',say:'Every measurement is a number times a unit. For the number to mean the same thing everywhere, the whole world agrees on a set of standard units: the International System, or SI.'},
{h:'The metre',say:'The metre is defined using light. It is the distance light travels in a vacuum in one two hundred ninety nine million, seven hundred ninety two thousand, four hundred fifty eighth of a second. Because the speed of light never changes, anyone can reproduce the metre.'},
{h:'Kilogram and second',say:'The second is fixed by the steady ticking of caesium atoms, more than nine billion ticks per second. The kilogram is fixed by an exact value of Planck’s constant. Seven base units like these, including the ampere and the kelvin, are the foundation.'},
{h:'Derived units',eq:String.raw`1\ \text{N} = 1\ \text{kg}\,\text{m/s}^2`,say:'Every other unit is built from the base units. A newton, the unit of force, is the force that gives one kilogram an acceleration of one metre per second squared. Prefixes like kilo, milli and micro then scale units up or down by powers of ten.'}]};

/* 1.3 conversions: one cubic metre holds a thousand litres */
SC.litre=(K)=>{ground(K);const T=K.T,s=4;const edges=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(s,s,s)),new T.LineBasicMaterial({color:0xffffff}));edges.position.set(0,s/2,0);K.scene.add(edges);
 const n=10,c=s/n*.92,inst=new T.InstancedMesh(new T.BoxGeometry(c,c,c),K.mat(C.cyan,{transparent:true,opacity:.9}),1000);inst.castShadow=true;K.scene.add(inst);const M=new T.Matrix4();
 let shown=-1;const fill=k=>{if(k===shown)return;shown=k;for(let i=0;i<1000;i++){const x=i%10,z=Math.floor(i/10)%10,y=Math.floor(i/100);M.makeTranslation(-s/2+(x+.5)*s/n,(y+.5)*s/n,-s/2+(z+.5)*s/n);if(i>=k)M.makeScale(0,0,0);inst.setMatrixAt(i,M)}inst.instanceMatrix.needsUpdate=true};
 const one=K.box(C.hot,s/n,s/n,s/n);
 return{autoTurn:true,view:{r:12,ph:.45,ty:1.8},update(t,step,st){const k=step===0?0:step===1?1:step===2?Math.min(1000,Math.floor(st*90)):1000;fill(k);one.visible=step===1||step>=3;one.position.set(s/2+1.2,s/n/2,0);
  const L=[['m',K.V(0,s+.4,0),'1 m × 1 m × 1 m = 1 m³',H.white]];if(step>=1)L.push(['l',K.V(s/2+1.2,.9,0),'1 litre = 10 cm × 10 cm × 10 cm',H.hot]);if(step>=2)L.push(['c',K.V(0,-.3,s/2+.6),'litres so far: '+k,H.green]);return L}}};
LS['1-3']={audio:A+'1-3.mp3',title:'Unit consistency and conversions',scene:'litre',steps:[
{h:'Like with like',say:'Units obey simple rules. You can only add or compare quantities of the same kind: metres to metres, seconds to seconds. Adding five metres to three seconds has no meaning.'},
{h:'Conversion factors',eq:String.raw`\frac{1000\ \text{L}}{1\ \text{m}^3} = 1`,say:'To change units, multiply by a fraction that equals one, such as one thousand litres over one cubic metre. The top and bottom are the same amount, so the value does not change, only the unit.'},
{h:'Watch the cube fill',say:'Here is one cubic metre. Each small cube is one litre, ten centimetres on a side. Ten along, ten across and ten up: one thousand litres fill the cube.'},
{h:'Squares and cubes',eq:String.raw`1\ \text{m}^3 = (100\ \text{cm})^3 = 10^6\ \text{cm}^3`,say:'This is the trap to avoid. One metre is one hundred centimetres, but one cubic metre is one hundred cubed: a million cubic centimetres. When a unit is squared or cubed, square or cube the conversion factor too.'}]};

/* 1.4 accuracy and precision: darts */
SC.darts=(K)=>{ground(K);const T=K.T,cs=[-4.5,0,4.5];const mk=(x)=>{[1.4,1,.6,.25].forEach((r,i)=>{const m=new T.Mesh(new T.CircleGeometry(r,48),new T.MeshStandardMaterial({color:i%2?0xf4f6fc:0x2448d8,side:2}));m.position.set(x,2,.01*i);K.scene.add(m)})};cs.forEach(mk);
 let seed=3;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647-.5;const sets=[[0,0,.18],[.75,.55,.16],[0,0,1.6]].map(([dx,dy,sp])=>Array.from({length:7},()=>[dx+rnd()*sp,dy+rnd()*sp]));
 const hits=sets.map((S,j)=>S.map(([x,y])=>{const b=K.ball(C.hot,.09);b.position.set(cs[j]+x,2+y,.08);return b}));
 return{view:{r:11,th:0,ph:.1,ty:2},update(t,step,st){hits.forEach((S,j)=>S.forEach((b,i)=>{const on=(step===1&&j<=1)?(st>i*.35):(step>=2)?true:(step===0&&j===0&&st>i*.4);b.visible=on}));
  const L=[];if(step>=1||step===0)L.push(['a',K.V(cs[0],3.8,0),'accurate and precise',H.green]);if(step>=1)L.push(['b',K.V(cs[1],3.8,0),'precise, not accurate',H.gold]);if(step>=2)L.push(['c',K.V(cs[2],3.8,0),'neither',H.hot]);return L}}};
LS['1-4']={audio:A+'1-4.mp3',title:'Uncertainty and significant figures',scene:'darts',steps:[
{h:'No measurement is perfect',say:'Every measurement has some uncertainty. Think of each measurement as a dart thrown at a target, where the centre is the true value. Here the darts land close together and close to the centre.'},
{h:'Precision',say:'Precision means repeated measurements agree with each other. In the middle target the darts are tightly grouped, so they are precise, but the whole group is off to one side. That points to a systematic error, like a badly zeroed scale.'},
{h:'Accuracy',say:'Accuracy means being close to the true value. The right target is neither accurate nor precise: the darts are scattered. Good experiments aim for both, and repeat measurements to check.'},
{h:'Significant figures',eq:String.raw`3.14 \times 2.1 = 6.6`,say:'We show uncertainty through significant figures. When you multiply or divide, keep as many significant figures as the least precise number. Three point one four times two point one is six point six, not six point five nine four.'}]};

/* 1.5 orders of magnitude */
SC.powers=(K)=>{ground(K,60);const items=[['atom',-10,C.cyan],['cell',-5,C.green],['ant',-3,C.orange],['you',0,C.gold],['house',1,C.grey],['mountain',4,C.purple],['Earth',7,C.blue],['Sun',9,C.hot]];
 const balls=items.map(([n,e,c],i)=>{const r=.25+.12*(e+10)/2.4,b=K.ball(c,r);b.position.set(-14+i*4,r,0);return b});
 return{view:{r:12,th:.25,ph:.25,ty:1.5,tx:-12},update(t,step){return items.map(([n,e],i)=>['i'+i,balls[i].position.clone().add(K.V(0,balls[i].geometry.parameters.radius+.5,0)),n+'  10^'+e+' m',i===3?H.gold:H.white])}}};
LS['1-5']={audio:A+'1-5.mp3',title:'Estimates and orders of magnitude',scene:'powers',steps:[
{h:'Powers of ten',say:'Physics covers enormous ranges of size. An order of magnitude is the nearest power of ten. Here each step along the line is a jump in the power of ten, not a fixed distance.',cam:{tx:-12}},
{h:'The small side',say:'An atom is about ten to the minus ten metres across. A cell is about ten to the minus five, a hundred thousand atoms wide. An ant is a few millimetres.',cam:{tx:-10}},
{h:'Our size',say:'You are about one metre in size: ten to the zero. A house is about ten metres, and a mountain about ten thousand metres high from base to top, or ten to the four.',cam:{tx:2}},
{h:'The large side',say:'Earth is about ten to the seven metres across, and the Sun about ten to the nine. From atom to Sun is nineteen powers of ten.',cam:{tx:10}},
{h:'Estimating',eq:String.raw`70\ \tfrac{\text{beats}}{\text{min}}\times 4\times10^7\ \text{min} \approx 3\times10^9`,say:'To estimate, use rough round numbers and multiply. Seventy heartbeats a minute, times about forty million minutes in a lifetime, gives about three billion heartbeats. The aim is the right power of ten, not every digit.',cam:{tx:-2}}]};

/* 1.6 vector addition */
SC.vecadd3d=(K)=>{ground(K);const a=K.arrow(C.blue,.08),b=K.arrow(C.hot,.08),r=K.arrow(C.green,.1),b2=K.arrow(C.hot,.05),a2=K.arrow(C.blue,.05);const o=K.V(-3,.05,1);
 return{view:{r:12,th:.6,ph:.7,ty:0,tx:0},update(t,step){const ang=step>=3?Math.PI/2+Math.PI/2*.98*Math.sin(t*.5):1.1,A=K.V(4,0,0),Bv=K.V(3*Math.cos(ang),0,-3*Math.sin(ang));
  a.set(o,A);b.visible=step>=1;b.set(step>=1?o.clone().add(A):o,Bv);r.visible=step>=2;r.set(o,A.clone().add(Bv));a2.visible=b2.visible=step===2;b2.set(o,Bv);a2.set(o.clone().add(Bv),A);
  const L=[['A',o.clone().add(K.V(2,.4,.3)),'A (4 m)',H.blue]];if(step>=1)L.push(['B',o.clone().add(A).add(Bv.clone().multiplyScalar(.5)).add(K.V(.3,.4,0)),'B (3 m)',H.hot]);if(step>=2){const R=A.clone().add(Bv);L.push(['R',o.clone().add(R.clone().multiplyScalar(.5)).add(K.V(-.4,.5,0)),'R = A + B  ('+R.length().toFixed(1)+' m)',H.green])}return L}}};
LS['1-6']={audio:A+'1-6.mp3',title:'Vectors and vector addition',scene:'vecadd3d',steps:[
{h:'What a vector is',say:'A vector has both a size and a direction. Displacement, velocity and force are vectors. We draw them as arrows: the length shows the size and the arrow shows the direction. The blue arrow A is a four metre walk.'},
{h:'Tip to tail',say:'Now walk three metres more in a new direction, the red arrow B. To add vectors, place the tail of B at the tip of A.'},
{h:'The resultant',eq:String.raw`\vec R = \vec A + \vec B`,say:'The green arrow, from the start of A to the end of B, is the sum, called the resultant. The thin copies show that adding in the other order gives the same result: vector addition does not depend on order.'},
{h:'Direction matters',say:'Watch what happens as the angle between A and B changes. The size of the resultant changes too. It is seven metres when they point the same way, one metre when they point opposite ways, and five metres when they are at right angles. Sizes do not simply add.'}]};

/* 1.7 components */
SC.comp3d=(K)=>{ground(K);axes(K,5);const v=K.arrow(C.gold,.08),cx=K.arrow(0xff6b6b,.06),cy=K.arrow(0x6bff9e,.06),cz=K.arrow(0x6bb8ff,.06),d1=K.line(0xffffff,[K.V(),K.V()],true),d2=K.line(0xffffff,[K.V(),K.V()],true);
 return{autoTurn:true,view:{r:12,th:-.2,ph:.5,ty:1.2,tx:1.5,tz:1.5},update(t,step){const th=.75+.2*Math.sin(t*.4),ph=.5+.15*Math.sin(t*.3),L0=4.5,V=K.V(L0*Math.cos(ph)*Math.cos(th),L0*Math.sin(ph),L0*Math.cos(ph)*Math.sin(th));v.set(K.V(),V);
  cx.visible=step>=1;cx.set(K.V(),K.V(V.x,0,0));cy.visible=step>=2;cy.set(K.V(V.x,0,0),K.V(0,0,V.z));cz.visible=step>=2;cz.set(K.V(V.x,0,V.z),K.V(0,V.y,0));d1.visible=d2.visible=step>=1;d1.setPts([V,K.V(V.x,0,V.z)]);d2.setPts([K.V(V.x,0,V.z),K.V(V.x,0,0)]);
  const L=[['v',V.clone().add(K.V(0,.4,0)),'A',H.gold]];if(step>=1)L.push(['x',K.V(V.x/2,-.35,0),'Aₓ = '+V.x.toFixed(1),'#ff8a8a']);if(step>=2){L.push(['z',K.V(V.x+.4,0,V.z/2),'A_z = '+V.z.toFixed(1),'#8ac8ff']);L.push(['y',K.V(V.x+.5,V.y/2,V.z),'A_y = '+V.y.toFixed(1),'#8affb0'])}if(step>=3)L.push(['m',K.V(0,5.6,0),'|A| = √(Aₓ² + A_y² + A_z²) = 4.5',H.white]);return L}}};
LS['1-7']={audio:A+'1-7.mp3',title:'Components of vectors',scene:'comp3d',steps:[
{h:'One arrow',say:'Here is a vector A in three dimensions. Adding vectors by drawing is slow and inexact. Components make it simple.'},
{h:'The x-component',eq:String.raw`A_x = A\cos\theta`,say:'Shine a light straight down and the arrow casts a shadow on the floor. The part of that shadow along the x axis is the x component, A x. In two dimensions it equals A times cosine theta, where theta is measured from the x axis.'},
{h:'All three',say:'In the same way, the vector has a component along z on the floor, and a component straight up along y. Walking along the three coloured arrows, one after another, gets you to exactly the same point as the gold arrow.'},
{h:'Back again',eq:String.raw`A = \sqrt{A_x^2 + A_y^2 + A_z^2}`,say:'From the components we can rebuild the vector. Its length comes from Pythagoras in three dimensions. And to add vectors, just add their components: x with x, y with y, z with z.'}]};

/* 1.8 unit vectors */
SC.unitvec=(K)=>{ground(K);axes(K,6);const i=K.arrow(0xff6b6b,.1),j=K.arrow(0x6bff9e,.1),k=K.arrow(0x6bb8ff,.1);i.set(K.V(),K.V(1,0,0));j.set(K.V(),K.V(0,1,0));k.set(K.V(),K.V(0,0,1));
 const p1=K.arrow(0xff6b6b,.06),p2=K.arrow(0x6bb8ff,.06),p3=K.arrow(0x6bff9e,.06),v=K.arrow(C.gold,.09);
 return{autoTurn:true,view:{r:13,th:.75,ph:.4,ty:1.5},update(t,step,st){const f=x=>Math.min(1,Math.max(0,x));p1.visible=step>=1;p1.set(K.V(),K.V(3*f(step>1?1:st/2),0,0));p2.visible=step>=2;p2.set(K.V(3,0,0),K.V(0,0,4*f(step>2?1:st/2)));p3.visible=step>=3;p3.set(K.V(3,0,4),K.V(0,2*f(step>3?1:st/2),0));v.visible=step>=4;v.set(K.V(),K.V(3,2,4));
  const L=[['i',K.V(1.2,-.3,0),'î',H.hot],['j',K.V(-.3,1.3,0),'ĵ',H.green],['k',K.V(0,-.3,1.3),'k̂',H.blue]];if(step>=1)L.push(['a',K.V(2,.4,0),'3î',H.hot]);if(step>=2)L.push(['b',K.V(3.4,.3,2.5),'+ 4k̂',H.blue]);if(step>=3)L.push(['c',K.V(3.4,1.2,4),'+ 2ĵ',H.green]);if(step>=4)L.push(['v',K.V(3,2.6,4),'A = 3î + 2ĵ + 4k̂',H.gold]);return L}}};
LS['1-8']={audio:A+'1-8.mp3',title:'Unit vectors',scene:'unitvec',steps:[
{h:'Arrows of length one',say:'A unit vector has a length of exactly one and no units. It only points. The three standard unit vectors are i hat along x, j hat along y and k hat along z.'},
{h:'Three along x',say:'Any vector can be built from them. Start with three times i hat: three units along the x axis.'},
{h:'Four along z',say:'Then add four times k hat: four units along z.'},
{h:'Two along y',say:'Then add two times j hat: two units straight up.'},
{h:'The whole vector',eq:String.raw`\vec A = 3\hat\imath + 2\hat\jmath + 4\hat k`,say:'The gold arrow is the vector A equals three i plus two j plus four k. The numbers are its components, and the unit vectors say which direction each number belongs to. To find a unit vector along any vector, divide the vector by its own length.'}]};

/* 1.9 dot and cross products */
SC.dotcross=(K)=>{ground(K);const T=K.T,o=K.V(0,.05,0);const a=K.arrow(C.blue,.08),b=K.arrow(C.hot,.08),pr=K.arrow(C.gold,.06),cr=K.arrow(C.green,.09),dl=K.line(0xffffff,[o,o],true);
 const pg=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({color:0x7b2ff2,transparent:true,opacity:.35,side:2}));K.scene.add(pg);
 return{view:{r:12,th:.5,ph:.6,ty:0},update(t,step){const ang=.3+1.2*(.5+.5*Math.sin(t*.45)),A=K.V(4,0,0),Bv=K.V(3*Math.cos(ang),0,-3*Math.sin(ang));a.set(o,A);b.set(o,Bv);
  const dot=A.dot(Bv),cross=A.clone().cross(Bv);pr.visible=dl.visible=step===1||step===2;pr.set(o.clone().add(K.V(0,.02,0)),K.V(Bv.x,0,0));dl.setPts([o.clone().add(Bv),o.clone().add(K.V(Bv.x,0,0))]);
  pg.visible=cr.visible=step>=3;pg.geometry.setFromPoints([o,o.clone().add(A),o.clone().add(A).add(Bv),o,o.clone().add(A).add(Bv),o.clone().add(Bv)]);cr.set(o,cross.clone().multiplyScalar(.4));
  const L=[['a',o.clone().add(K.V(4.3,.3,0)),'A',H.blue],['b',o.clone().add(Bv.clone().multiplyScalar(1.1)).add(K.V(0,.3,0)),'B',H.hot],['ang',K.V(1,.4,-.4),'φ = '+(ang*57.3).toFixed(0)+'°',H.white]];
  if(step===1||step===2)L.push(['d',K.V(Bv.x/2,.4,.6),'A·B = AB cos φ = '+dot.toFixed(1),H.gold]);if(step>=3){L.push(['c',o.clone().add(cross.clone().multiplyScalar(.4)).add(K.V(0,.4,0)),'A×B: size AB sin φ = '+cross.length().toFixed(1),H.green])}return L}}};
LS['1-9']={audio:A+'1-9.mp3',title:'Dot and cross products',scene:'dotcross',steps:[
{h:'Two ways to multiply',say:'There are two useful ways to multiply vectors. One gives a number, the other gives a new vector. Here are vectors A and B, with an angle phi between them.'},
{h:'The dot product',eq:String.raw`\vec A\cdot\vec B = AB\cos\phi`,say:'The dot product measures how much the two vectors point the same way. Drop a shadow of B onto A: the gold arrow. A dot B equals the length of A times that shadow, which is A B cos phi. It is a plain number.'},
{h:'Watching it change',say:'As the angle grows, the shadow shrinks. At ninety degrees the dot product is zero: perpendicular vectors have no overlap. Work, force times displacement, is a dot product.'},
{h:'The cross product',eq:String.raw`|\vec A\times\vec B| = AB\sin\phi`,say:'The cross product gives a vector at right angles to both A and B, the green arrow. Its size equals the area of the purple parallelogram, A B sin phi.'},
{h:'Right-hand rule',say:'To find its direction, curl the fingers of your right hand from A towards B. Your thumb points along A cross B. Swapping the order reverses the direction. Torque and magnetic force are cross products.'}]};
})();
