// Gym C + T · lógica de la app. Los datos viven en js/data/.
(()=>{
const {perfiles:DATA,tecnica:HOW,dieta:DIETA}=window.GYM;
const API='https://gym-ct.ramirezvillathomas.workers.dev';
const KEY='gymct-v1';

let st={p:'thomas',v:'rutina',d:{},done:{},kg:{},ts:{},meal:{}};
try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
st.meal=st.meal||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=()=>DATA[st.p];
const hoy=()=>new Date().toLocaleDateString('es-CO');
const DIAS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const day=()=>P().days.find(x=>x.k===st.d[st.p])||P().days.find(x=>x.short===DIAS[new Date().getDay()])||P().days[0];
const meth=m=>m==='AL MACHO'?'AL MACHO':m==='DROP'?'+ DROP':'';
const setsFor=e=>e.s||(e.meth==='AL MACHO'?4:3);
const dk=()=>st.p+'|'+day().k;
const mk=()=>st.p+'|'+hoy();

function stale(){const k=dk(),t=st.ts[k];if(t&&Date.now()-t>4*864e5){for(const x in st.done)if(x.startsWith(k+'|'))delete st.done[x];delete st.ts[k];save()}
 for(const k in st.meal)if(!k.endsWith('|'+hoy()))delete st.meal[k]}

function renderRutina(){
 $('goal').textContent=P().goal;
 const D=day();
 $('days').innerHTML=P().days.map(x=>`<button data-d="${x.k}" aria-pressed="${x.k===D.k}">${esc(x.short)}</button>`).join('');
 $('dtitle').textContent=D.title;
 $('dnote').textContent=D.note;
 $('ftip').textContent='Pesados a 1-2 repeticiones del fallo con 2-3 min de descanso. Aislados casi al fallo con 1-1,5 min. Si llegas al número alto de repeticiones, sube peso la próxima vez.';
 let tot=0,dn=0;
 $('list').innerHTML=D.items.map((it,i)=>{
  const bis=it.length>1;
  return `<div class="blk${bis?' bis':''}"><div class="lab"><span class="num">${String(i+1).padStart(2,'0')}</span>${bis?'Biserie · A y de una B, descanso al final':'Ejercicio'}</div>`+
  it.map((e,j)=>{
   const L=bis?'AB'[j]:'',id=`${dk()}|${i}|${j}`,n=setsFor(e),m=meth(e.meth);
   let done=0;const dots=Array.from({length:n},(_,s)=>{const on=!!st.done[id+'|'+s];if(on)done++;return `<button data-s="${id}|${s}" aria-pressed="${on}" aria-label="Serie ${s+1}">${s+1}</button>`}).join('');
   tot+=n;dn+=done;
   const kk=st.p+'|'+e.img;
   return `<div class="ex${done===n?' done':''}"><div class="ph"><img src="img/${e.img}_0.jpg" alt="${esc(e.name)}" loading="lazy"><img src="img/${e.img}_1.jpg" alt="" loading="lazy">${L?`<span class="tag">${L}</span>`:''}</div>
   <div><h3>${esc(e.name)}</h3><div class="meta"><b>${n} × ${esc(e.reps)}</b>${m?`<span class="meth">${m}</span>`:''}</div><p class="how">${esc(HOW[e.img.replace(/^w_/,'')]||'')}</p>
   <div class="sets">${dots}<label class="kg"><input data-kg="${esc(kk)}" inputmode="decimal" placeholder="—" value="${esc(st.kg[kk]||'')}" aria-label="Peso en kg"><span>kg</span></label></div></div></div>`}).join('')+`</div>`}).join('');
 $('prog').style.width=(tot?dn/tot*100:0)+'%';
}

function renderComida(){
 const T=DIETA[st.p],M=st.meal[mk()]||{};
 $('dintro').textContent=T.intro;
 $('dchips').innerHTML=T.chips.map(c=>`<span>${esc(c)}</span>`).join('');
 const n=T.comidas.filter(c=>M[c.k]).length;
 $('mcount').textContent=`${n} de ${T.comidas.length} hechas hoy`;
 $('meals').innerHTML=T.comidas.map(c=>`<article class="meal${M[c.k]?' ok':''}">${c.titulo?`<small>${esc(c.hora)}</small>`:''}<h3>${esc(c.titulo||c.hora)}</h3><ul>${c.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul><button class="pill" data-m="${c.k}" aria-pressed="${!!M[c.k]}">${M[c.k]?'Hecha':'Marcar hecha'}</button></article>`).join('');
 $('dextra').innerHTML=`<div class="card"><h3>Reglas</h3><ul>${T.reglas.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div>`+
  (T.alertas.length?`<div class="card dark"><h3>Ir al médico si hay</h3><ul>${T.alertas.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div>`:'');
}

function render(){
 stale();
 for(const b of document.querySelectorAll('[data-p]'))b.setAttribute('aria-pressed',b.dataset.p===st.p);
 for(const b of document.querySelectorAll('[data-v]'))b.setAttribute('aria-pressed',b.dataset.v===st.v);
 for(const v of ['rutina','comida','registro','info'])$('v-'+v).hidden=v!==st.v;
 if(st.v==='rutina')renderRutina();
 if(st.v==='comida')renderComida();
}

async function api(path,data){const r=await fetch(API+path,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{});if(!r.ok)throw new Error(r.status);return r.json()}
const ub=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
async function enablePush(){const m=$('pushmsg');
 try{if(!('serviceWorker' in navigator)||!('PushManager' in window)){m.textContent='Abre la app desde el ícono de la pantalla de inicio para activar avisos.';return}
 const perm=await Notification.requestPermission();if(perm!=='granted'){m.textContent='Permiso de notificaciones negado.';return}
 const reg=await navigator.serviceWorker.ready;const {key}=await api('/vapid');
 const sub=(await reg.pushManager.getSubscription())||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:ub(key)});
 await api('/subscribe',{p:st.p,sub:sub.toJSON()});await api('/test-push',{p:st.p});
 m.textContent='Avisos activados para '+P().nombre+'. Llegan todos los días a las 8:00 p. m.'}
 catch(e){m.textContent='No se pudieron activar los avisos ('+e.message+').'}}
async function loadHist(){const h=$('hist');h.innerHTML='';
 try{const L=await api('/log?p='+st.p);h.innerHTML=L.slice(-10).reverse().map(x=>`<details><summary>${esc(x.date)}</summary><pre>${esc(x.summary)}${x.notes?'\nNotas: '+esc(x.notes):''}</pre>${x.coach?`<p>Coach: ${esc(x.coach)}</p>`:''}</details>`).join('')||'<p class="msg">Todavía no hay registros guardados.</p>'}
 catch(e){h.innerHTML='<p class="msg">El historial se ve en la app instalada.</p>'}}
function summary(){const D=day(),T=DIETA[st.p],M=st.meal[mk()]||{};
 const L=[`${P().nombre} · ${hoy()} · ${D.short} · ${D.title}`];
 D.items.forEach((it,i)=>it.forEach((e,j)=>{const id=`${dk()}|${i}|${j}`,n=setsFor(e);let d=0;for(let s=0;s<n;s++)if(st.done[id+'|'+s])d++;const kg=st.kg[st.p+'|'+e.img];L.push(`${i+1}${it.length>1?'AB'[j]:''}. ${e.name}: ${d}/${n} series${kg?' · '+kg+' kg':''}`)}));
 L.push(`Comidas: ${T.comidas.filter(c=>M[c.k]).length}/${T.comidas.length}`);
 return L.join('\n')}
async function saveLog(b){const m=$('savemsg');b.disabled=true;m.textContent='Guardando...';$('coach').textContent='';
 try{const e=await api('/log',{p:st.p,date:hoy()+' · '+day().short+' · '+day().title,summary:summary(),notes:$('notes').value});
 m.textContent='Guardado.';$('coach').textContent=e.coach?'Coach: '+e.coach:'';$('notes').value='';loadHist()}
 catch(x){m.textContent='No se pudo guardar. Revisa el internet ('+x.message+').'}
 b.disabled=false}

document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.p){st.p=b.dataset.p;save();render();loadHist();$('pushmsg').textContent='';$('coach').textContent='';scrollTo({top:0})}
 else if(b.dataset.v){st.v=b.dataset.v;save();render();scrollTo({top:0})}
 else if(b.dataset.d){st.d[st.p]=b.dataset.d;save();render()}
 else if(b.dataset.s){const k=b.dataset.s;st.done[k]=!st.done[k];if(!st.done[k])delete st.done[k];st.ts[dk()]=Date.now();save();render()}
 else if(b.dataset.m){const k=mk();st.meal[k]=st.meal[k]||{};st.meal[k][b.dataset.m]=!st.meal[k][b.dataset.m];save();render()}
 else if(b.id==='pushbtn')enablePush();
 else if(b.id==='save')saveLog(b);
 else if(b.id==='copy'){const t=summary(),ta=$('sum');ta.value=t;const ok=()=>{b.textContent='Copiado';setTimeout(()=>b.textContent='Copiar resumen',1500)};try{navigator.clipboard.writeText(t).then(ok,()=>{ta.hidden=false;ta.select()})}catch(x){ta.hidden=false;ta.select()}}
 else if(b.id==='reset'){const k=dk();for(const x in st.done)if(x.startsWith(k+'|'))delete st.done[x];delete st.ts[k];save();render()}
});
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.kg;if(k){st.kg[k]=e.target.value;save()}});

render();loadHist();

if('serviceWorker' in navigator&&/github\.io$/.test(location.hostname)){
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')r.update()})}).catch(()=>{});
 let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!rl){rl=true;location.reload()}});
}
})();
