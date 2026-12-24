/* policy.js — Políticas de colonia (v320): cada colonia puede adoptar una (Industrial, Científica, Militar, Ocio) con un bonus y un malus pasivos; la modal «Políticas y gobernadores» de la cabecera (todas las colonias), la de elegir y la acción de cambiar.
 * Lee: S.cs, p.pl = {k,t}, PL y LVP.pl (data.js), plM/plC (rules.js). Escribe: p.pl y los recursos de esa colonia al cambiar (plSet).
 * NO debe: definir fórmulas (viven en rules.js), tocar colas, engine, otras colonias ni localStorage. Estado de sesión: PLY (scroll de la lista) y PLT (repintado del coste). */
const plTx=k=>{const f=LVP.pl.f[k],g=x=>Math.round(Math.abs(x-1)*100),b=[],m=[],a=(ok,t)=>(ok?b:m).push(t);
if(f.p!=null)a(f.p>1,`producción ${f.p>1?'+':'−'}${g(f.p)}%`);
if(f.t!=null)a(f.t<1,f.t<1?`investigación −${g(f.t)}% de tiempo`:`investigación ${g(f.t)}% más lenta`);
if(f.s!=null)a(f.s<1,f.s<1?`naves −${g(f.s)}% de tiempo`:`naves ${g(f.s)}% más lentas`);
if(f.d!=null)a(f.d>1,`defensa ${f.d>1?'+':'−'}${g(f.d)}%`);
if(f.u!=null&&!scV('mat',0))a(f.u>1,`cultura de la colonia ${f.u>1?'+':'−'}${g(f.u)}%`);
if(f.r!=null)a(f.r<0,`rebelión ${f.r>0?'+':'−'}${Math.abs(f.r)}`);
return{b,m}},
plLn=k=>{const t=plTx(k);return`<b>Bonus:</b> ${t.b.join(', ')||'ninguno'}. <b>Malus:</b> ${t.m.join(', ')||'ninguno'}.`},
plW=p=>Math.max(0,p.pl.t+LVP.pl.cd*1000-Date.now());
/* Modal «Políticas y gobernadores» (icono de la cabecera): todas las colonias */
let PLY=0,PLT=0;
const plKeep=()=>{const o=$('#plh');if(o)PLY=o.scrollTop},
plCs=(c,p)=>Object.keys(c).map(k=>dpLack(k,c[k],p)).join(' · ');
function plHub(){plKeep();const m=$('#md');m.style.display='flex';
const ln=x=>`<div class=st style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x}</div>`,
bt=(on,ic,t,a,b,f,w)=>{const e0=Date.now()+w;return`<button class=go style="margin-top:6px;text-align:left;background:#1d2b49;color:var(--tx);border:1px solid var(--ln)" onclick="${f}"><div class=pl><span style="display:flex;flex:none;color:${on?'#e8a86a':'#8fa3c8'}">${gly(ic,22)}</span><div style="min-width:0;flex:1"><div class=row><b>${t}</b>${w>0?`<span class=st style="white-space:nowrap;color:#ff8a8a" data-cd=${e0}><span data-end=${e0}></span></span>`:''}</div>${ln(a)}${ln(b)}</div></div></button>`};
m.innerHTML=`<div class=card id=plh style="width:100%;max-width:420px"><b>Políticas y gobernadores</b><p class=st>Toca para elegir en cada colonia. En rojo, lo que falta para poder cambiar.</p>${S.cs.map(p=>{const k=p.pl.k,e=PL[k],t=e?plTx(k):0,c=gvCap(p),a=gvA(p);
return`<div style="margin-top:14px"><b>${U(p.id).name}</b>`+bt(e,e?e.g:'build',`Política: ${e?e.n:'sin política'}`,e?`<b>Bonus:</b> ${t.b.join(', ')||'ninguno'}`:'Toca para elegir una política.',e?`<b>Malus:</b> ${t.m.join(', ')||'ninguno'}`:'&nbsp;',`plOpen(${p.id})`,plW(p))+bt(a.length,'city',c?`Gobernadores: ${a.length}/${c}`:'Gobernadores: sin cupo',c?(a.length?`<b>Tareas:</b> ${a.map(x=>GV[x].n).join(', ')}`:'Toca para asignar.'):`Requiere Centro de mando ${LVP.gv.c[0]} (tienes ${p.b.z||0})`,a.length?`<b>Efecto:</b> ${a.map(gvTx).join(', ')}`:'&nbsp;',`gvOpen(${p.id})`,a.length?gvW(p):0)+'</div>'}).join('')}<button class=go style="margin-top:12px;background:#26344f;color:var(--tx)" onclick="closeM()">Cerrar</button></div>`;$('#plh').scrollTop=PLY}
function plOpen(id){const p=P(id),w=plW(p);if(w>0){toast(`Podrás cambiar de política en ${fmtT(Math.ceil(w/1000))}`);return}
plKeep();const m=$('#md');m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Política de ${U(p.id).name}</b><p class=st>${p.pl.k?`Cambiar cuesta ${LVP.pl.h} h de la producción de esta colonia y tiene un enfriamiento de ${fmtT(LVP.pl.cd)}.`:'La primera política es gratis y no activa el enfriamiento.'}</p>${Object.keys(PL).map(k=>`<button class=go style="margin-top:8px;text-align:left;background:#1d2b49;color:var(--tx);border:1px solid ${k===p.pl.k?'#e8a86a':'var(--ln)'}" onclick="plAsk(${p.id},'${k}')">${gly(PL[k].g,18)} <b>${PL[k].n}</b>${k===p.pl.k?' · actual':''}<div class=st>${PL[k].d}</div><div class=st>${plLn(k)}</div></button>`).join('')}<button class=go style="margin-top:12px;background:#26344f;color:var(--tx)" onclick="plHub()">Volver</button></div>`}
function plAsk(id,k){const p=P(id),e=PL[k];if(!e)return;if(k===p.pl.k){toast('Esa ya es la política de la colonia');return}
const o=PL[p.pl.k],c=o?plC(p):{};
cfOpen({t:o?`Cambiar a política ${e.n}`:`Adoptar política ${e.n}`,i:`${o?`Pasarás de <b>${o.n}</b> a <b>${e.n}</b>`:`Adoptarás la política <b>${e.n}</b>`}. ${plLn(k)}<br>${o?`Cuesta <span id=plco>${plCs(c,p)}</span> (${LVP.pl.h} h de producción de la colonia) y <b>no podrás volver a cambiar durante ${fmtT(LVP.pl.cd)}</b>.`:'Es gratis y no activa el enfriamiento.'}`,g:o?'Cambiar':'Adoptar',f:()=>plSet(id,k),x:`plOpen(${id})`});
clearInterval(PLT);PLT=setInterval(()=>{const e=$('#plco');if(!e||$('#md').style.display==='none'){clearInterval(PLT);return}e.innerHTML=plCs(plC(p),p)},1000)}
function plSet(id,k){const p=P(id),e=PL[k];if(!e||k===p.pl.k)return;const w=plW(p);if(w>0){toast(`Podrás cambiar de política en ${fmtT(Math.ceil(w/1000))}`);return}
const c=p.pl.k?plC(p):{};if(!afford(R(p),c)){toast('Faltan recursos para cambiar de política');return}
for(const x in c)R(p)[x]-=c[x];
p.pl={k,t:p.pl.k?Date.now():0};
toast(`${U(p.id).name}: política ${e.n}`);const y=$('#app').scrollTop;change();$('#app').scrollTop=y;plHub()}
