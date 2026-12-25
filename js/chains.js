/* chains.js — Cadenas de exploración: una anomalía de Lugares puede abrir una segunda señal (decisión, choices.js) y esta una tercera (artefacto seguro). Solo una cadena a la vez; sus señales no tienen emboscada y caducan como cualquier punto. Textos a aprobar.
 * Lee/Escribe: S.po (`ch` = 2 o 3 en los puntos de una cadena), S.ch (vía chAdd), S.hist, S.af (afDrop) y recursos del Hogar. Cifras en LVP.ch.cad.
 * NO debe: tocar colas ni guardado, contar en S.cnt ni definir cifras. */
const CNN={2:'Eco lejano',3:'Origen de la señal'},CND={2:'La anomalía ha dejado un eco: la misma señal, repetida desde otro punto.',3:'Los dos rastros se cruzan aquí. Lo que emitía la señal sigue dentro.'};
const cnOn=()=>(S.po||[]).some(p=>p.ch);
/* Coloca la señal `n` en una zona descubierta, con hueco si lo hay; devuelve la frase que dice dónde ('' si no hay zona) */
function cnSpawn(n){const g=fgGeo(),all=Array.from(fgRv()).filter(i=>g.z[i]),free=all.filter(i=>S.po.filter(p=>p.z===i).length<LVP.po.mx),zs=free.length?free:all;if(!zs.length)return'';
const i=zs[Math.floor(Math.random()*zs.length)];poPut(i,'ano',Date.now()).ch=n;return` Nueva señal en ${g.z[i].name}: ${CNN[n]}.`}
/* Exploración con éxito de una señal de la cadena (la llama poDone) */
function cnDone(p,u,m){const Ho=S.cs[0],C=LVP.ch.cad,w=LVP.po.rw.rui,prd=mn=>{const g={};for(let i=0;i<3;i++)g['mcg'[i]]=Math.max(0,Math.round(prod(Ho,i)*60*mn*w[i]));return g};
S.po=S.po.filter(x=>x!==p);poClean();
if(p.ch===2){chAdd({k:'cad',to:m.to,t:m.end,r:prd(C.mn)});const tx=`Exploración de ${u.name} completada: el hallazgo espera tu decisión.${cnSpawn(3)}`;histAdd('x',m.to,tx,0,'ano');toast(tx,null,'m');return}
const a=afDrop(1),rw={t:'Recibes',s:'+',ch:[]};let tx=`Exploración de ${u.name} completada. `;
if(a){tx+=a;rw.ch.push(...afCh(a))}else{const g=prd(C.fin);for(const c of'mcg'){g[c]=Math.max(0,Math.round(Math.min(g[c],capN(Ho,c)-R(Ho)[c])));R(Ho)[c]+=g[c]}rw.r=g;tx+=`Hallas ${g.m} de metal, ${g.c} de cristal y ${g.g} de gas.`}
histAdd('x',m.to,tx,0,'ano');evShow('ano',null,tx,0,rw)}
