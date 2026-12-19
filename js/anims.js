/* Physicstos interactive animations. Each takes an element and builds itself inside it. */
(()=>{
const RMQ=matchMedia('(prefers-reduced-motion: reduce)');let RM=RMQ.matches||document.documentElement.classList.contains('calm');window.PT_CALM=v=>{RM=v||RMQ.matches};
const C={blue:'#2448d8',green:'#0f9d8a',hot:'#ff5a36',purple:'#7b2ff2'};
const ink=()=>getComputedStyle(document.body).color;
const f=(x,d=2)=>(Math.abs(x)<1e-9?0:x).toFixed(d);

function canvas(el,ratio,draw){
  const cv=document.createElement('canvas');el.prepend(cv);
  const ctx=cv.getContext('2d');let W=0,H=0;
  const fit=()=>{const dpr=devicePixelRatio||1;W=cv.clientWidth;H=Math.round(W*ratio);cv.style.height=H+'px';cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);if(W>=60)draw(ctx,W,H)};
  const ro=new ResizeObserver(fit);ro.observe(cv);
  return {redraw:()=>{if(W>=60)draw(ctx,W,H)},ctx};
}
function arrow(ctx,x1,y1,x2,y2,col,w=4){
  const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1),h=Math.min(14,L*.45);
  ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=w;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2-Math.cos(a)*h*.6,y2-Math.sin(a)*h*.6);ctx.stroke();
  if(L<2)return;ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-h*Math.cos(a-.42),y2-h*Math.sin(a-.42));ctx.lineTo(x2-h*Math.cos(a+.42),y2-h*Math.sin(a+.42));ctx.closePath();ctx.fill();
}
function label(ctx,t,x,y,col,size=15,align='left'){ctx.fillStyle=col;ctx.font=`700 ${size+1}px Inter,sans-serif`;ctx.textAlign=align;ctx.fillText(t,x,y)}
function grid(ctx,W,H,ox,oy,s){
  ctx.strokeStyle=ink();ctx.globalAlpha=.08;ctx.lineWidth=1;
  for(let x=ox%s;x<W;x+=s){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}
  for(let y=oy%s;y<H;y+=s){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
  ctx.globalAlpha=.45;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,oy);ctx.lineTo(W,oy);ctx.moveTo(ox,0);ctx.lineTo(ox,H);ctx.stroke();ctx.globalAlpha=1;
}
function slider(id,lab,min,max,step,val,unit=''){return `<label>${lab}: <b id="${id}v">${val}${unit}</b><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`}
let uid=0;
function wl2rgb(l){let r=0,g=0,b=0;if(l<380){return '#9b5de5'}if(l>750)return '#8b0000';if(l<440){r=-(l-440)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=-(l-510)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=-(l-645)/65}else r=1;return `rgb(${Math.round(r*230)},${Math.round(g*210)},${Math.round(b*255)})`}

const A={};

/* ---- Vector addition ---- */
A.vecadd=el=>{
  const k='va'+(++uid);
  el.innerHTML=`<div class="ctrls">${slider(k+'a','|A|',1,8,.5,5)}${slider(k+'ta','Angle of A',0,360,5,20,'°')}${slider(k+'b','|B|',1,8,.5,4)}${slider(k+'tb','Angle of B',0,360,5,110,'°')}</div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.62,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const s=Math.min(W,H*1.6)/22,ox=W/2,oy=H/2+s*1;grid(ctx,W,H,ox,oy,s);
    const a=+g('a').value,ta=+g('ta').value*Math.PI/180,b=+g('b').value,tb=+g('tb').value*Math.PI/180;
    const Ax=a*Math.cos(ta),Ay=a*Math.sin(ta),Bx=b*Math.cos(tb),By=b*Math.sin(tb),Rx=Ax+Bx,Ry=Ay+By;
    const P=(x,y)=>[ox+x*s,oy-y*s];
    ctx.setLineDash([6,6]);ctx.globalAlpha=.35;arrow(ctx,...P(0,0),...P(Bx,By),C.green,3);arrow(ctx,...P(Bx,By),...P(Rx,Ry),C.blue,3);ctx.setLineDash([]);ctx.globalAlpha=1;
    arrow(ctx,...P(0,0),...P(Ax,Ay),C.blue);arrow(ctx,...P(Ax,Ay),...P(Rx,Ry),C.green);arrow(ctx,...P(0,0),...P(Rx,Ry),C.hot,5);
    const m=(x,y)=>P(x,y);label(ctx,'A',...m(Ax/2,Ay/2).map((v,i)=>v+(i?-8:8)),C.blue,16);label(ctx,'B',...m(Ax+Bx/2,Ay+By/2).map((v,i)=>v+(i?-8:8)),C.green,16);label(ctx,'R = A + B',...m(Rx*.55,Ry*.55).map((v,i)=>v+(i?14:-10)),C.hot,15);
    const R=Math.hypot(Rx,Ry),th=(Math.atan2(Ry,Rx)*180/Math.PI+360)%360;
    g('r').innerHTML=`<span>Rₓ = Aₓ + Bₓ = <b>${f(Rx)}</b></span><span>Rᵧ = Aᵧ + Bᵧ = <b>${f(Ry)}</b></span><span>|R| = <b>${f(R)}</b></span><span>direction = <b>${f(th,1)}°</b></span><span>A + B (just adding sizes) = ${f(a+b,1)}</span>`;
  });
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.includes('t')?'°':'');cv.redraw()}));
};

/* ---- Components ---- */
A.components=el=>{
  const k='co'+(++uid);
  el.innerHTML=`<div class="ctrls">${slider(k+'a','Magnitude |A|',1,9,.5,6)}${slider(k+'t','Angle θ',0,360,1,35,'°')}</div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.6,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const s=Math.min(W,H*1.6)/22,ox=W/2,oy=H/2;grid(ctx,W,H,ox,oy,s);
    const a=+g('a').value,t=+g('t').value*Math.PI/180,Ax=a*Math.cos(t),Ay=a*Math.sin(t),P=(x,y)=>[ox+x*s,oy-y*s];
    ctx.setLineDash([5,5]);ctx.strokeStyle=ink();ctx.globalAlpha=.5;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(...P(Ax,0));ctx.lineTo(...P(Ax,Ay));ctx.moveTo(...P(0,Ay));ctx.lineTo(...P(Ax,Ay));ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
    arrow(ctx,...P(0,0),...P(Ax,0),C.blue,5);arrow(ctx,...P(0,0),...P(0,Ay),C.green,5);arrow(ctx,...P(0,0),...P(Ax,Ay),C.hot,5);
    ctx.strokeStyle=ink();ctx.lineWidth=2;ctx.beginPath();ctx.arc(ox,oy,s*1.3,0,-t,t>0);ctx.stroke();
    label(ctx,'θ',ox+s*1.6*Math.cos(t/2),oy-s*1.6*Math.sin(t/2)+5,ink(),15);
    label(ctx,'Aₓ = A cos θ',...P(Ax/2,0).map((v,i)=>v+(i?(Ay>=0?20:-10):0)),C.blue,14,'center');
    label(ctx,'Aᵧ = A sin θ',...P(0,Ay/2).map((v,i)=>v+(i?0:(Ax>=0?-10:10))),C.green,14,Ax>=0?'right':'left');
    label(ctx,'A',...P(Ax*1.06,Ay*1.06).map((v,i)=>v+(i?-6:6)),C.hot,17);
    g('r').innerHTML=`<span>Aₓ = ${a} cos ${g('t').value}° = <b>${f(Ax)}</b></span><span>Aᵧ = ${a} sin ${g('t').value}° = <b>${f(Ay)}</b></span><span>Check: √(Aₓ² + Aᵧ²) = <b>${f(Math.hypot(Ax,Ay))}</b></span>`;
  });
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.endsWith('t')?'°':'');cv.redraw()}));
};

/* ---- Unit converter ---- */
A.convert=el=>{
  const U={Length:{m:1,km:1000,cm:.01,mm:.001,in:.0254,ft:.3048,mi:1609.344},
    Speed:{'m/s':1,'km/h':1/3.6,'mi/h':.44704,'ft/s':.3048},
    Time:{s:1,min:60,h:3600,day:86400,year:3.156e7},
    Mass:{kg:1,g:.001,mg:1e-6,'tonne':1000,'lb (mass)':.45359237}};
  const k='cv'+(++uid);
  el.innerHTML=`<b style="font-family:Sora">Unit converter</b><div class="ctrls">
  <label>Quantity<select id="${k}q">${Object.keys(U).map(x=>`<option>${x}</option>`).join('')}</select></label>
  <label>Value<input type="number" id="${k}v" value="100"></label>
  <label>From<select id="${k}f"></select></label><label>To<select id="${k}t"></select></label></div>
  <div class="read" id="${k}r" style="font-size:18px"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const opts=()=>{const u=Object.keys(U[g('q').value]);g('f').innerHTML=u.map(x=>`<option>${x}</option>`).join('');g('t').innerHTML=u.map(x=>`<option>${x}</option>`).join('');g('f').selectedIndex=g('q').value==='Speed'?1:1;g('t').selectedIndex=0;};
  const run=()=>{const q=U[g('q').value],v=parseFloat(g('v').value),from=g('f').value,to=g('t').value;
    if(isNaN(v)){g('r').innerHTML='<span>Type a number</span>';return}
    const out=v*q[from]/q[to],fac=q[from]/q[to],fmt=x=>Math.abs(x)>=1e5||(Math.abs(x)<1e-3&&x!==0)?x.toExponential(3):(+x.toPrecision(5)).toString();
    g('r').innerHTML=`<span>${v} ${from} = <b>${fmt(out)} ${to}</b></span><span style="font-size:14px">multiply by (${fmt(fac)} ${to} / 1 ${from}) = 1</span>`};
  g('q').addEventListener('change',()=>{opts();run()});['v','f','t'].forEach(i=>g(i).addEventListener('input',run));
  opts();run();
};

/* ---- Tangent: from average to instantaneous velocity ---- */
A.tangent=el=>{
  const k='tg'+(++uid);
  el.innerHTML=`<div class="ctrls">${slider(k+'t','Time t',0.5,3,0.1,1.5,' s')}${slider(k+'d','Time gap Δt',0.02,2,0.02,1.5,' s')}</div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.6,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const pl=44,pb=34,pw=W-pl-16,ph=H-pb-14,tx=t=>pl+t/4*pw,xy=x=>H-pb-x/16*ph;
    ctx.strokeStyle=ink();ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(pl,10);ctx.lineTo(pl,H-pb);ctx.lineTo(W-10,H-pb);ctx.stroke();
    label(ctx,'t (s)',W-14,H-pb+26,ink(),13,'right');label(ctx,'x (m)',pl+6,22,ink(),13);
    for(let i=1;i<=4;i++)label(ctx,i,tx(i),H-pb+18,ink(),12,'center');for(let i=4;i<=16;i+=4)label(ctx,i,pl-8,xy(i)+4,ink(),12,'right');
    ctx.strokeStyle=C.blue;ctx.lineWidth=4;ctx.beginPath();for(let t=0;t<=4.001;t+=.05){const p=[tx(t),xy(t*t)];t?ctx.lineTo(...p):ctx.moveTo(...p)}ctx.stroke();
    const t0=+g('t').value,d=+g('d').value,t1=t0+d,m=(t1*t1-t0*t0)/d,v=2*t0;
    const line=(slope,col,dash)=>{ctx.save();ctx.beginPath();ctx.rect(pl,10,pw,ph);ctx.clip();ctx.setLineDash(dash);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(tx(0),xy(t0*t0-slope*t0));ctx.lineTo(tx(4),xy(t0*t0+slope*(4-t0)));ctx.stroke();ctx.restore()};
    line(v,C.hot,[7,6]);line(m,C.purple,[]);
    [[t0,C.hot],[t1,C.purple]].forEach(([t,c])=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(tx(t),xy(t*t),6,0,7);ctx.fill()});
    label(ctx,'x = t²',tx(3.3),xy(10.9),C.blue,14);
    g('r').innerHTML=`<span style="border-left:4px solid ${C.purple}">average velocity (purple) = Δx/Δt = <b>${f(m)} m/s</b></span><span style="border-left:4px solid ${C.hot}">instantaneous velocity (tangent) = 2t = <b>${f(v)} m/s</b></span><span>Make Δt small and watch them meet.</span>`;
  });
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+' s';cv.redraw()}));
};

/* ---- Constant-acceleration motion simulator ---- */
A.motion=el=>{
  const k='mo'+(++uid),T=6;let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'v','Starting velocity v₀',-10,20,1,4,' m/s')}${slider(k+'a','Acceleration a',-5,5,.5,2,' m/s²')}<button class="btn" id="${k}p" type="button">Play</button><button class="btn g" id="${k}r0" type="button">Reset</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const st=()=>{const v0=+g('v').value,a=+g('a').value;return{v0,a,x:tt=>v0*tt+.5*a*tt*tt,v:tt=>v0+a*tt}};
  const cv=canvas(el,.6,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const S=st();let xs=[];for(let i=0;i<=60;i++)xs.push(S.x(i/10));let mn=Math.min(0,...xs),mx=Math.max(1,...xs);const pad=(mx-mn)*.08;mn-=pad;mx+=pad;
    const tw=W-40,X=x=>20+(x-mn)/(mx-mn)*tw;
    // track
    ctx.fillStyle=ink();ctx.globalAlpha=.12;ctx.fillRect(10,40,W-20,8);ctx.globalAlpha=1;
    ctx.strokeStyle=ink();ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(X(0),30);ctx.lineTo(X(0),58);ctx.stroke();ctx.globalAlpha=1;label(ctx,'x = 0',X(0),74,ink(),12,'center');
    const cx=X(S.x(t));ctx.fillStyle=C.blue;ctx.beginPath();ctx.roundRect?ctx.roundRect(cx-18,18,36,22,6):ctx.rect(cx-18,18,36,22);ctx.fill();ctx.fillStyle=ink();[cx-10,cx+10].forEach(w=>{ctx.beginPath();ctx.arc(w,42,5,0,7);ctx.fill()});
    const vv=S.v(t);if(Math.abs(vv)>.2)arrow(ctx,cx,10,cx+Math.sign(vv)*Math.min(60,Math.abs(vv)*4),10,C.hot,3);
    // graphs
    const gy=96,gh=H-gy-30,gw=(W-60)/2;
    const plot=(x0,title,fn,lo,hi,col)=>{const Y=y=>gy+gh-(y-lo)/(hi-lo)*gh,Tx=tt=>x0+tt/T*gw;
      ctx.strokeStyle=ink();ctx.globalAlpha=.5;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x0,gy);ctx.lineTo(x0,gy+gh);ctx.lineTo(x0+gw,gy+gh);ctx.stroke();
      if(lo<0&&hi>0){ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(x0,Y(0));ctx.lineTo(x0+gw,Y(0));ctx.stroke();ctx.setLineDash([])}ctx.globalAlpha=1;
      ctx.strokeStyle=col;ctx.lineWidth=3;ctx.globalAlpha=.25;ctx.beginPath();for(let i=0;i<=60;i++){const tt=i/10;i?ctx.lineTo(Tx(tt),Y(fn(tt))):ctx.moveTo(Tx(tt),Y(fn(tt)))}ctx.stroke();ctx.globalAlpha=1;
      ctx.beginPath();for(let i=0;i<=Math.round(t*10);i++){const tt=Math.min(i/10,t);i?ctx.lineTo(Tx(tt),Y(fn(tt))):ctx.moveTo(Tx(tt),Y(fn(tt)))}ctx.lineTo(Tx(t),Y(fn(t)));ctx.stroke();
      ctx.fillStyle=col;ctx.beginPath();ctx.arc(Tx(t),Y(fn(t)),6,0,7);ctx.fill();
      label(ctx,title,x0+4,gy-8,col,13);label(ctx,'t →',x0+gw,gy+gh+18,ink(),12,'right')};
    let vs=[S.v(0),S.v(T)],vl=Math.min(0,...vs),vh=Math.max(1,...vs);const vp=(vh-vl)*.1;
    plot(30,'position x (m)',S.x,mn,mx,C.blue);plot(50+gw,'velocity v (m/s)',S.v,vl-vp,vh+vp,C.green);
    g('r').innerHTML=`<span>t = <b>${f(t,1)} s</b></span><span>x = v₀t + ½at² = <b>${f(S.x(t),1)} m</b></span><span>v = v₀ + at = <b>${f(vv,1)} m/s</b></span><span>${Math.abs(vv)<.05?'momentarily at rest':(vv*S.a>0?'speeding up':(S.a===0?'constant velocity':'slowing down'))}</span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t=Math.min(T,t+(ts-last)/1000);last=ts;cv.redraw();if(t>=T){run=false;g('p').textContent='Play';return}requestAnimationFrame(loop)};
  g('p').addEventListener('click',()=>{if(RM){t=T;cv.redraw();return}if(run){run=false;g('p').textContent='Play';return}if(t>=T)t=0;run=true;last=0;g('p').textContent='Pause';requestAnimationFrame(loop)});
  g('r0').addEventListener('click',()=>{run=false;t=0;g('p').textContent='Play';cv.redraw()});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.endsWith('a')?' m/s²':' m/s');cv.redraw()}));
};

/* ---- Free fall ---- */
A.freefall=el=>{
  const k='ff'+(++uid),G=9.8;let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'h','Starting height',0,60,5,20,' m')}${slider(k+'v','Throw speed upward',0,25,1,10,' m/s')}<button class="btn" id="${k}p" type="button">Throw</button><button class="btn g" id="${k}r0" type="button">Reset</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const st=()=>{const h=+g('h').value,v0=+g('v').value,top=h+v0*v0/(2*G),tl=(v0+Math.sqrt(v0*v0+2*G*h))/G;return{h,v0,top,tl,y:tt=>Math.max(0,h+v0*tt-.5*G*tt*tt),v:tt=>v0-G*tt}};
  const cv=canvas(el,.7,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const S=st(),gy=H-30,Yt=Math.max(S.top*1.1,5),Y=y=>gy-y/Yt*(gy-24),bx=W*.38;
    ctx.fillStyle=C.green;ctx.globalAlpha=.25;ctx.fillRect(0,gy,W,30);ctx.globalAlpha=1;
    ctx.fillStyle=ink();ctx.globalAlpha=.15;ctx.fillRect(bx-70,Y(S.h),50,gy-Y(S.h));ctx.globalAlpha=1;label(ctx,`${S.h} m`,bx-45,Y(S.h)-6,ink(),12,'center');
    ctx.strokeStyle=ink();ctx.globalAlpha=.3;ctx.setLineDash([4,6]);ctx.beginPath();ctx.moveTo(bx-20,Y(S.top));ctx.lineTo(W-20,Y(S.top));ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
    label(ctx,`highest point ${f(S.top,1)} m`,W-24,Y(S.top)-6,ink(),12,'right');
    for(let s=0;s<=t;s+=.25){ctx.fillStyle=C.blue;ctx.globalAlpha=.22;ctx.beginPath();ctx.arc(bx+18+s*6,Y(S.y(s)),9,0,7);ctx.fill()}ctx.globalAlpha=1;
    const y=S.y(t),v=t>=S.tl?-Math.sqrt(S.v0*S.v0+2*G*S.h):S.v(t),px=bx+18+t*6;
    ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(px,Y(y),11,0,7);ctx.fill();
    if(Math.abs(v)>.3)arrow(ctx,px+24,Y(y),px+24,Y(y)-Math.sign(v)*Math.min(70,Math.abs(v)*3),C.green,3);
    arrow(ctx,px-26,Y(y)-20,px-26,Y(y)+20,C.purple,3);label(ctx,'g',px-40,Y(y)+5,C.purple,14,'right');
    g('r').innerHTML=`<span>t = <b>${f(Math.min(t,S.tl),2)} s</b></span><span>height y = <b>${f(y,1)} m</b></span><span>velocity v = <b>${f(v,1)} m/s</b></span><span>lands after ${f(S.tl,2)} s</span><span>faded dots: every 0.25 s</span>`;
  });
  const loop=ts=>{if(!run)return;const S=st();if(last)t=Math.min(S.tl,t+(ts-last)/1000);last=ts;cv.redraw();if(t>=S.tl){run=false;g('p').textContent='Throw';return}requestAnimationFrame(loop)};
  g('p').addEventListener('click',()=>{const S=st();if(RM){t=S.tl;cv.redraw();return}if(run)return;t=0;run=true;last=0;g('p').textContent='Flying…';requestAnimationFrame(loop)});
  g('r0').addEventListener('click',()=>{run=false;t=0;g('p').textContent='Throw';cv.redraw()});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.endsWith('h')?' m':' m/s');run=false;t=0;g('p').textContent='Throw';cv.redraw()}));
};

/* ---- Projectile ---- */
A.projectile=el=>{
  const k='pj'+(++uid),G=9.8;let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'v','Launch speed v₀',5,30,1,20,' m/s')}${slider(k+'a','Launch angle α₀',5,85,1,45,'°')}<button class="btn" id="${k}p" type="button">Launch</button><button class="btn g" id="${k}r0" type="button">Reset</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const st=()=>{const v=+g('v').value,a=+g('a').value*Math.PI/180,vx=v*Math.cos(a),vy=v*Math.sin(a),T=2*vy/G;return{vx,vy,T,R:vx*T,H:vy*vy/(2*G),x:tt=>vx*tt,y:tt=>Math.max(0,vy*tt-.5*G*tt*tt)}};
  const cv=canvas(el,.55,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const S=st(),gy=H-28,sx=(W-60)/Math.max(S.R*1.1,20),sy=(gy-30)/Math.max(S.H*1.2,8),s=Math.min(sx,sy),X=x=>24+x*s,Y=y=>gy-y*s;
    ctx.fillStyle=C.green;ctx.globalAlpha=.22;ctx.fillRect(0,gy,W,28);ctx.globalAlpha=1;
    ctx.strokeStyle=ink();ctx.globalAlpha=.25;ctx.setLineDash([5,6]);ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=60;i++){const tt=S.T*i/60;i?ctx.lineTo(X(S.x(tt)),Y(S.y(tt))):ctx.moveTo(X(0),Y(0))}ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
    ctx.strokeStyle=C.blue;ctx.lineWidth=3.5;ctx.beginPath();for(let i=0;i<=60;i++){const tt=Math.min(t,S.T*i/60);i?ctx.lineTo(X(S.x(tt)),Y(S.y(tt))):ctx.moveTo(X(0),Y(0))}ctx.stroke();
    const bx=X(S.x(t)),by=Y(S.y(t)),vy=t>=S.T?-S.vy:S.vy-G*t;
    arrow(ctx,bx,by,bx+S.vx*2.2,by,C.green,3);if(Math.abs(vy)>.3)arrow(ctx,bx,by,bx,by-vy*2.2,C.purple,3);
    ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(bx,by,9,0,7);ctx.fill();
    label(ctx,'vₓ',bx+S.vx*2.2+6,by+5,C.green,14);if(Math.abs(vy)>2)label(ctx,'vᵧ',bx+6,by-vy*2.2,C.purple,14);
    label(ctx,`range ${f(S.R,1)} m`,X(S.R),gy+20,ink(),13,'center');
    g('r').innerHTML=`<span>t = <b>${f(Math.min(t,S.T),2)} s</b></span><span>x = <b>${f(S.x(t),1)} m</b></span><span>y = <b>${f(S.y(t),1)} m</b></span><span>vₓ = <b>${f(S.vx,1)} m/s</b> (constant)</span><span>vᵧ = <b>${f(vy,1)} m/s</b></span><span>max height ${f(S.H,1)} m</span><span>flight time ${f(S.T,2)} s</span>`;
  });
  const loop=ts=>{if(!run)return;const S=st();if(last)t=Math.min(S.T,t+(ts-last)/1000);last=ts;cv.redraw();if(t>=S.T){run=false;g('p').textContent='Launch';return}requestAnimationFrame(loop)};
  g('p').addEventListener('click',()=>{const S=st();if(RM){t=S.T;cv.redraw();return}if(run)return;t=0;run=true;last=0;g('p').textContent='Flying…';requestAnimationFrame(loop)});
  g('r0').addEventListener('click',()=>{run=false;t=0;g('p').textContent='Launch';cv.redraw()});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.endsWith('a')?'°':' m/s');run=false;t=0;g('p').textContent='Launch';cv.redraw()}));
};

/* ---- Uniform circular motion ---- */
A.circular=el=>{
  const k='cm'+(++uid);let th=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'r','Radius R',1,5,.5,3,' m')}${slider(k+'v','Speed v',1,10,.5,4,' m/s')}<button class="btn" id="${k}p" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.58,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const R=+g('r').value,v=+g('v').value,a=v*v/R,cx=W*.38,cy=H/2,s=(H/2-24)/5,r=R*s;
    ctx.strokeStyle=ink();ctx.globalAlpha=.35;ctx.lineWidth=2;ctx.setLineDash([5,6]);ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
    ctx.fillStyle=ink();ctx.beginPath();ctx.arc(cx,cy,4,0,7);ctx.fill();
    const px=cx+r*Math.cos(th),py=cy-r*Math.sin(th);
    ctx.strokeStyle=ink();ctx.globalAlpha=.3;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(px,py);ctx.stroke();ctx.globalAlpha=1;
    const vl=8+v*7,al=Math.min(r-6,8+a*2.2);
    arrow(ctx,px,py,px-vl*Math.sin(th),py-vl*Math.cos(th),C.green,4);arrow(ctx,px,py,px-al*Math.cos(th),py+al*Math.sin(th),C.hot,4);
    ctx.fillStyle=C.blue;ctx.beginPath();ctx.arc(px,py,10,0,7);ctx.fill();
    label(ctx,'v (tangent)',W*.72,H*.3,C.green,15);label(ctx,'a (to centre)',W*.72,H*.3+24,C.hot,15);
    g('r').innerHTML=`<span>a = v²/R = <b>${f(a,2)} m/s²</b></span><span>period T = 2πR/v = <b>${f(2*Math.PI*R/v,2)} s</b></span><span>speed stays <b>${v} m/s</b>, direction keeps changing</span>`;
  });
  const loop=ts=>{if(!run)return;if(last)th+=(+g('v').value/+g('r').value)*(ts-last)/1000;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('p').addEventListener('click',()=>{if(RM){th+=1;cv.redraw();return}run=!run;g('p').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.endsWith('r')?' m':' m/s');cv.redraw()}));
};

/* ---- Newton's second law: push a box ---- */
A.newton2=el=>{
  const k='n2'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'f','Push force F',0,40,1,20,' N')}${slider(k+'m','Mass m',1,20,1,5,' kg')}<button class="btn" id="${k}p" type="button">Push</button><button class="btn g" id="${k}r0" type="button">Reset</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.38,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const F=+g('f').value,m=+g('m').value,a=F/m,x=.5*a*t*t,v=a*t,gy=H-30,scale=(W-140)/40,bw=34+m*2.4,bx=40+Math.min(x,40)*scale;
    ctx.fillStyle=ink();ctx.globalAlpha=.15;ctx.fillRect(0,gy,W,4);ctx.globalAlpha=1;
    ctx.fillStyle=C.blue;ctx.fillRect(bx,gy-bw,bw,bw);label(ctx,m+' kg',bx+bw/2,gy-bw/2+5,'#fff',13,'center');
    if(F>0)arrow(ctx,bx-12-F*2.2,gy-bw/2,bx-4,gy-bw/2,C.hot,5);label(ctx,'F = '+F+' N',bx-14,gy-bw-10,C.hot,14,'right');
    if(v>.05)arrow(ctx,bx+bw/2,gy-bw-12,bx+bw/2+Math.min(80,v*4),gy-bw-12,C.green,3);
    g('r').innerHTML=`<span>a = F/m = <b>${f(a,2)} m/s²</b></span><span>t = <b>${f(t,1)} s</b></span><span>v = <b>${f(v,1)} m/s</b></span><span>distance = <b>${f(x,1)} m</b></span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000;last=ts;const a=+g('f').value/+g('m').value;if(.5*a*t*t>=40||t>8){run=false;g('p').textContent='Push'}cv.redraw();run&&requestAnimationFrame(loop)};
  g('p').addEventListener('click',()=>{if(RM){t=3;cv.redraw();return}if(run)return;t=0;run=true;last=0;g('p').textContent='Moving…';requestAnimationFrame(loop)});
  g('r0').addEventListener('click',()=>{run=false;t=0;g('p').textContent='Push';cv.redraw()});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.endsWith('f')?' N':' kg');run=false;t=0;g('p').textContent='Push';cv.redraw()}));
};

/* ---- Block on an incline with friction ---- */
A.incline=el=>{
  const k='ic'+(++uid),G=9.8;
  el.innerHTML=`<div class="ctrls">${slider(k+'t','Ramp angle θ',0,60,1,25,'°')}${slider(k+'s','Static friction μₛ',0,1,.05,.5,'')}${slider(k+'k','Kinetic friction μₖ',0,1,.05,.3,'')}${slider(k+'m','Mass m',1,10,1,4,' kg')}</div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.55,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const th=+g('t').value*Math.PI/180,ms=+g('s').value,mk=Math.min(+g('k').value,ms),m=+g('m').value;
    const w=m*G,par=w*Math.sin(th),N=w*Math.cos(th),fmax=ms*N,slides=par>fmax+1e-9,fr=slides?mk*N:par,a=slides?(par-fr)/m:0;
    const x0=40,y0=H-30,L=W-120,x1=x0+L*Math.cos(th),y1=y0-L*Math.sin(th);
    ctx.fillStyle=ink();ctx.globalAlpha=.12;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+L*Math.cos(th),y0);ctx.lineTo(x1,y1);ctx.closePath();ctx.fill();ctx.globalAlpha=1;
    ctx.strokeStyle=ink();ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
    const bs=46,cx=x0+.6*L*Math.cos(th),cy=y0-.6*L*Math.sin(th);
    ctx.save();ctx.translate(cx,cy);ctx.rotate(-th);ctx.fillStyle=C.blue;ctx.fillRect(-bs/2,-bs,bs,bs);ctx.restore();
    const ox=cx-bs/2*Math.sin(th),oy=cy-bs/2*Math.cos(th),sc=Math.max(1.4,W/320)*(4/m);
    arrow(ctx,ox,oy,ox,oy+w*sc,C.purple,3.5);label(ctx,'mg',ox+6,oy+w*sc,C.purple,14);
    arrow(ctx,ox,oy,ox-N*sc*Math.sin(th),oy-N*sc*Math.cos(th),C.green,3.5);label(ctx,'n',ox-N*sc*Math.sin(th)-14,oy-N*sc*Math.cos(th),C.green,14);
    if(fr>.01){arrow(ctx,ox,oy,ox+fr*sc*Math.cos(th),oy-fr*sc*Math.sin(th),C.hot,3.5);label(ctx,'f',ox+fr*sc*Math.cos(th)+6,oy-fr*sc*Math.sin(th),C.hot,14)}
    g('r').innerHTML=`<span>weight mg = <b>${f(w,1)} N</b></span><span>pull down the slope mg sin θ = <b>${f(par,1)} N</b></span><span>normal force n = mg cos θ = <b>${f(N,1)} N</b></span><span>max static friction μₛn = <b>${f(fmax,1)} N</b></span><span style="background:${slides?'#ff5a3622':'#12a15022'}">${slides?`<b>slides</b>, a = ${f(a,2)} m/s²`:`<b>stays at rest</b>, friction = ${f(fr,1)} N`}</span><span>it starts to slide when tan θ > μₛ, at ${f(Math.atan(ms)*180/Math.PI,1)}°</span>`;
  });
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{const u=i.id.endsWith('t')?'°':(i.id.endsWith('m')?' kg':'');g(i.id.slice(k.length)+'v').textContent=i.value+u;cv.redraw()}));
};

/* ---- Energy on a track (KE, PE, heat bars) ---- */
A.energy=el=>{
  const k='en'+(++uid),G=9.8,M=1,cy=.2;let x,dir,E,heat,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'h','Release height',1,5,.5,4,' m')}${slider(k+'f','Friction',0,.5,.05,0,'')}<button class="btn" id="${k}p" type="button">Release</button><button class="btn g" id="${k}r0" type="button">Reset</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const yv=x=>cy*x*x,reset=()=>{const h=+g('h').value;x=-Math.sqrt(h/cy);dir=1;E=M*G*h;heat=0};reset();
  const cv=canvas(el,.55,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const gw=W*.66,s=Math.min(gw/11,(H-40)/5.6),X=v=>18+gw/2+v*s,Y=v=>H-24-v*s;
    ctx.strokeStyle=ink();ctx.lineWidth=4;ctx.beginPath();for(let v=-5;v<=5.001;v+=.1){v>-5?ctx.lineTo(X(v),Y(yv(v))):ctx.moveTo(X(v),Y(yv(v)))}ctx.stroke();
    const h0=+g('h').value;ctx.setLineDash([5,6]);ctx.globalAlpha=.35;ctx.beginPath();ctx.moveTo(X(-5),Y(h0));ctx.lineTo(X(5),Y(h0));ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
    ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(X(x),Y(yv(x))-10,10,0,7);ctx.fill();
    const U=M*G*yv(x),K=Math.max(0,E-U),T=M*G*h0,bx=gw+40,bw=(W-bx-20)/4-8,bh=H-60;
    [['KE',K,C.green],['PE',U,C.blue],['Heat',heat,C.hot],['Total',K+U+heat,C.purple]].forEach(([n,v,c],i)=>{const xx=bx+i*(bw+8),hh=bh*v/T;ctx.fillStyle=c;ctx.fillRect(xx,H-30-hh,bw,hh);label(ctx,n,xx+bw/2,H-12,ink(),12,'center')});
    g('r').innerHTML=`<span>kinetic K = <b>${f(K,1)} J</b></span><span>potential U = <b>${f(U,1)} J</b></span><span>heat from friction = <b>${f(heat,1)} J</b></span><span>total = <b>${f(K+U+heat,1)} J</b> (always ${f(T,1)} J)</span><span>speed = <b>${f(Math.sqrt(2*K/M),2)} m/s</b></span><span style="font-size:13px">mass 1 kg</span>`;
  });
  const step=dt=>{const mu=+g('f').value;for(let i=0;i<20;i++){const h=dt/20,y=yv(x),Kk=E-M*G*y;if(Kk<=1e-4){dir=-Math.sign(x)||dir;E=M*G*y+1e-4}const v=Math.sqrt(2*Math.max(Kk,1e-4)/M),slope=2*cy*x,ds=v*h;x+=dir*ds/Math.sqrt(1+slope*slope);const loss=Math.min(E-M*G*yv(x),mu*M*G*ds/Math.sqrt(1+slope*slope));if(loss>0){E-=loss;heat+=loss}if(Math.abs(x)>5){x=Math.sign(x)*5;dir=-dir}}};
  const loop=ts=>{if(!run)return;if(last)step(Math.min(.05,(ts-last)/1000));last=ts;cv.redraw();if(E-M*G*yv(x)<.01&&Math.abs(x)<.05){run=false;g('p').textContent='Release';return}requestAnimationFrame(loop)};
  g('p').addEventListener('click',()=>{if(run){run=false;g('p').textContent='Release';return}if(RM){step(.8);cv.redraw();return}run=true;last=0;g('p').textContent='Pause';requestAnimationFrame(loop)});
  g('r0').addEventListener('click',()=>{run=false;reset();g('p').textContent='Release';cv.redraw()});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.endsWith('h')?' m':'');if(i.id.endsWith('h')){run=false;reset();g('p').textContent='Release'}cv.redraw()}));
};

/* ---- 1D collision ---- */
A.collision=el=>{
  const k='cl'+(++uid);let t=0,run=false,last=0,res=null;
  el.innerHTML=`<div class="ctrls">${slider(k+'a','Mass of A',1,5,.5,2,' kg')}${slider(k+'b','Mass of B',1,5,.5,2,' kg')}${slider(k+'v','Speed of A',1,6,.5,4,' m/s')}<label>Type<select id="${k}e"><option value="1">elastic (bounce)</option><option value="0">sticky (completely inelastic)</option><option value="0.5">in between</option></select></label><button class="btn" id="${k}p" type="button">Collide</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const calc=()=>{const ma=+g('a').value,mb=+g('b').value,u=+g('v').value,e=+g('e').value,vc=ma*u/(ma+mb);return{ma,mb,u,e,va:vc-e*mb*u/(ma+mb),vb:vc+e*ma*u/(ma+mb)}};
  const cv=canvas(el,.32,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const S=calc(),sc=(W-40)/16,ra=10+S.ma*4,rb=10+S.mb*4,gy=H-20,tc=4/S.u;
    let xa,xb;if(t<tc){xa=1+S.u*t;xb=5+0}else{xa=5+S.va*(t-tc);xb=5+S.vb*(t-tc)}
    const XA=20+xa*sc-ra,XB=20+xb*sc+rb;
    ctx.fillStyle=ink();ctx.globalAlpha=.12;ctx.fillRect(0,gy,W,3);ctx.globalAlpha=1;
    ctx.fillStyle=C.blue;ctx.beginPath();ctx.arc(XA,gy-ra,ra,0,7);ctx.fill();ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(XB,gy-rb,rb,0,7);ctx.fill();
    label(ctx,'A',XA,gy-ra+5,'#fff',14,'center');label(ctx,'B',XB,gy-rb+5,'#fff',14,'center');
    const pb=S.ma*S.u,pa=S.ma*S.va+S.mb*S.vb,kb=.5*S.ma*S.u*S.u,ka=.5*S.ma*S.va*S.va+.5*S.mb*S.vb*S.vb;
    g('r').innerHTML=`<span>after: v_A = <b>${f(S.va,2)} m/s</b>, v_B = <b>${f(S.vb,2)} m/s</b></span><span>momentum before <b>${f(pb,2)}</b> → after <b>${f(pa,2)}</b> kg·m/s (conserved)</span><span>kinetic energy before <b>${f(kb,2)} J</b> → after <b>${f(ka,2)} J</b>${ka<kb-1e-6?` (lost ${f(kb-ka,2)} J)`:' (conserved)'}</span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000;last=ts;cv.redraw();if(t>4/calc().u+2.5){run=false;g('p').textContent='Collide';return}requestAnimationFrame(loop)};
  g('p').addEventListener('click',()=>{if(RM){t=4/calc().u+1.5;cv.redraw();return}if(run)return;t=0;run=true;last=0;g('p').textContent='Moving…';requestAnimationFrame(loop)});
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');v&&(v.textContent=i.value+(i.id.endsWith('v')?' m/s':' kg'));run=false;t=0;g('p').textContent='Collide';cv.redraw()}));
};

/* ---- Spinning skater (angular momentum) ---- */
A.skater=el=>{
  const k='sk'+(++uid),L=12;let th=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'r','Arm reach',0.2,0.9,0.05,0.9,' m')}<button class="btn" id="${k}p" type="button">Spin</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const I=()=>{const r=+g('r').value;return 1.2+2*3*r*r};
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const r=+g('r').value,cx=W*.35,cy=H/2,s=(H/2-20)/1;
    ctx.save();ctx.translate(cx,cy);ctx.rotate(th);
    ctx.strokeStyle=C.blue;ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-r*s,0);ctx.lineTo(r*s,0);ctx.stroke();
    ctx.fillStyle=C.hot;[-1,1].forEach(d=>{ctx.beginPath();ctx.arc(d*r*s,0,11,0,7);ctx.fill()});
    ctx.fillStyle=C.blue;ctx.beginPath();ctx.arc(0,0,26,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,-12,7,0,7);ctx.fill();ctx.restore();
    const i=I(),w=L/i;
    label(ctx,'top view',cx,H-8,ink(),12,'center');
    g('r').innerHTML=`<span>moment of inertia I = <b>${f(i,2)} kg·m²</b></span><span>spin rate ω = L/I = <b>${f(w,2)} rad/s</b></span><span>angular momentum L = Iω = <b>${f(L,1)}</b> (constant)</span><span>kinetic energy ½Iω² = <b>${f(.5*i*w*w,1)} J</b></span><span>pull the arms in and watch her speed up</span>`;
  });
  const loop=ts=>{if(!run)return;if(last)th+=(L/I())*(ts-last)/1000;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('p').addEventListener('click',()=>{if(RM){th+=.5;cv.redraw();return}run=!run;g('p').textContent=run?'Stop':'Spin';if(run){last=0;requestAnimationFrame(loop)}});
  g('r').addEventListener('input',()=>{g('rv').textContent=g('r').value+' m';cv.redraw()});
};

/* ---- Buoyancy tank ---- */
A.buoyancy=el=>{
  const k='by'+(++uid);
  el.innerHTML=`<div class="ctrls">${slider(k+'d','Object density',100,3000,50,600,' kg/m³')}<label>Fluid<select id="${k}f"><option value="1000">fresh water (1000)</option><option value="1030">seawater (1030)</option><option value="800">oil (800)</option><option value="13600">mercury (13 600)</option></select></label></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const d=+g('d').value,rf=+g('f').value,V=.001,tw=W*.6,tx=(W-tw)/2,ty=40,th=H-60,surf=ty+th*.3,bs=Math.min(80,th*.35);
    ctx.fillStyle=rf>5000?'#9aa3b5':(rf<900?'#e8b84a':'#2448d8');ctx.globalAlpha=.25;ctx.fillRect(tx,surf,tw,ty+th-surf);ctx.globalAlpha=1;
    ctx.strokeStyle=ink();ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(tx,ty+th);ctx.lineTo(tx+tw,ty+th);ctx.lineTo(tx+tw,ty);ctx.stroke();
    const floats=d<rf,frac=floats?d/rf:1,top=floats?surf-bs*(1-frac):ty+th-bs-2,bx=W/2-bs/2;
    ctx.fillStyle=C.hot;ctx.fillRect(bx,top,bs,bs);
    if(floats){ctx.fillStyle='#fff';ctx.globalAlpha=.25;ctx.fillRect(bx,surf,bs,bs*frac);ctx.globalAlpha=1}
    const wt=d*V*9.8,B=rf*V*frac*9.8;
    const sc=Math.min(9,110/Math.max(wt,B)),lw=wt*sc,lb=Math.min(B*sc,top-8);arrow(ctx,bx+bs+26,top+bs/2,bx+bs+26,top+bs/2+lw,C.purple,4);label(ctx,'weight',bx+bs+34,top+bs/2+lw,C.purple,13);
    arrow(ctx,bx-26,top+bs/2,bx-26,top+bs/2-lb,C.green,4);label(ctx,'buoyant force',bx-34,top+bs/2-lb+12,C.green,13,'right');
    g('r').innerHTML=`<span>weight = <b>${f(wt,1)} N</b></span><span>buoyant force = <b>${f(B,1)} N</b></span><span>${floats?`<b>floats</b> with ${f(frac*100,0)}% under the surface`:`<b>sinks</b>: weight is more than the most buoyant force (${f(rf*V*9.8,1)} N)`}</span><span style="font-size:13px">block volume 1 litre</span>`;
  });
  g('d').addEventListener('input',()=>{g('dv').textContent=g('d').value+' kg/m³';cv.redraw()});g('f').addEventListener('input',()=>cv.redraw());
};

/* ---- Newton's cannon (orbits) ---- */
A.orbit=el=>{
  const k='ob'+(++uid);let st=null,run=false,last=0,trail=[];
  el.innerHTML=`<div class="ctrls">${slider(k+'v','Launch speed (× circular speed)',0.5,1.6,0.05,1,'')}<button class="btn" id="${k}p" type="button">Fire</button><button class="btn g" id="${k}r0" type="button">Reset</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const reset=()=>{const f0=+g('v').value,r0=1.15;st={x:0,y:r0,vx:f0*Math.sqrt(1/r0),vy:0,t:0,done:''};trail=[]};reset();
  const cv=canvas(el,.62,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const cx=W/2,cy=H*.55,s=Math.min(W,H)/6.2;
    ctx.fillStyle=C.green;ctx.beginPath();ctx.arc(cx,cy,s,0,7);ctx.fill();ctx.fillStyle=C.blue;ctx.globalAlpha=.5;ctx.beginPath();ctx.arc(cx,cy,s*.98,0,7);ctx.fill();ctx.globalAlpha=1;
    ctx.fillStyle=ink();ctx.fillRect(cx-4,cy-s*1.15-2,8,s*.15+2);
    ctx.strokeStyle=C.hot;ctx.lineWidth=2.5;ctx.beginPath();trail.forEach((p,i)=>i?ctx.lineTo(cx+p[0]*s,cy-p[1]*s):ctx.moveTo(cx+p[0]*s,cy-p[1]*s));ctx.stroke();
    ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(cx+st.x*s,cy-st.y*s,6,0,7);ctx.fill();
    const f0=+g('v').value;g('r').innerHTML=`<span>launch speed = <b>${f0}×</b> circular speed</span><span>${f0<1?'falls back to the ground':f0<1.414?'stays in orbit (ellipse if not exactly 1)':'escapes forever (above √2 ≈ 1.41×)'}</span><span>${st.done?'<b>'+st.done+'</b>':''}</span>`;
  });
  const step=dt=>{for(let i=0;i<40;i++){const h=dt/40,r=Math.hypot(st.x,st.y),a=-1/(r*r*r);st.vx+=a*st.x*h;st.vy+=a*st.y*h;st.x+=st.vx*h;st.y+=st.vy*h;st.t+=h;
    if(Math.hypot(st.x,st.y)<1){st.done='hit the ground';return false}if(Math.hypot(st.x,st.y)>6){st.done='escaped';return false}}trail.push([st.x,st.y]);if(trail.length>1500)trail.shift();return true};
  const loop=ts=>{if(!run)return;const dt=last?Math.min(.05,(ts-last)/1000)*2.2:0;last=ts;if(!step(dt)){run=false;g('p').textContent='Fire'}cv.redraw();if(st.t>60){run=false;g('p').textContent='Fire'}run&&requestAnimationFrame(loop)};
  g('p').addEventListener('click',()=>{if(run)return;reset();if(RM){for(let i=0;i<300;i++)if(!step(.05))break;cv.redraw();return}run=true;last=0;g('p').textContent='Flying…';requestAnimationFrame(loop)});
  g('r0').addEventListener('click',()=>{run=false;reset();g('p').textContent='Fire';cv.redraw()});
  g('v').addEventListener('input',()=>{g('vv').textContent=g('v').value;run=false;reset();g('p').textContent='Fire';cv.redraw()});
};

/* ---- Mass on a spring (SHM) with x–t graph ---- */
A.shm=el=>{
  const k='sh'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'k','Spring constant k',10,200,10,50,' N/m')}${slider(k+'m','Mass m',0.5,5,0.5,2,' kg')}${slider(k+'a','Amplitude A',0.05,0.3,0.05,0.2,' m')}<button class="btn" id="${k}p" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.6,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const K=+g('k').value,M=+g('m').value,Am=+g('a').value,w=Math.sqrt(K/M),T=2*Math.PI/w,x=Am*Math.cos(w*t),sc=(W*.32)/.3,ey=H*.22,ex=W*.5;
    ctx.fillStyle=ink();ctx.fillRect(20,ey-30,8,60);
    const bx=ex+x*sc,coils=14;ctx.strokeStyle=C.purple;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(28,ey);for(let i=1;i<coils;i++){ctx.lineTo(28+(bx-48)*i/coils,ey+(i%2?-12:12))}ctx.lineTo(bx-20,ey);ctx.stroke();
    const bs=18+M*5;ctx.fillStyle=C.blue;ctx.fillRect(bx-20,ey-bs/2,bs+4,bs);
    ctx.strokeStyle=ink();ctx.globalAlpha=.3;ctx.setLineDash([4,5]);ctx.beginPath();ctx.moveTo(ex-10,ey-40);ctx.lineTo(ex-10,ey+40);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
    const gy0=H*.45,gh=H*.5,gx=40,gw=W-60,Y=v=>gy0+gh/2-v/.3*gh/2,span=Math.max(3*T,2);
    ctx.strokeStyle=ink();ctx.globalAlpha=.4;ctx.beginPath();ctx.moveTo(gx,gy0+gh/2);ctx.lineTo(gx+gw,gy0+gh/2);ctx.moveTo(gx,gy0);ctx.lineTo(gx,gy0+gh);ctx.stroke();ctx.globalAlpha=1;
    ctx.strokeStyle=C.blue;ctx.lineWidth=3;ctx.beginPath();const t0=Math.max(0,t-span);for(let i=0;i<=200;i++){const tt=t0+(Math.min(t,span))*i/200,px=gx+(tt-t0)/span*gw,py=Y(Am*Math.cos(w*tt));i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();
    label(ctx,'x',gx-14,gy0+10,ink(),13);label(ctx,'time →',gx+gw,gy0+gh+16,ink(),12,'right');
    g('r').innerHTML=`<span>ω = √(k/m) = <b>${f(w,2)} rad/s</b></span><span>period T = <b>${f(T,2)} s</b></span><span>max speed ωA = <b>${f(w*Am,2)} m/s</b></span><span>energy ½kA² = <b>${f(.5*K*Am*Am,2)} J</b></span><span>change A: the period stays the same</span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('p').addEventListener('click',()=>{if(RM){t+=.4;cv.redraw();return}run=!run;g('p').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{const u=i.id.endsWith('k')?' N/m':(i.id.endsWith('m')?' kg':' m');g(i.id.slice(k.length)+'v').textContent=i.value+u;t=0;cv.redraw()}));
};

/* ---- Simple pendulum ---- */
A.pendulum=el=>{
  const k='pd'+(++uid);let th,om=0,t=0,run=false,last=0,cross=[];
  el.innerHTML=`<div class="ctrls">${slider(k+'l','Length L',0.25,2,0.25,1,' m')}${slider(k+'a','Release angle',5,70,5,15,'°')}<label>Place<select id="${k}g"><option value="9.8">Earth (9.8)</option><option value="1.62">Moon (1.62)</option><option value="24.8">Jupiter (24.8)</option></select></label><button class="btn" id="${k}p" type="button">Release</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const reset=()=>{th=+g('a').value*Math.PI/180;om=0;t=0;cross=[]};reset();
  const cv=canvas(el,.58,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const L=+g('l').value,G=+g('g').value,s=(H-40)/2.1,px=W/2,py=16,bx=px+L*s*Math.sin(th),by=py+L*s*Math.cos(th);
    ctx.fillStyle=ink();ctx.fillRect(px-40,py-6,80,6);ctx.strokeStyle=ink();ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(bx,by);ctx.stroke();
    ctx.setLineDash([4,5]);ctx.globalAlpha=.3;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px,py+L*s+20);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
    ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(bx,by,14,0,7);ctx.fill();
    const Tf=2*Math.PI*Math.sqrt(L/G),Tm=cross.length>=3?(cross[cross.length-1]-cross[cross.length-3]):null;
    g('r').innerHTML=`<span>formula T = 2π√(L/g) = <b>${f(Tf,2)} s</b></span><span>measured here: <b>${Tm?f(Tm,2)+' s':'swinging…'}</b></span><span>angle = <b>${f(th*180/Math.PI,1)}°</b></span><span>big angles take a bit longer than the formula says</span>`;
  });
  const step=dt=>{const L=+g('l').value,G=+g('g').value;for(let i=0;i<20;i++){const h=dt/20,prev=th;om+=-(G/L)*Math.sin(th)*h;th+=om*h;t+=h;if(prev*th<0)cross.push(t)}};
  const loop=ts=>{if(!run)return;if(last)step(Math.min(.05,(ts-last)/1000));last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('p').addEventListener('click',()=>{if(run){run=false;g('p').textContent='Release';return}reset();if(RM){step(1);cv.redraw();return}run=true;last=0;g('p').textContent='Stop';requestAnimationFrame(loop)});
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');v&&(v.textContent=i.value+(i.id.endsWith('l')?' m':'°'));run=false;g('p').textContent='Release';reset();cv.redraw()}));
};

/* ---- Waves: travelling, superposition, standing ---- */
A.wave=el=>{
  const k='wv'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls"><label>Show<select id="${k}m"><option value="1">one travelling wave</option><option value="2">two waves adding (superposition)</option><option value="3">standing wave (waves going both ways)</option></select></label>${slider(k+'l','Wavelength λ',1,4,0.5,2,' m')}${slider(k+'f','Frequency f',0.2,2,0.1,0.5,' Hz')}${slider(k+'p','Phase of wave 2',0,360,15,0,'°')}<button class="btn" id="${k}b" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const m=+g('m').value,lam=+g('l').value,fr=+g('f').value,ph=+g('p').value*Math.PI/180,kk=2*Math.PI/lam,w=2*Math.PI*fr,Lx=8,X=x=>20+x/Lx*(W-40),cy=H/2,sa=H*.16;
    ctx.strokeStyle=ink();ctx.globalAlpha=.25;ctx.beginPath();ctx.moveTo(20,cy);ctx.lineTo(W-20,cy);ctx.stroke();ctx.globalAlpha=1;
    const y1=x=>Math.cos(kk*x-w*t),y2=x=>m===3?Math.cos(kk*x+w*t):Math.cos(kk*x-w*t+ph),draw=(fn,col,lw,al)=>{ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.beginPath();for(let i=0;i<=300;i++){const x=Lx*i/300,y=cy-fn(x)*sa;i?ctx.lineTo(X(x),y):ctx.moveTo(X(x),y)}ctx.stroke();ctx.globalAlpha=1};
    if(m===1){draw(y1,C.blue,4,1);const px=2;ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(X(px),cy-y1(px)*sa,8,0,7);ctx.fill();label(ctx,'this point only moves up and down',X(px)+12,cy-sa*1.25,C.hot,13)}
    else{draw(y1,C.blue,2.5,.45);draw(y2,C.green,2.5,.45);draw(x=>y1(x)+y2(x),C.hot,4,1);label(ctx,'blue + green = orange',24,22,ink(),13);
      if(m===3)for(let n=0;n*lam/2<=Lx;n++){const x=lam/4+n*lam/2;if(x<=Lx){ctx.fillStyle=ink();ctx.beginPath();ctx.arc(X(x),cy,5,0,7);ctx.fill()}}}
    g('r').innerHTML=`<span>v = λf = <b>${f(lam*fr,2)} m/s</b></span><span>period T = <b>${f(1/fr,2)} s</b></span>${m===2?`<span>${Math.abs(Math.cos(ph/2))>.95?'<b>constructive</b>: waves in step':Math.abs(Math.cos(ph/2))<.1?'<b>destructive</b>: waves cancel':'partly in step'}</span>`:''}${m===3?'<span>black dots are <b>nodes</b>: they never move</span>':''}`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){t+=.3;cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');if(v)v.textContent=i.value+(i.id.endsWith('l')?' m':i.id.endsWith('f')?' Hz':'°');cv.redraw()}));
};

/* ---- Sound: longitudinal particles with displacement and pressure graphs ---- */
A.sound=el=>{
  const k='sd'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'f','Frequency (slowed down)',0.2,1.5,0.1,0.5,' Hz')}${slider(k+'a','Amplitude',0.2,1,0.1,0.6)}<button class="btn" id="${k}b" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.62,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const fr=+g('f').value,am=+g('a').value,lam=W*.42,kk=2*Math.PI/lam,w=2*Math.PI*fr,amp=lam*.07*am;
    const top=14,band=H*.36;
    for(let x0=10;x0<W-6;x0+=9)for(let r=0;r<6;r++){const y=top+8+r*(band-16)/5,x=x0+amp*Math.cos(kk*x0-w*t);ctx.fillStyle=Math.abs(x0-lam*.5-10)<5&&r===2?C.hot:C.blue;ctx.beginPath();ctx.arc(x,y,Math.abs(x0-lam*.5-10)<5&&r===2?5:3,0,7);ctx.fill()}
    const cy=top+band+H*.3,sa=H*.2;ctx.strokeStyle=ink();ctx.globalAlpha=.3;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(10,cy);ctx.lineTo(W-10,cy);ctx.stroke();ctx.globalAlpha=1;
    const draw=(fn,col)=>{ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();for(let x=10;x<=W-10;x+=3){const y=cy-fn(x)*sa*am;x>10?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()};
    draw(x=>Math.cos(kk*x-w*t),C.blue);draw(x=>Math.sin(kk*x-w*t),C.hot);
    label(ctx,'displacement y',14,cy-sa-8,C.blue,13);label(ctx,'pressure change p',150,cy-sa-8,C.hot,13);
    g('r').innerHTML=`<span>the orange molecule only moves back and forth</span><span>crowded molecules ↔ <b>orange curve high</b> (compression)</span><span>pressure is largest where <b>displacement is zero</b></span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){t+=.25;cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.endsWith('f')?' Hz':'');cv.redraw()}));
};

/* ---- Beats: two close frequencies, with a button to hear them ---- */
A.beats=el=>{
  const k='bt'+(++uid);let ac=null;
  el.innerHTML=`<div class="ctrls">${slider(k+'a','Note a',430,450,0.5,440,' Hz')}${slider(k+'b','Note b',430,450,0.5,443,' Hz')}<button class="btn" id="${k}h" type="button">Hear it (3 s)</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.45,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const fa=+g('a').value,fb=+g('b').value,df=Math.abs(fa-fb),Ts=2,X=t=>20+t/Ts*(W-40),cy=H/2,sa=H*.2;
    ctx.strokeStyle=ink();ctx.globalAlpha=.3;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(20,cy);ctx.lineTo(W-20,cy);ctx.stroke();ctx.globalAlpha=1;
    const carrier=60/Ts;
    ctx.strokeStyle=C.hot;ctx.lineWidth=1.6;ctx.beginPath();for(let i=0;i<=1400;i++){const t=Ts*i/1400,y=cy-sa*2*Math.cos(Math.PI*df*t)*Math.cos(2*Math.PI*carrier*t);i?ctx.lineTo(X(t),y):ctx.moveTo(X(t),y)}ctx.stroke();
    ctx.setLineDash([6,5]);ctx.strokeStyle=ink();ctx.lineWidth=2;[1,-1].forEach(s=>{ctx.beginPath();for(let i=0;i<=300;i++){const t=Ts*i/300,y=cy-s*sa*2*Math.abs(Math.cos(Math.PI*df*t));i?ctx.lineTo(X(t),y):ctx.moveTo(X(t),y)}ctx.stroke()});ctx.setLineDash([]);
    for(let s=0;s<=Ts;s+=.5){label(ctx,s+' s',X(s),H-8,ink(),11,'center')}
    label(ctx,'loudness envelope (dashed) over 2 seconds',20,18,ink(),13);
    g('r').innerHTML=`<span>beat frequency |f_a − f_b| = <b>${f(df,1)} Hz</b></span><span>pitch heard ≈ <b>${f((fa+fb)/2,1)} Hz</b></span><span>${df===0?'<b>no beats</b>: perfectly in tune':`one loud swell every <b>${f(1/df,2)} s</b>`}</span><span>the fast wiggle is drawn slowed down so you can see it</span>`;
  });
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+' Hz';cv.redraw()}));
  g('h').addEventListener('click',()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const now=ac.currentTime,gn=ac.createGain();gn.gain.setValueAtTime(0,now);gn.gain.linearRampToValueAtTime(.12,now+.1);gn.gain.setValueAtTime(.12,now+2.8);gn.gain.linearRampToValueAtTime(0,now+3);gn.connect(ac.destination);[+g('a').value,+g('b').value].forEach(fr=>{const o=ac.createOscillator();o.frequency.value=fr;o.connect(gn);o.start(now);o.stop(now+3.05)})}catch(e){g('h').textContent='Sound not available'}});
};

/* ---- Doppler effect and shock waves ---- */
A.doppler=el=>{
  const k='dp'+(++uid);let t=0,run=false,last=0,fronts=[],nextEmit=0,sx=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'m','Source speed (Mach number v_S / v)',0,1.8,0.05,0.5)}<button class="btn" id="${k}b" type="button">Play</button><button class="btn" id="${k}z" type="button">Restart</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const reset=()=>{t=0;fronts=[];nextEmit=0;sx=0};
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const M=+g('m').value,c=W*.12,cy=H*.5,px=(.08+sx)*W;
    fronts.forEach(fr=>{const r=c*(t-fr.t);ctx.strokeStyle=C.blue;ctx.globalAlpha=Math.max(.15,1-r/(W*.9));ctx.lineWidth=2;ctx.beginPath();ctx.arc(fr.x*W,cy,Math.max(0,r),0,7);ctx.stroke()});ctx.globalAlpha=1;
    if(M>1&&fronts.length>2){const a=Math.asin(1/M),L=W*1.2;ctx.strokeStyle=C.hot;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(px-L*Math.cos(a),cy-L*Math.sin(a));ctx.lineTo(px,cy);ctx.lineTo(px-L*Math.cos(a),cy+L*Math.sin(a));ctx.stroke()}
    ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(px,cy,9,0,7);ctx.fill();
    [[W*.04,'listener behind'],[W*.96,'listener ahead']].forEach(([x,s],i)=>{ctx.fillStyle=C.green;ctx.beginPath();ctx.arc(x,cy+H*.33,8,0,7);ctx.fill();label(ctx,s,x,cy+H*.33+24,C.green,12,i?'right':'left')});
    const v=343,fs=500,vs=M*v,ahead=M<1?fs*v/(v-vs):null,behind=fs*v/(v+vs);
    g('r').innerHTML=`<span>source ${fs} Hz, v = 343 m/s, v_S = <b>${f(vs,0)} m/s</b></span><span>behind: <b>${f(behind,0)} Hz</b></span><span>ahead: <b>${M<1?f(ahead,0)+' Hz':'silent until the cone arrives'}</b></span>${M>1?`<span>shock cone half-angle α = <b>${f(Math.asin(1/M)*180/Math.PI,1)}°</b></span>`:M===1?'<span>Mach 1: wavefronts pile into a wall</span>':''}`;
  });
  const step=dt=>{const M=+g('m').value,c=.12,period=.35;t+=dt;sx+=M*c*dt;while(nextEmit<=t){fronts.push({t:nextEmit,x:.08+sx-M*c*(t-nextEmit)});nextEmit+=period}fronts=fronts.filter(fr=>c*(t-fr.t)<1.3);if(.08+sx>.95)reset()};
  const loop=ts=>{if(!run)return;if(last)step(Math.min(.05,(ts-last)/1000));last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){for(let i=0;i<40;i++)step(.05);cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  g('z').addEventListener('click',()=>{reset();cv.redraw()});
  g('m').addEventListener('input',()=>{g('mv').textContent=g('m').value;reset();cv.redraw()});
  for(let i=0;i<40;i++)step(.05);cv.redraw();
};

/* ---- Calorimetry: hot object into water ---- */
A.heatmix=el=>{
  const k='hm'+(++uid);let p=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls"><label>Hot object<select id="${k}c"><option value="470">iron (c = 470)</option><option value="900">aluminium (c = 900)</option><option value="385">copper (c = 385)</option><option value="4190">hot water (c = 4190)</option></select></label>${slider(k+'m','Its mass',0.1,2,0.1,0.5,' kg')}${slider(k+'t','Its temperature',40,400,10,200,' °C')}${slider(k+'w','Water mass',0.1,2,0.1,0.5,' kg')}${slider(k+'u','Water temperature',0,40,1,20,' °C')}<button class="btn" id="${k}b" type="button">Mix</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const vals=()=>{const c1=+g('c').value,m1=+g('m').value,T1=+g('t').value,m2=+g('w').value,T2=+g('u').value,T=(m1*c1*T1+m2*4190*T2)/(m1*c1+m2*4190);return{c1,m1,T1,m2,T2,T}};
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const v=vals(),e=1-Math.exp(-4*p),a=v.T1+(v.T-v.T1)*e,b=v.T2+(v.T-v.T2)*e,Y=t=>H-30-(H-60)*t/400;
    const col=t=>`hsl(${Math.max(0,220-t*.9)},80%,50%)`;
    [[W*.25,a,'hot object'],[W*.62,b,'water']].forEach(([x,t,s])=>{ctx.fillStyle=ink();ctx.globalAlpha=.12;ctx.fillRect(x-22,30,44,H-60);ctx.globalAlpha=1;ctx.fillStyle=col(t);ctx.fillRect(x-22,Y(t),44,H-30-Y(t));label(ctx,s,x,H-10,ink(),13,'center');label(ctx,f(t,1)+' °C',x,Y(t)-8,ink(),14,'center')});
    ctx.setLineDash([6,5]);ctx.strokeStyle=C.hot;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(W*.12,Y(v.T));ctx.lineTo(W*.78,Y(v.T));ctx.stroke();ctx.setLineDash([]);label(ctx,'final '+f(v.T,1)+' °C',W*.8,Y(v.T)+5,C.hot,13);
    const Q=v.m2*4190*(v.T-v.T2);
    g('r').innerHTML=`<span>final temperature T = <b>${f(v.T,1)} °C</b></span><span>heat given by object = <b>${f(-Q/1000,1)} kJ</b></span><span>heat taken by water = <b>${f(Q/1000,1)} kJ</b></span><span>heat capacities mc: <b>${f(v.m1*v.c1,0)}</b> vs <b>${f(v.m2*4190,0)} J/K</b></span>`;
  });
  const loop=ts=>{if(!run)return;if(last)p+=(ts-last)/1000;last=ts;cv.redraw();if(p>2.5){run=false;g('b').textContent='Mix again';return}requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{p=0;if(RM){p=3;cv.redraw();return}run=true;last=0;requestAnimationFrame(loop)});
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');if(v)v.textContent=i.value+(/[mw]$/.test(i.id)?' kg':' °C');p=0;cv.redraw()}));
};

/* ---- Conduction through a bar ---- */
A.conduct=el=>{
  const k='cd'+(++uid);let t=0,run=false,last=0;const dots=Array.from({length:40},()=>({x:Math.random(),y:Math.random()}));
  el.innerHTML=`<div class="ctrls"><label>Material<select id="${k}k"><option value="385">copper (k = 385)</option><option value="205">aluminium (k = 205)</option><option value="50">steel (k = 50)</option><option value="0.8">glass (k = 0.8)</option><option value="0.12">wood (k = 0.12)</option></select></label>${slider(k+'l','Length L',0.1,1,0.05,0.5,' m')}${slider(k+'a','Area A',1,10,1,4,' cm²')}${slider(k+'h','Hot end',20,200,5,100,' °C')}${slider(k+'c','Cold end',0,40,1,0,' °C')}<button class="btn" id="${k}b" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.3,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const K=+g('k').value,L=+g('l').value,Ar=+g('a').value*1e-4,Th=+g('h').value,Tc=+g('c').value,Hc=K*Ar*(Th-Tc)/L;
    const x0=W*.12,len=(W*.76)*L,th=10+Ar*1e4*5,y0=H/2-th/2;
    const gr=ctx.createLinearGradient(x0,0,x0+len,0);gr.addColorStop(0,'#e5383b');gr.addColorStop(1,'#2448d8');ctx.fillStyle=gr;ctx.fillRect(x0,y0,len,th);
    ctx.fillStyle='#e5383b';ctx.fillRect(x0-30,y0-20,30,th+40);ctx.fillStyle='#2448d8';ctx.fillRect(x0+len,y0-20,30,th+40);
    ctx.fillStyle='#fff';dots.forEach(d=>{ctx.beginPath();ctx.arc(x0+d.x*len,y0+4+d.y*(th-8),2.5,0,7);ctx.fill()});
    label(ctx,Th+' °C',x0-15,y0-28,'#e5383b',13,'center');label(ctx,Tc+' °C',x0+len+15,y0-28,'#2448d8',13,'center');
    g('r').innerHTML=`<span>heat current H = kAΔT/L = <b>${Hc<1?f(Hc,3):f(Hc,1)} W</b></span><span>temperature gradient = <b>${f((Th-Tc)/L,0)} K/m</b></span><span>moving dots show heat flow (faster = more H)</span>`;
  });
  const loop=ts=>{if(!run)return;const dt=last?(ts-last)/1000:0;last=ts;const K=+g('k').value,L=+g('l').value,Ar=+g('a').value*1e-4,Hc=K*Ar*((+g('h').value)-(+g('c').value))/L,sp=Math.min(1.2,Math.log10(1+Hc*10)*.25);dots.forEach(d=>{d.x+=sp*dt*(.6+Math.random()*.8);if(d.x>1){d.x=0;d.y=Math.random()}});cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM)return;run=!run;g('b').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');if(v)v.textContent=i.value+(i.id.endsWith('l')?' m':i.id.endsWith('a')?' cm²':' °C');cv.redraw()}));
};

/* ---- Ideal gas in a box ---- */
A.gas=el=>{
  const k='gs'+(++uid);let run=false,last=0,P=[],hits=0,hitT=0,rate=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'t','Temperature T',100,600,10,300,' K')}${slider(k+'n','Molecules N',10,120,5,50)}${slider(k+'v','Volume V (box width)',40,100,5,100,' %')}<button class="btn" id="${k}b" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
  const make=()=>{const N=+g('n').value,s=Math.sqrt(+g('t').value/300)*.35;P=Array.from({length:N},()=>({x:Math.random()*.4+.05,y:Math.random()*.9+.05,vx:gauss()*s,vy:gauss()*s}));hits=0;hitT=0};
  make();
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const vf=+g('v').value/100,bw=(W-40)*vf,bh=H-30;ctx.strokeStyle=ink();ctx.lineWidth=3;ctx.strokeRect(20,10,bw,bh);ctx.fillStyle=C.blue;ctx.fillRect(20+bw-2,10,8,bh);
    P.forEach(p=>{const sp=Math.hypot(p.vx,p.vy)/(Math.sqrt(+g('t').value/300)*.35);ctx.fillStyle=sp>1.6?C.hot:sp>.8?C.purple:C.blue;ctx.beginPath();ctx.arc(20+p.x*bw,10+p.y*bh,4,0,7);ctx.fill()});
    const T=+g('t').value,N=+g('n').value,rel=N*T/vf/(50*300);
    g('r').innerHTML=`<span>pressure ∝ NT/V: <b>${f(rel,2)}×</b> the starting value</span><span>wall hits per second: <b>${run?f(rate,0):'press Play'}</b></span><span>for nitrogen at this T, v_rms = <b>${f(Math.sqrt(3*8.314*T/.028),0)} m/s</b></span><span>colour: blue slow, purple medium, orange fast</span>`;
  });
  const step=dt=>{const vf=+g('v').value/100;P.forEach(p=>{p.x+=p.vx*dt/vf;p.y+=p.vy*dt;if(p.x<0){p.x=-p.x;p.vx=-p.vx;hits++}if(p.x>1){p.x=2-p.x;p.vx=-p.vx;hits++}if(p.y<0){p.y=-p.y;p.vy=-p.vy;hits++}if(p.y>1){p.y=2-p.y;p.vy=-p.vy;hits++}});hitT+=dt;if(hitT>1){rate=hits/hitT;hits=0;hitT=0}};
  const loop=ts=>{if(!run)return;if(last)step(Math.min(.05,(ts-last)/1000));last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){step(.5);cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.endsWith('t')?' K':i.id.endsWith('v')?' %':'');if(!i.id.endsWith('v'))make();else P.forEach(p=>{p.x=Math.min(p.x,.99)});rate=0;cv.redraw()}));
};

/* shared: draw p–V axes with auto scale */
function pvAxes(ctx,W,H,Vmax,pmax){const L=56,B=H-34,T=14,Rt=W-16;const X=v=>L+v/Vmax*(Rt-L),Y=p=>B-p/pmax*(B-T);ctx.strokeStyle=ink();ctx.globalAlpha=.5;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(L,B);ctx.lineTo(Rt,B);ctx.stroke();ctx.globalAlpha=1;label(ctx,'p (kPa)',L+6,T+12,ink(),12);label(ctx,'V (L)',Rt,B+28,ink(),12,'right');for(let i=0;i<=4;i++){label(ctx,f(pmax*i/4/1000,0),L-6,Y(pmax*i/4)+4,ink(),11,'right');label(ctx,f(Vmax*i/4*1000,0),X(Vmax*i/4),B+16,ink(),11,'center')}return{X,Y,B}}

/* ---- Thermodynamic processes on a pV diagram ---- */
A.pv=el=>{
  const k='pv'+(++uid),n=1,Rg=8.314,T1=300,V1=0.020;
  el.innerHTML=`<div class="ctrls"><label>Process<select id="${k}p"><option value="iso">isothermal (T fixed)</option><option value="bar">isobaric (p fixed)</option><option value="cho">isochoric (V fixed)</option><option value="adi">adiabatic (no heat)</option></select></label><label>Gas<select id="${k}g"><option value="1.5">monatomic (C_V = 3R/2)</option><option value="2.5">diatomic (C_V = 5R/2)</option></select></label>${slider(k+'s','Final volume V₂',10,40,1,35,' L')}</div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.55,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const P=g('p').value,cvm=+g('g').value,Cv=cvm*Rg,gam=(cvm+1)/cvm,s=+g('s').value,p1=n*Rg*T1/V1;
    let V2=s/1000,T2,path,Wk,Q,dU;
    if(P==='cho'){V2=V1;T2=s*20;path=t=>[V1,n*Rg*(T1+(T2-T1)*t)/V1];Wk=0}
    else if(P==='iso'){T2=T1;path=t=>{const v=V1+(V2-V1)*t;return[v,n*Rg*T1/v]};Wk=n*Rg*T1*Math.log(V2/V1)}
    else if(P==='bar'){T2=T1*V2/V1;path=t=>[V1+(V2-V1)*t,p1];Wk=p1*(V2-V1)}
    else{T2=T1*Math.pow(V1/V2,gam-1);path=t=>{const v=V1+(V2-V1)*t;return[v,p1*Math.pow(V1/v,gam)]};Wk=n*Cv*(T1-T2)}
    dU=n*Cv*(T2-T1);Q=dU+Wk;
    const ax=pvAxes(ctx,W,H,0.045,450000);
    ctx.fillStyle=Wk>=0?C.green:C.hot;ctx.globalAlpha=.22;ctx.beginPath();ctx.moveTo(ax.X(path(0)[0]),ax.B);for(let i=0;i<=80;i++){const[v,p]=path(i/80);ctx.lineTo(ax.X(v),ax.Y(p))}ctx.lineTo(ax.X(path(1)[0]),ax.B);ctx.closePath();ctx.fill();ctx.globalAlpha=1;
    ctx.strokeStyle=ink();ctx.globalAlpha=.25;ctx.setLineDash([4,5]);ctx.beginPath();for(let i=0;i<=80;i++){const v=0.008+i*.0004;i?ctx.lineTo(ax.X(v),ax.Y(n*Rg*T1/v)):ctx.moveTo(ax.X(v),ax.Y(n*Rg*T1/v))}ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
    ctx.strokeStyle=C.blue;ctx.lineWidth=4;ctx.beginPath();for(let i=0;i<=80;i++){const[v,p]=path(i/80);i?ctx.lineTo(ax.X(v),ax.Y(p)):ctx.moveTo(ax.X(v),ax.Y(p))}ctx.stroke();
    const[ve,pe]=path(1),[vs,ps]=path(0),aa=Math.atan2(ax.Y(pe)-ax.Y(path(.97)[1]),ax.X(ve)-ax.X(path(.97)[0]));
    ctx.fillStyle=ink();ctx.beginPath();ctx.arc(ax.X(vs),ax.Y(ps),6,0,7);ctx.fill();arrow(ctx,ax.X(path(.9)[0]),ax.Y(path(.9)[1]),ax.X(ve),ax.Y(pe),C.blue,3);
    label(ctx,'1',ax.X(vs)-14,ax.Y(ps)-8,ink(),13);label(ctx,'2',ax.X(ve)+8,ax.Y(pe)-8,ink(),13);label(ctx,'dashed: 300 K isotherm',W-20,30,ink(),11,'right');
    g('r').innerHTML=`<span>1 mol, start: 300 K, 20 L, ${f(p1/1000,1)} kPa</span><span>end: T₂ = <b>${f(T2,0)} K</b>, p₂ = <b>${f(path(1)[1]/1000,1)} kPa</b></span><span>work W = <b>${f(Wk,0)} J</b> (shaded area)</span><span>heat Q = <b>${f(Q,0)} J</b></span><span>ΔU = <b>${f(dU,0)} J</b></span><span>check: Q − W = ${f(Q-Wk,0)} J = ΔU ✓</span>`;
  });
  const sync=()=>{const c=g('p').value==='cho',s=g('s');if(c){s.min=8;s.max=30;s.step=1;if(+s.value>30||+s.value<8)s.value=25}else{s.min=10;s.max=40;s.step=1}s.parentElement.firstChild.textContent=c?'Final temperature T₂ (×20 K): ':'Final volume V₂: ';g('sv').textContent=c?(+s.value*20)+' K':s.value+' L'};
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{sync();cv.redraw()}));sync();
};

/* ---- Carnot cycle ---- */
A.carnot=el=>{
  const k='cn'+(++uid),n=1,Rg=8.314,gam=5/3;let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'h','Hot reservoir T_H',400,1000,25,600,' K')}${slider(k+'c','Cold reservoir T_C',200,375,25,300,' K')}${slider(k+'r','Expansion ratio V_b/V_a',1.5,3,0.1,2)}<button class="btn" id="${k}b" type="button">Run the cycle</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.55,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const TH=+g('h').value,TC=+g('c').value,r=+g('r').value,Va=0.005,Vb=Va*r,q=Math.pow(TH/TC,1/(gam-1)),Vc=Vb*q,Vd=Va*q;
    const seg=[[v=>n*Rg*TH/v,Va,Vb,C.hot],[v=>n*Rg*TH/Vb*Math.pow(Vb/v,gam),Vb,Vc,C.purple],[v=>n*Rg*TC/v,Vc,Vd,C.blue],[v=>n*Rg*TC/Vd*Math.pow(Vd/v,gam),Vd,Va,C.green]];
    const pmax=n*Rg*TH/Va*1.1,ax=pvAxes(ctx,W,H,Vc*1.08,pmax),pts=s=>Array.from({length:61},(_,i)=>{const v=s[1]+(s[2]-s[1])*i/60;return[v,s[0](v)]});
    ctx.fillStyle=C.green;ctx.globalAlpha=.18;ctx.beginPath();seg.forEach((s,j)=>pts(s).forEach(([v,p],i)=>(i||j)?ctx.lineTo(ax.X(v),ax.Y(p)):ctx.moveTo(ax.X(v),ax.Y(p))));ctx.closePath();ctx.fill();ctx.globalAlpha=1;
    seg.forEach(s=>{ctx.strokeStyle=s[3];ctx.lineWidth=4;ctx.beginPath();pts(s).forEach(([v,p],i)=>i?ctx.lineTo(ax.X(v),ax.Y(p)):ctx.moveTo(ax.X(v),ax.Y(p)));ctx.stroke()});
    [['a',Va,seg[0][0](Va)],['b',Vb,seg[0][0](Vb)],['c',Vc,seg[2][0](Vc)],['d',Vd,seg[2][0](Vd)]].forEach(([l,v,p])=>label(ctx,l,ax.X(v)+6,ax.Y(p)-8,ink(),14));
    const si=Math.floor(t)%4,fr=t%1,s=seg[si],v=s[1]+(s[2]-s[1])*fr;ctx.fillStyle=ink();ctx.beginPath();ctx.arc(ax.X(v),ax.Y(s[0](v)),8,0,7);ctx.fill();
    const QH=n*Rg*TH*Math.log(r),QC=n*Rg*TC*Math.log(r),names=['a→b: isothermal expansion at T_H, takes in heat Q_H','b→c: adiabatic expansion, cools to T_C','c→d: isothermal compression at T_C, gives out heat Q_C','d→a: adiabatic compression, warms to T_H'];
    g('r').innerHTML=`<span>now: <b>${names[si]}</b></span><span>Q_H = <b>${f(QH,0)} J</b></span><span>|Q_C| = <b>${f(QC,0)} J</b></span><span>net work W = Q_H − |Q_C| = <b>${f(QH-QC,0)} J</b> (shaded area)</span><span>efficiency e = 1 − T_C/T_H = <b>${f(100*(1-TC/TH),1)}%</b></span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000*.5;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){t=(Math.floor(t)+1)%4;cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Run the cycle';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{if(+g('c').value>=+g('h').value-25)g('c').value=+g('h').value-50;['h','c'].forEach(x=>g(x+'v').textContent=g(x).value+' K');g('rv').textContent=g('r').value;cv.redraw()}));
};

/* ---- Electric field of two point charges ---- */
A.efield=el=>{
  const k='ef'+(++uid);let probe=null;
  el.innerHTML=`<div class="ctrls">${slider(k+'a','Charge q₁',-5,5,1,3,' nC')}${slider(k+'b','Charge q₂',-5,5,1,-3,' nC')}${slider(k+'d','Separation',2,12,1,8,' cm')}<label>Show<select id="${k}s"><option value="b">field lines + arrows</option><option value="l">field lines only</option><option value="a">arrows only</option></select></label></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.58,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const q1=+g('a').value,q2=+g('b').value,d=+g('d').value,cm=W/26,Q=[{q:q1,x:W/2-d/2*cm,y:H/2},{q:q2,x:W/2+d/2*cm,y:H/2}].filter(c=>c.q),mode=g('s').value;
    const E=(x,y)=>{let ex=0,ey=0;Q.forEach(c=>{const dx=x-c.x,dy=y-c.y,r2=dx*dx+dy*dy,r=Math.sqrt(r2);if(r<1)return;ex+=c.q*dx/(r2*r);ey+=c.q*dy/(r2*r)});return[ex,ey]};
    if(mode!=='l'){const s=Math.max(26,W/22);for(let x=s/2;x<W;x+=s)for(let y=s/2;y<H;y+=s){const[ex,ey]=E(x,y),m=Math.hypot(ex,ey);if(!m)continue;const L=s*.42,a=Math.min(1,.15+Math.log10(1+m*4e4)*.3);ctx.globalAlpha=a;arrow(ctx,x-ex/m*L/2,y-ey/m*L/2,x+ex/m*L/2,y+ey/m*L/2,C.purple,1.6)}ctx.globalAlpha=1}
    if(mode!=='a'){const src=Q.some(c=>c.q>0)?Q.filter(c=>c.q>0):Q,sg=Q.some(c=>c.q>0)?1:-1;ctx.strokeStyle=ink();ctx.globalAlpha=.75;ctx.lineWidth=1.6;
      src.forEach(c=>{const n=Math.abs(c.q)*4;for(let i=0;i<n;i++){let x=c.x+12*Math.cos(2*Math.PI*i/n),y=c.y+12*Math.sin(2*Math.PI*i/n);ctx.beginPath();ctx.moveTo(x,y);for(let st=0;st<900;st++){const[ex,ey]=E(x,y),m=Math.hypot(ex,ey);if(!m)break;x+=sg*ex/m*3;y+=sg*ey/m*3;ctx.lineTo(x,y);if(x<-20||x>W+20||y<-20||y>H+20)break;if(Q.some(o=>o!==c&&Math.hypot(x-o.x,y-o.y)<10))break}ctx.stroke()}});ctx.globalAlpha=1}
    Q.forEach(c=>{ctx.fillStyle=c.q>0?C.hot:C.blue;ctx.beginPath();ctx.arc(c.x,c.y,12,0,7);ctx.fill();label(ctx,c.q>0?'+':'−',c.x,c.y+6,'#fff',16,'center')});
    let pr='click anywhere to measure the field there';
    if(probe){const px=probe[0]*W,py=probe[1]*H;let ex=0,ey=0;[{q:q1,x:W/2-d/2*cm},{q:q2,x:W/2+d/2*cm}].forEach(c=>{const dx=(px-c.x)/cm/100,dy=(py-H/2)/cm/100,r=Math.hypot(dx,dy);if(r<1e-4)return;const e=8.988e9*c.q*1e-9/(r*r);ex+=e*dx/r;ey+=e*dy/r});const m=Math.hypot(ex,ey);ctx.fillStyle=C.green;ctx.beginPath();ctx.arc(px,py,6,0,7);ctx.fill();if(m)arrow(ctx,px,py,px+ex/m*40,py+ey/m*40,C.green,3);pr=`field at the green dot: <b>${m>=1e4?(m/1e3).toFixed(0)+' kN/C':m.toFixed(0)+' N/C'}</b>`}
    g('r').innerHTML=`<span>${pr}</span><span>lines start on + and end on −</span><span>arrows: direction of E (darker = stronger)</span>`;
  });
  cv.ctx.canvas.addEventListener('click',e=>{const r=cv.ctx.canvas.getBoundingClientRect();probe=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];cv.redraw()});
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');if(v)v.textContent=i.value+(i.id.endsWith('d')?' cm':' nC');cv.redraw()}));
};

/* ---- Gauss's law with a charged sphere ---- */
A.gauss=el=>{
  const k='gl'+(++uid),Q=5e-9,Rs=0.10;
  el.innerHTML=`<div class="ctrls"><label>Sphere<select id="${k}t"><option value="i">insulating: charge spread through it</option><option value="c">conducting: charge on the surface</option></select></label>${slider(k+'r','Gaussian sphere radius r',0.01,0.30,0.01,0.15,' m')}</div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const Ef=(r,t)=>r>=Rs?8.988e9*Q/(r*r):(t==='c'?0:8.988e9*Q*r/(Rs**3));
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const t=g('t').value,r=+g('r').value,cx=W*.24,cy=H/2,sc=Math.min(W*.22,H*.45)/0.30,E=Ef(r,t),Qe=r>=Rs?Q:(t==='c'?0:Q*(r/Rs)**3);
    ctx.fillStyle=C.hot;ctx.globalAlpha=t==='i'?.25:.08;ctx.beginPath();ctx.arc(cx,cy,Rs*sc,0,7);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=C.hot;ctx.lineWidth=t==='c'?4:2;ctx.beginPath();ctx.arc(cx,cy,Rs*sc,0,7);ctx.stroke();
    ctx.fillStyle=C.hot;if(t==='i'){for(let i=0;i<40;i++){const a=i*2.4,rr=Rs*sc*Math.sqrt((i+.5)/40);ctx.beginPath();ctx.arc(cx+rr*Math.cos(a),cy+rr*Math.sin(a),2,0,7);ctx.fill()}}
    ctx.setLineDash([6,5]);ctx.strokeStyle=C.green;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(cx,cy,r*sc,0,7);ctx.stroke();ctx.setLineDash([]);
    const Emax=Ef(Rs,"i"),L=E/Emax*60;if(L>1)for(let i=0;i<12;i++){const a=i*Math.PI/6;arrow(ctx,cx+r*sc*Math.cos(a),cy+r*sc*Math.sin(a),cx+(r*sc+L)*Math.cos(a),cy+(r*sc+L)*Math.sin(a),C.purple,2.5)}
    const gx=W*.52,gy=H-30,gw=W*.44,gh=H-60,X=v=>gx+v/0.30*gw,Y=v=>gy-v/Emax*gh*.9;
    ctx.strokeStyle=ink();ctx.globalAlpha=.5;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(gx,gy-gh);ctx.lineTo(gx,gy);ctx.lineTo(gx+gw,gy);ctx.stroke();ctx.globalAlpha=1;
    ctx.strokeStyle=C.blue;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=300;i++){const v=0.30*i/300;const y=Y(Ef(v,t));if(t==='c'&&Math.abs(v-Rs)<0.0011){ctx.lineTo(X(Rs),Y(0));ctx.lineTo(X(Rs),Y(Emax))}else i?ctx.lineTo(X(v),y):ctx.moveTo(X(v),y)}ctx.stroke();
    ctx.setLineDash([4,4]);ctx.strokeStyle=C.hot;ctx.beginPath();ctx.moveTo(X(Rs),gy);ctx.lineTo(X(Rs),gy-gh);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=C.green;ctx.beginPath();ctx.arc(X(r),Y(E),6,0,7);ctx.fill();
    label(ctx,'E',gx-14,gy-gh+12,ink(),13);label(ctx,'r',gx+gw,gy+18,ink(),13,'right');label(ctx,'R',X(Rs),gy+18,C.hot,12,'center');
    g('r').innerHTML=`<span>charge enclosed Q_encl = <b>${f(Qe*1e9,2)} nC</b></span><span>flux = Q_encl/ε₀ = <b>${f(Qe/8.854e-12,0)} N·m²/C</b></span><span>E = flux / 4πr² = <b>${f(E,0)} N/C</b></span><span>sphere: Q = 5.0 nC, R = 0.10 m</span>`;
  });
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{g('rv').textContent=g('r').value+' m';cv.redraw()}));
};

/* ---- Potential map with equipotentials ---- */
A.potential=el=>{
  const k='po'+(++uid);let probe=null;
  el.innerHTML=`<div class="ctrls">${slider(k+'a','Charge q₁',-5,5,1,4,' nC')}${slider(k+'b','Charge q₂',-5,5,1,-4,' nC')}${slider(k+'d','Separation',2,12,1,8,' cm')}</div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.58,(ctx,W,H)=>{
    const q1=+g('a').value,q2=+g('b').value,d=+g('d').value,cm=W/26,cs=[{q:q1,x:W/2-d/2*cm},{q:q2,x:W/2+d/2*cm}].filter(c=>c.q);
    const V=(x,y)=>cs.reduce((s,c)=>s+8.988*c.q/Math.max(.3,Math.hypot(x-c.x,y-H/2)/cm),0);
    const g0=60,s=2,nx=Math.ceil(W/s),ny=Math.ceil(H/s),img=ctx.createImageData(nx,ny),Vg=new Float32Array(nx*ny);
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)Vg[j*nx+i]=V(i*s,j*s);
    const step=3;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const v=Vg[j*nx+i],t=Math.min(1,Math.abs(v)/30),o=(j*nx+i)*4;let r,gg,b;if(v>0){r=255;gg=255-170*t;b=255-200*t}else{r=255-220*t;gg=255-180*t;b=255}const lv=Math.floor(v/step),edge=(i<nx-1&&Math.floor(Vg[j*nx+i+1]/step)!==lv)||(j<ny-1&&Math.floor(Vg[(j+1)*nx+i]/step)!==lv);if(edge&&Math.abs(v)<20){r=g0;gg=g0;b=g0}img.data[o]=r;img.data[o+1]=gg;img.data[o+2]=b;img.data[o+3]=255}
    const off=document.createElement('canvas');off.width=nx;off.height=ny;off.getContext('2d').putImageData(img,0,0);ctx.imageSmoothingEnabled=true;ctx.drawImage(off,0,0,nx*s,ny*s);
    cs.forEach(c=>{ctx.fillStyle=c.q>0?C.hot:C.blue;ctx.beginPath();ctx.arc(c.x,H/2,12,0,7);ctx.fill();label(ctx,c.q>0?'+':'−',c.x,H/2+6,'#fff',16,'center')});
    let pr='click anywhere to read the potential';
    if(probe){const px=probe[0]*W,py=probe[1]*H,v=V(px,py);ctx.fillStyle=C.green;ctx.beginPath();ctx.arc(px,py,6,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();pr=`V at the green dot = <b>${f(v*100,0)} V</b>`}
    g('r').innerHTML=`<span>${pr}</span><span>red: positive V, blue: negative V</span><span>dark lines: equipotentials, 300 V apart</span>`;
  });
  cv.ctx.canvas.addEventListener('click',e=>{const r=cv.ctx.canvas.getBoundingClientRect();probe=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];cv.redraw()});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.endsWith('d')?' cm':' nC');cv.redraw()}));
};

/* ---- Parallel-plate capacitor ---- */
A.capacitor=el=>{
  const k='cp'+(++uid);
  el.innerHTML=`<div class="ctrls">${slider(k+'a','Plate area A',50,400,10,200,' cm²')}${slider(k+'d','Gap d',0.5,5,0.1,2,' mm')}${slider(k+'v','Battery voltage V',1,24,1,12,' V')}<label>Between plates<select id="${k}k"><option value="1">vacuum / air (K = 1)</option><option value="3.7">paper (K = 3.7)</option><option value="6">glass (K = 6)</option><option value="80">water (K = 80)</option></select></label></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.46,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const A_=+g('a').value*1e-4,d=+g('d').value*1e-3,V=+g('v').value,K=+g('k').value,Cap=K*8.854e-12*A_/d,Q=Cap*V,U=.5*Cap*V*V,E=V/d;
    const pw=W*.25+W*.5*(+g('a').value-50)/350,gap=20+(H-90)*(+g('d').value-.5)/4.5,cx=W*.45,y1=H/2-gap/2,y2=H/2+gap/2;
    if(K>1){ctx.fillStyle=C.green;ctx.globalAlpha=.12+Math.min(.3,K/300);ctx.fillRect(cx-pw/2,y1,pw,gap);ctx.globalAlpha=1}
    ctx.fillStyle=C.hot;ctx.fillRect(cx-pw/2,y1-10,pw,10);ctx.fillStyle=C.blue;ctx.fillRect(cx-pw/2,y2,pw,10);
    const n=Math.max(2,Math.min(28,Math.round(Q*1e10/2)));for(let i=0;i<n;i++){const x=cx-pw/2+pw*(i+.5)/n;label(ctx,'+',x,y1-14,C.hot,12,'center');label(ctx,'−',x,y2+26,C.blue,12,'center')}
    const nl=Math.max(2,Math.round(pw/40));ctx.globalAlpha=Math.min(1,.3+E/12000);for(let i=0;i<nl;i++){const x=cx-pw/2+pw*(i+.5)/nl;arrow(ctx,x,y1+3,x,y2-3,C.purple,2)}ctx.globalAlpha=1;
    ctx.strokeStyle=ink();ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx+pw/2,y1-5);ctx.lineTo(W-40,y1-5);ctx.lineTo(W-40,H/2-14);ctx.moveTo(W-40,H/2+14);ctx.lineTo(W-40,y2+5);ctx.lineTo(cx+pw/2,y2+5);ctx.stroke();ctx.fillStyle=ink();ctx.fillRect(W-56,H/2-14,32,4);ctx.fillRect(W-48,H/2+10,16,4);label(ctx,V+' V',W-62,H/2+5,ink(),13,'right');
    const pf=x=>x>=1e-6?f(x*1e6,2)+' μ':x>=1e-9?f(x*1e9,2)+' n':f(x*1e12,1)+' p';
    g('r').innerHTML=`<span>C = Kε₀A/d = <b>${pf(Cap)}F</b></span><span>Q = CV = <b>${pf(Q)}C</b></span><span>energy U = ½CV² = <b>${pf(U)}J</b></span><span>field E = V/d = <b>${f(E,0)} V/m</b></span>`;
  });
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');if(v)v.textContent=i.value+(i.id.endsWith('a')?' cm²':i.id.endsWith('d')?' mm':' V');cv.redraw()}));
};

/* ---- Simple circuit with internal resistance ---- */
A.circuit=el=>{
  const k='ci'+(++uid);let run=false,last=0,s=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'e','Battery emf ℰ',1,24,1,12,' V')}${slider(k+'i','Internal resistance r',0,5,0.5,2,' Ω')}${slider(k+'l','Load resistance R',0.5,20,0.5,4,' Ω')}<button class="btn" id="${k}b" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const E=+g('e').value,r=+g('i').value,Rl=+g('l').value,I=E/(Rl+r),V=E-I*r,x0=W*.1,x1=W*.62,y0=H*.15,y1=H*.85,per=2*((x1-x0)+(y1-y0));
    ctx.strokeStyle=ink();ctx.lineWidth=3;ctx.strokeRect(x0,y0,x1-x0,y1-y0);
    ctx.fillStyle=getComputedStyle(el).backgroundColor||'#fff';ctx.clearRect(x0-14,H*.38,28,H*.24);ctx.clearRect(x1-14,H*.32,28,H*.36);
    ctx.fillStyle=ink();ctx.fillRect(x0-14,H*.42,28,4);ctx.fillRect(x0-8,H*.47,16,4);ctx.strokeStyle=C.hot;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x0,H*.38);ctx.lineTo(x0,H*.42);ctx.moveTo(x0,H*.51);for(let i=0;i<=6;i++)ctx.lineTo(x0+(i%2?8:-8)*(i&&i<6?1:0),H*.51+i*H*.018);ctx.lineTo(x0,H*.62);ctx.stroke();
    ctx.strokeStyle=C.blue;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x1,H*.32);for(let i=0;i<=10;i++)ctx.lineTo(x1+(i%2?10:-10)*(i&&i<10?1:0),H*.32+i*H*.036);ctx.lineTo(x1,H*.68);ctx.stroke();
    const glow=Math.min(1,I*I*Rl/150);ctx.fillStyle=`rgba(255,90,54,${glow*.35})`;ctx.beginPath();ctx.arc(x1,H/2,30+glow*20,0,7);ctx.fill();
    const pos=u=>{u=((u%per)+per)%per;const a=x1-x0,b=y1-y0;if(u<a)return[x0+u,y0];u-=a;if(u<b)return[x1,y0+u];u-=b;if(u<a)return[x1-u,y1];u-=a;return[x0,y1-u]};
    ctx.fillStyle=C.green;for(let i=0;i<22;i++){const[px,py]=pos(s+i*per/22);ctx.beginPath();ctx.arc(px,py,4,0,7);ctx.fill()}
    label(ctx,'ℰ = '+E+' V',x0+18,H*.46,ink(),13);label(ctx,'r',x0+14,H*.58,C.hot,13);label(ctx,'R',x1+16,H/2+4,C.blue,14);
    const bx=W*.72,bw=W*.25,Pt=E*I,bars=[['from ℰ',Pt,ink()],['lost in r',I*I*r,C.hot],['used in R',I*I*Rl,C.blue]],mx=Math.max(1,Pt);
    bars.forEach(([n,p,c],i)=>{const y=H*.2+i*H*.24;label(ctx,n+': '+f(p,1)+' W',bx,y,c,12);ctx.fillStyle=c;ctx.globalAlpha=.8;ctx.fillRect(bx,y+6,bw*p/mx,12);ctx.globalAlpha=1});
    g('r').innerHTML=`<span>I = ℰ/(R + r) = <b>${f(I,2)} A</b></span><span>terminal voltage ℰ − Ir = <b>${f(V,2)} V</b></span><span>efficiency R/(R + r) = <b>${f(100*Rl/(Rl+r),0)}%</b></span><span>green dots: conventional current (faster = bigger I)</span>`;
  });
  const loop=ts=>{if(!run)return;const dt=last?(ts-last)/1000:0;last=ts;const I=(+g('e').value)/((+g('l').value)+(+g('i').value));s+=dt*Math.min(240,I*25);cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){s+=20;cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.endsWith('e')?' V':' Ω');cv.redraw()}));
};

/* ---- R–C charging and discharging ---- */
A.rc=el=>{
  const k='rc'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls"><label>Mode<select id="${k}m"><option value="c">charging</option><option value="d">discharging</option></select></label>${slider(k+'r','Resistance R',1,10,1,5,' kΩ')}${slider(k+'c','Capacitance C',100,1000,100,400,' μF')}${slider(k+'e','Battery ℰ',3,12,1,9,' V')}<button class="btn" id="${k}b" type="button">Start</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const ch=g('m').value==='c',Rr=+g('r').value*1e3,Cc=+g('c').value*1e-6,E=+g('e').value,tau=Rr*Cc,T=10,L=50,B=H-34,Tp=14,Rt=W-16,X=s=>L+s/T*(Rt-L),Y=v=>B-v/12*(B-Tp);
    ctx.strokeStyle=ink();ctx.globalAlpha=.5;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(L,Tp);ctx.lineTo(L,B);ctx.lineTo(Rt,B);ctx.stroke();ctx.globalAlpha=1;
    for(let s=0;s<=T;s+=2)label(ctx,s+' s',X(s),B+16,ink(),11,'center');for(let v=0;v<=12;v+=4)label(ctx,v+' V',L-6,Y(v)+4,ink(),11,'right');
    const vc=s=>ch?E*(1-Math.exp(-s/tau)):E*Math.exp(-s/tau),vr=s=>ch?E*Math.exp(-s/tau):E*Math.exp(-s/tau);
    [[vc,C.blue],[vr,C.hot]].forEach(([fn,c])=>{ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=200;i++){const s=Math.min(t,T)*i/200;i?ctx.lineTo(X(s),Y(fn(s))):ctx.moveTo(X(s),Y(fn(s)))}ctx.stroke();ctx.globalAlpha=.2;ctx.setLineDash([4,4]);ctx.beginPath();for(let i=0;i<=200;i++){const s=T*i/200;i?ctx.lineTo(X(s),Y(fn(s))):ctx.moveTo(X(s),Y(fn(s)))}ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1});
    if(tau<=T){ctx.setLineDash([3,4]);ctx.strokeStyle=C.green;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(X(tau),Tp);ctx.lineTo(X(tau),B);ctx.stroke();ctx.setLineDash([]);label(ctx,'t = RC',X(tau)+4,Tp+12,C.green,12)}
    label(ctx,'capacitor voltage q/C',W-20,Tp+14,C.blue,12,'right');label(ctx,'resistor voltage iR (∝ current)',W-20,Tp+32,C.hot,12,'right');
    const s=Math.min(t,T);g('r').innerHTML=`<span>τ = RC = <b>${f(tau,2)} s</b></span><span>t = <b>${f(s,1)} s</b></span><span>capacitor: <b>${f(vc(s),2)} V</b> (${f(100*vc(s)/E,0)}% of ℰ)</span><span>current: <b>${f(vr(s)/Rr*1000,2)} mA</b></span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000;last=ts;cv.redraw();if(t>10){run=false;g('b').textContent='Start again';return}requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{t=0;if(RM){t=10;cv.redraw();return}run=true;last=0;g('b').textContent='Running…';requestAnimationFrame(loop)});
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');if(v)v.textContent=i.value+(i.id.endsWith('r')?' kΩ':i.id.endsWith('c')?' μF':' V');if(!run)t=10;cv.redraw()}));
  t=10;
};

/* ---- Charged particle in a magnetic field ---- */
A.lorentz=el=>{
  const k='lz'+(++uid);let th=0,run=false,last=0;const P={p:[1.673e-27,1,'proton'],d:[3.344e-27,1,'deuteron'],a:[6.645e-27,2,'alpha particle'],n:[1.673e-27,-1,'antiproton (negative)']};
  el.innerHTML=`<div class="ctrls"><label>Particle<select id="${k}p"><option value="p">proton (+e)</option><option value="d">deuteron (+e, 2 u)</option><option value="a">alpha (+2e, 4 u)</option><option value="n">antiproton (−e)</option></select></label>${slider(k+'v','Speed v',1,5,0.5,3,' × 10⁶ m/s')}${slider(k+'b','Field B (into page)',0.2,1,0.1,0.5,' T')}<button class="btn" id="${k}g" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const vals=()=>{const[m,z]=P[g('p').value],v=+g('v').value*1e6,B=+g('b').value,q=1.602e-19*Math.abs(z),R=m*v/(q*B),w=q*B/m;return{m,z,v,B,R,w,T:2*Math.PI/w}};
  const cv=canvas(el,.55,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const o=vals(),Rp=Math.max(6,H*.44*Math.sqrt(o.R/0.55)),cx=W*.4,cy=H/2,sg=o.z>0?-1:1;
    for(let x=24;x<W;x+=44)for(let y=20;y<H;y+=44){ctx.strokeStyle=C.purple;ctx.globalAlpha=.3;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-4,y-4);ctx.lineTo(x+4,y+4);ctx.moveTo(x+4,y-4);ctx.lineTo(x-4,y+4);ctx.stroke()}ctx.globalAlpha=1;
    ctx.setLineDash([6,5]);ctx.strokeStyle=C.blue;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,Rp,0,7);ctx.stroke();ctx.setLineDash([]);
    const a=th*sg,px=cx+Rp*Math.cos(a),py=cy+Rp*Math.sin(a),tx=-Math.sin(a)*sg,ty=Math.cos(a)*sg;
    arrow(ctx,px,py,px+tx*50,py+ty*50,C.green,3);arrow(ctx,px,py,px+(cx-px)/Rp*40,py+(cy-py)/Rp*40,C.hot,3);
    ctx.fillStyle=o.z>0?C.hot:C.blue;ctx.beginPath();ctx.arc(px,py,9,0,7);ctx.fill();label(ctx,o.z>0?'+':'−',px,py+5,'#fff',13,'center');
    label(ctx,'v',px+tx*56,py+ty*56,C.green,13,'center');label(ctx,'F',px+(cx-px)/Rp*48,py+(cy-py)/Rp*48+4,C.hot,13,'center');
    g('r').innerHTML=`<span>radius R = mv/|q|B = <b>${f(o.R*100,1)} cm</b></span><span>period T = 2πm/|q|B = <b>${f(o.T*1e9,0)} ns</b></span><span>${o.z>0?'positive charge: goes round anticlockwise':'negative charge: goes round clockwise'}</span><span>speed doesn't change the period</span><span>circle size drawn on a square-root scale</span>`;
  });
  const loop=ts=>{if(!run)return;if(last)th+=(ts-last)/1000*Math.min(4,vals().w/2e7);last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('g').addEventListener('click',()=>{if(RM){th+=.6;cv.redraw();return}run=!run;g('g').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');if(v)v.textContent=i.value+(i.id.endsWith('b')?' T':' × 10⁶ m/s');cv.redraw()}));
};

/* ---- Magnetic field of two parallel wires ---- */
A.bwires=el=>{
  const k='bw'+(++uid);
  el.innerHTML=`<div class="ctrls">${slider(k+'a','Current I₁ (+ = out of page)',-20,20,1,10,' A')}${slider(k+'b','Current I₂ (+ = out of page)',-20,20,1,10,' A')}${slider(k+'d','Separation r',2,20,1,10,' cm')}</div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.58,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const I1=+g('a').value,I2=+g('b').value,d=+g('d').value,cm=W/40,ws=[{I:I1,x:W/2-d/2*cm},{I:I2,x:W/2+d/2*cm}].filter(w=>w.I);
    const B=(x,y)=>{let bx=0,by=0;ws.forEach(w=>{const dx=x-w.x,dy=y-H/2,r2=dx*dx+dy*dy;if(r2<4)return;bx+=w.I*dy/r2;by+=-w.I*dx/r2});return[bx,by]};
    const s=Math.max(26,W/24);for(let x=s/2;x<W;x+=s)for(let y=s/2;y<H;y+=s){const[bx,by]=B(x,y),m=Math.hypot(bx,by);if(!m)continue;const L=s*.42;ctx.globalAlpha=Math.min(1,.15+Math.log10(1+m*40)*.35);arrow(ctx,x-bx/m*L/2,y-by/m*L/2,x+bx/m*L/2,y+by/m*L/2,C.purple,1.6)}ctx.globalAlpha=1;
    ws.forEach(w=>{ctx.fillStyle='#e8590c';ctx.beginPath();ctx.arc(w.x,H/2,13,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.fillStyle='#fff';ctx.lineWidth=2.5;if(w.I>0){ctx.beginPath();ctx.arc(w.x,H/2,3.5,0,7);ctx.fill()}else{ctx.beginPath();ctx.moveTo(w.x-6,H/2-6);ctx.lineTo(w.x+6,H/2+6);ctx.moveTo(w.x+6,H/2-6);ctx.lineTo(w.x-6,H/2+6);ctx.stroke()}});
    let txt='set both currents to see the force';
    if(I1&&I2){const F=2e-7*Math.abs(I1*I2)/(d/100),att=I1*I2>0;const x1=W/2-d/2*cm,x2=W/2+d/2*cm,L=28;if(att){arrow(ctx,x1+16,H/2+34,x1+16+L,H/2+34,C.hot,3);arrow(ctx,x2-16,H/2+34,x2-16-L,H/2+34,C.hot,3)}else{arrow(ctx,x1-16,H/2+34,x1-16-L,H/2+34,C.hot,3);arrow(ctx,x2+16,H/2+34,x2+16+L,H/2+34,C.hot,3)}txt=`force per metre = <b>${(F*1000).toFixed(2)} mN/m</b>, <b>${att?'attract':'repel'}</b>`}
    g('r').innerHTML=`<span>${txt}</span><span>• current out of page, × into page</span><span>arrows: direction of B (darker = stronger)</span>`;
  });
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+(i.id.endsWith('d')?' cm':' A');cv.redraw()}));
};

/* ---- AC generator: rotating coil ---- */
A.generator=el=>{
  const k='gn'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'f','Rotation rate',10,60,5,50,' rev/s')}${slider(k+'n','Turns N',10,200,10,100)}${slider(k+'b','Field B',0.1,1,0.1,0.5,' T')}${slider(k+'a','Coil area A',10,200,10,100,' cm²')}<button class="btn" id="${k}p" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const fr=+g('f').value,N=+g('n').value,B=+g('b').value,A_=+g('a').value*1e-4,w=2*Math.PI*fr,ph=2*Math.PI*t,Em=N*B*A_*w;
    const cx=W*.2,cy=H/2,hw=Math.min(W*.12,H*.32);for(let y=cy-hw;y<=cy+hw+1;y+=hw/1.5){ctx.globalAlpha=.4;arrow(ctx,cx-hw*1.6,y,cx+hw*1.6,y,C.purple,1.5)}ctx.globalAlpha=1;label(ctx,'B',cx+hw*1.6,cy-hw-6,C.purple,13);
    const c=Math.cos(ph),s=Math.sin(ph);ctx.fillStyle='#e8590c';ctx.globalAlpha=.25;ctx.fillRect(cx-hw*Math.abs(s),cy-hw,2*hw*Math.abs(s),2*hw);ctx.globalAlpha=1;ctx.strokeStyle='#e8590c';ctx.lineWidth=4;ctx.strokeRect(cx-hw*Math.abs(s)-1,cy-hw,2*hw*Math.abs(s)+2,2*hw);
    const gx=W*.42,gw=W*.55,Y0=cy,amp=H*.36,X=u=>gx+u*gw;ctx.strokeStyle=ink();ctx.globalAlpha=.4;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(gx,Y0);ctx.lineTo(gx+gw,Y0);ctx.moveTo(gx,Y0-amp-6);ctx.lineTo(gx,Y0+amp+6);ctx.stroke();ctx.globalAlpha=1;
    const draw=(fn,col,dash)=>{ctx.setLineDash(dash);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=240;i++){const u=i/240,y=Y0-fn(u*2*2*Math.PI)*amp;i?ctx.lineTo(X(u),y):ctx.moveTo(X(u),y)}ctx.stroke();ctx.setLineDash([])};
    draw(Math.cos,C.blue,[6,5]);draw(Math.sin,C.hot,[]);const u=((ph/(4*Math.PI))%1+1)%1;ctx.fillStyle=ink();ctx.fillRect(X(u)-1,Y0-amp-6,2,2*amp+12);
    label(ctx,'flux (dashed)',gx+6,Y0-amp-10,C.blue,12);label(ctx,'emf',gx+gw-4,Y0-amp-10,C.hot,12,'right');
    g('r').innerHTML=`<span>ω = 2πf = <b>${f(w,0)} rad/s</b></span><span>peak emf NBAω = <b>${f(Em,1)} V</b></span><span>emf now = <b>${f(Em*Math.sin(ph),1)} V</b></span><span>emf peaks when the coil is edge-on to B (flux = 0)</span><span>animation slowed down</span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000*.4;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('p').addEventListener('click',()=>{if(RM){t+=.125;cv.redraw();return}run=!run;g('p').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{const id=i.id.slice(k.length);g(id+'v').textContent=i.value+({f:' rev/s',n:'',b:' T',a:' cm²'})[id];cv.redraw()}));
};

/* ---- L–C and L–R–C oscillations ---- */
A.lc=el=>{
  const k='lc'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'l','Inductance L',0.1,1,0.1,0.5,' H')}${slider(k+'c','Capacitance C',1,10,1,2,' μF')}${slider(k+'r','Resistance R',0,800,20,0,' Ω')}<button class="btn" id="${k}b" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const sol=(L,Cc,Rr,tt)=>{const a=Rr/(2*L),w0=1/Math.sqrt(L*Cc);if(a<w0-1e-9){const w=Math.sqrt(w0*w0-a*a),q=Math.exp(-a*tt)*(Math.cos(w*tt)+a/w*Math.sin(w*tt)),i=-Math.exp(-a*tt)*(w0*w0/w)*Math.sin(w*tt);return[q,i,w]}if(Math.abs(a-w0)<1e-9){return[Math.exp(-a*tt)*(1+a*tt),-w0*w0*tt*Math.exp(-a*tt),0]}const s=Math.sqrt(a*a-w0*w0),r1=-a+s,r2=-a-s,A1=-r2/(r1-r2),A2=r1/(r1-r2);return[A1*Math.exp(r1*tt)+A2*Math.exp(r2*tt),A1*r1*Math.exp(r1*tt)+A2*r2*Math.exp(r2*tt),0]};
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const L=+g('l').value,Cc=+g('c').value*1e-6,Rr=+g('r').value,w0=1/Math.sqrt(L*Cc),T0=2*Math.PI/w0,span=4*T0,gx=40,gw=W*.66,cy=H/2,amp=H*.38,X=u=>gx+u/span*gw;
    ctx.strokeStyle=ink();ctx.globalAlpha=.4;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(gx,cy);ctx.lineTo(gx+gw,cy);ctx.moveTo(gx,cy-amp-4);ctx.lineTo(gx,cy+amp+4);ctx.stroke();ctx.globalAlpha=1;
    const tt=Math.min(t,span);ctx.strokeStyle=C.blue;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=300;i++){const u=span*i/300,[q]=sol(L,Cc,Rr,u);i?ctx.lineTo(X(u),cy-q*amp):ctx.moveTo(X(u),cy-q*amp)}ctx.stroke();
    ctx.strokeStyle=C.hot;ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.beginPath();for(let i=0;i<=300;i++){const u=span*i/300,[,c]=sol(L,Cc,Rr,u);i?ctx.lineTo(X(u),cy-c/w0*amp):ctx.moveTo(X(u),cy-c/w0*amp)}ctx.stroke();ctx.setLineDash([]);
    const[q,i,w]=sol(L,Cc,Rr,tt);ctx.fillStyle=ink();ctx.fillRect(X(tt)-1,cy-amp-4,2,2*amp+8);
    const UE=q*q,UB=(i/w0)**2,bx=W*.76,bw=W*.08,bh=H*.7,by=H*.15;
    [[UE,C.blue,'electric (C)'],[UB,C.purple,'magnetic (L)']].forEach(([u,c,n],j)=>{const x=bx+j*(bw+16);ctx.strokeStyle=ink();ctx.globalAlpha=.3;ctx.strokeRect(x,by,bw,bh);ctx.globalAlpha=1;ctx.fillStyle=c;ctx.fillRect(x,by+bh*(1-u),bw,bh*u);label(ctx,n,x+bw/2,by+bh+16,c,11,'center')});
    label(ctx,'charge q (solid)',gx+6,cy-amp-8,C.blue,12);label(ctx,'current i (dashed)',gx+gw,cy-amp-8,C.hot,12,'right');
    const Rc=2*Math.sqrt(L/Cc),type=Rr===0?'no damping: oscillates forever':Rr<Rc?'underdamped':Math.abs(Rr-Rc)<10?'critically damped':'overdamped';
    g('r').innerHTML=`<span>ω₀ = 1/√(LC) = <b>${f(w0,0)} rad/s</b></span><span>f₀ = <b>${f(w0/2/Math.PI,1)} Hz</b></span><span>critical R = 2√(L/C) = <b>${f(Rc,0)} Ω</b></span><span><b>${type}</b></span><span>energy bars: total shrinks only if R &gt; 0</span>`;
  });
  const loop=ts=>{if(!run)return;const L=+g('l').value,Cc=+g('c').value*1e-6,T0=2*Math.PI*Math.sqrt(L*Cc);if(last)t+=(ts-last)/1000*T0/2;last=ts;if(t>4*T0)t=0;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){const T0=2*Math.PI*Math.sqrt((+g('l').value)*(+g('c').value)*1e-6);t+=T0/8;cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{const id=i.id.slice(k.length);g(id+'v').textContent=i.value+({l:' H',c:' μF',r:' Ω'})[id];t=0;cv.redraw()}));
};

/* ---- Series L–R–C: phasors and resonance curve ---- */
A.acrlc=el=>{
  const k='ac'+(++uid);let th=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'w','Angular frequency ω',1000,15000,250,10000,' rad/s')}${slider(k+'r','R',50,600,25,300,' Ω')}${slider(k+'l','L',20,200,10,60,' mH')}${slider(k+'c','C',0.1,2,0.1,0.5,' μF')}<button class="btn" id="${k}b" type="button">Spin phasors</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.52,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const w=+g('w').value,Rr=+g('r').value,L=+g('l').value*1e-3,Cc=+g('c').value*1e-6,V=50,XL=w*L,XC=1/(w*Cc),Z=Math.hypot(Rr,XL-XC),I=V/Z,ph=Math.atan2(XL-XC,Rr),w0=1/Math.sqrt(L*Cc);
    const cx=W*.22,cy=H/2,sc=Math.min(W*.18,H*.4)/Math.max(V,I*XL,I*XC,1);ctx.strokeStyle=ink();ctx.globalAlpha=.25;ctx.beginPath();ctx.moveTo(cx-W*.19,cy);ctx.lineTo(cx+W*.19,cy);ctx.moveTo(cx,cy-H*.45);ctx.lineTo(cx,cy+H*.45);ctx.stroke();ctx.globalAlpha=1;
    const P=(m,a,c,n)=>{const x=cx+m*sc*Math.cos(a),y=cy-m*sc*Math.sin(a);arrow(ctx,cx,cy,x,y,c,3);label(ctx,n,x+6*Math.cos(a),y-6*Math.sin(a)-2,c,12,Math.cos(a)<-.2?'right':'left')};
    P(I*Rr,th,C.blue,'V_R');P(I*XL,th+Math.PI/2,C.purple,'V_L');P(I*XC,th-Math.PI/2,'#e8590c','V_C');P(V,th+ph,C.hot,'V');
    const gx=W*.5,gw=W*.47,gy=H-26,gh=H-50,wmax=15000,X=x=>gx+x/wmax*gw,Imax=V/Rr*1.15;ctx.strokeStyle=ink();ctx.globalAlpha=.5;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(gx,gy-gh);ctx.lineTo(gx,gy);ctx.lineTo(gx+gw,gy);ctx.stroke();ctx.globalAlpha=1;
    ctx.strokeStyle=C.green;ctx.lineWidth=3;ctx.beginPath();for(let i=1;i<=300;i++){const ww=wmax*i/300,ii=V/Math.hypot(Rr,ww*L-1/(ww*Cc)),y=gy-ii/Imax*gh;i>1?ctx.lineTo(X(ww),y):ctx.moveTo(X(ww),y)}ctx.stroke();
    ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(X(w),gy-I/Imax*gh,6,0,7);ctx.fill();if(w0<wmax){ctx.setLineDash([4,4]);ctx.strokeStyle=ink();ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(X(w0),gy);ctx.lineTo(X(w0),gy-gh);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;label(ctx,'ω₀',X(w0),gy+16,ink(),12,'center')}
    label(ctx,'current amplitude I',gx+6,gy-gh+12,C.green,12);label(ctx,'ω',gx+gw,gy+16,ink(),12,'right');
    g('r').innerHTML=`<span>X_L = <b>${f(XL,0)} Ω</b>, X_C = <b>${f(XC,0)} Ω</b></span><span>Z = <b>${f(Z,0)} Ω</b></span><span>I = V/Z = <b>${f(I*1000,1)} mA</b> (V = 50 V)</span><span>φ = <b>${f(ph*180/Math.PI,1)}°</b> ${ph>0.02?'(inductive)':ph<-0.02?'(capacitive)':'(resonance!)'}</span><span>ω₀ = 1/√(LC) = <b>${f(w0,0)} rad/s</b></span>`;
  });
  const loop=ts=>{if(!run)return;if(last)th+=(ts-last)/1000*1.2;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){th+=.5;cv.redraw();return}run=!run;g('b').textContent=run?'Stop':'Spin phasors';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{const id=i.id.slice(k.length);g(id+'v').textContent=i.value+({w:' rad/s',r:' Ω',l:' mH',c:' μF'})[id];cv.redraw()}));
};

/* ---- Travelling electromagnetic wave ---- */
A.emwave=el=>{
  const k='em'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'e','E_max',100,1000,50,500,' V/m')}${slider(k+'l','Wavelength (power of ten)',-12,3,1,-7)}<button class="btn" id="${k}b" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const band=l=>l>=1?'radio':l>=1e-3?'microwave':l>=7e-7?'infrared':l>=4e-7?'visible light':l>=1e-8?'ultraviolet':l>=1e-11?'X-ray':'gamma ray';
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const Em=+g('e').value,lp=+g('l').value,lam=Math.pow(10,lp),x0=30,x1=W-30,cy=H*.52,lamPx=(x1-x0)/2.5,aE=H*.36*Em/1000,aB=aE*.55,dx=.5,dy=-.35;
    ctx.strokeStyle=ink();ctx.globalAlpha=.6;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x0,cy);ctx.lineTo(x1,cy);ctx.stroke();ctx.globalAlpha=1;arrow(ctx,x1-40,cy+H*.4,x1,cy+H*.4,C.green,3);label(ctx,'travel at c',x1-44,cy+H*.4+5,C.green,12,'right');
    for(let x=x0;x<=x1;x+=10){const ph=2*Math.PI*((x-x0)/lamPx-t),s=Math.cos(ph);ctx.globalAlpha=.5;ctx.strokeStyle=C.hot;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,cy);ctx.lineTo(x,cy-aE*s);ctx.stroke();ctx.strokeStyle=C.blue;ctx.beginPath();ctx.moveTo(x,cy);ctx.lineTo(x+aB*s*dx*1.6,cy+aB*s*dy*1.6*-1);ctx.stroke();ctx.globalAlpha=1}
    const cur=(fn,col)=>{ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();for(let x=x0;x<=x1;x+=3){const s=Math.cos(2*Math.PI*((x-x0)/lamPx-t)),[px,py]=fn(x,s);x>x0?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke()};
    cur((x,s)=>[x,cy-aE*s],C.hot);cur((x,s)=>[x+aB*s*dx*1.6,cy-aB*s*dy*1.6],C.blue);
    label(ctx,'E',x0+6,cy-aE-8,C.hot,14);label(ctx,'B',x0+aB*dx*1.6+10,cy-aB*dy*1.6+18,C.blue,14);
    const Bm=Em/2.998e8,I=.5*8.854e-12*2.998e8*Em*Em,fq=2.998e8/lam;
    g('r').innerHTML=`<span>λ = <b>10<sup>${lp}</sup> m</b> → <b>${band(lam)}</b></span><span>f = c/λ = <b>${fq.toExponential(2)} Hz</b></span><span>B_max = E/c = <b>${(Bm*1e6).toFixed(2)} μT</b></span><span>intensity ½ε₀cE² = <b>${f(I,0)} W/m²</b></span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000*.6;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){t+=.1;cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{const id=i.id.slice(k.length);g(id+'v').textContent=id==='e'?i.value+' V/m':i.value;cv.redraw()}));
};

/* ---- Reflection, refraction and total internal reflection ---- */
A.snell=el=>{
  const k='sn'+(++uid);
  el.innerHTML=`<div class="ctrls"><label>Top material<select id="${k}a"><option value="1">air (1.00)</option><option value="1.33">water (1.33)</option><option value="1.52" selected>glass (1.52)</option><option value="2.42">diamond (2.42)</option></select></label><label>Bottom material<select id="${k}b"><option value="1" selected>air (1.00)</option><option value="1.33">water (1.33)</option><option value="1.52">glass (1.52)</option><option value="2.42">diamond (2.42)</option></select></label>${slider(k+'t','Angle of incidence θ_a',0,89,1,30,'°')}</div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.55,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const na=+g('a').value,nb=+g('b').value,ta=+g('t').value*Math.PI/180,cx=W/2,cy=H/2,L=Math.min(W*.45,H*.48);
    ctx.fillStyle=C.blue;ctx.globalAlpha=.06+.05*na;ctx.fillRect(0,0,W,cy);ctx.globalAlpha=.06+.05*nb;ctx.fillRect(0,cy,W,H-cy);ctx.globalAlpha=1;
    ctx.strokeStyle=ink();ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,cy);ctx.lineTo(W,cy);ctx.stroke();ctx.setLineDash([5,5]);ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(cx,10);ctx.lineTo(cx,H-10);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
    const sb=na*Math.sin(ta)/nb,tir=sb>1,Rf=tir?1:(()=>{const tb=Math.asin(sb),rs=((na*Math.cos(ta)-nb*Math.cos(tb))/(na*Math.cos(ta)+nb*Math.cos(tb)))**2,rp=((na*Math.cos(tb)-nb*Math.cos(ta))/(na*Math.cos(tb)+nb*Math.cos(ta)))**2;return (rs+rp)/2})();
    arrow(ctx,cx-L*Math.sin(ta),cy-L*Math.cos(ta),cx,cy,C.hot,4);
    ctx.globalAlpha=Math.max(.15,Math.min(1,Rf*1.5+.1));arrow(ctx,cx,cy,cx+L*Math.sin(ta),cy-L*Math.cos(ta),C.hot,tir?4:2.5);ctx.globalAlpha=1;
    if(!tir){const tb=Math.asin(sb);arrow(ctx,cx,cy,cx+L*Math.sin(tb),cy+L*Math.cos(tb),C.green,4)}
    label(ctx,'n_a = '+na,12,22,ink(),13);label(ctx,'n_b = '+nb,12,cy+22,ink(),13);
    const crit=na>nb?Math.asin(nb/na)*180/Math.PI:null;
    g('r').innerHTML=`<span>reflected angle = <b>${f(ta*180/Math.PI,0)}°</b></span><span>${tir?'<b>total internal reflection!</b>':`refracted angle θ_b = <b>${f(Math.asin(sb)*180/Math.PI,1)}°</b>`}</span><span>${crit?`critical angle = <b>${f(crit,1)}°</b>`:'no critical angle (going into a slower material)'}</span><span>fraction reflected ≈ <b>${f(Rf*100,0)}%</b></span>`;
  });
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');if(v)v.textContent=i.value+'°';cv.redraw()}));
};

/* ---- Thin lens ray diagram ---- */
A.lens=el=>{
  const k='ln'+(++uid);
  el.innerHTML=`<div class="ctrls">${slider(k+'s','Object distance s',5,80,1,50,' cm')}${slider(k+'f','Focal length f (− = diverging)',-30,30,1,20,' cm')}</div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.55,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);let fl=+g('f').value;if(fl===0)fl=1;const s=+g('s').value,cx=W/2,cy=H*.55,sc=(W/2-10)/90,X=x=>cx+x*sc,Y=y=>cy-y*sc,yo=12;
    const sp=1/(1/fl-1/s),m=-sp/s,yi=m*yo,inf=!isFinite(sp)||Math.abs(sp)>1e4;
    ctx.strokeStyle=ink();ctx.globalAlpha=.4;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,cy);ctx.lineTo(W,cy);ctx.stroke();ctx.globalAlpha=1;
    ctx.strokeStyle=C.blue;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx,cy-H*.42);ctx.lineTo(cx,cy+H*.4);ctx.stroke();const tip=(y,d)=>{ctx.beginPath();ctx.moveTo(cx-8,y+d*8);ctx.lineTo(cx,y);ctx.lineTo(cx+8,y+d*8);ctx.stroke()};if(fl>0){tip(cy-H*.42,1);tip(cy+H*.4,-1)}else{tip(cy-H*.42,-1);tip(cy+H*.4,1)}
    [[fl,'F′'],[-fl,'F']].forEach(([x,n])=>{if(Math.abs(x)<90){ctx.fillStyle=C.green;ctx.beginPath();ctx.arc(X(x),cy,4,0,7);ctx.fill();label(ctx,n,X(x),cy+18,C.green,12,'center')}});
    arrow(ctx,X(-s),cy,X(-s),Y(yo),C.hot,4);
    const ray=(pts,dash)=>{ctx.setLineDash(dash?[5,5]:[]);ctx.strokeStyle=dash?C.purple:'#e8590c';ctx.lineWidth=dash?1.5:2;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y)));ctx.stroke();ctx.setLineDash([])};
    const far=95;
    ray([[-s,yo],[0,yo],[far,yo-far*yo/fl]]);
    ray([[-s,yo],[far,-far*yo/s]]);
    if(Math.abs(s-fl)>0.5){const yl=yo*(-fl)/(-s+(-fl))*0+ (yo*fl/(fl-s));ray([[-s,yo],[0,yl],[far,yl]]);if(!inf&&sp<0)ray([[0,yl],[sp,yl]],1)}
    if(!inf&&sp<0){ray([[0,yo],[sp,yi]],1);ray([[0,0],[sp,yi]],1)}
    if(!inf&&Math.abs(sp)<90){ctx.globalAlpha=sp<0?.55:1;arrow(ctx,X(sp),cy,X(sp),Y(yi),sp<0?C.purple:C.green,4);ctx.globalAlpha=1}
    g('r').innerHTML=inf?'<span>object at the focal point: rays leave parallel, <b>no image</b> (image at infinity)</span>':`<span>image distance s′ = <b>${f(sp,1)} cm</b></span><span>magnification m = <b>${f(m,2)}</b></span><span><b>${sp>0?'real':'virtual'}</b>, <b>${m<0?'inverted':'upright'}</b>, <b>${Math.abs(m)>1?'enlarged':'smaller'}</b></span>${Math.abs(sp)>=90?'<span>(image is off the screen)</span>':''}`;
  });
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+' cm';cv.redraw()}));
};

/* ---- Two-source interference (ripple tank + screen) ---- */
A.doubleslit=el=>{
  const k='ds'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'l','Wavelength λ',10,40,1,20,' px')}${slider(k+'d','Source separation d',20,140,5,70,' px')}<button class="btn" id="${k}b" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  let off=null,offc=null;
  const cv=canvas(el,.55,(ctx,W,H)=>{
    const lam=+g('l').value,d=+g('d').value,tw=Math.floor(W*.7),s=3,nx=Math.ceil(tw/s),ny=Math.ceil(H/s);if(!off||off.width!==nx||off.height!==ny){off=document.createElement('canvas');off.width=nx;off.height=ny;offc=off.getContext('2d')}
    const img=offc.createImageData(nx,ny),y1=H/2-d/2,y2=H/2+d/2,kk=2*Math.PI/lam,ph=2*Math.PI*t;
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=i*s+8,y=j*s,r1=Math.hypot(x,y-y1),r2=Math.hypot(x,y-y2),v=(Math.cos(kk*r1-ph)/Math.sqrt(r1/30+1)+Math.cos(kk*r2-ph)/Math.sqrt(r2/30+1))*.5,c=Math.max(0,Math.min(255,128+v*180)),o=(j*nx+i)*4;img.data[o]=c*.55;img.data[o+1]=c*.75;img.data[o+2]=Math.min(255,c*1.1+30);img.data[o+3]=255}
    offc.putImageData(img,0,0);ctx.clearRect(0,0,W,H);ctx.imageSmoothingEnabled=true;ctx.drawImage(off,0,0,nx*s,ny*s);
    [y1,y2].forEach(y=>{ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(8,y,5,0,7);ctx.fill()});
    const sx=tw+6,gw=W-sx-6;ctx.fillStyle=ink();ctx.globalAlpha=.15;ctx.fillRect(sx,0,2,H);ctx.globalAlpha=1;
    ctx.strokeStyle='#e8590c';ctx.fillStyle='rgba(242,208,0,.35)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(sx,0);for(let y=0;y<=H;y+=2){const r1=Math.hypot(tw,y-y1),r2=Math.hypot(tw,y-y2),I=Math.cos(Math.PI*(r2-r1)/lam)**2;ctx.lineTo(sx+I*gw,y)}ctx.lineTo(sx,H);ctx.closePath();ctx.fill();ctx.stroke();
    label(ctx,'screen',sx+gw/2,14,ink(),12,'center');
    const nb=Math.floor(d/lam);g('r').innerHTML=`<span>d/λ = <b>${f(d/lam,2)}</b></span><span>bright directions on each side: up to m = <b>${nb}</b></span><span>bigger λ or smaller d: wider fringes</span><span>orange curve: intensity I ∝ cos²(φ/2)</span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){t+=.25;cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value+' px';cv.redraw()}));
};

/* ---- Diffraction: single slit and N slits ---- */
A.diffraction=el=>{
  const k='df'+(++uid);
  el.innerHTML=`<div class="ctrls">${slider(k+'n','Number of slits N',1,10,1,1)}${slider(k+'a','Slit width a',1,10,0.5,3,' μm')}${slider(k+'d','Slit spacing d (N > 1)',5,30,1,12,' μm')}${slider(k+'l','Wavelength λ',400,700,10,550,' nm')}</div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const col=wl2rgb;
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const N=+g('n').value,a=+g('a').value,d=Math.max(+g('d').value,a+0.5),lam=+g('l').value/1000,smax=0.8,gx=20,gw=W-40,by=H*.72,gh=H*.62,X=s=>gx+(s+smax)/(2*smax)*gw;
    ctx.strokeStyle=ink();ctx.globalAlpha=.4;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(gx,by);ctx.lineTo(gx+gw,by);ctx.stroke();ctx.globalAlpha=1;
    const I=s=>{const b=Math.PI*a*s/lam,env=Math.abs(b)<1e-9?1:(Math.sin(b)/b)**2;if(N===1)return env;const p=Math.PI*d*s/lam,den=Math.sin(p),arr=Math.abs(den)<1e-9?1:(Math.sin(N*p)/(N*den))**2;return env*arr};
    const c=col(+g('l').value);ctx.fillStyle=c;ctx.globalAlpha=.25;ctx.beginPath();ctx.moveTo(X(-smax),by);for(let i=0;i<=900;i++){const s=-smax+2*smax*i/900;ctx.lineTo(X(s),by-I(s)*gh)}ctx.lineTo(X(smax),by);ctx.fill();ctx.globalAlpha=1;
    ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=900;i++){const s=-smax+2*smax*i/900;i?ctx.lineTo(X(s),by-I(s)*gh):ctx.moveTo(X(s),by-I(s)*gh)}ctx.stroke();
    for(let i=0;i<gw;i+=2){const s=-smax+2*smax*i/gw,v=Math.min(1,I(s)*1.6);ctx.fillStyle=c;ctx.globalAlpha=v;ctx.fillRect(gx+i,by+18,2,H-by-26)}ctx.globalAlpha=1;
    label(ctx,'sin θ →',gx+gw,by+14,ink(),11,'right');label(ctx,'0',X(0),by+14,ink(),11,'center');label(ctx,'what you see on the screen',gx,H-4,ink(),11);
    g('r').innerHTML=`<span>single-slit first dark: sin θ = λ/a = <b>${f(lam/a,3)}</b></span>${N>1?`<span>principal maxima: sin θ = mλ/d, spacing <b>${f(lam/d,3)}</b></span><span>${N-1} dark fringes between principal maxima</span>`:''}<span>heights normalised to the centre</span>`;
  });
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{const id=i.id.slice(k.length);g(id+'v').textContent=i.value+({n:'',a:' μm',d:' μm',l:' nm'})[id];cv.redraw()}));
};

/* ---- Light clock: time dilation and length contraction ---- */
A.lightclock=el=>{
  const k='lk'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'v','Speed of moving clock v/c',0,0.95,0.05,0.6)}<button class="btn" id="${k}b" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.6,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const b=+g('v').value,gm=1/Math.sqrt(1-b*b),hh=H*.32,top1=H*.06,top2=H*.52,mw=56,c=hh/1.0;
    const tick0=2,tick=2*gm,ph0=(t%tick0)/tick0,ph=(t%tick)/tick;
    const ly=(p,top)=>p<.5?top+hh-(p*2)*hh:top+(p-.5)*2*hh;
    ctx.fillStyle=ink();ctx.fillRect(40,top1,mw,5);ctx.fillRect(40,top1+hh,mw,5);ctx.fillStyle='#f2d000';ctx.beginPath();ctx.arc(40+mw/2,ly(ph0,top1)+2,7,0,7);ctx.fill();label(ctx,'clock at rest: ticks = '+Math.floor(t/tick0),110,top1+hh/2,ink(),13);
    const span=W-140,x0=60+((b*c*t)%span);ctx.fillStyle=ink();ctx.fillRect(x0,top2,mw/gm,5);ctx.fillRect(x0,top2+hh,mw/gm,5);
    ctx.strokeStyle='#f2d000';ctx.globalAlpha=.6;ctx.lineWidth=2;ctx.beginPath();const tt0=t-ph*tick;for(let i=0;i<=40;i++){const s=tt0+ph*tick*i/40,p=((s-tt0)/tick),xx=60+((b*c*s)%span)+mw/gm/2;if(i&&xx<60+((b*c*(s-ph*tick/40))%span)+mw/gm/2-5){ctx.moveTo(xx,ly(p,top2));continue}i?ctx.lineTo(xx,ly(p,top2)):ctx.moveTo(xx,ly(p,top2))}ctx.stroke();ctx.globalAlpha=1;
    ctx.fillStyle='#f2d000';ctx.beginPath();ctx.arc(x0+mw/gm/2,ly(ph,top2)+2,7,0,7);ctx.fill();label(ctx,'moving clock: ticks = '+Math.floor(t/tick),W-20,top2-8,ink(),13,'right');
    g('r').innerHTML=`<span>γ = <b>${f(gm,3)}</b></span><span>moving clock ticks <b>${f(gm,2)}×</b> slower</span><span>moving clock is <b>${f(100/gm,0)}%</b> as wide (length contraction)</span><span>light always moves at c: the slanted path takes longer</span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){t+=.5;cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  g('v').addEventListener('input',()=>{g('vv').textContent=g('v').value;t=0;cv.redraw()});
};

/* ---- Photoelectric effect ---- */
A.photoelectric=el=>{
  const k='pe'+(++uid);let run=false,last=0,P=[],E=[],acc=0;
  el.innerHTML=`<div class="ctrls"><label>Metal<select id="${k}m"><option value="2.1">cesium (φ = 2.1 eV)</option><option value="2.3" selected>potassium (φ = 2.3 eV)</option><option value="4.3">zinc (φ = 4.3 eV)</option><option value="5.1">gold (φ = 5.1 eV)</option></select></label>${slider(k+'l','Wavelength λ',150,700,10,400,' nm')}${slider(k+'i','Brightness',1,10,1,5)}<button class="btn" id="${k}b" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const col=wl2rgb;
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const phi=+g('m').value,lam=+g('l').value,Eph=1240/lam,K=Eph-phi,mx=W*.55,c=col(lam);
    ctx.fillStyle='#9aa5c4';ctx.fillRect(20,H*.7,mx-20,H*.25);label(ctx,'metal',30,H*.9,'#fff',13);
    ctx.strokeStyle=c;ctx.lineWidth=2;P.forEach(p=>{ctx.beginPath();for(let i=0;i<=12;i++){const x=p.x-i*3,y=p.y-i*3;ctx.lineTo(x+3*Math.sin(i*1.6),y)}ctx.stroke()});
    ctx.fillStyle=C.blue;E.forEach(e=>{ctx.beginPath();ctx.arc(e.x,e.y,4,0,7);ctx.fill()});
    const gx=mx+40,gw=W-gx-20,gy=H-30,gh=H-60,fmax=2.0,X=f=>gx+f/fmax*gw,Y=v=>gy-v/6*gh;ctx.strokeStyle=ink();ctx.globalAlpha=.5;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(gx,gy-gh);ctx.lineTo(gx,gy);ctx.lineTo(gx+gw,gy);ctx.stroke();ctx.globalAlpha=1;
    const f0=phi/4.136;ctx.strokeStyle=C.hot;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(X(f0),gy);ctx.lineTo(X(fmax),Y(4.136*fmax-phi));ctx.stroke();
    const fn=299.8/lam;ctx.fillStyle=c;ctx.beginPath();ctx.arc(X(Math.min(fn,fmax)),Y(Math.max(0,K)),6,0,7);ctx.fill();
    label(ctx,'K_max (eV)',gx+4,gy-gh+12,ink(),11);label(ctx,'f (×10¹⁵ Hz)',gx+gw,gy+16,ink(),11,'right');label(ctx,'f₀',X(f0),gy+16,ink(),11,'center');
    g('r').innerHTML=`<span>photon energy hc/λ = <b>${f(Eph,2)} eV</b></span><span>${K>0?`K_max = hf − φ = <b>${f(K,2)} eV</b>, stopping potential <b>${f(K,2)} V</b>`:'<b>no electrons</b>: each photon has too little energy'}</span><span>threshold λ₀ = <b>${f(1240/phi,0)} nm</b></span><span>brightness changes how many electrons, not their energy</span>`;
  });
  const step=dt=>{const W=cv.ctx.canvas.clientWidth,H=Math.round(W*.5),mx=W*.55,phi=+g('m').value,K=1240/(+g('l').value)-phi,n=+g('i').value;acc+=dt*n*4;while(acc>1){acc--;P.push({x:20+Math.random()*(mx-80)+40,y:0})}
    P.forEach(p=>{p.x+=200*dt;p.y+=200*dt});P=P.filter(p=>{if(p.y>=H*.7){if(K>0)E.push({x:p.x,y:H*.7-4,vx:(Math.random()-.5)*60,vy:-Math.sqrt(K)*110});return false}return true});
    E.forEach(e=>{e.x+=e.vx*dt;e.y+=e.vy*dt});E=E.filter(e=>e.y>-10&&e.x<mx+30)};
  const loop=ts=>{if(!run)return;if(last)step(Math.min(.05,(ts-last)/1000));last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM)return;run=!run;g('b').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');if(v)v.textContent=i.value+(i.id.endsWith('l')?' nm':'');E=[];cv.redraw()}));
};

/* ---- Bohr model: energy levels and emitted photons ---- */
A.bohr=el=>{
  const k='bh'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls">${slider(k+'u','Upper level n_U',2,6,1,3)}${slider(k+'l','Lower level n_L',1,5,1,2)}<button class="btn" id="${k}b" type="button">Emit photon</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const col=wl2rgb;
  const cv=canvas(el,.55,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);let nu=+g('u').value,nl=+g('l').value;if(nl>=nu){nl=nu-1;g('l').value=nl;g('lv').textContent=nl}
    const dE=13.6*(1/(nl*nl)-1/(nu*nu)),lam=1240/dE,series=['','Lyman (UV)','Balmer (visible)','Paschen (infrared)','Brackett (infrared)','Pfund (infrared)'][nl],c=col(lam);
    const cx=W*.22,cy=H/2,sc=Math.min(W*.2,H*.45)/36;ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(cx,cy,5,0,7);ctx.fill();
    for(let n=1;n<=6;n++){ctx.strokeStyle=ink();ctx.globalAlpha=n===nu||n===nl?.9:.25;ctx.lineWidth=n===nu||n===nl?2.5:1;ctx.beginPath();ctx.arc(cx,cy,n*n*sc,0,7);ctx.stroke()}ctx.globalAlpha=1;
    const p=Math.min(1,t/1.2),r=(nu*nu+(nl*nl-nu*nu)*p)*sc;ctx.fillStyle=C.blue;ctx.beginPath();ctx.arc(cx+r*Math.cos(-0.7),cy+r*Math.sin(-0.7),6,0,7);ctx.fill();
    const lx=W*.5,lw=W*.32,top=20,bot=H-30,Y=E=>top+(bot-top)*(-E/13.6);
    for(let n=1;n<=6;n++){const y=Y(-13.6/(n*n));ctx.strokeStyle=ink();ctx.globalAlpha=n===nu||n===nl?1:.35;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(lx,y);ctx.lineTo(lx+lw,y);ctx.stroke();ctx.globalAlpha=1;label(ctx,'n='+n+'  '+f(-13.6/(n*n),2)+' eV',lx+lw+6,y+4,ink(),11)}
    arrow(ctx,lx+lw*.4,Y(-13.6/(nu*nu)),lx+lw*.4,Y(-13.6/(nl*nl)),c,4);
    if(t>0){const px=lx+lw*.45+Math.min(1,t/1.2)*lw*.5;ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.beginPath();for(let i=0;i<30;i++){const x=px-i*2.5,y=(Y(-13.6/(nu*nu))+Y(-13.6/(nl*nl)))/2+5*Math.sin(i*1.2);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}
    g('r').innerHTML=`<span>photon energy = <b>${f(dE,2)} eV</b></span><span>wavelength = <b style="color:${lam>=380&&lam<=750?c:'inherit'}">${f(lam,1)} nm</b></span><span>series: <b>${series}</b></span><span>orbit radius n²a₀: <b>${f(nu*nu*0.0529,3)} → ${f(nl*nl*0.0529,3)} nm</b></span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000;last=ts;cv.redraw();if(t>2.4){run=false;return}requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{t=0.01;if(RM){t=1.5;cv.redraw();return}run=true;last=0;requestAnimationFrame(loop)});
  el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{g(i.id.slice(k.length)+'v').textContent=i.value;t=0;cv.redraw()}));
};

/* ---- Particle in a box / harmonic oscillator ---- */
A.qbox=el=>{
  const k='qb'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls"><label>System<select id="${k}s"><option value="b">particle in a box</option><option value="o">harmonic oscillator</option></select></label>${slider(k+'n','State n',1,6,1,1)}<label>Show<select id="${k}w"><option value="p">wave function ψ</option><option value="q">probability |ψ|²</option></select></label><button class="btn" id="${k}b" type="button">Play (phase)</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const herm=(n,x)=>{let h0=1,h1=2*x;if(n===0)return h0;for(let i=1;i<n;i++){const h2=2*x*h1-2*i*h0;h0=h1;h1=h2}return h1};
  const fact=n=>n<2?1:n*fact(n-1);
  const cv=canvas(el,.55,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const box=g('s').value==='b',sh=g('w').value,nSel=+g('n').value,x0=W*.1,x1=W*.7,base=H-20,top=20,ph=Math.cos(2*Math.PI*t);
    const levels=box?[1,2,3,4,5,6].map(n=>n*n):[0,1,2,3,4,5].map(n=>n+.5),Emax=box?40:6.5,Y=E=>base-(base-top)*E/Emax;
    if(box){ctx.fillStyle=ink();ctx.fillRect(x0-6,top,6,base-top);ctx.fillRect(x1,top,6,base-top);ctx.fillRect(x0,base,x1-x0,3)}else{ctx.strokeStyle=ink();ctx.lineWidth=2.5;ctx.beginPath();for(let i=0;i<=200;i++){const u=-3.6+7.2*i/200,x=x0+(x1-x0)*i/200,E=.5*u*u;i?ctx.lineTo(x,Y(Math.min(E,Emax))):ctx.moveTo(x,Y(Math.min(E,Emax)))}ctx.stroke()}
    levels.forEach((E,i)=>{ctx.strokeStyle=ink();ctx.globalAlpha=i+1===nSel?.8:.2;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x0,Y(E));ctx.lineTo(x1,Y(E));ctx.stroke();ctx.globalAlpha=1;label(ctx,'n = '+(box?i+1:i),x1+12,Y(E)+4,i+1===nSel?C.hot:ink(),11)});
    const E=levels[nSel-1],amp=box?Math.min(40,(base-top)/7):Math.min(30,(base-top)/12);ctx.strokeStyle=sh==='p'?C.blue:C.hot;ctx.fillStyle=sh==='p'?C.blue:C.hot;ctx.lineWidth=3;ctx.beginPath();
    for(let i=0;i<=300;i++){const x=x0+(x1-x0)*i/300;let v;if(box){v=Math.sin(nSel*Math.PI*i/300)}else{const n=nSel-1,u=-3.6+7.2*i/300;v=herm(n,u)*Math.exp(-u*u/2)/Math.sqrt(Math.pow(2,n)*fact(n))/0.75}const y=sh==='p'?v*ph:v*v;i?ctx.lineTo(x,Y(E)-y*amp):ctx.moveTo(x,Y(E)-y*amp)}ctx.stroke();
    const nn=box?nSel:nSel-1;
    g('r').innerHTML=box?`<span>E_n = n²E₁ = <b>${nSel*nSel} E₁</b></span><span>nodes inside: <b>${nSel-1}</b></span><span>${nSel===1?'lowest energy is not zero':'levels spread out as n²'}</span>`:`<span>E_n = (n + ½)ħω = <b>${f(nn+.5,1)} ħω</b></span><span>nodes: <b>${nn}</b></span><span>equally spaced levels; ψ leaks past the parabola</span>`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000*.5;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){t+=.25;cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Play (phase)';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');if(v)v.textContent=i.value;cv.redraw()}));
};

/* ---- Filling electron shells ---- */
A.shells=el=>{
  const k='sh'+(++uid);
  const names='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
  const order=[[1,0],[2,0],[2,1],[3,0],[3,1],[4,0],[3,2],[4,1]],L='spdf',sup=n=>String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
  el.innerHTML=`<div class="ctrls">${slider(k+'z','Atomic number Z',1,36,1,11)}</div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);let Z=+g('z').value,left=Z;const fill=order.map(([n,l])=>{const c=Math.min(left,2*(2*l+1));left-=c;return c});
    if(Z===24){fill[5]=1;fill[6]=5}if(Z===29){fill[5]=1;fill[6]=10}
    const bw=Math.min(34,W/22),bh=bw*.85;let y=H-20;
    order.forEach(([n,l],j)=>{const nb=2*l+1,e=fill[j],x0=70+(l===0?0:l===1?bw*1.6:l===2?bw*5.2:0),yy=H-20-j*(H-40)/8;
      label(ctx,n+L[l],x0-10,yy-bh/2+5,ink(),12,'right');
      for(let i=0;i<nb;i++){const x=x0+i*bw;ctx.strokeStyle=ink();ctx.globalAlpha=.6;ctx.lineWidth=1.5;ctx.strokeRect(x,yy-bh,bw-3,bh);ctx.globalAlpha=1;if(i<e)arrow(ctx,x+bw*.33,yy-3,x+bw*.33,yy-bh+3,C.blue,2);if(e>nb&&i<e-nb)arrow(ctx,x+bw*.62,yy-bh+3,x+bw*.62,yy-3,C.hot,2)}});
    const cx=W*.78,cy=H/2,shells=[0,0,0,0];order.forEach(([n],j)=>shells[n-1]+=fill[j]);ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(cx,cy,10,0,7);ctx.fill();label(ctx,String(Z),cx,cy+4,'#fff',11,'center');
    shells.forEach((c,i)=>{if(!c)return;const r=24+i*24;ctx.strokeStyle=ink();ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();ctx.globalAlpha=1;for(let q=0;q<c;q++){const a=q/c*2*Math.PI;ctx.fillStyle=C.blue;ctx.beginPath();ctx.arc(cx+r*Math.cos(a),cy+r*Math.sin(a),3.5,0,7);ctx.fill()}});
    label(ctx,names[Z-1],cx,24,ink(),20,'center');
    const conf=order.map(([n,l],j)=>fill[j]?n+L[l]+sup(fill[j]):'').filter(Boolean).join(' ');const noble=[2,10,18,36].includes(Z);
    g('r').innerHTML=`<span><b>${names[Z-1]}</b> (Z = ${Z}): <b>${conf}</b></span><span>shell counts: ${shells.filter(x=>x).join(', ')}</span><span>${noble?'<b>full shell: noble gas, unreactive</b>':[1,3,11,19].includes(Z)?'one outer s electron: very reactive':(Z===24||Z===29)?'exception: a half/full d subshell is extra stable':'each box holds at most 2 electrons (opposite spins)'}</span>`;
  });
  g('z').addEventListener('input',()=>{g('zv').textContent=g('z').value;cv.redraw()});
};

/* ---- Energy bands and thermal excitation ---- */
A.bands=el=>{
  const k='bd'+(++uid);let t=0,run=false,last=0;
  el.innerHTML=`<div class="ctrls"><label>Material<select id="${k}m"><option value="si">silicon (gap 1.12 eV)</option><option value="ge">germanium (gap 0.67 eV)</option><option value="di">diamond (gap 5.5 eV)</option><option value="cu">copper (metal)</option></select></label>${slider(k+'t','Temperature',50,800,10,300,' K')}<label>Doping<select id="${k}d"><option value="0">none (pure)</option><option value="n">n-type</option><option value="p">p-type</option></select></label><button class="btn" id="${k}b" type="button">Play</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const gaps={si:1.12,ge:0.67,di:5.5,cu:0};
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const m=g('m').value,T=+g('t').value,dop=g('d').value,Eg=gaps[m],kT=8.617e-5*T,x0=W*.08,w=W*.55,vb=H*.85,vh=H*.22,gap=Math.min(H*.4,Eg*H*.12+(m==='cu'?0:14)),cb=vb-vh-gap;
    ctx.strokeStyle=ink();ctx.lineWidth=2;ctx.strokeRect(x0,vb-vh,w,vh);ctx.fillStyle=C.blue;ctx.globalAlpha=.35;ctx.fillRect(x0,vb-vh*(m==='cu'?.5:1),w,vh*(m==='cu'?.5:1));ctx.globalAlpha=1;
    if(m!=='cu'){ctx.strokeRect(x0,cb-vh,w,vh);label(ctx,'conduction band',x0+w+8,cb-vh/2+4,ink(),12);label(ctx,'gap '+Eg+' eV',x0+w+8,(cb+vb-vh)/2+4,C.hot,12)}label(ctx,m==='cu'?'half-filled band':'valence band',x0+w+8,vb-vh/2+4,ink(),12);
    const ni=m==='cu'?0:Math.min(40,4*Math.exp(1.12/0.0517-Eg/(2*kT)));const ne=Math.round(ni)+(dop==='n'?14:0),nh=Math.round(ni)+(dop==='p'?14:0);
    let seed=3;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
    for(let i=0;i<ne;i++){const x=x0+8+rnd()*(w-16)+6*Math.sin(t*3+i),y=cb-6-rnd()*(vh-12);ctx.fillStyle=C.blue;ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill()}
    for(let i=0;i<nh;i++){const x=x0+8+rnd()*(w-16)+6*Math.sin(t*2.5+i),y=vb-vh+6+rnd()*(vh*.4);ctx.strokeStyle=C.hot;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.stroke()}
    if(dop==='n'&&m!=='cu'){ctx.strokeStyle=C.green;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(x0,cb+8);ctx.lineTo(x0+w,cb+8);ctx.stroke();ctx.setLineDash([]);label(ctx,'donor level',x0+4,cb+22,C.green,11)}
    if(dop==='p'&&m!=='cu'){ctx.strokeStyle=C.green;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(x0,vb-vh-8);ctx.lineTo(x0+w,vb-vh-8);ctx.stroke();ctx.setLineDash([]);label(ctx,'acceptor level',x0+4,vb-vh-14,C.green,11)}
    g('r').innerHTML=`<span>kT = <b>${f(kT,3)} eV</b></span><span>${m==='cu'?'<b>metal</b>: plenty of free electrons at any temperature':m==='di'?'<b>insulator</b>: gap ≫ kT, almost no carriers':`<b>semiconductor</b>: carriers ∝ e^(−E_g/2kT), rise fast with T`}</span><span>blue dots: conduction electrons; orange rings: holes (numbers illustrative)</span>${dop!=='0'&&m!=='cu'?`<span>${dop==='n'?'extra electrons from donors':'extra holes from acceptors'}</span>`:''}`;
  });
  const loop=ts=>{if(!run)return;if(last)t+=(ts-last)/1000;last=ts;cv.redraw();requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM)return;run=!run;g('b').textContent=run?'Pause':'Play';if(run){last=0;requestAnimationFrame(loop)}});
  el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{const v=g(i.id.slice(k.length)+'v');if(v)v.textContent=i.value+' K';cv.redraw()}));
};

/* ---- Radioactive decay ---- */
A.decay=el=>{
  const k='rd'+(++uid);let t=0,run=false,last=0,alive=[],hist=[];const N0=400;
  el.innerHTML=`<div class="ctrls">${slider(k+'h','Half-life',1,8,0.5,3,' s')}<button class="btn" id="${k}b" type="button">Start</button><button class="btn" id="${k}z" type="button">Reset</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const reset=()=>{t=0;alive=Array(N0).fill(1);hist=[[0,N0]]};reset();
  const cv=canvas(el,.5,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const Th=+g('h').value,cols=20,cs=Math.min((W*.42)/cols,(H-20)/20),n=alive.reduce((a,b)=>a+b,0);
    alive.forEach((a,i)=>{const x=10+(i%cols)*cs+cs/2,y=10+Math.floor(i/cols)*cs+cs/2;ctx.fillStyle=a?C.hot:C.blue;ctx.globalAlpha=a?1:.25;ctx.beginPath();ctx.arc(x,y,cs*.38,0,7);ctx.fill()});ctx.globalAlpha=1;
    const gx=W*.5,gw=W*.47,gy=H-26,gh=H-46,Tm=5*Th,X=s=>gx+s/Tm*gw,Y=v=>gy-v/N0*gh;ctx.strokeStyle=ink();ctx.globalAlpha=.5;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(gx,gy-gh);ctx.lineTo(gx,gy);ctx.lineTo(gx+gw,gy);ctx.stroke();ctx.globalAlpha=1;
    ctx.setLineDash([5,4]);ctx.strokeStyle=C.blue;ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=200;i++){const s=Tm*i/200;i?ctx.lineTo(X(s),Y(N0*Math.pow(.5,s/Th))):ctx.moveTo(X(s),Y(N0))}ctx.stroke();ctx.setLineDash([]);
    ctx.strokeStyle=C.hot;ctx.lineWidth=2.5;ctx.beginPath();hist.forEach(([s,v],i)=>i?ctx.lineTo(X(Math.min(s,Tm)),Y(v)):ctx.moveTo(X(s),Y(v)));ctx.stroke();
    for(let m=1;m<=4;m++)label(ctx,m+'T½',X(m*Th),gy+16,ink(),10,'center');label(ctx,'N',gx-12,gy-gh+10,ink(),12);
    g('r').innerHTML=`<span>t = <b>${f(t,1)} s</b> = <b>${f(t/Th,2)}</b> half-lives</span><span>undecayed: <b>${n}</b> of ${N0}</span><span>expected N₀(½)^(t/T½) = <b>${f(N0*Math.pow(.5,t/Th),0)}</b></span><span>orange: simulation · dashed blue: formula</span>`;
  });
  const step=dt=>{const lam=Math.LN2/(+g('h').value);t+=dt;alive=alive.map(a=>a&&Math.random()>lam*dt?1:0);hist.push([t,alive.reduce((a,b)=>a+b,0)])};
  const loop=ts=>{if(!run)return;if(last)step(Math.min(.05,(ts-last)/1000));last=ts;cv.redraw();if(t>5*(+g('h').value)){run=false;g('b').textContent='Start';return}requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){for(let i=0;i<40;i++)step(.05);cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Start';if(run){last=0;requestAnimationFrame(loop)}});
  g('z').addEventListener('click',()=>{run=false;g('b').textContent='Start';reset();cv.redraw()});
  g('h').addEventListener('input',()=>{g('hv').textContent=g('h').value+' s';run=false;g('b').textContent='Start';reset();cv.redraw()});
};

/* ---- Expanding universe (Hubble's law) ---- */
A.hubble=el=>{
  const k='hb'+(++uid);let s=1,run=false,last=0,home=0;
  const pts=[];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<46;i++)pts.push([rnd()*2-1,rnd()*2-1]);pts[0]=[0.05,-0.02];
  el.innerHTML=`<div class="ctrls">${slider(k+'h','Expansion rate H',0.2,1.5,0.1,0.6,'')}<button class="btn" id="${k}b" type="button">Expand</button><button class="btn" id="${k}z" type="button">Reset</button></div><div class="read" id="${k}r"></div>`;
  const g=i=>el.querySelector('#'+k+i);
  const cv=canvas(el,.55,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);const H0=+g('h').value,cx=W*.32,cy=H/2,sc=Math.min(W*.3,H*.45)*.55*s,hp=pts[home];
    ctx.strokeStyle=ink();ctx.globalAlpha=.12;ctx.lineWidth=1;for(let i=-6;i<=6;i++){ctx.beginPath();ctx.moveTo(cx+i*sc*.35,0);ctx.lineTo(cx+i*sc*.35,H);ctx.stroke();ctx.beginPath();ctx.moveTo(0,cy+i*sc*.35);ctx.lineTo(W*.64,cy+i*sc*.35);ctx.stroke()}ctx.globalAlpha=1;
    ctx.save();ctx.beginPath();ctx.rect(0,0,W*.64,H);ctx.clip();
    const data=[];
    pts.forEach((p,i)=>{const x=cx+(p[0]-hp[0])*sc,y=cy+(p[1]-hp[1])*sc,dx=(p[0]-hp[0])*s,dy=(p[1]-hp[1])*s,d=Math.hypot(dx,dy);
      if(i!==home){arrow(ctx,x,y,x+(x-cx)*H0*.35,y+(y-cy)*H0*.35,C.hot,1.6);data.push([d,H0*d])}
      ctx.fillStyle=i===home?C.green:C.blue;ctx.beginPath();ctx.arc(x,y,i===home?7:4.5,0,7);ctx.fill()});
    ctx.restore();label(ctx,'● you (click any galaxy to move)',10,18,C.green,11);
    const gx=W*.7,gw=W*.27,gy=H-30,gh=H-60,dm=Math.max(...data.map(q=>q[0]))*1.05;ctx.strokeStyle=ink();ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(gx,gy-gh);ctx.lineTo(gx,gy);ctx.lineTo(gx+gw,gy);ctx.stroke();ctx.globalAlpha=1;
    data.forEach(([d,v])=>{ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(gx+d/dm*gw,gy-v/(1.5*dm)*gh,3,0,7);ctx.fill()});
    ctx.strokeStyle=C.blue;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+gw,gy-H0/1.5*gh);ctx.stroke();
    label(ctx,'distance d',gx+gw,gy+18,ink(),11,'right');label(ctx,'speed v',gx,gy-gh-8,ink(),11);label(ctx,'v = H d',gx+gw*.5,gy-H0/1.5*gh*.5-12,C.blue,12,'center');
    g('r').innerHTML=`<span>scale factor <b>${f(s,2)}</b></span><span>every galaxy recedes with v ∝ d</span><span>click another galaxy: the pattern looks the same from there</span>`;
  });
  el.querySelector("canvas").addEventListener('click',e=>{const cvs=el.querySelector("canvas"),r=cvs.getBoundingClientRect(),z=r.width/cvs.clientWidth,W=cvs.clientWidth,H=cvs.clientHeight,cx=W*.32,cy=H/2,sc=Math.min(W*.3,H*.45)*.55*s,hp=pts[home];let best=-1,bd=400;pts.forEach((p,i)=>{const x=cx+(p[0]-hp[0])*sc,y=cy+(p[1]-hp[1])*sc,d=(x-(e.clientX-r.left)/z)**2+(y-(e.clientY-r.top)/z)**2;if(d<bd){bd=d;best=i}});if(best>=0){home=best;cv.redraw()}});
  const loop=ts=>{if(!run)return;if(last)s*=1+(+g('h').value)*.25*Math.min(.05,(ts-last)/1000);last=ts;if(s>2.6){run=false;g('b').textContent='Expand'}cv.redraw();if(run)requestAnimationFrame(loop)};
  g('b').addEventListener('click',()=>{if(RM){s=Math.min(2.6,s*1.3);cv.redraw();return}run=!run;g('b').textContent=run?'Pause':'Expand';if(run){last=0;requestAnimationFrame(loop)}});
  g('z').addEventListener('click',()=>{run=false;s=1;g('b').textContent='Expand';cv.redraw()});
  g('h').addEventListener('input',()=>{g('hv').textContent=g('h').value;cv.redraw()});
};

window.PT_ANIM=A;
})();
