/* Physicstos 3D lessons · shared scene helpers. */
(()=>{
const C={blue:0x2448d8,green:0x0f9d8a,hot:0xff5a36,purple:0x7b2ff2,orange:0xe8590c,gold:0xf2c200,grey:0x9aa5c4,white:0xffffff,pink:0xff66cc,cyan:0x3fe0c5};
const H={blue:'#7d97ff',green:'#3fe0c5',hot:'#ff8a6e',purple:'#b48cff',orange:'#ffa066',gold:'#ffd84a',white:'#ffffff',pink:'#ff8ad8',grey:'#aab4d4'};
function ground(K,size=24,color=0x1b2442){const T=K.T,m=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshStandardMaterial({color,roughness:1}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;K.scene.add(m);const g=new T.GridHelper(size,size,0x3a4a80,0x26304f);g.position.y=.01;K.scene.add(g);return m}
function axes(K,len=5,o){o=o||K.V();return[K.arrow(0xff6b6b,.035).set(o,K.V(len,0,0)),K.arrow(0x6bff9e,.035).set(o,K.V(0,len,0)),K.arrow(0x6bb8ff,.035).set(o,K.V(0,0,len))]}
/* a flat graph panel standing in the scene: origin o (bottom-left), width w, height h, axis ranges */
function graph(K,{o,w=6,h=3.5,x0=0,x1=10,y0=0,y1=10,color=C.gold,face=0}){const T=K.T,g=new T.Group();K.scene.add(g);g.position.copy(o);g.rotation.y=face;
 const bg=new T.Mesh(new T.PlaneGeometry(w+.6,h+.6),new T.MeshBasicMaterial({color:0x0d1328,transparent:true,opacity:.86,side:2}));bg.position.set(w/2,h/2,-.02);g.add(bg);
 const ln=(a,b,c,op=1)=>{const l=new T.Line(new T.BufferGeometry().setFromPoints([a,b]),new T.LineBasicMaterial({color:c,transparent:true,opacity:op}));g.add(l);return l};
 const X=x=>(x-x0)/(x1-x0)*w,Y=y=>(y-y0)/(y1-y0)*h;
 for(let i=1;i<5;i++){ln(K.V(w*i/5,0,0),K.V(w*i/5,h,0),0x2b3560,.8);ln(K.V(0,h*i/5,0),K.V(w,h*i/5,0),0x2b3560,.8)}
 ln(K.V(0,Y(0),0),K.V(w,Y(0),0),0xaab4d4);ln(K.V(0,0,0),K.V(0,h,0),0xaab4d4);
 const curves=[];
 const api={g,X,Y,
  curve(col=color){const geo=new T.BufferGeometry(),n=600,p=new Float32Array(n*3);geo.setAttribute('position',new T.BufferAttribute(p,3));geo.setDrawRange(0,0);const l=new T.Line(geo,new T.LineBasicMaterial({color:col}));l.position.z=.01;g.add(l);
   const c={l,set(fn,a,b,k=200){let m=0;for(let i=0;i<=k;i++){const x=a+(b-a)*i/k,y=fn(x);if(!isFinite(y))continue;p[m*3]=X(x);p[m*3+1]=Math.max(-.2,Math.min(h+.2,Y(y)));p[m*3+2]=0;m++}geo.setDrawRange(0,m);geo.attributes.position.needsUpdate=true}};curves.push(c);return c},
  dot(col=C.hot){const m=new T.Mesh(new T.SphereGeometry(.09,16,12),new T.MeshBasicMaterial({color:col}));m.position.z=.03;g.add(m);return{m,set(x,y){m.position.x=X(x);m.position.y=Y(y)}}},
  seg(col=C.hot){const geo=new T.BufferGeometry().setFromPoints([K.V(),K.V()]),l=new T.Line(geo,new T.LineBasicMaterial({color:col}));l.position.z=.02;g.add(l);return{l,set(xa,ya,xb,yb){geo.setFromPoints([K.V(X(xa),Y(ya),0),K.V(X(xb),Y(yb),0)])}}},
  area(col=C.blue){const geo=new T.BufferGeometry(),m=new T.Mesh(geo,new T.MeshBasicMaterial({color:col,transparent:true,opacity:.35,side:2}));m.position.z=.005;g.add(m);
   return{m,set(fn,a,b,k=80){const v=[];for(let i=0;i<k;i++){const xa=a+(b-a)*i/k,xb=a+(b-a)*(i+1)/k,ya=fn(xa),yb=fn(xb);v.push(X(xa),Y(0),0,X(xb),Y(0),0,X(xb),Y(yb),0,X(xa),Y(0),0,X(xb),Y(yb),0,X(xa),Y(ya),0)}geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.computeVertexNormals()}}},
  at(x,y){g.updateMatrixWorld(true);return g.localToWorld(K.V(X(x),Y(y),.05))}};
 return api}
/* energy bar chart standing at position o: bars [{name,color}] -> set(values) heights in scene units */
function bars(K,o,list,{w=.6,gap=.35,scale=1}={}){const T=K.T,items=list.map((b,i)=>{const m=new T.Mesh(new T.BoxGeometry(w,1,w),K.mat(b.color,{emissive:b.color,emissiveIntensity:.15}));m.position.set(o.x+i*(w+gap),o.y,o.z);K.scene.add(m);return m});
 const base=new T.Mesh(new T.BoxGeometry(list.length*(w+gap),.05,w+.3),K.mat(0x445)),bx=o.x+(list.length-1)*(w+gap)/2;base.position.set(bx,o.y-.03,o.z);K.scene.add(base);
 return{set(vals){items.forEach((m,i)=>{const h=Math.max(.001,vals[i]*scale);m.scale.y=h;m.position.y=o.y+h/2})},labels(vals,fmt=v=>v.toFixed(0)+' J'){return list.map((b,i)=>['bar'+i+b.name,K.V(items[i].position.x,o.y-.35,o.z+.4),b.name,b.css||'#fff'])},top(i){return K.V(items[i].position.x,o.y+items[i].scale.y+.3,o.z)}}}
window.PT_LK={C,H,ground,axes,graph,bars};
})();
