/* errands.js — Encargos de los vasallos (v357): de vez en cuando un puesto títere o un pueblo civilizado con la relación por debajo de «buena» pide recursos o corsarios; cumplirlo sube su favor (`S.sm[..].fv`), el control de su zona y puede dejar un artefacto. El favor se enfría con el tiempo (`erRun`).
 * Lee: S.sm, S.ct, S.er, S.cs[0] (Hogar: recursos y flota), fgGeo, dmPu, dmRl, ctV. Escribe: S.er (encargo pendiente `{n,p,k,c,f,x}`: `n` próxima aparición, `p` id del vasallo (0 = ninguno), `k` r recursos / f flota, `c` {m,c,g}, `f` corsarios, `x` caducidad, ms), S.sm[..].fv y .ft (favor y último paso de enfriamiento), S.ct (control), S.hist y los recursos o la flota del Hogar al cumplir. Cifras en LVP.er y fórmulas en rules.js (erC, erN, dmRlA). La modal es la de evcard.js (tipo `er`, sin ✕, con Cumplir / Decidir luego / Rechazar); el encargo pospuesto se reabre desde el icono `errand` de la cabecera (render.js; siempre visible, apagado sin encargo) o desde la tarjeta de Imperio → Eventos (`erEv`).
 * NO debe: tocar colas, fórmulas de rules, S.rd, S.wr ni S.cnt, ni castigar al jugador por ignorar un encargo (solo caduca). */
const ERN=['mala','neutra','buena'],erNone=n=>({n,p:0,k:'',c:{},f:0,x:0}),erNext=now=>{S.er=erNone(now+(LVP.er[0]+Math.random()*LVP.er[1])*1000);dirty=true};
let ERP=0;/* caducidad (x) del encargo pospuesto con «Decidir luego»; solo de sesión, no se guarda: evNext no lo reabre solo */
const erOn=()=>!!(S&&S.er&&S.er.p&&S.er.x>Date.now()&&dmSm(S.er.p));
function erLater(){if(S.er)ERP=S.er.x;closeM()}
function erIc(){if(!erOn())return toast('No hay encargos pendientes');if($('#md').style.display==='flex')return toast('Cierra la ventana abierta para ver el encargo');erOpen()}
/* Tarjeta «Encargo pendiente» de Imperio → Eventos (la pinta histView); tocarla abre el encargo */
function erEv(){if(!erOn())return'';const q=S.er;return `<div class=card style="cursor:pointer;margin-top:8px" onclick="erIc()"><div class=row><b>${gly('errand',18)} Encargo pendiente</b><span class=st>caduca en <span data-end=${q.x}>${fmtT(Math.max(0,Math.round((q.x-Date.now())/1000)))}</span></span></div><div class=st>${U(q.p).name} espera tu respuesta. Toca para atender el encargo.</div></div>`}
const erCan=()=>{const q=S.er,h=S.cs[0];return!!q&&q.p>0&&(q.k==='f'?(h.fl.r||0)>=q.f:afford(R(h),q.c))};
/* Avance: enfría el favor de cada vasallo (−1 cada LVP.er[7] s hasta el suelo LVP.er[8], como mucho 2 pasos por llamada), caduca el encargo pendiente y, si toca y no se está ausente, lanza uno en un vasallo con relación por debajo de buena */
function erRun(now,dt){const e=S.er||(S.er=erNone(now)),P0=LVP.er[7]*1000;
for(const k in S.sm){const s=S.sm[k];if(!(s.ft>0)){s.ft=now;dirty=true;continue}const n=Math.floor((now-s.ft)/P0);if(n<1)continue;s.ft+=n*P0;dirty=true;if((s.fv||0)>LVP.er[8])s.fv=Math.max(LVP.er[8],(s.fv||0)-Math.min(2,n))}
if(e.p){if(!dmSm(e.p)){erNext(now);return false}if(e.x<=now){const tx='Un encargo de '+U(e.p).name+' ha caducado sin atender.';histAdd('e',e.p,tx,0,'er');toast(tx);erNext(now);return true}return false}
if(dt>120||e.n>now)return false;
if(!erNew(now)){erNext(now);return false}return true}
/* Lanza un encargo ya en un vasallo con relación por debajo de buena (false si no hay ninguno); lo usan erRun y el modo dios */
function erNew(now){const c=S.tu?[]:dmPu().filter(u=>dmRl(u.id)<1);if(!c.length)return false;
const u=c[Math.floor(Math.random()*c.length)],rc=erC(),fl=Math.random()<LVP.er[6]||!Object.keys(rc).length;
S.er={n:now,p:u.id,k:fl?'f':'r',c:fl?{}:rc,f:fl?erN(u.id):0,x:now+LVP.er[2]*1000};dirty=true;return true}
/* Texto de la modal: qué pide, relación y control ahora → después, y cuánto falta */
function erTx(){const q=S.er,h=S.cs[0],r=R(h),id=q.p,u=U(id),g=fgGeo(),zn=g.z[g.of[id]].name,f1=Math.min(LVP.er[9],dmFv(id)+LVP.er[5]),r0=dmRl(id),r1=dmRlA(id,f1),c0=ctV(id),c1=Math.min(LVP.ct[0],c0+LVP.er[4]),
lk=(ok,t)=>ok?t:`<span class=lack style="color:#ff8a8a">${t}</span>`,
rl=v=>`<b style="color:${semC(v,1,0)}">${ERN[v+1]}</b>`,ct=v=>`<b style="color:${ctCl(v)}">${v}/${LVP.ct[0]}</b>`;
const co=q.k==='f'?lk((h.fl.r||0)>=q.f,`${q.f} corsario${q.f>1?'s':''} (tienes ${h.fl.r||0})`):['m','c','g'].filter(k=>q.c[k]>0).map((k,i)=>{const v=q.c[k],ok=r[k]>=v,s=ok?0:avT(h,{m:0,c:0,g:0,[k]:v});const t=lk(ok,`${fmt(v)} de ${{m:'metal',c:'cristal',g:'gas'}[k]}`+(ok?'':s>0?' · en '+fmtT(s):s===-1?' · mejora el almacén':' · sin producción'));return ok?`<span class=${k}>${t}</span>`:t}).join('<br>');
return `<b>${u.name}</b> (${zn}) te pide:<span style="display:block;font-size:18px;font-weight:700;line-height:1.5;margin:6px 0 10px">${co}</span>Relación: ${rl(r0)}${r1!==r0?' → '+rl(r1):''}<br>Control de la zona: ${ct(c0)}${c1!==c0?' → '+ct(c1):''}<br>Puede dejarte un artefacto. Con el tiempo, la relación se enfría sola.<br>Caduca en <span id=ert>${fmtT(Math.max(0,Math.round((q.x-Date.now())/1000)))}</span>.`}
const erOpen=()=>evOpen('er',S.er.p,`<span id=erb>${erTx()}</span>`);
function erUpd(){const b=$('#erb');if(b)b.innerHTML=erTx();const g=$('#erg');if(g)g.disabled=!erCan()}
/* Cumplir: paga del Hogar (o la red), sube favor y control de zona, puede dar artefacto, anota y programa el siguiente */
function erGo(){const q=S.er;if(!q||!q.p||!dmSm(q.p)||q.x<=Date.now()||!erCan())return erUpd();
const h=S.cs[0],id=q.p,u=U(id),s=S.sm['p'+id],r0=dmRl(id),c0=ctV(id),zi=fgGeo().of[id],ce=S.ct&&S.ct['z'+zi];
if(q.k==='f')h.fl.r-=q.f;else{const r=R(h);for(const k in q.c)r[k]-=q.c[k]}
s.fv=Math.min(LVP.er[9],(s.fv||0)+LVP.er[5]);S.cnt.erc=(S.cnt.erc||0)+1;if(ce)ce.v=Math.min(LVP.ct[0],ce.v+LVP.er[4]);
const r1=dmRl(id),c1=ctV(id),a=afDrop(0,'Como agradecimiento te entregan un artefacto'),
tx=`Encargo de ${u.name} cumplido: relación ${ERN[r0+1]}${r1!==r0?' → '+ERN[r1+1]:''}, control ${c0}${c1!==c0?' → '+c1:''}/${LVP.ct[0]}.${a?' '+a:''}`;
erNext(Date.now());closeM();histAdd('e',id,tx,0,'er');toast(tx);change()}
/* Rechazar: sin castigo; el siguiente encargo llegará más tarde */
function erNo(){erNext(Date.now());closeM()}
