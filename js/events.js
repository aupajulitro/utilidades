/* events.js — Eventos aleatorios (tormenta solar, meteorito, hallazgo de recursos, tecnología gratis), preaviso de la Estación de vigilancia y eventos de exploración (anomalía, ruinas, piratas).
 * Lee/Escribe: S.ne, S.ev, S.hist (vía histAdd), S.tech, S.bo, S.sh (lee), p.st, p.dm y recursos de la colonia afectada. Lo llama advance (engine); exEvt la llama done (engine). Desde v207 los eventos se muestran con evShow (evcard.js) en vez de toast.
 * NO debe: construir HTML, leer localStorage ni guardar. */
const warnP=p=>Math.min(LVP.vg[1],LVP.vg[0]*lv(p,'v')+(lv(p,'i')?LVP.lu[3]:0)),dmTx=(p,k)=>{const c={a:'un ataque rebelde',m:'un meteorito',c:'un contraataque rival'}[(p.dc||{})[k]];return c?'Dañado por '+c:'Dañado'};
function evento(now,dt,fk){if(!fk){if(S.ne>now)return false;S.ne=now+(LVP.ei[0]+Math.random()*LVP.ei[1])*1000;if(dt>120)return false}
const p=fk?P(SP):S.cs[Math.floor(Math.random()*S.cs.length)],n=U(p.id).name,w=Math.random()<warnP(p),r=fk?{storm:0,met:LVP.ea[0],find:LVP.ea[1],tech:1}[fk]:Math.random();let t=null,kd;
if(r>=LVP.ea[2]){const c=Object.keys(T).filter(k=>T[k].max>1&&S.tech[k]<T[k].max&&(!tgOf(k)||tgOn(tgOf(k)))&&!S.cs.some(q=>q.rq&&q.rq.k===k));if(c.length)t=c[Math.floor(Math.random()*c.length)]}
if(r<LVP.ea[0]){kd='storm';p.st=Math.max(p.st||0,now+(w?LVP.ts[2]:LVP.ts[1])*1000);S.ev=w?`Tormenta solar en ${n}: la estación de vigilancia la anticipó y las minas van al ${LVT.p(LVP.ts[0])}% solo ${LVP.ts[2]/60} min.`:`Tormenta solar en ${n}: las minas van al ${LVT.p(LVP.ts[0])}% durante ${LVP.ts[1]/60} min.`}
else if(r<LVP.ea[1]){kd='met';const ok=Object.keys(p.b).filter(k=>p.b[k]>0&&!p.dm.includes(k)&&!B[k].lu);
if(w||!ok.length)S.ev=`Cae un meteorito cerca de ${n}${w?': la estación de vigilancia lo detectó a tiempo y no causa daños':' sin causar daños'}.`;
else{const k=ok[Math.floor(Math.random()*ok.length)];p.dm.push(k);(p.dc=p.dc||{})[k]='m';S.ev=`Un meteorito impacta en ${n}: ${B[k].n} dañado.`}}
else if(t){kd='tech';S.tech[t]++;S.ev=`Hallazgo en ${n}: unos restos antiguos te dan ${T[t].n} nivel ${S.tech[t]} gratis.`}
else{kd='find';const g={};for(let i=0;i<3;i++){g['mcg'[i]]=Math.round(LVP.ei[2]*prod(p,i));R(p)['mcg'[i]]+=g['mcg'[i]]}S.ev=`Hallazgo en ${n}: encuentras ${g.m} de metal, ${g.c} de cristal y ${g.g} de gas.`}
histAdd('n',p.id,S.ev,0,kd);evShow(kd,p.id,S.ev);return true}
/* Evento al explorar con éxito (prob. exEvP en rules): piratas (LVP.pi: 25 % - 3 pts x Espionaje; roban LVP.ro; solo en planetas y puestos, to<1000; en zonas no hay), anomalía o ruinas (reparto LVP.ra: 40:35; duraciones LVP.an y LVP.rn; bono LVP.bo). Devuelve el texto ('' si no hay evento); lo anota done en el historial y el aviso. */
function exEvt(to,end){if(Math.random()>=exEvP())return'';const es=S.tech.s||0,p=S.cs[0],n=U(p.id).name;
if(to<1000&&Math.random()*100<LVP.pi[0]-LVP.pi[1]*es){if(S.sh>0)return evRet('pir',p.id,'Unos piratas rondaban la ruta, pero tu escudo los ha ahuyentado.');const f=Math.max(LVP.ro[2],LVP.ro[0]-LVP.ro[1]*es)/100,l={};for(const k of['m','c','g']){l[k]=Math.floor(R(p)[k]*f);R(p)[k]-=l[k]}return evRet('pir',p.id,`Piratas en la ruta: roban ${l.m} de metal, ${l.c} de cristal y ${l.g} de gas de ${n}.`)}
if(Math.random()<LVP.ra[0]/(LVP.ra[0]+LVP.ra[1])){const d=LVP.an[0]+LVP.an[1]*es;S.bo=Math.max(S.bo||0,end+d*60000);return evRet('ano',null,`Anomalía detectada: +${LVT.p(LVP.bo)} % de producción en todas tus colonias durante ${d} min.`)}
const t=LVP.rn[0]+LVP.rn[1]*es,g={};for(let i=0;i<3;i++){g['mcg'[i]]=Math.round(60*t*prod(p,i));R(p)['mcg'[i]]+=g['mcg'[i]]}return evRet('rui',p.id,`Ruinas antiguas: encuentras ${g.m} de metal, ${g.c} de cristal y ${g.g} de gas en ${n} (${t} min de producción).`)}
