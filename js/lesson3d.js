/* Physicstos 3D video lessons.
   A live 3D scene synchronised to a recorded narration track, shown in a full video player:
   timeline with part markers, time display, seek, skip ±10 s, parts menu, speed, captions, volume, full screen, keyboard.
   Lessons: window.PT_LESSONS[key] = {title, scene, audio, steps:[{h, say, eq?, cam?}]}
   Timing:  window.PT_TIMELINE[key] = {dur, steps:[{start,end,sents:[[t0,t1,text]]}]}  (made when the narration is recorded)
   Scenes:  window.PT_SCENES[name](kit, lesson) -> {view, update(t, step, stepT, stepObj) -> labels, enter?(step)} */
(()=>{
let THREE=null,active=null;
const loadThree=()=>THREE?Promise.resolve(THREE):import(new URL('js/three.module.min.js',document.baseURI).href).then(m=>THREE=m);
const mmss=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tex=s=>{try{return window.katex?katex.renderToString(s,{throwOnError:false,displayMode:true}):esc(s)}catch(e){return esc(s)}};
let PREF={vol:1,muted:false,cc:true,rate:1};try{Object.assign(PREF,JSON.parse(localStorage.getItem('pt-video')||'{}'))}catch(e){}
const savePref=()=>{try{localStorage.setItem('pt-video',JSON.stringify(PREF))}catch(e){}};

function kit(T,scene){
 const mat=(c,o={})=>new T.MeshPhysicalMaterial(Object.assign({color:c,roughness:.35,metalness:.05,clearcoat:.6,clearcoatRoughness:.3},o));
 const arrow=(color,thick=.06)=>{const g=new T.Group(),m=mat(color,{emissive:color,emissiveIntensity:.25}),sh=new T.Mesh(new T.CylinderGeometry(thick,thick,1,18),m),hd=new T.Mesh(new T.ConeGeometry(thick*2.6,thick*7,24),m);sh.castShadow=hd.castShadow=true;g.add(sh,hd);scene.add(g);
  const up=new T.Vector3(0,1,0);g.set=(from,vec)=>{const L=vec.length();if(L<1e-4){g.visible=false;return g}const hl=Math.min(thick*7,L*.45);sh.scale.set(1,L-hl,1);sh.position.set(0,(L-hl)/2,0);hd.position.set(0,L-hl/2,0);g.position.copy(from);g.quaternion.setFromUnitVectors(up,vec.clone().normalize());return g};return g};
 const ball=(color,r=.25)=>{const m=new T.Mesh(new T.SphereGeometry(r,40,24),mat(color,{metalness:.2,clearcoat:1}));m.castShadow=true;scene.add(m);return m};
 const box=(color,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(x,y,z),mat(color));m.castShadow=true;m.receiveShadow=true;scene.add(m);return m};
 const trail=(color,n=400)=>{const g=new T.BufferGeometry(),p=new Float32Array(n*3);g.setAttribute('position',new T.BufferAttribute(p,3));g.setDrawRange(0,0);const l=new T.Line(g,new T.LineBasicMaterial({color,transparent:true,opacity:.9}));scene.add(l);let k=0;
  l.push=v=>{if(k>=n){p.copyWithin(0,3);k=n-1}p[k*3]=v.x;p[k*3+1]=v.y;p[k*3+2]=v.z;k++;g.setDrawRange(0,k);g.attributes.position.needsUpdate=true};l.clear=()=>{k=0;g.setDrawRange(0,0)};return l};
 const line=(color,pts,dashed)=>{const g=new T.BufferGeometry().setFromPoints(pts);const m=dashed?new T.LineDashedMaterial({color,dashSize:.25,gapSize:.15}):new T.LineBasicMaterial({color});const l=new T.Line(g,m);if(dashed)l.computeLineDistances();scene.add(l);
  l.setPts=ps=>{l.geometry.setFromPoints(ps);if(dashed)l.computeLineDistances()};return l};
 const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 return {T,mat,arrow,ball,box,trail,line,V,scene};
}

function mount(el,key){
 const L=(window.PT_LESSONS||{})[key];if(!L)return;
 const TL=(window.PT_TIMELINE||{})[key];
 const dur=TL?TL.dur:0;
 el.innerHTML=`<div class="vp" tabindex="-1">
 <div class="vp-stage"><canvas></canvas><div class="vp-labels"></div>
  <div class="vp-title"><small>Physicstos · 3D lesson</small><b>${esc(L.title)}</b></div>
  <div class="vp-eq" hidden></div><div class="vp-cap" aria-live="polite"></div>
  <button class="vp-big" type="button" aria-label="Play ${esc(L.title)}"><svg width="34" height="34" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></button>
  <div class="vp-poster"><b>${esc(L.title)}</b><small>${dur?mmss(dur)+' · ':''}${L.steps.length} parts · narrated · drag to turn the 3D scene</small></div>
  <div class="vp-end" hidden><b>Lesson complete</b><button type="button" data-a="replay">↺ Watch again</button></div>
  <div class="vp-menu" hidden><b>Parts</b>${L.steps.map((s,i)=>`<button type="button" data-part="${i}"><span>${i+1}</span>${esc(s.h||'Part '+(i+1))}<em>${TL?mmss(TL.steps[i].start):''}</em></button>`).join('')}</div>
 </div>
 <div class="vp-ctl">
  <div class="vp-tl" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="${Math.round(dur)}" aria-valuenow="0"><div class="vp-track"><i class="vp-fill"></i>${TL?TL.steps.map(s=>`<b style="left:${s.start/dur*100}%"></b>`).join(''):''}</div><div class="vp-knob"></div><div class="vp-tip" hidden></div></div>
  <div class="vp-row">
   <button type="button" data-a="play" class="vp-pp" aria-label="Play" title="Play (space)">▶</button>
   <button type="button" data-a="back" aria-label="Back 10 seconds" title="Back 10 s (J)">↺10</button>
   <button type="button" data-a="fwd" aria-label="Forward 10 seconds" title="Forward 10 s (L)">10↻</button>
   <button type="button" data-a="prev" aria-label="Previous part" title="Previous part (P)">⏮</button>
   <button type="button" data-a="next" aria-label="Next part" title="Next part (N)">⏭</button>
   <span class="vp-time"><b>0:00</b> / ${mmss(dur)}</span>
   <span class="vp-part"></span>
   <span class="vp-sp"></span>
   <button type="button" data-a="mute" aria-label="Mute" title="Mute (M)">🔊</button><input class="vp-vol" type="range" min="0" max="1" step="0.05" value="${PREF.vol}" aria-label="Volume">
   <button type="button" data-a="cc" aria-pressed="${PREF.cc}" title="Captions (C)">CC</button>
   <select aria-label="Playback speed" title="Speed">${[.75,1,1.25,1.5,2].map(r=>`<option value="${r}"${r==PREF.rate?' selected':''}>${r}×</option>`).join('')}</select>
   <button type="button" data-a="menu" aria-label="Parts list" title="Parts">☰</button>
   <button type="button" data-a="full" aria-label="Full screen" title="Full screen (F)">⛶</button>
  </div></div></div>`;
 const go=()=>start(el,L,key,TL);
 el.querySelector('.vp-big').onclick=go;el.querySelector('.vp-poster').onclick=go;
 el.querySelector('.vp-ctl').addEventListener('click',e=>{if(!el._vp)go()},{once:true});
}

function start(el,L,key,TL){
 if(el._vp)return;el._vp=1;if(active&&active.el!==el)active.stop();
 const $=s=>el.querySelector(s),vp=$('.vp'),stage=$('.vp-stage'),cv=$('canvas'),labs=$('.vp-labels'),cap=$('.vp-cap'),eqd=$('.vp-eq'),title=$('.vp-title'),big=$('.vp-big'),poster=$('.vp-poster'),endc=$('.vp-end'),menu=$('.vp-menu');
 const tl=$('.vp-tl'),fill=$('.vp-fill'),knob=$('.vp-knob'),tip=$('.vp-tip'),pp=$('.vp-pp'),tnow=$('.vp-time b'),partEl=$('.vp-part'),vol=$('.vp-vol');
 poster.innerHTML='<b>Loading…</b>';vp.classList.add('started');
 const audio=new Audio();audio.preload='auto';let timer=null;
 const dur=TL?TL.dur:L.steps.length*12;
 /* clock: the narration track, or a silent timer if the audio can't play */
 const clock={t:0,playing:false,useTimer:!L.audio||!TL,last:0,
  get(){return this.useTimer?this.t:audio.currentTime},
  set(v){v=Math.max(0,Math.min(dur-.05,v));if(this.useTimer)this.t=v;else audio.currentTime=v},
  play(){this.playing=true;if(!this.useTimer){const p=audio.play();p&&p.catch(()=>{this.useTimer=true;this.t=audio.currentTime||0;})}this.last=performance.now()},
  pause(){this.playing=false;if(!this.useTimer)audio.pause()},
  tick(){if(this.useTimer&&this.playing){const n=performance.now();this.t+=(n-this.last)/1000*PREF.rate;this.last=n;if(this.t>=dur){this.t=dur;this.playing=false;this.onEnd&&this.onEnd()}}}};
 if(L.audio&&TL){fetch(new URL(L.audio,document.baseURI).href).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{const t=audio.currentTime,was=clock.playing;audio.src=URL.createObjectURL(b);audio.currentTime=t;if(was)audio.play().catch(()=>{})}).catch(()=>{});audio.src=new URL(L.audio,document.baseURI).href;audio.volume=PREF.vol;audio.muted=PREF.muted;audio.playbackRate=PREF.rate;audio.onended=()=>{clock.playing=false;clock.onEnd&&clock.onEnd()};audio.onerror=()=>{clock.useTimer=true;clock.t=0}}
 const stepAt=t=>{if(!TL)return Math.min(L.steps.length-1,Math.floor(t/12));let i=0;TL.steps.forEach((s,j)=>{if(t>=s.start-.01)i=j});return i};
 const capAt=t=>{if(!TL)return L.steps[stepAt(t)].say;for(const s of TL.steps)for(const c of s.sents)if(t>=c[0]-.05&&t<c[1]+.25)return c[2];return ''};

 loadThree().then(T=>{
  poster.remove();
  const renderer=new T.WebGLRenderer({canvas:cv,antialias:true});renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  const scene=new T.Scene();scene.background=new T.Color(0x0b1020);scene.fog=new T.Fog(0x0b1020,26,60);
  const cam=new T.PerspectiveCamera(42,16/9,.1,200);
  scene.add(new T.HemisphereLight(0xdfe7ff,0x2a3358,.9));const sun=new T.DirectionalLight(0xfff4e6,2.2);sun.position.set(7,14,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=4;Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16});scene.add(sun);
  const rim=new T.DirectionalLight(0x7d97ff,.8);rim.position.set(-8,6,-10);scene.add(rim);
  const K=kit(T,scene);const S=window.PT_SCENES[L.scene](K,L);
  const base=Object.assign({r:14,th:.9,ph:.42,tx:0,ty:1.5,tz:0},S.view||{});const view={...base},goal={...base};
  let raf=0,dead=false,drag=null,curStep=-1,lastLab={},idle=0,seeking=false,userCam=false;
  const placeCam=()=>{cam.position.set(view.tx+view.r*Math.cos(view.ph)*Math.sin(view.th),view.ty+view.r*Math.sin(view.ph),view.tz+view.r*Math.cos(view.ph)*Math.cos(view.th));cam.lookAt(view.tx,view.ty,view.tz)};
  const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight||Math.round(w*9/16);renderer.setSize(w,h,false);cam.aspect=w/h;if(PREF.cc)cam.setViewOffset(w,h,0,h*.09,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix()};window.__vpResize=resize;
  const ro=new ResizeObserver(resize);ro.observe(stage);resize();
  const drawLabels=list=>{const w=cv.clientWidth,h=cv.clientHeight,seen=new Set();list.forEach(([id,pos,text,color])=>{seen.add(id);let d=lastLab[id];if(!d){d=lastLab[id]=document.createElement('span');labs.append(d)}const p=pos.clone().project(cam);d.style.display=p.z<1?'':'none';d.style.left=((p.x+1)/2*w)+'px';d.style.top=((1-p.y)/2*h)+'px';d.style.color=color||'#fff';d.textContent=text});Object.keys(lastLab).forEach(k=>{if(!seen.has(k)){lastLab[k].remove();delete lastLab[k]}})};
  const setPP=()=>{pp.textContent=clock.playing?'⏸':'▶';pp.setAttribute('aria-label',clock.playing?'Pause':'Play');vp.classList.toggle('playing',clock.playing);big.hidden=clock.playing};
  clock.onEnd=()=>{setPP();endc.hidden=false};
  const enterStep=i=>{curStep=i;const s=L.steps[i];S.enter&&S.enter(i,s);userCam=false;Object.assign(goal,base,s.cam||{});
   partEl.textContent=`${i+1}/${L.steps.length} · ${s.h||''}`;menu.querySelectorAll('[data-part]').forEach((b,j)=>b.classList.toggle('on',j===i));
   if(s.eq){eqd.innerHTML=tex(s.eq);eqd.hidden=false}else eqd.hidden=true};
  const updateUI=t=>{const f=dur?t/dur:0;fill.style.width=f*100+'%';knob.style.left=f*100+'%';tnow.textContent=mmss(t);tl.setAttribute('aria-valuenow',Math.round(t));tl.setAttribute('aria-valuetext',mmss(t)+' of '+mmss(dur));
   cap.textContent=PREF.cc?capAt(t):'';cap.hidden=!PREF.cc||!cap.textContent;title.style.opacity=t<1.5?1:Math.max(0,1-(t-1.5)/.6)};
  let lastT=-1;
  const frame=()=>{if(dead)return;if(!el.isConnected){stop();return}raf=requestAnimationFrame(frame);clock.tick();
   const t=clock.get(),i=stepAt(t);if(i!==curStep)enterStep(i);
   const k=.06;['r','th','ph','tx','ty','tz'].forEach(p=>{if(!userCam)view[p]+=(goal[p]-view[p])*k});
   if(clock.playing&&!drag&&S.autoTurn&&!userCam)base.th+=.0006,goal.th=base.th;
   placeCam();const st=TL?t-TL.steps[i].start:t%12;const lab=S.update(t,i,st,L.steps[i])||[];renderer.render(scene,cam);drawLabels(lab);
   if(t!==lastT){updateUI(t);lastT=t}
   if(clock.playing){idle+=1/60;vp.classList.toggle('idle',idle>2.5&&menu.hidden)}else vp.classList.remove('idle')};
  const stop=()=>{dead=true;cancelAnimationFrame(raf);audio.pause();if(audio.src.startsWith('blob:'))URL.revokeObjectURL(audio.src);audio.src='';ro.disconnect();renderer.dispose();document.removeEventListener('keydown',keys);if(active&&active.el===el)active=null;el._vp=0};
  active={el,stop};
  const seek=v=>{clock.set(v);endc.hidden=true;if(v<.5)S.enter&&S.enter(0,L.steps[0])};
  const toggle=()=>{if(!endc.hidden){seek(0)}clock.playing?clock.pause():clock.play();setPP();idle=0};
  const part=d=>{const i=Math.max(0,Math.min(L.steps.length-1,stepAt(clock.get())+d));seek(TL?TL.steps[i].start+.01:i*12)};
  const act=a=>{idle=0;vp.classList.remove('idle');
   if(a==='play')toggle();if(a==='back')seek(clock.get()-10);if(a==='fwd')seek(clock.get()+10);if(a==='prev'){const t=clock.get(),i=stepAt(t);seek(TL&&t-TL.steps[i].start>2.5?TL.steps[i].start+.01:(TL?TL.steps[Math.max(0,i-1)].start+.01:0))}if(a==='next')part(1);
   if(a==='replay'){seek(0);clock.play();setPP()}
   if(a==='mute'){PREF.muted=!PREF.muted;audio.muted=PREF.muted;$('[data-a=mute]').textContent=PREF.muted?'🔇':'🔊';savePref()}
   if(a==='cc'){PREF.cc=!PREF.cc;$('[data-a=cc]').setAttribute('aria-pressed',PREF.cc);savePref();updateUI(clock.get());resize()}
   if(a==='menu'){menu.hidden=!menu.hidden}
   if(a==='full'){const f=vp;(document.fullscreenElement?document.exitFullscreen():(f.requestFullscreen||f.webkitRequestFullscreen||(()=>{})).call(f))?.catch?.(()=>{})}};
  vp.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){act(b.dataset.a);return}const p=e.target.closest('[data-part]');if(p){seek(TL?TL.steps[+p.dataset.part].start+.01:+p.dataset.part*12);menu.hidden=true;if(!clock.playing){clock.play();setPP()}return}if(e.target===big||e.target.closest('.vp-big')){toggle()}});
  $('.vp-ctl select').onchange=e=>{PREF.rate=+e.target.value;audio.playbackRate=PREF.rate;savePref()};
  $('[data-a=mute]').textContent=PREF.muted?'🔇':'🔊';
  vol.oninput=()=>{PREF.vol=+vol.value;audio.volume=PREF.vol;if(PREF.vol>0&&PREF.muted){PREF.muted=false;audio.muted=false;$('[data-a=mute]').textContent='🔊'}savePref()};
  /* timeline scrubbing */
  const tAt=e=>{const r=tl.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*dur};
  tl.addEventListener('pointerdown',e=>{seeking=true;tl.setPointerCapture(e.pointerId);seek(tAt(e))});
  tl.addEventListener('pointermove',e=>{const t=tAt(e),i=stepAt(t);tip.hidden=false;tip.style.left=(t/dur*100)+'%';tip.textContent=`${mmss(t)} · ${L.steps[i].h||'Part '+(i+1)}`;if(seeking)seek(t)});
  tl.addEventListener('pointerup',()=>seeking=false);tl.addEventListener('pointerleave',()=>tip.hidden=true);
  tl.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){seek(clock.get()-5);e.preventDefault()}if(e.key==='ArrowRight'){seek(clock.get()+5);e.preventDefault()}if(e.key==='Home')seek(0);if(e.key==='End')seek(dur-.1)});
  /* drag to turn the scene, click to pause */
  let down=null;
  cv.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,moved:false};drag={x:e.clientX,y:e.clientY,th:view.th,ph:view.ph};cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{idle=0;vp.classList.remove('idle');if(!drag)return;if(Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)>4){down&&(down.moved=true);userCam=true}view.th=drag.th-(e.clientX-drag.x)*.008;view.ph=Math.max(.05,Math.min(1.45,drag.ph+(e.clientY-drag.y)*.006))});
  cv.addEventListener('pointerup',()=>{if(down&&!down.moved)toggle();drag=null;down=null});
  vp.addEventListener('pointermove',()=>{idle=0;vp.classList.remove('idle')});
  const keys=e=>{if(!el.isConnected||active?.el!==el)return;if(/input|select|textarea/i.test(document.activeElement.tagName)&&document.activeElement!==vol)return;const k=e.key.toLowerCase();
   const map={' ':'play','k':'play','j':'back','l':'fwd','m':'mute','c':'cc','f':'full','n':'next','p':'prev'};
   if(document.activeElement===tl&&(k==='arrowleft'||k==='arrowright'))return;
   if(map[k]&&(vp.contains(document.activeElement)||document.fullscreenElement===vp||document.activeElement===document.body&&clock.playing)){e.preventDefault();act(map[k])}
   if((k==='arrowleft'||k==='arrowright')&&(vp.contains(document.activeElement)||document.fullscreenElement===vp)){e.preventDefault();seek(clock.get()+(k==='arrowleft'?-5:5))}
   if(/^[0-9]$/.test(k)&&vp.contains(document.activeElement))seek(dur*(+k)/10)};
  document.addEventListener('keydown',keys);
  enterStep(0);updateUI(0);setPP();
  clock.play();setPP();vp.focus({preventScroll:true});raf=requestAnimationFrame(frame);
 }).catch(()=>{poster.innerHTML='<b>The 3D scene could not load in this browser.</b><small>The notes and figures cover the same ideas.</small>'});
}
window.PT_3D={mount,stopAll:()=>{if(active)active.stop()}};
})();
