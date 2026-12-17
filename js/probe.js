/* probe.js — Informe de sondeo del Dominio Vorn: modal «Ver sondeo» (prOpen) con lo último que sabes de un objetivo suyo, en tres bloques con su antigüedad: flota y defensa, tecnologías y edificios; lo que un sondeo no vio se conserva del anterior (aiMg de ai.js). Con una colonia tuya ocupada (`p.oc`) el mismo informe sale con datos de ahora (`aiSh` con detalle 3: sin sondeo ni antigüedad).
 * Lee: S.ai.sd (vía aiKs de ai.js), S.cs, S.tech, T, B, TGR, SH. Escribe: nada. Estado propio: ninguno.
 * NO debe: tocar S, colas ni guardado, ni definir fórmulas. Los textos son nuevos, a aprobar. */
const prBx=(t,a,h)=>`<div style="border:1px solid #2a3b5e;border-radius:10px;background:#0d1523;padding:8px 10px;margin-top:8px"><div class=row><b>${t}</b><span class=st>${a}</span></div>${h}</div>`,
prNo=s=>`<div class=st style="margin-top:6px">${s}</div>`,
prCh=(ks,v,tb,c)=>ks.map(k=>`<span style="display:inline-block;margin:4px 4px 0 0;padding:2px 8px;border:1px solid ${c};border-radius:8px;font-size:12px">${tb[k].n} <b style="color:${c}">${v[k]}</b>/${tb[k].max}</span>`).join('');
function prEn(k,e,lv){const ts=e.ts||{f:e.t},ag=x=>lv?'ahora':'hace '+aiAg(x),z=k[0]==='z',nm=z?'Puesto de avanzada · '+U(1000+ +k.slice(1)).name:U(+k.slice(1)).name;
let tc,ed;
if(ts.c){const v=e.tc||{};tc=TGR.map(g=>{const ks=[g.k,...g.t].filter(x=>v[x]&&T[x]);return ks.length?`<div class=st style="margin-top:6px;color:${g.c}">${g.n}</div>${prCh(ks,v,T,g.c)}`:''}).join('')||prNo('Sin tecnologías investigadas.')}
else tc=prNo('Aún no las has visto: hace falta un sondeo que salga mejor.');
if(z)ed=prNo('Un puesto de avanzada no tiene edificios.');
else if(ts.e){const v=e.ed||{},ks=Object.keys(B).filter(x=>v[x]);ed=ks.length?prCh(ks,v,B,'#8fa3c8'):prNo('Sin edificios.')}
else ed=prNo('Aún no los has visto: hace falta un sondeo que salga mejor.');
return`<div style="margin-top:14px"><b>${nm}</b></div>${prBx('Flota y defensa',ag(ts.f||e.t),aiFx([e]))}${prBx('Tecnologías',ts.c?ag(ts.c):'sin ver',tc)}${prBx('Edificios',z?'':ts.e?ag(ts.e):'sin ver',ed)}`}
function prMd(t,s,h,c){const m=$('#md');m.style.display='flex';m.innerHTML=`<div class=card id=prc style="width:100%;max-width:420px;max-height:85vh;overflow:auto"><b style="font-size:18px;color:${c}">${t}</b><div class=st>${s}</div>${h}<button class=go style="margin-top:12px" onclick="closeM()">Cerrar</button></div>`}
function prOpen(to){const p=P(to);if(p&&p.oc){prMd('Colonia ocupada','Datos de ahora mismo. Sus defensores desertaron al caer; las tecnologías son las tuyas, con las que construye sola.',prEn('p'+to,aiSh(p,Date.now(),3),1),MKC.col);return}const ks=aiKs(to).filter(k=>S.ai.sd[k]);if(!ks.length)return;const t=Math.min(...ks.map(k=>S.ai.sd[k].t));prMd('Sondeo del '+LVP.ai.n,'Último sondeo hace '+aiAg(t)+'. Un sondeo nuevo actualiza lo que ve y conserva lo que no ve.',ks.map(k=>prEn(k,S.ai.sd[k])).join(''),LVP.ai.c)}
