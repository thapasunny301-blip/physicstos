/* Physicstos · install as an app and read offline. */
(()=>{
const $=s=>document.querySelector(s);const btn=$('#appb'),panel=$('#appp');if(!btn||!panel)return;
const st=$('#app-status'),inst=$('#app-install'),how=$('#app-how'),save=$('#app-save'),prog=$('#app-prog'),note=$('#app-note');
btn.addEventListener('click',e=>{e.stopPropagation();const open=panel.hidden;panel.hidden=!open;btn.setAttribute('aria-expanded',String(open));if(open)refresh()});
document.addEventListener('click',e=>{if(!panel.hidden&&!panel.contains(e.target)&&e.target!==btn){panel.hidden=true;btn.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;btn.setAttribute('aria-expanded','false');btn.focus()}});
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let deferred=null,desktop=null,swOK=false,files=null;
const setNet=()=>{st.textContent=navigator.onLine?(standalone?'Running as an app · online':'Online'):'Offline: reading from saved copy';st.dataset.off=navigator.onLine?'0':'1'};
addEventListener('online',setNet);addEventListener('offline',setNet);setNet();
/* 1. Claude desktop app install */
try{if(window.claude&&claude.use){claude.use('desktop').then(async d=>{desktop=d;if(d&&d.app&&d.app.dock){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=256;c.getContext('2d').drawImage(im,0,0,256,256);d.app.dock.setIcon(c.toDataURL('image/png')).catch(()=>{})};im.src='icons/icon-512.png'}if(!d||!d.install)return;try{const s=await d.install.state();if(s==='available'||s==='installed'){inst.hidden=false;inst.textContent=s==='installed'?'Open the desktop app':'Install desktop app';inst.onclick=async()=>{try{if(s==='installed')await d.install.open?.();else await d.install.request()}catch(_){}}}}catch(_){}}).catch(()=>{})}}catch(_){}
/* 2. Browser app install (Android, Chrome, Edge) */
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;inst.hidden=false;inst.textContent='Install Physicstos app';inst.onclick=async()=>{deferred.prompt();await deferred.userChoice.catch(()=>{});deferred=null;inst.hidden=true}});
addEventListener('appinstalled',()=>{inst.hidden=true;how.textContent='Installed! Open Physicstos from your home screen or app list.'});
/* 3. Offline storage */
const swSupported='serviceWorker' in navigator&&location.protocol==='https:'||location.hostname==='localhost';
async function getFiles(){if(files)return files;try{files=await (await fetch('offline-files.json')).json()}catch(_){files=null}return files}
async function countSaved(){try{const f=await getFiles();if(!f||!('caches' in window))return null;const c=await caches.open('pt-media');const keys=await c.keys();return {n:keys.length,total:f.media.length,mb:f.mediaMB}}catch(_){return null}}
async function refresh(){
 if(standalone)how.textContent='You are using the installed app.';
 else if(ios)how.innerHTML='On iPhone or iPad: tap <b>Share</b> then <b>Add to Home Screen</b>.';
 else if(!deferred&&!desktop)how.textContent='In Chrome or Edge, use the install icon in the address bar, or the menu → Install app. On Android: menu → Add to Home screen.';
 if(!swOK){save.disabled=true;note.textContent='Offline saving works once Physicstos runs from its own web address (for example GitHub Pages). It is not available inside this preview.';return}
 save.disabled=false;const c=await countSaved();if(c)note.textContent=`Pages, figures and questions are saved. Voice lessons saved: ${c.n} of ${c.total} (all ≈ ${c.mb} MB).`+(c.n>=c.total?' Everything works offline.':'');
}
if(swSupported){navigator.serviceWorker.register('sw.js').then(()=>{swOK=true;refresh()}).catch(()=>{swOK=false})
 navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.type==='save-progress'){prog.hidden=false;prog.max=e.data.total;prog.value=e.data.done;note.textContent=`Saving voice lessons: ${e.data.done} of ${e.data.total}…`;if(e.data.done>=e.data.total){prog.hidden=true;refresh()}}})}
save.addEventListener('click',async()=>{try{if(navigator.storage&&navigator.storage.persist)await navigator.storage.persist()}catch(_){}const reg=await navigator.serviceWorker.ready;(reg.active||navigator.serviceWorker.controller)?.postMessage({type:'save-all'});note.textContent='Starting download…'});
})();
