/* Physicstos app: routing, rendering, search, practice and progress. */
{
const S=window.PT_SECTIONS,BOOK=window.PT_CH,TK=window.PT_TOOLKIT,AN=window.PT_ANIM;
const CH=[];S.forEach(s=>s.ch.forEach(([n,t,tp])=>CH.push({n,t,tp:tp.split('; '),s})));
const $=i=>document.getElementById(i),V=$('view');
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\s+/g,' ').trim()};

/* ---------- progress (kept in this browser only) ---------- */
let DONE={};try{DONE=JSON.parse(localStorage.getItem('pt-done')||'{}')}catch(e){}
const saveDone=()=>{try{localStorage.setItem('pt-done',JSON.stringify(DONE))}catch(e){}};
const chProg=n=>{const b=BOOK[n];if(!b)return null;const tot=b.topics.length,d=b.topics.filter((_,i)=>DONE[n+'-'+(i+1)]).length;return{d,tot}};

/* ---------- shared bits ---------- */
const ICON={notes:['#2448d8','✎'],key:['#2448d8','='],deriv:['#ff5a36','∂'],fig:['#0f9d8a','◩'],anim:['#7b2ff2','▶'],hist:['#e8590c','⌛'],video:['#111827','◉'],work:['#2448d8','#'],short:['#0f9d8a','?'],mcq:['#d6336c','✓'],easy:['#0f9d8a','☺'],life:['#e8590c','⌂'],oops:['#e5383b','!']};
const lab=(k,t)=>`<div class="lab"><span style="background:${ICON[k][0]}">${ICON[k][1]}</span>${t}</div>`;
const art=`<svg class="art" viewBox="0 0 600 460" role="img" aria-label="Atom with orbiting electrons, a wave and a projectile path, with famous equations">
<g fill="none" stroke="#fff" stroke-width="2">
<circle cx="300" cy="220" r="175" opacity=".14"/><circle cx="300" cy="220" r="125" opacity=".22"/>
<g class="spin"><ellipse cx="300" cy="220" rx="205" ry="70" opacity=".75"/><ellipse cx="300" cy="220" rx="205" ry="70" transform="rotate(60 300 220)" opacity=".75"/><ellipse cx="300" cy="220" rx="205" ry="70" transform="rotate(120 300 220)" opacity=".75"/>
<circle cx="505" cy="220" r="9" fill="#fff" stroke="none"/><circle cx="197" cy="42" r="9" fill="#fff" stroke="none"/><circle cx="197" cy="398" r="9" fill="#fff" stroke="none"/></g>
<path d="M10 420c30-40 60-40 90 0s60 40 90 0 60-40 90 0 60 40 90 0 60-40 90 0 60 40 90 0 60-40 90 0" stroke="#ff5a36" stroke-width="4"/>
<path d="M30 340Q170 40 330 340" stroke-dasharray="6 9" opacity=".75"/>
</g>
<circle cx="300" cy="220" r="24" fill="#ff5a36"/>
<g fill="#fff" font-family="Sora,sans-serif" font-size="21" opacity=".95">
<text x="16" y="60">F = ma</text><text x="455" y="60">E = mc²</text><text x="430" y="450">∇·E = ρ/ε₀</text><text x="16" y="250">v = v₀ + at</text><text x="470" y="320">λ = h/p</text>
</g></svg>`;

/* ---------- views ---------- */
function home(){
 const written=Object.keys(BOOK).length,tq=Object.values(BOOK).reduce((a,b)=>a+b.topics.reduce((x,t)=>x+(t.mcq||[]).length+(t.short||[]).length+(t.worked||[]).length,0),0);
 V.innerHTML=`<section class="hero"><div class="wrap"><div>
 <div class="logo"><span>your logo</span><small>Logo spot ready for your own logo</small></div>
 <h1>Physicstos</h1>
 <p class="sub">Every part of physics, explained step by step, in plain words.</p>
 <a class="cta" href="#sections">Start reading →</a>
 <div class="by"><i></i>Developed by Santosh Thapa</div></div>
 <div>${art}</div></div></section>
 <section class="stats"><div class="wrap"><div><b>${S.length}</b><span>sections</span></div><div><b>${CH.length}</b><span>chapters</span></div><div><b>${CH.reduce((a,c)=>a+c.tp.length,0)}</b><span>topics planned</span></div><div><b>${tq}</b><span>questions so far, in ${written} chapters</span></div></div></section>
 <section class="band" id="sections"><div class="wrap"><h2>Choose a section</h2><p class="lead">Six parts that take you from the basics of measurement all the way to quarks and the Big Bang. Tap one to see its chapters.</p>
 <div class="grid">${S.map(s=>`<a class="card" href="#sec-${s.id}" style="background:${s.c}"><h3>${s.name}</h3><p>${s.d}</p><span class="n">Chapters ${s.ch[0][0]}–${s.ch[s.ch.length-1][0]}</span><svg viewBox="0 0 120 120" aria-hidden="true">${s.icon}</svg></a>`).join('')}
 <a class="card" href="#toolkit" style="background:#0b1020"><h3>Physics Toolkit</h3><p>Units, prefixes, constants, conversions, Greek letters and the math you need, all on one page.</p><span class="n">Reference</span><svg viewBox="0 0 120 120" aria-hidden="true"><rect x="20" y="20" width="80" height="80" rx="12" fill="none" stroke="#fff" stroke-width="8"/><path d="M40 50h40M40 70h25" stroke="#fff" stroke-width="8"/></svg></a></div></div></section>
 <section class="band alt"><div class="wrap"><h2>How every topic is built</h2><p class="lead">Each topic follows the same path, so you always know where to look.</p>
 <div class="parts">${[['key','In one line','A single sentence that holds the whole idea, for quick revision.'],['notes','Clear notes','The idea in plain words, with no step skipped.'],['easy','Think of it like this','An everyday picture that makes the idea click.'],['key','Key formulas','The important equations, boxed so they stand out.'],['deriv','Full derivations','Every line of working, numbered step by step.'],['fig','Figures','Colourful labelled diagrams.'],['anim','Animations','Move sliders and watch the physics happen.'],['hist','History','Who found it and when, with names and dates.'],['video','3D video lesson','A voiced 3D explanation for each topic.'],['work','Worked numericals','Problems solved from start to finish.'],['short','Short questions','Quick theory checks with hidden answers.'],['mcq','Practice questions','Pick an answer, see if you are right, read the solution.'],['oops','Common mistakes','The traps students fall into, so you can avoid them.'],['life','Where you meet it','Where this physics shows up in real life and technology.'],['notes','Listen and adjust','Hear any topic read aloud; change text size, colours, font and spacing.']].map(([k,t,d])=>`<div class="part"><b><span style="background:${ICON[k][0]}">${ICON[k][1]}</span>${t}</b><p>${d}</p></div>`).join('')}</div></div></section>`;
}

function section(s){
 V.innerHTML=`<section class="shead" style="background:${s.c}"><div class="wrap"><div class="crumb"><a href="#home">Home</a> › <a href="#sections">Sections</a></div><h1>${s.name}</h1><p>${s.d}</p></div></section>
 <section class="band"><div class="wrap"><div class="chl" style="--c:${s.c}">${s.ch.map(([n,t,tp])=>{const p=chProg(n),list=tp.split('; ');return `<a href="#ch-${n}"><span class="num">${n}</span><div><h3>${esc(t)}</h3><small>${esc(list.slice(0,4).join(' · '))}${list.length>4?' …':''}</small>${p&&p.d?`<div class="pbar" title="${p.d} of ${p.tot} topics understood"><i style="width:${p.d/p.tot*100}%"></i></div>`:''}</div><span class="tag ${p?'ready':'soon'}">${p?'Ready to read':'Coming soon'}</span></a>`}).join('')}</div></div></section>`;
}

const X=window.PT_EXTRA||{};
const blk=(cls,html,hide)=>`<div class="blk ${cls}${hide?' rv-hide':''}" data-b="${cls}">${html}</div>`;
function topicHTML(c,t,i){
 const id=`ch-${c.n}-t-${i+1}`,k=c.n+'-'+(i+1),e=X[k]||{};let h=`<section class="topic" id="${id}" style="--c:${c.s.c}">
 <div class="thead"><span class="tn">${c.n}.${i+1}</span><h2>${t.title}</h2><label class="done"><input type="checkbox" data-done="${k}" ${DONE[k]?'checked':''}> I understand this</label></div>
 <div class="tools"><button class="say" type="button" data-say="${id}" aria-label="Listen to ${esc(strip(t.title))}"><span aria-hidden="true">🔊</span> Listen</button><button class="say-stop" type="button" hidden>■ Stop</button><span class="tl">${[t.deriv?'derivation':'',t.anim?'animation':'',(t.worked||[]).length?(t.worked.length+' worked'):'',((t.short||[]).length+(t.mcq||[]).length)+' questions'].filter(Boolean).join(' · ')}</span></div>
 <nav class="jump" aria-label="Jump within this topic">${[['b-notes','Notes'],['b-keys','Formulas'],['b-deriv','Derivation'],['b-fig','Figure'],['b-video',(window.PT_LESSONS||{})[k]?'3D lesson':'Video'],['b-work','Worked'],['b-num','Numericals'],['b-mcq','Practice']].filter(([c])=>c==='b-notes'||c==='b-video'||(c==='b-keys'&&t.keys)||(c==='b-deriv'&&t.deriv)||(c==='b-fig'&&t.fig)||(c==='b-work'&&t.worked)||(c==='b-num'&&t.num)||(c==='b-mcq'&&(t.mcq||t.short))).map(([c,n])=>`<button type="button" data-jump="${c}">${n}</button>`).join('')}</nav>`;
 if(e.one)h+=`<div class="one"><b>In one line</b><p>${e.one}</p></div>`;
 h+=blk('b-notes',lab('notes','Notes')+t.notes,1);
 if(e.easy)h+=blk('b-easy',lab('easy','Think of it like this')+`<div class="easy">${e.easy}</div>`,1);
 if(t.keys)h+=blk('b-keys',lab('key','Key formulas')+t.keys.map(x=>`<div class="key"><h4>${x.t}</h4>\\[${x.f}\\]</div>`).join(''));
 if(t.deriv)h+=blk('b-deriv',lab('deriv','Derivation, step by step')+t.deriv.map(d=>`<div class="deriv"><h4>${d.h}</h4>${d.fig?`<figure class="dfig">${d.fig}${d.cap?`<figcaption>${d.cap}</figcaption>`:''}</figure>`:''}${d.given?`<div class="given"><b>What we start with</b><ul>${d.given.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}${d.s.map((x,j)=>`<div class="step"><i>${j+1}</i><div>${x}</div></div>`).join('')}${d.result?`<div class="result"><b>Result</b>\\[${d.result}\\]${d.rnote?`<p>${d.rnote}</p>`:''}</div>`:''}</div>`).join(''),1);
 if(t.fig)h+=blk('b-fig',lab('fig','Figure')+`<figure>${t.fig}${t.cap?`<figcaption>${t.cap}</figcaption>`:''}</figure>`,1);
 if(t.anim)h+=blk('b-anim',lab('anim','Try it yourself')+`<div class="anim" data-anim="${t.anim}"></div>`,1);
 if(t.hist)h+=blk('b-hist',lab('hist','History')+`<div class="hist">${t.hist}</div>`,1);
 h+=blk('b-video',lab('video','3D video lesson')+((window.PT_LESSONS||{})[k]?`<div class="l3d" data-lesson="${k}"></div>`:t.video?`<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(t.video)}" title="${esc(t.title)} video" allowfullscreen loading="lazy"></iframe></div>`:`<div class="video"><div><div class="play"><svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></div><b>${t.title}: 3D voiced explanation</b><small>Video coming soon. Until then, press Listen above to hear this topic read aloud.</small></div></div>`),1);
 if(e.life)h+=blk('b-life',lab('life','Where you meet it')+`<div class="life">${e.life}</div>`,1);
 if(t.worked)h+=blk('b-work',lab('work','Worked numericals')+t.worked.map((w,j)=>`<div class="work"><div class="q">Example ${j+1}. ${w.q}</div><button class="vbtn try" type="button">Try it first, then show the solution</button><div class="wsol">${w.s.map((x,m)=>`<div class="step"><i>${m+1}</i><div>${x}</div></div>`).join('')}</div></div>`).join(''),1);
 if(t.num){const nl=t.num.map(w=>w.lvl||(w.s.length>=4?'L':'S'));const cS=nl.filter(x=>x==='S').length,cL=nl.length-cS;h+=blk('b-num',lab('work','Numerical problems')+`<div class="nfilter" role="group" aria-label="Show numericals"><button type="button" data-nf="all" aria-pressed="true">All ${t.num.length}</button><button type="button" data-nf="S" aria-pressed="false">Short ${cS}</button><button type="button" data-nf="L" aria-pressed="false">Long ${cL}</button></div><p class="numnote">Try each problem first. "Show answer" gives just the final result; "View solution" reveals the working one step at a time.</p>`+t.num.map((w,j)=>`<div class="num" data-lvl="${nl[j]}"><div class="q"><span class="ntag ${nl[j]}">${nl[j]==='L'?'Long':'Short'}</span>N${j+1}. ${w.q}</div><div class="nbtns"><button class="nb" type="button" data-n="ans">Show answer</button><button class="nb" type="button" data-n="sol">View solution</button></div><div class="nans"><b>Answer:</b> ${w.a}</div><div class="nsol">${w.s.map((x,m)=>`<div class="step" data-st="${m}"><i>${m+1}</i><div>${x}</div></div>`).join('')}<div class="nnext"><button class="nb" type="button" data-n="next">Next step →</button><button class="nb" type="button" data-n="all">Show all steps</button></div></div></div>`).join(''))}
 if(e.oops)h+=blk('b-oops',lab('oops','Common mistakes')+`<div class="oops"><ul>${e.oops.map(x=>`<li>${x}</li>`).join('')}</ul></div>`);
 if(t.mcq||t.short)h+=blk('b-mcq',lab('mcq','Practice questions')+`<p class="numnote">Pick an option to check yourself, or press "Show answer".</p>`+(t.mcq||[]).map((q,j)=>`<div class="mcq" data-a="${q.a}" data-id="${k}-${j}"><p class="q">Q${j+1}. ${q.q}</p><div class="opts">${q.o.map((o,m)=>`<button class="opt" type="button" data-m="${m}"><b>${'ABCD'[m]}</b><span>${o}</span></button>`).join('')}</div><button class="show" type="button">Just show me the answer</button><div class="sol"><p class="verdict"></p>${q.s}</div></div>`).join('')+(t.short||[]).map((q,j)=>`<div class="qa"><div class="q">Q${(t.mcq||[]).length+j+1}. ${q.q}</div><button class="vbtn" type="button">Show answer</button><div class="sol">${q.a}</div></div>`).join(''));
 return h+'</section>';
}

function chapter(c,goTo){
 const i=CH.indexOf(c),p=CH[i-1],nx=CH[i+1],b=BOOK[c.n];let body,toc;
 if(b){
  body=`<p class="intro">${b.intro}</p>`+b.topics.map((t,j)=>topicHTML(c,t,j)).join('');
  const keys=b.topics.flatMap((t,j)=>(t.keys||[]).map(x=>({...x,n:`${c.n}.${j+1}`})));
  if(keys.length)body+=`<div class="sheet" id="ch-${c.n}-sheet"><h2>Chapter ${c.n} formula sheet</h2>${keys.map(x=>`<div class="row"><span>${x.n} · ${x.t}</span><div>\\[${x.f}\\]</div></div>`).join('')}</div>`;
  const pr=chProg(c.n);
  toc=`<div class="prog">${pr.d} of ${pr.tot} topics understood</div>`+b.topics.map((t,j)=>`<a href="#ch-${c.n}-t-${j+1}" data-t="ch-${c.n}-t-${j+1}" class="${DONE[c.n+'-'+(j+1)]?'done':''}"><span>${c.n}.${j+1}</span><span>${t.title}</span></a>`).join('')+(keys.length?`<a href="#ch-${c.n}-sheet" data-t="ch-${c.n}-sheet"><span>★</span><span>Formula sheet</span></a>`:'');
 }else{
  body=`<div class="soonbox"><h3>This chapter is being written</h3><p style="margin:8px 0 0;color:var(--mute)">Every topic will get notes, full derivations, figures, an animation, history, a 3D video lesson, worked numericals, short questions and practice questions. Here is what it will cover:</p><ul>${c.tp.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`;
  toc=c.tp.map((t,j)=>`<a><span>${c.n}.${j+1}</span><span>${esc(t)}</span></a>`).join('');
 }
 V.innerHTML=`<section class="shead" style="background:${c.s.c}"><div class="wrap"><div class="crumb"><a href="#home">Home</a> › <a href="#sec-${c.s.id}">${c.s.name}</a></div><h1>Chapter ${c.n}<br>${esc(c.t)}</h1></div></section>
 <div class="wrap chap"><nav class="toc" aria-label="In this chapter"><b>In this chapter</b>${toc}</nav>
 <article class="doc">${body}<div class="pn">${p?`<a href="#ch-${p.n}"><small>← Previous chapter</small>${p.n}. ${esc(p.t)}</a>`:'<span></span>'}${nx?`<a href="#ch-${nx.n}" style="text-align:right"><small>Next chapter →</small>${nx.n}. ${esc(nx.t)}</a>`:''}</div></article></div>`;
 V.querySelectorAll('[data-anim]').forEach(el=>{try{AN[el.dataset.anim](el)}catch(e){el.textContent='This animation could not start.'}});
 window.PT_3D&&window.PT_3D.stopAll();V.querySelectorAll('[data-lesson]').forEach(el=>{try{window.PT_3D.mount(el,el.dataset.lesson)}catch(e){}});
 math();spy();
 if(goTo){const t=$(goTo);if(t){requestAnimationFrame(()=>t.scrollIntoView());return}}
 scrollTo(0,0);
}

function toolkit(){
 V.innerHTML=`<section class="shead" style="background:#0b1020"><div class="wrap"><div class="crumb"><a href="#home">Home</a></div><h1>Physics Toolkit</h1><p>Everything you keep flipping back for: units, prefixes, constants, conversions, Greek letters and the math rules physics uses.</p></div></section>
 <section class="band"><div class="wrap tk">${TK.map(t=>`<div class="tkc" id="tk-${t.id}"><h3>${t.title}</h3><div class="scroll"><table><thead><tr>${t.cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`).join('')}</div></section>`;
}

/* ---------- math, scroll-spy ---------- */
function math(){if(window.renderMathInElement)renderMathInElement(V,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false});else setTimeout(math,120)}
let io;function spy(){io&&io.disconnect();const links=[...V.querySelectorAll('.toc a[data-t]')];if(!links.length)return;
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.dataset.t===e.target.id))}),{rootMargin:'-90px 0px -70% 0px'});
 links.forEach(a=>{const t=$(a.dataset.t);t&&io.observe(t)})}

/* ---------- routing (hash names only) ---------- */
function route(){
 const h=location.hash.slice(1)||'home';let m;$('res').classList.remove('on');
 if(h==='sections'){home();requestAnimationFrame(()=>$('sections').scrollIntoView());return}
 if(h==='toolkit'){toolkit();scrollTo(0,0);return}
 if(h==='glossary'){glossary();scrollTo(0,0);return}
 if(h==='contents'){contents();scrollTo(0,0);return}
 if((m=h.match(/^tk-(\w+)$/))){toolkit();requestAnimationFrame(()=>{const t=$(h);t&&t.scrollIntoView()});return}
 if((m=h.match(/^sec-(\w+)$/))&&S.find(s=>s.id===m[1])){section(S.find(s=>s.id===m[1]));scrollTo(0,0);return}
 if((m=h.match(/^ch-(\d+)(?:-(t-\d+|sheet))?$/))){const c=CH.find(c=>c.n==m[1]);if(c){
   if(V.dataset.ch===m[1]&&m[2]){const t=$(h);t&&t.scrollIntoView({behavior:'smooth'});return}
   V.dataset.ch=m[1];chapter(c,m[2]?h:null);return}}
 V.dataset.ch='';home();scrollTo(0,0);
}
addEventListener('hashchange',()=>{if(!/^#ch-\d+/.test(location.hash))V.dataset.ch='';route()});

/* ---------- interactions ---------- */
let score={r:0,t:0};
V.addEventListener('click',e=>{
 const vb=e.target.closest('.vbtn');
 if(vb){const q=vb.closest('.qa,.work');q.classList.toggle('open');const o=q.classList.contains('open');vb.textContent=vb.classList.contains('try')?(o?'Hide the solution':'Try it first, then show the solution'):(o?'Hide answer':'Show answer');return}
 const nb=e.target.closest('.nb');if(nb){const q=nb.closest('.num'),n=nb.dataset.n,steps=[...q.querySelectorAll('.nsol .step')];
  const shown=()=>steps.filter(x=>x.classList.contains('on')).length,upd=()=>{const k=shown();q.querySelector('.nnext').hidden=k>=steps.length;if(k>=steps.length)q.classList.add('oa')};
  if(n==='ans'){q.classList.toggle('oa');nb.textContent=q.classList.contains('oa')?'Hide answer':'Show answer'}
  if(n==='sol'){const o=q.classList.toggle('os');nb.textContent=o?'Hide solution':'View solution';if(o&&!shown()){steps[0]&&steps[0].classList.add('on')}upd()}
  if(n==='next'){const k=shown();steps[k]&&steps[k].classList.add('on');upd()}
  if(n==='all'){steps.forEach(x=>x.classList.add('on'));upd()}
  if(q.classList.contains('oa'))q.querySelector('[data-n=ans]').textContent='Hide answer';
  return}
 const nf=e.target.closest('[data-nf]');if(nf){const blk=nf.closest('.b-num'),v=nf.dataset.nf;blk.querySelectorAll('[data-nf]').forEach(b=>b.setAttribute('aria-pressed',String(b===nf)));blk.querySelectorAll('.num').forEach(x=>x.hidden=v!=='all'&&x.dataset.lvl!==v);return}
 const jb=e.target.closest('[data-jump]');if(jb){const b=jb.closest('.topic').querySelector(`[data-b="${jb.dataset.jump}"]`);b&&b.scrollIntoView({behavior:'smooth',block:'start'});return}
 const sy=e.target.closest('.say');if(sy){speak(sy);return}
 if(e.target.closest('.say-stop')){stopSpeak();return}
 const op=e.target.closest('.opt'),sh=e.target.closest('.show');
 if(op||sh){const q=(op||sh).closest('.mcq');if(q.classList.contains('open'))return;const a=+q.dataset.a,pick=op?+op.dataset.m:-1;
  q.querySelectorAll('.opt').forEach(b=>{b.disabled=true;const m=+b.dataset.m;if(m===a)b.classList.add('right');else if(m===pick)b.classList.add('wrong')});
  const v=q.querySelector('.verdict');
  if(op){score.t++;if(pick===a){score.r++;v.textContent='Correct! Here is why:';v.className='verdict y'}else{v.textContent=`Not quite. The answer is ${'ABCD'[a]}. Here is why:`;v.className='verdict n'}}
  else{v.textContent=`The answer is ${'ABCD'[a]}:`;v.className='verdict'}
  q.classList.add('open');sh&&sh.remove();q.querySelector('.show')?.remove();
  if(op){let b=$('score');if(!b){b=document.createElement('div');b.id='score';b.className='score';V.querySelector('.doc').append(b)}b.textContent=`Practice score this visit: ${score.r} / ${score.t}`}
 }
});
V.addEventListener('change',e=>{
 const c=e.target.closest('[data-done]');if(!c)return;const k=c.dataset.done;c.checked?DONE[k]=1:delete DONE[k];saveDone();
 const n=k.split('-')[0],pr=chProg(n),pe=V.querySelector('.toc .prog');pe&&(pe.textContent=`${pr.d} of ${pr.tot} topics understood`);
 const a=V.querySelector(`.toc a[data-t="ch-${k.replace('-','-t-')}"]`);a&&a.classList.toggle('done',c.checked);
});

/* ---------- search: builds an index of every word on the site ---------- */
const IDX=[];
S.forEach(s=>IDX.push({title:s.name,sub:'Section',k:s.name+' '+s.d,href:'#sec-'+s.id}));
CH.forEach(c=>{
 IDX.push({title:`Chapter ${c.n}: ${c.t}`,sub:c.s.name,k:c.t,href:'#ch-'+c.n});
 const b=BOOK[c.n];
 if(b)b.topics.forEach((t,j)=>{const at=`#ch-${c.n}-t-${j+1}`,where=`Chapter ${c.n} · Topic ${c.n}.${j+1}`;
  IDX.push({title:`${c.n}.${j+1} ${t.title}`,sub:`Topic · ${c.t}`,k:t.title,href:at});
  IDX.push({title:`${c.n}.${j+1} ${t.title}`,sub:where+' · notes',k:strip(t.notes+(t.hist||'')+(t.cap||'')),href:at,body:1});
  (t.keys||[]).forEach(x=>IDX.push({title:x.t,sub:where+' · formula',k:x.t+' '+x.f,href:at}));
  (t.deriv||[]).forEach(d=>IDX.push({title:d.h,sub:where+' · derivation',k:d.h+' '+strip(d.s.join(' ')),href:at}));
  (t.worked||[]).forEach(w=>IDX.push({title:strip(w.q),sub:where+' · worked numerical',k:strip(w.q),href:at}));
  (t.short||[]).forEach(q=>IDX.push({title:q.q,sub:where+' · short question',k:q.q+' '+q.a,href:at}));
  (t.mcq||[]).forEach(q=>IDX.push({title:q.q,sub:where+' · practice question',k:q.q+' '+q.o.join(' '),href:at}));
 });
 else c.tp.forEach(t=>IDX.push({title:t,sub:`Topic · Chapter ${c.n} (coming soon)`,k:t,href:'#ch-'+c.n}));
});
TK.forEach(t=>{IDX.push({title:t.title,sub:'Physics Toolkit',k:t.title,href:'#tk-'+t.id});t.rows.forEach(r=>IDX.push({title:r.join(' · '),sub:'Toolkit · '+t.title,k:r.join(' '),href:'#tk-'+t.id}))});
IDX.forEach(x=>x.lk=x.k.toLowerCase());

const q=$('q'),res=$('res');let sel=-1;
const hl=(txt,ws)=>{let s=esc(txt.length>120?txt.slice(0,117)+'…':txt);ws.forEach(w=>{if(w.length>1)s=s.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<em>$1</em>')});return s};
q.addEventListener('input',()=>{
 const v=q.value.trim().toLowerCase();sel=-1;if(v.length<2){res.classList.remove('on');return}
 const ws=v.split(/\s+/);
 const hits=IDX.map(x=>{const tl=x.title.toLowerCase();if(!ws.every(w=>x.lk.includes(w)||tl.includes(w)))return null;
  return{x,s:(tl.includes(v)?6:0)+(tl.startsWith(v)?3:0)+(x.body?-1:0)+(x.sub.startsWith('Section')||x.sub.startsWith('Topic')?2:0)}}).filter(Boolean).sort((a,b)=>b.s-a.s);
 const seen=new Set(),out=[];for(const h of hits){const key=h.x.title+h.x.href;if(seen.has(key))continue;seen.add(key);out.push(h.x);if(out.length>=14)break}
 res.innerHTML=out.length?`<div class="rh">${hits.length} match${hits.length===1?'':'es'} for “${esc(q.value.trim())}”</div>`+out.map(x=>`<a href="${x.href}" role="option"><b>${hl(x.title,ws)}</b><small>${esc(x.sub)}</small></a>`).join(''):`<p>Nothing found for “${esc(q.value)}”. Try another word. More chapters are being added.</p>`;
 res.classList.add('on');
});
q.addEventListener('keydown',e=>{const a=[...res.querySelectorAll('a')];
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!a.length)return;sel=(sel+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;a.forEach((x,i)=>x.classList.toggle('sel',i===sel));a[sel].scrollIntoView({block:'nearest'})}
 if(e.key==='Enter'){const t=a[sel]||a[0];if(t){location.hash=t.getAttribute('href');q.value='';q.blur();res.classList.remove('on')}}
 if(e.key==='Escape'){res.classList.remove('on');q.blur()}});
res.addEventListener('click',e=>{if(e.target.closest('a')){q.value='';res.classList.remove('on')}});
document.addEventListener('click',e=>{if(!e.target.closest('.sbox'))res.classList.remove('on')});
addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==q&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();q.focus()}});

/* ---------- reading settings (kept in this browser only) ---------- */
const R0=document.documentElement;let SET={fz:'1',theme:'auto',easy:'0',ruler:'0',rev:'0',calm:'0'};
try{Object.assign(SET,JSON.parse(localStorage.getItem('pt-set')||'{}'))}catch(e){}
function applySet(){
 R0.style.setProperty('--fz',SET.fz);R0.classList.toggle('zoomed',SET.fz!=='1');
 if(SET.theme==='auto')R0.removeAttribute('data-theme');else R0.dataset.theme=SET.theme;
 ['easy','ruler','rev','calm'].forEach(k=>R0.classList.toggle(k,SET[k]==='1'));
 window.PT_CALM&&window.PT_CALM(SET.calm==='1');
 document.querySelectorAll('.seg').forEach(g=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(SET[g.dataset.set]===b.dataset.v))));
 try{localStorage.setItem('pt-set',JSON.stringify(SET))}catch(e){}
}
applySet();
{const top=document.querySelector('.top'),fit=()=>{const h=top.offsetHeight;R0.style.setProperty('--toph',h+'px');R0.style.scrollPaddingTop=(getComputedStyle(top).position==='sticky'?h+16:10)+'px'};new ResizeObserver(fit).observe(top);fit()}
const setb=$('setb'),setp=$('setp');
setb.addEventListener('click',()=>{const o=setp.hidden;setp.hidden=!o;setb.setAttribute('aria-expanded',String(o))});
setp.addEventListener('click',e=>{const b=e.target.closest('.seg button');if(!b)return;SET[b.parentNode.dataset.set]=b.dataset.v;applySet()});
document.addEventListener('click',e=>{if(!e.target.closest('.setw')){setp.hidden=true;setb.setAttribute('aria-expanded','false')}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!setp.hidden){setp.hidden=true;setb.focus()}});
const ruler=$('ruler');addEventListener('pointermove',e=>{if(SET.ruler==='1')ruler.style.top=(e.clientY-ruler.offsetHeight/2)+'px'},{passive:true});

/* ---------- listen: reads a topic aloud with the browser's own voice ---------- */
const tex2words=t=>t.replace(/\\[dt]?frac\s*12/g,' one half ').replace(/\\[dt]?frac\s*(\d)\s*(\d)/g,' $1 over $2 ').replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,' $1 over $2 ').replace(/\\sqrt\{([^{}]*)\}/g,' square root of $1 ').replace(/\^\{?2\}?/g,' squared ').replace(/\^\{?3\}?/g,' cubed ').replace(/\^\{([^{}]*)\}/g,' to the power $1 ').replace(/\^(\w)/g,' to the power $1 ').replace(/_\{([^{}]*)\}/g,' $1 ').replace(/_(\w)/g,' $1 ')
 .replace(/\\(alpha|beta|gamma|delta|Delta|epsilon|varepsilon|theta|lambda|mu|nu|pi|rho|sigma|tau|phi|omega|Omega|Phi|psi|hbar)/g,' $1 ').replace(/\\(times|cdot)/g,' times ').replace(/\\approx/g,' approximately ').replace(/\\(le|leq)/g,' less than or equal to ').replace(/\\(ge|geq)/g,' greater than or equal to ').replace(/\\vec\{?(\w)\}?/g,' vector $1 ').replace(/\\[a-zA-Z]+/g,' ').replace(/[{}\\]/g,' ').replace(/=/g,' equals ').replace(/\+/g,' plus ').replace(/(\s)-(\s)/g,'$1minus$2');
function topicText(sec){
 const parts=[sec.querySelector('h2')];sec.querySelectorAll('.one p,.b-notes,.b-easy,.b-keys .key,.b-oops').forEach(x=>parts.push(x));
 return parts.map(el=>{const c=el.cloneNode(true);c.querySelectorAll('.lab').forEach(x=>x.remove());c.querySelectorAll('.katex-display,.katex').forEach(k=>{const a=k.querySelector('annotation');k.replaceWith(' '+(a?tex2words(a.textContent):k.textContent)+' ')});c.querySelectorAll('li').forEach(li=>li.append('. '));return c.textContent}).join('. ').replace(/\s+/g,' ');
}
let speakingBtn=null;
function stopSpeak(){try{speechSynthesis.cancel()}catch(e){}if(speakingBtn){speakingBtn.hidden=false;speakingBtn.nextElementSibling.hidden=true;speakingBtn=null}}
function speak(btn){
 if(!('speechSynthesis' in window)){btn.textContent='Listening is not supported in this browser';return}
 stopSpeak();const sec=$(btn.dataset.say),txt=topicText(sec);
 const chunks=txt.match(/[^.!?]+[.!?]*/g)||[txt];speakingBtn=btn;btn.hidden=true;btn.nextElementSibling.hidden=false;
 chunks.forEach((c,i)=>{const u=new SpeechSynthesisUtterance(c);u.rate=.95;if(i===chunks.length-1)u.onend=()=>stopSpeak();speechSynthesis.speak(u)});
}
addEventListener('hashchange',stopSpeak);

/* ---------- full contents page ---------- */
function contents(){
 const L=window.PT_LESSONS||{};
 V.innerHTML=`<section class="shead" style="background:#0b1020"><div class="wrap"><div class="crumb"><a href="#home">Home</a></div><h1>Contents</h1><p>Every section, chapter and topic in order. Tap any line to go straight there. ★ marks topics with a 3D lesson.</p></div></section>
 <section class="band"><div class="wrap ctn">${S.map(s=>`<div class="ctn-s" style="--c:${s.c}"><h2><a href="#sec-${s.id}">${s.name}</a></h2>${s.ch.map(([n,t])=>{const b=BOOK[n],p=chProg(n);return `<details class="ctn-c"${n<=1?' open':''}><summary><span class="num">${n}</span><b>${esc(t)}</b>${p&&p.d?`<small>${p.d}/${p.tot} understood</small>`:''}</summary><ol>${b?b.topics.map((tp,j)=>`<li><a href="#ch-${n}-t-${j+1}"><span>${n}.${j+1}</span>${tp.title}${L[n+'-'+(j+1)]?' <em title="3D lesson">★</em>':''}</a></li>`).join(''):''}<li><a href="#ch-${n}-sheet"><span>★</span>Formula sheet</a></li></ol></details>`}).join('')}</div>`).join('')}</div></section>`;
}

/* ---------- glossary page ---------- */
function glossary(){
 const G=(window.PT_GLOSS||[]).slice().sort((a,b)=>a[0].localeCompare(b[0]));
 const letters=[...new Set(G.map(g=>g[0][0].toUpperCase()))];
 V.innerHTML=`<section class="shead" style="background:#0f9d8a"><div class="wrap"><div class="crumb"><a href="#home">Home</a></div><h1>Glossary</h1><p>Every important word in the book, explained in one or two plain sentences, with the chapter where you meet it.</p></div></section>
 <section class="band"><div class="wrap"><div class="gl-az">${letters.map(l=>`<a href="#gl-${l}">${l}</a>`).join('')}</div><input class="gl-f" type="search" placeholder="Filter words…" aria-label="Filter the glossary">
 <dl class="gl">${letters.map(l=>`<h2 id="gl-${l}">${l}</h2>`+G.filter(g=>g[0][0].toUpperCase()===l).map(([w,d,n])=>`<div class="gi" data-k="${esc((w+' '+d).toLowerCase())}"><dt>${esc(w)}</dt><dd>${d}${n?` <a href="#ch-${n}">Chapter ${n} →</a>`:''}</dd></div>`).join('')).join('')}</dl></div></section>`;
 V.querySelector('.gl-f').addEventListener('input',e=>{const v=e.target.value.toLowerCase();V.querySelectorAll('.gi').forEach(x=>x.hidden=!!v&&!x.dataset.k.includes(v))});
 V.querySelectorAll('.gl-az a').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();$(a.getAttribute('href').slice(1)).scrollIntoView({behavior:'smooth'})}));
 math();
}
(window.PT_GLOSS||[]).forEach(([w,d,n])=>{IDX.push({title:w,sub:'Glossary'+(n?' · Chapter '+n:''),k:w+' '+strip(d),href:'#glossary',lk:(w+' '+strip(d)).toLowerCase()})});
Object.entries(X).forEach(([k,e])=>{const [n,i]=k.split('-');const at=`#ch-${n}-t-${i}`;const txt=strip([e.one,e.easy,e.life,...(e.oops||[])].filter(Boolean).join(' '));IDX.push({title:`${n}.${i} ${BOOK[n]?strip(BOOK[n].topics[i-1].title):''}`,sub:`Chapter ${n} · summary, analogy, common mistakes`,k:txt,lk:txt.toLowerCase(),href:at,body:1})});


route();
}
