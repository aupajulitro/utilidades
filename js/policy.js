/* policy.js — Políticas de colonia (v320): cada colonia puede adoptar una (Industrial, Científica, Militar, Ocio) con un bonus y un malus pasivos; la tarjeta «Política» de Colonia (toda ella tocable, altura fija), el modal de elegir y la acción de cambiar.
 * Lee: P(SP), p.pl = {k,t}, PL y LVP.pl (data.js), plM/plC (rules.js). Escribe: p.pl y los recursos de la colonia seleccionada al cambiar (plSet).
 * NO debe: definir fórmulas (viven en rules.js), tocar colas, engine, otras colonias ni localStorage. Sin estado de sesión. */
const plTx=k=>{const f=LVP.pl.f[k],g=x=>Math.round(Math.abs(x-1)*100),b=[],m=[],a=(ok,t)=>(ok?b:m).push(t);
if(f.p!=null)a(f.p>1,`producción ${f.p>1?'+':'−'}${g(f.p)}%`);
if(f.t!=null)a(f.t<1,f.t<1?`investigación −${g(f.t)}% de tiempo`:`investigación ${g(f.t)}% más lenta`);
if(f.s!=null)a(f.s<1,f.s<1?`naves −${g(f.s)}% de tiempo`:`naves ${g(f.s)}% más lentas`);
if(f.d!=null)a(f.d>1,`defensa ${f.d>1?'+':'−'}${g(f.d)}%`);
if(f.u!=null)a(f.u>1,`cultura de la colonia ${f.u>1?'+':'−'}${g(f.u)}%`);
if(f.r!=null)a(f.r<0,`rebelión ${f.r>0?'+':'−'}${Math.abs(f.r)}`);
return{b,m}},
plLn=k=>{const t=plTx(k);return`<b>Bonus:</b> ${t.b.join(', ')||'ninguno'}. <b>Malus:</b> ${t.m.join(', ')||'ninguno'}.`},
plW=p=>Math.max(0,p.pl.t+LVP.pl.cd*1000-Date.now());
function plBar(p){const w=plW(p),e0=Date.now()+w,k=p.pl.k,e=PL[k],t=e?plTx(k):0,ln=x=>`<div class=st style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x}</div>`;
return`<div class=card role=button style="cursor:pointer" onclick="plOpen()"><div class=row><div class=pl style="min-width:0;flex:1"><span style="display:flex;flex:none;color:${e?'#e8a86a':'#8fa3c8'}">${gly(e?e.g:'build',22)}</span><div style="min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Política: ${e?e.n:'sin política'}</b>${e?ln(`<b>Bonus:</b> ${t.b.join(', ')||'ninguno'}`)+ln(`<b>Malus:</b> ${t.m.join(', ')||'ninguno'}`):ln('Toca para elegir una política.')+ln('&nbsp;')}</div></div>${w>0?`<span class=st style="flex:none;white-space:nowrap;color:#ff8a8a" data-cd=${e0}>No cambiable · <span data-end=${e0}></span></span>`:'<span class=st style="flex:none">▾</span>'}</div></div>`}
function plOpen(){const p=P(SP),w=plW(p);if(w>0){toast(`Podrás cambiar de política en ${fmtT(Math.ceil(w/1000))}`);return}
const m=$('#md');m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Política de ${U(p.id).name}</b><p class=st>${p.pl.k?`Cambiar cuesta ${LVP.pl.h} h de la producción de esta colonia y tiene un enfriamiento de ${fmtT(LVP.pl.cd)}.`:'La primera política es gratis y no activa el enfriamiento.'}</p>${Object.keys(PL).map(k=>`<button class=go style="margin-top:8px;text-align:left;background:#1d2b49;color:var(--tx);border:1px solid ${k===p.pl.k?'#e8a86a':'var(--ln)'}" onclick="plAsk('${k}')">${gly(PL[k].g,18)} <b>${PL[k].n}</b>${k===p.pl.k?' · actual':''}<div class=st>${PL[k].d}</div><div class=st>${plLn(k)}</div></button>`).join('')}<button class=go style="margin-top:12px;background:#26344f;color:var(--tx)" onclick="closeM()">Cancelar</button></div>`}
function plAsk(k){const p=P(SP),e=PL[k];if(!e)return;if(k===p.pl.k){toast('Esa ya es la política de la colonia');return}
const o=PL[p.pl.k],c=o?plC(p):{};
cfOpen({t:o?`Cambiar a política ${e.n}`:`Adoptar política ${e.n}`,i:`${o?`Pasarás de <b>${o.n}</b> a <b>${e.n}</b>`:`Adoptarás la política <b>${e.n}</b>`}. ${plLn(k)}<br>${o?`Cuesta ${chips(c)} (${LVP.pl.h} h de producción de la colonia) y <b>no podrás volver a cambiar durante ${fmtT(LVP.pl.cd)}</b>.`:'Es gratis y no activa el enfriamiento.'}`,g:o?'Cambiar':'Adoptar',f:()=>plSet(k),x:'plOpen()'})}
function plSet(k){const p=P(SP),e=PL[k];if(!e||k===p.pl.k)return;const w=plW(p);if(w>0){toast(`Podrás cambiar de política en ${fmtT(Math.ceil(w/1000))}`);return}
const c=p.pl.k?plC(p):{};if(!afford(R(p),c)){toast('Faltan recursos para cambiar de política');return}
for(const x in c)R(p)[x]-=c[x];
p.pl={k,t:p.pl.k?Date.now():0};
toast(`${U(p.id).name}: política ${e.n}`);const y=$('#app').scrollTop;change();$('#app').scrollTop=y}
