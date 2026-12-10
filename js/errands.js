/* errands.js — Encargos de vasallos: de vez en cuando un puesto títere o un pueblo civilizado con la relación por debajo de buena pide recursos o naves; cumplirlo sube el control de su zona y su favor (`S.sm[..].fv`, que mejora la relación y se va perdiendo con el tiempo) y puede dejar un artefacto.
 * Lee: S.sm, S.ct (control), S.cs[0] (el Hogar paga), S.af. Escribe: S.er (encargo pendiente), S.en (próximo), S.sm[..].fv y .ft (favor y último paso de pérdida), S.ct[..].v, recursos y p.fl del Hogar, historial (tipo 'e'). Cifras en LVP.er. Estado de sesión: ERX (encargo ya mostrado; no se guarda).
 * NO debe: tocar colas, fórmulas (dmRl, dmFv y ctV son de rules.js) ni guardado. La modal la abre evNext (evcard.js); la pinta erOpen y la repinta cada segundo erUpd. */
let ERX=0;
const erU=()=>{const e=S.er;return e&&S.sm&&S.sm['p'+e.id]?U(e.id):null},
erOk=e=>e.n?(S.cs[0].fl[e.t]||0)>=e.n:afford(R(S.cs[0]),e.c),
erRn=['mala','neutra','buena'];
/* Coste en recursos: LVP.er.h horas de producción del Hogar por recurso (sin pasar del almacén); sin producción de ninguno, vacío */
function erCo(){const h=S.cs[0],c={};for(let i=0;i<3;i++){const k='mcg'[i],v=Math.floor(Math.min(capN(h,k),prodN(h,i)*3600*LVP.er.h));if(v>0)c[k]=v}return c}
/* Relación y control del vasallo ahora y tras cumplirlo */
function erFx(e){const g=fgGeo(),i=g.of[e.id],c0=ctV(e.id);return{z:i!=null&&g.z[i]?g.z[i].name:'su zona',r0:dmRl(e.id),r1:dmRl(e.id,LVP.er.fv),c0,c1:Math.min(LVP.ct[0],c0+LVP.er.ct)}}
/* Crea un encargo en un vasallo con relación < buena (f = modo dios); false si no se puede */
function erNew(now,f){const us=dmPu().filter(u=>S.sm['p'+u.id]&&dmRl(u.id)<1);if(!us.length)return false;
const u=us[Math.floor(Math.random()*us.length)],h=S.cs[0],ts=Object.keys(LVP.er.sh).filter(t=>shUn(t)&&(h.fl[t]||0)>=LVP.er.sh[t][0]),e={id:u.id,exp:now+LVP.er.cd*1000};
if(ts.length&&Math.random()<LVP.er.pf){const t=ts[Math.floor(Math.random()*ts.length)],[a,b]=LVP.er.sh[t];e.t=t;e.n=Math.min(h.fl[t],a+Math.floor(Math.random()*(b-a+1)))}
else{const c=erCo();if(!Object.keys(c).length)return false;e.c=c}
S.er=e;S.en=now+(LVP.er.sp[0]+Math.random()*LVP.er.sp[1])*1000;dirty=true;toast(u.name+' te pide un encargo');return true}
/* La llama advance: pierde favor con el tiempo, caduca el encargo pendiente y crea el siguiente */
function erRun(now){let ch=false;const D=LVP.er.dk*1000;
dmPu().forEach(u=>{const s=S.sm['p'+u.id];if(!s)return;if(!(s.ft>0)||s.fv==null){s.fv=s.fv||0;s.ft=now;dirty=true;return}
const n=Math.floor((now-s.ft)/D);if(n<1)return;s.ft+=n*D;dirty=true;
/* nunca por debajo de «neutra» por sí solo: con buenos edificios el favor baja hasta cubrir lo que sobra de edificios, y sin ellos solo pierde el que dieron los encargos */
const fl=-Math.min(LVP.er.fl,Math.max(0,dmRh(u.id)-dmRq(u.id)));if(s.fv>fl)s.fv=Math.max(fl,s.fv-n)});
const e=S.er;if(e&&(!S.sm['p'+e.id]||e.exp<=now)){if(S.sm['p'+e.id])histAdd('e',e.id,'Caduca el encargo de '+U(e.id).name+' sin que lo cumplas.',0,'er');delete S.er;ch=true}
if(!(S.en>0))S.en=now+LVP.er.sp[0]*1000;
if(!S.er&&S.en<=now){S.en=now+(LVP.er.sp[0]+Math.random()*LVP.er.sp[1])*1000;dirty=true;if(erNew(now))ch=true}
return ch}
/* Modal del encargo (#evc, data-k=er: así evNext no abre otras y la repinta cada segundo con erUpd) */
function erOpen(){const e=S.er,u=erU();if(!e||!u)return;ERX=e.exp;const m=$('#md');m.style.display='flex';
m.innerHTML=`<div class=card id=evc data-k=er style="width:100%;max-width:420px;max-height:85vh;overflow:auto"><div class=big>${evInn('er')}</div><b style="font-size:18px">${EVT.er.t}</b><div class=st>${u.name}</div><p style="font-style:italic">${EVT.er.l}</p><p id=erd style="color:var(--tx)"></p><div id=erc style="margin:8px 0"></div><div id=erf style="margin:8px 0;font-size:13px"></div><p class=st>Disponible: <span id=ert></span>${(S.af||[]).length<12?`. Cumplirlo puede dejar un artefacto (${Math.round(LVP.af[0]*100)} %).`:''}</p><button class=go id=erg onclick="erGo()">Cumplir el encargo</button><div class=btr><button style="background:#26344f;color:var(--tx)" onclick="closeM();evNext()">Ahora no</button><button style="background:#26344f;color:var(--tx)" onclick="erNo()">Ignorar</button></div></div>`;erUpd()}
function erUpd(){const e=S.er,u=erU();if(!u)return closeM();const b=$('#erc');if(!b)return;const ok=erOk(e),f=erFx(e),N=erRn,mx=LVP.ct[0],
at=(a,b2,c)=>`<b style="color:${c(a)}">${a}</b>`;
$('#erd').textContent=e.n?`${u.name} pide ${e.n} ${xfNm(e.t,e.n)} para defenderse. Las naves se quedan con ellos.`:`${u.name} pide provisiones para salir adelante.`;
b.innerHTML=e.n?`<span class="${ok?'':'lack'}">${e.n} ${xfNm(e.t,e.n)}</span> <span class=st>(en el Hogar: ${S.cs[0].fl[e.t]||0})</span>`:Object.keys(e.c).map(k=>dpLack(k,e.c[k],S.cs[0])).join(' · ');
$('#erf').innerHTML=`Relación: <b style="color:${semC(f.r0,1,0)}">${N[f.r0+1]}</b> → <b style="color:${semC(f.r1,1,0)}">${N[f.r1+1]}</b><br>Control de ${f.z}: <b style="color:${ctCl(f.c0)}">${f.c0}/${mx}</b> → <b style="color:${ctCl(f.c1)}">${f.c1}/${mx}</b><br><span class=st>El favor se va perdiendo con el tiempo.</span>`;
$('#ert').textContent=fmtT(Math.max(0,Math.round((e.exp-Date.now())/1000)));const g=$('#erg');g.disabled=!ok;g.style.opacity=ok?1:.45}
/* Cumplir: paga desde el Hogar, sube favor y control, puede dar un artefacto */
function erGo(){const e=S.er,u=erU();if(!u)return closeM();if(!erOk(e))return toast(e.n?'Faltan naves en el Hogar':'Faltan recursos');
const f=erFx(e),h=S.cs[0],s=S.sm['p'+e.id],i=fgGeo().of[e.id];
if(e.n)h.fl[e.t]-=e.n;else{const r=R(h);for(const k in e.c)r[k]-=e.c[k]}
s.fv=Math.min(LVP.er.fx,(+s.fv||0)+LVP.er.fv);const z=S.ct&&S.ct['z'+i];if(z)z.v=Math.min(LVP.ct[0],z.v+LVP.er.ct);
const a=afDrop(),tx=`Cumples el encargo de ${u.name}: relación ${erRn[f.r0+1]} → ${erRn[dmRl(e.id)+1]}, control de ${f.z} ${f.c0} → ${ctV(e.id)}.`+(a?' '+a:'');
delete S.er;histAdd('e',e.id,tx,0,'er');closeM();toast(tx);dirty=true;change()}
function erNo(){const e=S.er;if(e)histAdd('e',e.id,'Ignoras el encargo de '+(U(e.id)?U(e.id).name:'un vasallo')+'.',0,'er');delete S.er;closeM();dirty=true;change();evNext()}
/* Tarjeta de Imperio → Eventos con el encargo pendiente (la pone histView) */
function erSt(){const e=S.er,u=erU();if(!u)return'';return `<div class=card style="margin-top:8px"><div class=row><b>${gly('puppet',18)} Encargo pendiente</b><span class=st>${fmtT(Math.max(0,Math.round((e.exp-Date.now())/1000)))}</span></div><div class=st>${u.name}</div><button class=go onclick="erOpen()">Ver encargo</button></div>`}
