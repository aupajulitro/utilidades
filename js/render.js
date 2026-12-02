/* render.js — render(): pinta toda la app; tick(): refresco por segundo de contadores y botones.
 * Lee: S. Escribe: DOM.
 * NO debe: mutar S salvo llamar a advance en tick.
 * Movido tal cual de juego-espacial.html original; ver ARCHITECTURE.md. */
function render(){const a=$('#app');
if(!S){a.innerHTML=`<div style="text-align:center">${planet(0,130)}</div><h1>Colonias Estelares</h1><p class=st>Escribe el nombre de tu partida. Si no existe, se crea una nueva.</p><input id=cd placeholder="Nombre de la partida" value="${escH(code)}" maxlength=40 oninput="cdHint()" autocapitalize=off><p class=st id=cdw style="color:#f2c94c">${cdWeak(code)?'Código corto: cualquiera podría adivinarlo y entrar en tu partida. Para una partida nueva, usa uno largo.':''}</p><button class=go onclick="load($('#cd').value)">Entrar</button><button class=go style="margin-top:8px;background:#26344f;color:var(--tx)" onclick="cdGen()">Generar un código largo</button><p class=st>${err||st}</p>`;return}
const p=P(SP),an=anchorGet();
a.innerHTML=`<div class=top><h1>${gly('pin',20,'#8fa3c8')} ${U(SP).name}</h1><div class=st><span id=st>${st}</span> <span style="opacity:.6">v${BUILD}</span> <button onclick="openBk()" style="background:none;border:0;color:var(--mu);text-decoration:underline">Copias</button> <button onclick="logout()" style="background:none;border:0;color:var(--mu);text-decoration:underline">Salir</button></div></div>
<div class=hd><div class=tabs>${S.cs.map(c=>`<button class="tab ${c.id===SP?'on':''}${warn(c)?' warn':''}" onclick="selPlanet(${c.id})">${orb(c.id)}${warn(c)?gly('warn')+' ':''}${U(c.id).name}<span class=ind>${[['build',c.q],['ship',c.sq],['research',c.rq]].map(([i,a])=>`<i class="${a?'on':''}">${gly(i)}</i>`).join('')}</span></button>`).join('')}</div>
<div class=row style="min-height:30px;margin:2px 0"><div class=st>${arkIc(p)}${p.nj?gly('net')+' Recursos de la red interplanetaria':''}</div><div style="display:flex;align-items:center;gap:14px;flex:none"><div onclick="openObj()" style="cursor:pointer;display:flex;align-items:center;gap:6px;flex:none"><span id=obn class=obn></span>${gly('reward',24,'#e8a86a')}</div><div onclick="openGuide()" style="cursor:pointer;position:relative;flex:none" aria-label="Guía">${gly('guide',24,'#8fa3c8')}${gdNew()?'<i id=gdd class=gdd></i>':''}</div></div></div><div class=res>${[0,1,2].map(i=>`<div class=rs><span class="${'mcg'[i]}">${RN['mcg'[i]]}</span><strong id=rv${i}></strong><small id=rp${i}></small></div>`).join('')}</div><div class=st id=rbi style="margin:-6px 0 6px"></div></div>
${rfCard()}
${view(p)}
<nav>${[['b','Colonia'],['i','Laboratorio'],['f','Astillero'],['p','Puerto'],['e','Imperio']].filter(([k])=>tabVis(k)).map(([k,n])=>`<button class="${V===k?'on':''}" ${tabAct(k,p)?'':'disabled'} onclick="tabGo('${k}')">${n}</button>`).join('')}</nav>`;const tb=document.querySelector('.tabs'),ta=document.querySelector('.tab.on');if(tb&&ta)tb.scrollLeft=ta.offsetLeft-tb.clientWidth/2+ta.offsetWidth/2;tick(true);anchorSet(an)}
/* Ancla de scroll: antes de repintar guarda la primera ficha visible de #app (título, nº entre las del mismo título y distancia al borde) y después la recoloca, para que la vista no salte aunque cambie el alto de lo de arriba o de la propia ficha. Si no la encuentra, no toca nada (queda el scroll que dejó el navegador). */
function anchorGet(){const a=$('#app');if(!a||a.scrollTop<=0)return null;const t=a.getBoundingClientRect().top,k={};
for(const c of a.querySelectorAll('.card')){const b=c.getBoundingClientRect(),n=(c.querySelector('b')||{}).textContent||'',i=k[n]=(k[n]||0)+1;if(b.height>0&&b.bottom>t+4)return{n,i,d:b.top-t}}return null}
function anchorSet(r){if(!r)return;const a=$('#app'),t=a.getBoundingClientRect().top,k={};
for(const c of a.querySelectorAll('.card')){const n=(c.querySelector('b')||{}).textContent||'',i=k[n]=(k[n]||0)+1;if(n===r.n&&i===r.i){a.scrollTop+=c.getBoundingClientRect().top-t-r.d;return}}}
function tick(skip){if(!S)return;if(!skip&&advance(Date.now()))dirty=true,render();
const p=P(SP),rp=p;
const nb=$('#obn');if(nb)nb.textContent=obReady()?'¡Recompensa disponible!':'';
const ri=$('#rbi');if(ri){ri.innerHTML=(p.rb>=40?gly('warn')+' ':'')+`<span style="color:${semC(p.rb,40,50)}">Rebelión ${p.rb.toFixed(0)}% (→ ${rbT(p).toFixed(0)}%)</span> · Defensas −${Math.round(defRed(p)*100)}% a los rebeldes`+(p.rb>50?` · éxito rebelde ${Math.round(rebWin(p)*100)}%`:' · sin ataques')+(S.sh>0?` · ${gly('shield')} ${fmtT(Math.round(S.sh/1000))}`:'')+(lv(p,'v')>0?` · Preaviso ${Math.round(warnP(p)*100)}%`:'')+(p.st>Date.now()?` · ${gly('storm')} tormenta ${fmtT(Math.ceil((p.st-Date.now())/1000))}`:'')}
for(let i=0;i<3;i++){const k='mcg'[i],r=R(p)[k],c=capN(p,k),e=$('#rv'+i);if(e){e.textContent=fmt(r)+' / '+fmt(c);e.className=r>=c?'full':'';$('#rp'+i).textContent='+'+prodN(p,i).toFixed(1)+'/s'}}
document.querySelectorAll('[data-cost]').forEach(b=>{if(!b.dataset.off){const c=JSON.parse(b.dataset.cost);b.disabled=!afford(R(rp),c);avSet(b,c,rp)}});
document.querySelectorAll('.ch[data-n]').forEach(e=>{const k=e.dataset.k,n=+e.dataset.n,miss=n-R(rp)[k];let t=`${fmt(n)} ${RN[k]}`;
if(miss>0){if(n>capN(rp,k))t+=' · mejora el almacén';else{const pr=prodN(rp,IDX[k]);t+=pr>0?` · en ${fmtT(Math.ceil(miss/pr))}`:' · sin producción'}}
e.textContent=t;e.classList.toggle('lack',miss>0)});tp();
document.querySelectorAll('[data-end]').forEach(e=>e.textContent=fmtT(Math.max(0,Math.ceil((e.dataset.end-Date.now())/1000))));prgUpd()}
const avTx=s=>s<60?Math.ceil(s)+' s':s<3600?Math.ceil(s/60)+' min':Math.ceil(s/3600)+' h';
function avSet(b,c,p){if(b.children.length||!/^(build|research|ship)\(/.test(b.getAttribute('onclick')||''))return;if(b.dataset.t0===undefined)b.dataset.t0=b.textContent;let x='';if(b.disabled){const t=avT(p,c);x=t===-1?'Sube el Almacén':t===-2?'Sin producción':t>0?'en '+avTx(t):''}const s=x?b.dataset.t0+' · '+x:b.dataset.t0;if(b.textContent!==s)b.textContent=s}
