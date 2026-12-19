/* Physicstos 3D lessons · Chapters 22–23, Gauss's law; electric potential. Original scenes and narration. */
(()=>{
const SC=window.PT_SCENES=window.PT_SCENES||{},LS=window.PT_LESSONS=window.PT_LESSONS||{};const {C,H,ground,graph,bars}=window.PT_LK;const A22='media/ch22/',A23='media/ch23/';
const wsphere=(K,col,op=.18)=>{const T=K.T;const m=new T.Mesh(new T.SphereGeometry(1,40,28),new T.MeshBasicMaterial({color:col,wireframe:true,transparent:true,opacity:op}));K.scene.add(m);return m};
const radial=(K,n,col)=>{const ls=[];for(let i=0;i<n;i++){const u=(i+.5)/n,th=Math.acos(1-2*u),ph=i*2.39996;ls.push({l:K.line(col,[K.V(),K.V()]),d:K.V(Math.sin(th)*Math.cos(ph),Math.cos(th),Math.sin(th)*Math.sin(ph))})}return{ls,set(c,r0,r1,sgn=1){ls.forEach(o=>o.l.setPts([c.clone().add(o.d.clone().multiplyScalar(r0)),c.clone().add(o.d.clone().multiplyScalar(r1))]))}}};

/* 22.1 flux through a flat surface */
SC.flux=(K)=>{const T=K.T;ground(K);const lines=[];for(let i=-3;i<=3;i++)for(let j=0;j<5;j++){const a=K.arrow(0x7d97ff,.025);a.set(K.V(-5,.8+j*.75,(i)*.6),K.V(10,0,0));lines.push(a)}
 const sq=new T.Mesh(new T.PlaneGeometry(2.4,2.4),new T.MeshBasicMaterial({color:0xf2c200,transparent:true,opacity:.35,side:2}));sq.position.set(0,2.3,0);K.scene.add(sq);const nrm=K.arrow(C.green,.06);
 return{view:{r:11,th:.6,ph:.3,ty:2.2},update(t,step,st){const phi=step===0?0:step===1?(st*.5)%(Math.PI):Math.PI/2;sq.rotation.y=Math.PI/2-phi;const n=K.V(Math.cos(phi),0,-Math.sin(phi));nrm.set(K.V(0,2.3,0),n.clone().multiplyScalar(1.6));
  const f=Math.cos(phi);return[['n',K.V(0,2.3,0).add(n.clone().multiplyScalar(1.9)),'normal n̂',H.green],['f',K.V(0,4.8,0),'Φ = EA cos φ = '+f.toFixed(2)+' EA',H.gold],['p',K.V(0,4.2,0),'φ = '+(phi*180/Math.PI).toFixed(0)+'°',H.white]]}}};
LS['22-1']={audio:A22+'22-1.mp3',title:'Electric flux',scene:'flux',steps:[
{h:'Counting field lines',eq:String.raw`\Phi_E = EA`,say:'Electric flux measures how much electric field passes through a surface: think of it as counting how many field lines pierce it. Here a uniform field passes straight through a flat square of area A. With the surface facing the field, the flux is simply E times A.'},
{h:'Tilting the surface',eq:String.raw`\Phi_E = EA\cos\phi = \vec E\cdot\vec A`,say:'Tilt the square and fewer lines get through. We describe the surface’s direction with a normal vector, at right angles to it. The flux is E A cos phi, where phi is the angle between the field and the normal. In vector form, it is E dot A.'},
{h:'Zero flux',say:'When the surface lies along the field, phi is ninety degrees and no lines pass through: the flux is zero, even though the field is not. For a closed surface we always choose the normal pointing outward, so flux leaving the surface counts as positive and flux entering counts as negative.'}]};

/* 22.2 flux of a point charge */
SC.fluxq=(K)=>{ground(K);const q=K.ball(C.hot,.3);const c=K.V(0,2.6,0);q.position.copy(c);const s=wsphere(K,0xf2c200,.25);s.position.copy(c);const rl=radial(K,40,0x7d97ff);
 return{view:{r:12,th:.3,ph:.15,ty:2.4},update(t,step,st){const R=step===0?1.2:1.2+.9*(1+Math.sin(st*.7));s.scale.setScalar(R);rl.set(c,.35,4.4);const E=1/(R*R),A=4*Math.PI*R*R;
  return[['r',K.V(-3.8,4.6,0),'r = '+R.toFixed(2),H.white],['e',K.V(-3.8,4,0),'E ∝ 1/r² : '+E.toFixed(2),H.blue],['a',K.V(-3.8,3.4,0),'A = 4πr² : '+A.toFixed(1),H.gold],['f',K.V(-3.8,2.8,0),'Φ = EA = q/ε₀ (same)',H.hot]]}}};
LS['22-2']={audio:A22+'22-2.mp3',title:'Calculating flux',scene:'fluxq',steps:[
{h:'A charge inside a sphere',eq:String.raw`\Phi_E = \oint\vec E\cdot d\vec A`,say:'For a curved or closed surface, we split it into tiny patches, find the flux through each, and add them up with an integral. The circle on the integral sign means the surface is closed. Here a positive point charge sits at the centre of a sphere, and every field line passes straight out through it.'},
{h:'Radius does not matter',eq:String.raw`\Phi_E = \frac{kq}{r^2}\cdot4\pi r^2 = \frac{q}{\epsilon_0}`,say:'On the sphere the field is k q over r squared everywhere, pointing straight out. Multiply by the area, four pi r squared, and the r squared cancels. As the sphere grows, the field weakens, but the area grows in exactly the same proportion. The same number of field lines always passes through. The flux is q over epsilon zero.'}]};

/* 22.3 Gauss's law */
SC.gauss=(K)=>{ground(K);const c=K.V(-1,2.6,0);const s=wsphere(K,0xf2c200,.22);s.position.copy(c);s.scale.setScalar(2);const q1=K.ball(C.hot,.25),q2=K.ball(C.blue,.25),q3=K.ball(C.hot,.25);
 return{view:{r:12,th:.2,ph:.15,ty:2.5,tx:.8},update(t,step){q1.position.set(-1.6,2.9+.2*Math.sin(t),0);q2.visible=ramp.visible=step>=1;q2.position.set(-.3,2.1,.4);q3.visible=step>=2;q3.position.set(3.4,2.6,0);
  const qe=1+(step>=1?-1:0);return[['g',K.V(-3.6,4.4,0),'Gaussian surface',H.gold],['f',K.V(-1,5.5,0),'Φ = Q_encl / ε₀ = '+(qe===0?'0':'q/ε₀'),H.white]].concat(step>=2?[['o',K.V(3.4,3.2,0),'outside: no net flux',H.hot]]:[])}}};
LS['22-3']={audio:A22+'22-3.mp3',title:'Gauss’s law',scene:'gauss',steps:[
{h:'Any closed surface',eq:String.raw`\oint\vec E\cdot d\vec A = \frac{Q_{\rm encl}}{\epsilon_0}`,say:'Gauss’s law generalises this result: the total electric flux out of any closed surface equals the total charge inside it, divided by epsilon zero. The surface can be any shape; we call it a Gaussian surface. The charge can be anywhere inside.'},
{h:'Only enclosed charge counts',say:'Add a negative charge of the same size inside. Now the enclosed charge is zero, so the net flux is zero: as many field lines enter as leave. That does not mean the field is zero on the surface, only that the inward and outward flux balance.'},
{h:'Charges outside',say:'A charge outside the surface changes the field everywhere, but each of its field lines that enters the surface also leaves it. So its net flux is zero. Gauss’s law is one of Maxwell’s four equations, the foundation of all of electromagnetism.'}]};

/* 22.4 using Gauss's law: solid sphere field */
SC.gaussuse=(K)=>{const T=K.T;ground(K);const ball=new T.Mesh(new T.SphereGeometry(1.2,40,28),new T.MeshPhysicalMaterial({color:0xff5a36,transparent:true,opacity:.35}));ball.position.set(-3.8,2.4,0);K.scene.add(ball);const gs=wsphere(K,0xf2c200,.3);gs.position.copy(ball.position);
 const rod=K.box(C.hot,.12,5,.12);rod.position.set(-3.8,2.5,0);const cylg=new T.Mesh(new T.CylinderGeometry(1,1,2,32,1,true),new T.MeshBasicMaterial({color:0xf2c200,wireframe:true,transparent:true,opacity:.3}));cylg.position.set(-3.8,2.5,0);K.scene.add(cylg);
 const sheet=K.box(C.hot,4,.05,3);sheet.position.set(-3.8,2.4,0);const pill=new T.Mesh(new T.CylinderGeometry(.6,.6,1.4,24,1,false),new T.MeshBasicMaterial({color:0xf2c200,wireframe:true,transparent:true,opacity:.35}));pill.position.set(-3.8,2.4,0);K.scene.add(pill);
 const gr=graph(K,{o:K.V(.2,1.2,-1),w:5.5,h:3.4,x0:0,x1:4,y0:0,y1:1.2});const cu=gr.curve(C.gold),dt=gr.dot(C.hot);
 return{view:{r:12,th:0,ph:.12,ty:2.6},update(t,step,st){const sp=step===0;ball.visible=gs.visible=sp;rod.visible=cylg.visible=step===1;sheet.visible=pill.visible=step===2;
  let f,label;if(step===0){f=r=>r<1?r:1/(r*r);label='sphere: E ∝ r inside, 1/r² outside'}else if(step===1){f=r=>.5/Math.max(r,.42);label='line: E = λ / 2πε₀r'}else{f=r=>.6;label='sheet: E = σ / 2ε₀ (constant)'}
  const r=.2+3.6*(.5+.5*Math.sin(st*.6));if(sp)gs.scale.setScalar(Math.max(.1,Math.min(2.4,r*1.2)));if(step===1){const c=Math.max(.1,Math.min(1.8,r));cylg.scale.set(c,1,c)}cu.set(f,.02,4);dt.set(r,f(r));
  return[['l',gr.at(2,1.3),label,H.gold],['x',gr.at(3.8,-.12),'r',H.white],['y',gr.at(-.2,1.15),'E',H.white]].concat(sp?[['R',gr.at(1,-.12),'R',H.hot]]:[])}}};
LS['22-4']={audio:A22+'22-4.mp3',title:'Using Gauss’s law',scene:'gaussuse',steps:[
{h:'Spherical symmetry',say:'Gauss’s law becomes a powerful tool when the charge has symmetry, because then we can choose a Gaussian surface on which the field is constant. For a uniformly charged solid sphere, use a concentric sphere. Outside, the whole charge is enclosed, and the field is just like a point charge. Inside, only part of the charge is enclosed, and the field grows linearly from zero at the centre.'},
{h:'A line of charge',eq:String.raw`E = \frac{\lambda}{2\pi\epsilon_0 r}`,say:'For a long straight line of charge, use a cylinder around it. The field points straight out and passes only through the curved side. Gauss’s law then gives a field that falls off as one over r, more slowly than a point charge’s.'},
{h:'A plane of charge',eq:String.raw`E = \frac{\sigma}{2\epsilon_0}`,say:'For a large flat sheet, use a short cylinder, a pillbox, poking through it. The field is the same at any distance: sigma over two epsilon zero. Between two oppositely charged plates the fields add, giving a uniform field sigma over epsilon zero, while outside they cancel.'}]};

/* 22.5 conductors */
SC.conduct=(K)=>{const T=K.T;ground(K);const box=new T.Mesh(new T.BoxGeometry(3.4,2.4,2),new T.MeshPhysicalMaterial({color:0xb0b8d0,metalness:.6,transparent:true,opacity:.25}));box.position.set(0,1.6,0);K.scene.add(box);
 const ext=[];for(let j=0;j<5;j++){ext.push(K.arrow(0x7d97ff,.03),K.arrow(0x7d97ff,.03))}const ch=[];for(let i=0;i<20;i++)ch.push({m:K.ball(i%2?C.blue:C.hot,.09),i});const inA=[];for(let j=0;j<3;j++)inA.push(K.arrow(C.gold,.04));
 return{view:{r:10,th:.2,ph:.15,ty:1.8},update(t,step,st){const s=step===0?Math.min(1,st*.25):1;ext.forEach((a,k)=>{const j=k>>1,y=.7+j*.45;if(k%2)a.set(K.V(1.7,y,0),K.V(2.8,0,0));else a.set(K.V(-4.5,y,0),K.V(2.8,0,0))});
  ch.forEach(o=>{const neg=o.i%2===1,row=Math.floor(o.i/2)%5;const x0=-1.2+(o.i%7)*.4,y0=.7+row*.45;const xt=neg?-1.62:1.62;o.m.position.set(x0+(xt-x0)*s,y0,.3*Math.sin(o.i))});
  inA.forEach((a,j)=>{a.visible=s<.95;a.set(K.V(-.6,1.1+j*.5,0),K.V(1.2*(1-s)+.001,0,0))});
  const L=[['i',K.V(0,3.2,0),s<.95?'charges move until E_inside = 0':'E = 0 inside the conductor',H.gold]];if(step>=1)L.push(['s',K.V(0,4,0),'excess charge sits on the surface',H.white]);if(step>=2)L.push(['c',K.V(0,4.7,0),'Faraday cage: shields the inside',H.green]);return L}}};
LS['22-5']={audio:A22+'22-5.mp3',title:'Charges on conductors',scene:'conduct',steps:[
{h:'No field inside',say:'Place a metal block in an external field. The free electrons feel a force and move, piling up on one face and leaving the opposite face positive. This happens in a tiny fraction of a second, and stops only when the charges’ own field exactly cancels the external field inside. In equilibrium, the field inside a conductor is zero.'},
{h:'Charge on the surface',say:'Applying Gauss’s law to a surface just inside the metal shows that no charge can be inside: any excess charge on a conductor lies entirely on its surface. Just outside, the field is perpendicular to the surface, with strength sigma over epsilon zero. Charge concentrates at sharp points, which is why lightning rods are pointed.'},
{h:'Faraday cages',say:'A hollow conductor shields its interior from outside fields. This is a Faraday cage. It is why you are safe inside a car struck by lightning, why a microwave oven’s metal mesh keeps the waves in, and why mobile phones lose signal inside lifts.'}]};

/* 23.1 electric potential energy */
SC.epe=(K)=>{ground(K);const a=K.ball(C.hot,.35),b=K.ball(C.hot,.3);a.position.set(-3,1.4,0);const push=K.arrow(C.green,.07);const gr=graph(K,{o:K.V(-1.5,2.6,-1.5),w:6,h:2.6,x0:0,x1:6,y0:-3,y1:3});const cu=gr.curve(C.gold),dt=gr.dot(C.hot);
 return{view:{r:12,th:0,ph:.15,ty:2.4},update(t,step,st){const like=step!==1;b.material.color.setHex(like?C.hot:C.blue);const r=1+4*(.5+.5*Math.cos(st*.6));b.position.set(-3+r,1.4,0);push.visible=step===0;push.set(K.V(-3+r+.9,1.4,0),K.V(-.8,0,0));
  const s=like?1:-1;cu.set(x=>s*2/x,.6,6);dt.set(r,s*2/r);return[['u',gr.at(3,2.9),like?'U = kq₁q₂/r > 0 (repel)':'U < 0 (attract)',H.gold],['x',gr.at(5.8,-.4),'r',H.white],['z',gr.at(5.2,.4),'U → 0 at ∞',H.white]].concat(step>=2?[['ev',K.V(-4,5.2,0),'1 eV = 1.602 × 10⁻¹⁹ J',H.green]]:[])}}};
LS['23-1']={audio:A23+'23-1.mp3',title:'Electric potential energy',scene:'epe',steps:[
{h:'Storing energy',eq:String.raw`U = k\frac{q_1q_2}{r}`,say:'The electric force is conservative, like gravity: the work it does depends only on the start and end points. So we can define an electric potential energy. To push two like charges closer together, you must do work against their repulsion, and that work is stored as potential energy: k q one q two over r, taking zero when they are infinitely far apart.'},
{h:'Attraction means negative energy',say:'For opposite charges U is negative. They attract, so you would have to do work to pull them apart to infinity. An electron bound in an atom has negative potential energy, which is why energy must be supplied to free it.'},
{h:'The electron volt',say:'At atomic scales, a convenient energy unit is the electron volt: the energy an electron gains when it moves through a potential difference of one volt, one point six times ten to the minus nineteen joules. Chemical bonds have energies of a few electron volts.'}]};

/* 23.2 electric potential: hill analogy */
SC.pot=(K)=>{const T=K.T;ground(K);const pa=K.box(C.hot,.15,3,2.4),pb=K.box(C.blue,.15,3,2.4);pa.position.set(-3.5,1.6,0);pb.position.set(3.5,1.6,0);const ar=[];for(let i=0;i<5;i++){const a=K.arrow(0x7d97ff,.03);a.set(K.V(-3.4,.5+i*.55,-.8),K.V(6.8,0,0));ar.push(a)}
 const ramp=new T.Mesh(new T.PlaneGeometry(7,2),new T.MeshBasicMaterial({color:0x4a6cff,side:2,transparent:true,opacity:.35}));ramp.position.set(0,4.2,0);ramp.rotation.z=-Math.atan2(2,7);K.scene.add(ramp);const q=K.ball(C.hot,.2),q2=K.ball(C.gold,.18);
 return{view:{r:12,th:0,ph:.12,ty:2.6},update(t,step,st){const u=((st*.25)%1),x=-3+6*u;q.position.set(x,1.6,0);q2.visible=ramp.visible=step>=1;q2.position.set(x,4.2-(x/3.5)*1+.25,0);
  return[['a',K.V(-3.5,3.5,0),'V = 12 V',H.hot],['b',K.V(3.5,3.5,0),'V = 0 V',H.blue],['q',K.V(x,2.1,0),'+q',H.hot],['e',K.V(0,.1+.3,1.4),'E points toward lower V',H.blue]].concat(step>=1?[['h',K.V(-1,5.6,0),'potential = "electric height"',H.gold]]:[],step>=2?[['f',K.V(3,5.6,0),'E = V / d   (V/m = N/C)',H.white]]:[])}}};
LS['23-2']={audio:A23+'23-2.mp3',title:'Electric potential',scene:'pot',steps:[
{h:'Energy per charge',eq:String.raw`V = \frac{U}{q_0}`,say:'Electric potential is potential energy per unit charge. It belongs to a point in space, not to a charge, and it is measured in volts: one volt is one joule per coulomb. Between these two plates, the left plate is at twelve volts and the right at zero.'},
{h:'Electric height',eq:String.raw`W_{a\to b} = q(V_a - V_b)`,say:'Think of potential as electric height. A positive charge released between the plates moves from high potential to low, just as a ball rolls downhill, gaining kinetic energy q times the potential difference. A negative charge, like an electron, does the opposite and climbs toward higher potential.'},
{h:'Field and potential',eq:String.raw`E = \frac{V_{ab}}{d}`,say:'In a uniform field the potential falls steadily across the gap, so the field equals the potential difference divided by the distance. That is why field strength can be measured in volts per metre, which is the same as newtons per coulomb.'}]};

/* 23.3 potential landscape */
const surf=(K,fn,col=0x6b8cff)=>{const T=K.T;const g=new T.PlaneGeometry(12,12,70,70);const p=g.attributes.position;const m=new T.Mesh(g,new T.MeshBasicMaterial({color:col,wireframe:true,transparent:true,opacity:.6}));m.rotation.x=-Math.PI/2;m.position.y=2.2;K.scene.add(m);
 return{m,set(f){for(let i=0;i<p.count;i++){p.setZ(i,Math.max(-2.2,Math.min(3.2,f(p.getX(i),-p.getY(i)))))}p.needsUpdate=true;g.computeVertexNormals()}}};
SC.vland=(K)=>{const s=surf(K);const V1=(x,z)=>3/Math.hypot(x,z,.25),V2=(x,z)=>2.6/Math.hypot(x+1.8,z,.25)-2.6/Math.hypot(x-1.8,z,.25);
 return{view:{r:17,th:.4,ph:.5,ty:.6},update(t,step){s.set(step===0?V1:step===1?(x,z)=>-V1(x,z):V2);s.m.rotation.z=t*.05;
  return[['l',K.V(0,6.2,0),step===0?'V = kq/r: a hill for +q':step===1?'a pit for −q':'dipole: V = V₁ + V₂ (scalars add)',H.gold]]}}};
LS['23-3']={audio:A23+'23-3.mp3',title:'Calculating potential',scene:'vland',steps:[
{h:'Potential of a point charge',eq:String.raw`V = k\frac{q}{r}`,say:'The potential of a point charge is k q over r. Here it is drawn as a landscape: the height of the surface above each point of the floor is the potential there. Around a positive charge, the potential is a steep hill, rising sharply near the charge and flattening out far away.'},
{h:'Negative charges',say:'Around a negative charge, the potential is negative: a pit. A positive charge would roll down into it, while a negative charge would be pushed up and away.'},
{h:'Adding potentials',eq:String.raw`V = k\sum_i\frac{q_i}{r_i}`,say:'For several charges, we simply add their potentials. Since potential is a scalar, this is just adding numbers, much easier than adding field vectors. Here the hill and the pit of a dipole combine. Midway between them, the potential is zero, even though the field there is strong.'}]};

/* 23.4 equipotentials */
SC.equip=(K)=>{ground(K);const Q=[[-1.8,1],[1.8,-1]];const E=(x,y,qs)=>{let ex=0,ey=0;qs.forEach(([cx,q])=>{const dx=x-cx,dy=y-2.6,r3=Math.pow(dx*dx+dy*dy,1.5)+1e-6;ex+=q*dx/r3;ey+=q*dy/r3});return[ex,ey]};
 const dir=(x,y,qs,perp)=>{let [ex,ey]=E(x,y,qs);if(perp){const tmp=ex;ex=-ey;ey=tmp}const n=Math.hypot(ex,ey)||1;return[ex/n,ey/n]};const trace=(qs,sx,sy,perp)=>{const p=[];let x=sx,y=sy;for(let i=0;i<900;i++){p.push(K.V(x,y,0));const [ax,ay]=dir(x,y,qs,perp),[bx,by]=dir(x+ax*.02,y+ay*.02,qs,perp);x+=bx*.04;y+=by*.04;if(!perp&&qs.some(([cx,q])=>q<0&&Math.hypot(x-cx,y-2.6)<.2))break;if(Math.abs(x)>7||y<.05||y>6)break;if(perp&&i>30&&Math.hypot(x-sx,y-sy)<.06){p.push(K.V(sx,sy,0));break}}return p};
 const qs1=[[0,1]],fl1=[],eq1=[],fl2=[],eq2=[];for(let i=0;i<12;i++){const a=i/12*2*Math.PI;fl1.push(K.line(0x7d97ff,trace(qs1,.25*Math.cos(a),2.6+.25*Math.sin(a),false)))}[.8,1.4,2.1].forEach(r=>{const p=[];for(let i=0;i<=72;i++){const a=i/72*2*Math.PI;p.push(K.V(r*Math.cos(a),2.6+r*Math.sin(a),0))}eq1.push(K.line(C.gold,p))});
 for(let i=0;i<14;i++){const a=i/14*2*Math.PI;fl2.push(K.line(0x7d97ff,trace(Q,-1.8+.25*Math.cos(a),2.6+.25*Math.sin(a),false)))}[-1.1,-.6,0,.6,1.1,-2.6,2.6].forEach(x0=>{eq2.push(K.line(C.gold,trace(Q,x0,2.6,true)))});const p1=K.ball(C.hot,.22),p2=K.ball(C.blue,.22);p2.position.set(1.8,2.6,0);
 return{view:{r:11,th:0,ph:.04,ty:2.6},update(t,step){const one=step===0;fl1.concat(eq1).forEach(l=>l.visible=one);fl2.concat(eq2).forEach(l=>l.visible=!one);p1.position.set(one?0:-1.8,2.6,0);p2.visible=!one;
  return[['a',K.V(-4.8,5.4,0),'equipotentials',H.gold],['b',K.V(-1.4,5.4,0),'field lines ⟂ equipotentials',H.blue]]}}};
LS['23-4']={audio:A23+'23-4.mp3',title:'Equipotential surfaces',scene:'equip',steps:[
{h:'Surfaces of equal potential',say:'An equipotential surface connects points that all have the same potential, like contour lines on a map connect points of equal height. Around a point charge they are spheres, shown here as gold circles. Moving a charge along an equipotential takes no work, because its potential energy does not change.'},
{h:'Always perpendicular',say:'Field lines always cross equipotentials at right angles, because any sideways component of the field would do work along the surface. Here are the equipotentials and field lines of a dipole. Where equipotentials crowd together, the field is strong. Equipotentials can never cross, and the surface of a conductor in equilibrium is always an equipotential.'}]};

/* 23.5 potential gradient */
SC.grad=(K)=>{const s=surf(K,0x0f9d8a);const f=(x,z)=>2.6*Math.exp(-((x+1)**2+z*z)/6)-1.4*Math.exp(-((x-2.5)**2+(z-1)**2)/3);s.set(f);const b=K.ball(C.hot,.22);const ea=K.arrow(C.gold,.07);
 let path=[];{let x=-.6,z=.4;for(let i=0;i<600;i++){path.push([x,z]);const h=.01,gx=(f(x+h,z)-f(x-h,z))/(2*h),gz=(f(x,z+h)-f(x,z-h))/(2*h),n=Math.hypot(gx,gz);if(n<.02)break;x-=gx/n*.02;z-=gz/n*.02}}
 return{view:{r:13,th:.6,ph:.6,ty:1.6},update(t,step,st){const i=Math.floor((st*40)%path.length),[x,z]=path[i];const y=2.2+f(x,z);b.position.set(x,y+.2,z);const h=.01,gx=(f(x+h,z)-f(x-h,z))/(2*h),gz=(f(x,z+h)-f(x,z-h))/(2*h);ea.visible=step>=1;ea.set(K.V(x,y+.25,z),K.V(-gx,0,-gz).multiplyScalar(1.3));
  return[['b',K.V(x,y+.7,z),'+q rolls downhill',H.hot]].concat(step>=1?[['e',K.V(x-gx*1.4,y+.6,z-gz*1.4),'E = −∇V',H.gold]]:[])}}};
LS['23-5']={audio:A23+'23-5.mp3',title:'Potential gradient',scene:'grad',steps:[
{h:'Field from potential',say:'If we know the potential everywhere, we can find the field. Here the potential is again drawn as a landscape. A positive charge set free slides down the steepest slope, from high potential toward low.'},
{h:'The gradient',eq:String.raw`\vec E = -\nabla V,\quad E_x = -\frac{\partial V}{\partial x}`,say:'The electric field is minus the gradient of the potential. The gradient points in the direction in which the potential increases fastest, and its size is how steep the slope is. The minus sign means the field points downhill. Where the landscape is flat, the field is zero; where it is steep, the field is strong.'}]};
})();
