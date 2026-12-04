/* poi.js — Puntos de interés (v215): de vez en cuando aparece en una zona ya descubierta una señal (anomalía, ruinas, restos de batalla o puesto abandonado; id 3000 en adelante, `poU` los presenta como un «planeta» para `U`). Se exploran con una misión `x` normal: dan una recompensa o, con probabilidad LVP.po.pa, eran una emboscada y pasan a ser un puesto pirata que se ataca con una misión `r` normal (sin botín ni contraataque rival: ver `poDone`). Como mucho LVP.po.mx por zona y caducan a las LVP.po.cd horas si no se tocan, así el mapa no se llena si no juegas.
 * Lee/Escribe: S.po `[{id,z,k,t,x,y,dist,rich,pir?}]` (z = nº de zona, k = ano|rui|res|aba, t = creación o conversión en ms, x/y = posición en el mapa, rich = riqueza para el botín, pir = 1 si es puesto pirata), S.pn (próximo intento, ms), S.pi (siguiente id); los tres con valor por defecto en prep. Además S.fleet, S.bo, S.hist, S.rl y recursos del Hogar (vía R). Cifras en LVP.po = {pn:[segundos mínimos, aleatorios entre apariciones], mx, cd (horas), pa (emboscada), dp (defensa extra del puesto pirata), mn:[minutos base, por nivel de Espionaje], rw:{rui,res,aba} = reparto m/c/g}.
 * Los llaman advance y done (engine), U (state), prep (storage), rdDef (rules: `u.dp`), mapView (ui-views) y mpXY y mpSvg/mpPanel/mpRef (map; v219). No debe: tocar colas ni guardado; el botín de un puesto pirata no cuenta como saqueo (S.cnt, S.rd, S.wr ni contraataques). Los textos son nuevos, a aprobar. */
const PKS=['ano','rui','res','aba'],PN={ano:'Anomalía',rui:'Ruinas',res:'Restos de batalla',aba:'Puesto abandonado'};
const PD={ano:'Los instrumentos captan una señal que no encaja con nada conocido.',rui:'Estructuras rotas asoman entre el polvo. Alguien vivió aquí hace mucho.',res:'Cascos partidos y chatarra a la deriva: los restos de una batalla antigua.',aba:'Una instalación sin luces ni respuesta por radio. Parece vacía.',pir:'Naves sin bandera han hecho de este lugar su guarida y defienden su botín.'};
/* Punto como «planeta» para U: si ya no existe (caducó o se resolvió) devuelve un marcador inofensivo, por si el historial lo menciona */
function poU(id){const p=(S.po||[]).find(x=>x.id===id);return p?{id,name:(p.pir?'Puesto pirata':PN[p.k])+' '+(id-2999),dist:p.dist,rich:p.rich,dp:p.pir?LVP.po.dp:0,po:1,k:p.k,pir:p.pir?1:0,z:p.z,t:p.t}:{id,name:'Lugar de interés',dist:1,rich:[0,0,0],dp:0,po:1,k:'ano',pir:0,z:0,t:0,gone:1}}
const poXY=id=>{const p=S.po.find(x=>x.id===id);return p?[p.x,p.y]:undefined};
function poClean(){for(const k in S.rl){const i=+k.slice(1);if(i>=3000&&!S.po.some(p=>p.id===i))delete S.rl[k]}}
/* Cada llamada de advance (con `f`, desde el modo dios, crea uno ya sin mirar S.pn ni las caducidades y sin tocar S.pn; sigue respetando el máximo por zona y devuelve false si no cabe): caducan los que nadie ha tocado (no los que tienen una misión en camino) y, cuando toca, aparece uno nuevo en una zona descubierta con hueco; con una ausencia larga solo sale uno */
function poTick(now,f){let ch=false;S.po=S.po||[];
if(!f){const n0=S.po.length;S.po=S.po.filter(p=>p.t>now||p.t+LVP.po.cd*36e5>now||S.mis.some(m=>m.to===p.id));if(S.po.length!==n0){poClean();ch=true}
if(now<S.pn)return ch;S.pn=now+(LVP.po.pn[0]+Math.random()*LVP.po.pn[1])*1000}
const g=fgGeo(),zs=Array.from(fgRv()).filter(i=>g.z[i]&&S.po.filter(p=>p.z===i).length<LVP.po.mx);if(!zs.length)return ch;
const i=zs[Math.floor(Math.random()*zs.length)],z=g.z[i],id=S.pi++,r=rng(id*7919+5),v=z.po[Math.floor(r()*z.po.length)],t=.15+.4*r(),x=z.c[0]+t*(v[0]-z.c[0]),y=z.c[1]+t*(v[1]-z.c[1]),dist=Math.max(1,Math.round(Math.hypot(x,y)/MPR));
S.po.push({id,z:i,k:PKS[Math.floor(Math.random()*PKS.length)],t:now,x:+x.toFixed(1),y:+y.toFixed(1),dist,rich:[0,1,2].map(()=>Math.max(2,Math.min(12,Math.round(2+r()*6+dist*.35))))});
toast('Nueva señal detectada en '+z.name,null,'m');return true}
/* Modo dios: convierte en puesto pirata el primer punto que no lo sea ni tenga una misión en camino (false si no hay ninguno) */
function poAmb(now){const p=S.po.find(x=>!x.pir&&!S.mis.some(m=>m.to===x.id));if(!p)return false;p.pir=1;p.t=now;return true}
/* Llegada de una misión a un punto de interés (engine.done la deriva aquí) */
function poDone(m){const p=S.po.find(x=>x.id===m.to),u=poU(m.to),Ho=S.cs[0],back=fl=>rdTy().forEach(x=>{S.fleet[x]=(S.fleet[x]||0)+(fl[x]||0)}),rm=()=>{S.po=S.po.filter(x=>x!==p);poClean()};
if(m.k==='x'){const n=m.n||1;
if(!p){S.fleet.e+=n;toast('Un lugar de interés ya no está: los exploradores vuelven',null,'f');return}
if(Math.random()>=m.pr){const tx=`Exploración fallida en ${u.name}: se pierde ${n>1?n+' exploradores':'el explorador'}`;histAdd('x',m.to,tx,0,'exp');toast(tx,null,'m');return}
if(Math.random()<LVP.po.pa){p.pir=1;p.t=m.end;const q=poU(m.to),tx=`¡Emboscada! ${PN[p.k]} era una trampa: ahora es un ${q.name.toLowerCase()} (defensa ${rdDef(q)}). Puedes atacarlo con tu flota de saqueo para quedarte con su botín.`;histAdd('x',m.to,tx,0,'pir');evShow('pir',null,tx);return}
const k=p.k,e=S.tech.s||0;let tx;
if(k==='ano'){const mn=LVP.an[0]+LVP.an[1]*e;S.bo=Math.max(S.bo||0,Date.now()+mn*6e4);tx=`Exploración de ${u.name} completada: +${LVT.p(LVP.bo)} % de producción en todas las colonias durante ${fmtT(mn*60)}.`}
else{const mn=k==='rui'?LVP.rn[0]+LVP.rn[1]*e:LVP.po.mn[0]+LVP.po.mn[1]*e,w=LVP.po.rw[k],g={};for(let i=0;i<3;i++){const c='mcg'[i];g[c]=Math.max(0,Math.round(Math.min(prod(Ho,i)*60*mn*w[i],capN(Ho,c)-R(Ho)[c])));R(Ho)[c]+=g[c]}tx=`Exploración de ${u.name} completada: hallas ${g.m} de metal, ${g.c} de cristal y ${g.g} de gas.`}
rm();histAdd('x',m.to,tx,0,k);evShow(k,null,tx);return}
const fl=mFl(m);
if(!p){back(fl);toast('El puesto pirata ya no está: tu flota vuelve',null,'f');return}
if(Math.random()<rdPct(fl,u)){const l=rdLoot(fl,u).real;for(const c in l)R(Ho)[c]+=l[c];back(fl);rm();S.ev=`${u.name} derrotado: botín de ${l.m} de metal, ${l.c} de cristal y ${l.g} de gas.`;histAdd('r',m.to,S.ev,0,'rai');toast(S.ev,null,'r');return}
const lo={};rdTy().forEach(x=>{const n=fl[x]||0,e=rdLost(n,x),i=Math.floor(e);lo[x]=Math.min(n,x==='r'?Math.ceil(e):i+(Math.random()<e-i?1:0));S.fleet[x]=(S.fleet[x]||0)+n-lo[x]});
const lt=rdTy().filter(x=>lo[x]>0).map(x=>`${lo[x]} ${SH[x].n.toLowerCase()}${lo[x]>1?'s':''}`);S.ev=`Ataque fallido a ${u.name.toLowerCase()}: `+(lt.length?`pierdes ${lt.join(', ')}.`:'no pierdes ninguna nave.');histAdd('r',m.to,S.ev,0,'rai');toast(S.ev,null,'r')}
/* Mapa (v219): `poHas` ¿existe el punto?; `PIK` icono de GLY y color por tipo (el puesto pirata, `pir`, rojo); `poBd(u,sel)` insignia tocable del punto en el mapa (`data-pid` = su id, como un planeta; la pinta `mpSvg`); `poPn(u)` panel inferior del mapa con los mismos botones y motivos que la ficha de Colonización (`poAct`, `poTap`, `poLn`, `rcEx`). Solo lectura. */
const poHas=id=>(S.po||[]).some(p=>p.id===id),PIK={ano:['anomaly','#b9a2ff'],rui:['city','#e8a86a'],res:['ship','#8fa3c8'],aba:['cargo','#76d6f2'],pir:['raid','#ff8a8a']};
function poBd(u,sel){const q=poXY(u.id);if(!q)return'';const[ic,c]=PIK[u.pir?'pir':u.k],mi=S.mis.some(m=>m.to===u.id&&mpSm(m));
return`<g data-pid="${u.id}" data-t="1" data-x="${q[0]}" data-y="${q[1]}" transform="translate(${q[0]} ${q[1]})"><circle r="20" fill="transparent"/>${sel?'<circle r="17" fill="none" stroke="#fff" stroke-width="1.5"/>':''}${mi?'<circle r="16" class="mpb"/>':''}<circle r="11" fill="#0d1523" fill-opacity=".8" stroke="${c}" stroke-width="1.5"${u.pir?' stroke-dasharray="3 2"':''}/><svg x="-8" y="-8" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${GLY[ic]}</svg><text class="mpt" y="24" text-anchor="middle" font-size="10" fill="${c}">${u.name}</text></g>`}
function poPn(u){const id=u.id,bm=poM(id),w=poAct(id,'r'),zn=fgGeo().z[u.z],kk=u.pir?'pir':u.k,
b=bm?`<button class=go disabled>${poLn(u)}</button>`+rcEx(bm):`<button class=go ${w[0]==='ok'?'':'disabled'}${u.pir?' style="background:#e8a86a"':''} onclick="poTap('r',${id})">${u.pir?'Atacar':'Explorar'}${w[1]?' · '+w[1]:''}</button>`;
return`<div class=card><div class=pl>${gly(PIK[kk][0],34,PIK[kk][1])}<div><b>${u.name}</b><div class=st>Distancia ${u.dist}${zn?' · '+zn.name:''} · ${u.pir?'Defensa '+rdDef(u):'Dificultad '+exDf(id)+'/5'}${bm?'':' · Desaparece en <span data-end="'+(u.t+LVP.po.cd*36e5)+'"></span>'}</div><div class=st style="font-style:italic;margin-top:4px">${PD[kk]}</div></div></div><div style="margin-top:8px">${b}</div></div>`}
/* Fichas de Puerto → Colonización (debajo de los planetas): casillas de 44 px con los estilos RBS de raidbar.js */
const poM=id=>S.mis.find(m=>m.to===id);
function poAct(id,k){const u=poU(id),bm=poM(id);
if(k==='r'){if(bm)return['run','Misión en curso'];const n=need(u),o=S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:u.pir?(rdN(S.fleet)<1?'Necesitas corsarios':''):(S.fleet.e<1?'Necesitas un explorador':'');return o?['off',o]:['ok','']}
return bm&&'xcr'.includes(bm.k)&&!rcOff(bm)?['red','']:['off',bm?'Ya está de vuelta':'No hay misión en curso']}
function poSq(ic,s,k,id,lb){return`<div role=button aria-label="${lb}" onclick="poTap('${k}',${id})" style="width:44px;height:44px;box-sizing:border-box;border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;${RBS[s]}">${gly(ic,22)}</div>`}
function poTap(k,id){const[s,w]=poAct(id,k),bm=poM(id),u=poU(id);
if(s==='ok'){u.pir?openRaid(id):exOpen(id);return}
if(s==='red'&&bm){rcOpen(bm.to,bm.end);return}toast(w)}
function poLn(u){const bm=poM(u.id);return bm?`${{x:'Explorando',r:'Atacando',b:'Volviendo'}[bm.k]||'En misión'} · <span data-end="${bm.end}"></span>`:`Desaparece en <span data-end="${u.t+LVP.po.cd*36e5}"></span>`}
function poCard(u){const id=u.id,bm=poM(id),kk=u.pir?'pir':u.k,inn=evInn(kk),sq=(k,ic,lb)=>poSq(ic,poAct(id,k)[0],k,id,lb),zn=fgGeo().z[u.z];
return`<div class=card><div class=pl><span class=qi>${bm&&'xr'.includes(bm.k)?prg(inn,bm.end,mpDur(bm)):inn}</span><div style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${u.name}</b><div class=st>Distancia ${u.dist}${zn?' · '+zn.name:''}</div></div><div style="flex:none;text-align:right"><div class=st style="white-space:nowrap">${u.pir?'Defensa <b>'+rdDef(u)+'</b>':'Dificultad <b>'+exDf(id)+'/5</b>'}</div></div></div>
<div class=st style="margin-top:6px;height:34px;overflow:hidden;font-style:italic">${PD[kk]}</div>
<div style="display:flex;gap:8px;margin-top:10px">${sq('r',u.pir?'raid':'scout',u.pir?'Atacar':'Explorar')+sq('c','recall','Cancelar misión')}</div>
<div class=st style="margin-top:6px;height:17px;overflow:hidden;white-space:nowrap">${poLn(u)}</div></div>`}
function poView(){const a=(S.po||[]).slice().sort((x,y)=>x.t-y.t);return a.length?`<p class=st style="margin-top:12px">Lugares de interés: ${a.length}. Aparecen en las zonas descubiertas y desaparecen si no los visitas. Explorarlos puede dar recompensas, pero también ser una emboscada.</p>`+a.map(p=>poCard(poU(p.id))).join(''):''}
