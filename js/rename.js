/* rename.js — Nombre propio de una colonia: botón del lápiz en Colonia, modal (`rnOpen`) y guardado (`rnSave`).
 * Lee: SP, S.cs. Escribe: p.nm (máx. 10; '' = nombre original del planeta).
 * NO debe: tocar S.u, colas, reglas ni localStorage. */
function rnOpen(){const p=P(SP),m=$('#md');m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Renombrar colonia</b><p class=st>Nombre del planeta: <b>${escH(UB(SP).name)}</b>. Déjalo vacío para recuperarlo.</p><input id=rnv maxlength=10 autocomplete=off placeholder="${escH(UB(SP).name)}" value="${escH(p.nm||'')}" onkeydown="if(event.key==='Enter')rnSave()" class="ivt" style="box-sizing:border-box;width:100%;padding:10px;font-size:16px;background:#1d2b49;color:var(--tx);border:1px solid var(--ln);border-radius:8px"><div style="display:flex;gap:8px;margin-top:12px"><button class="bsec go mcl" onclick="closeM()">Cancelar</button><button class="go bac" onclick="rnSave()">Guardar</button></div></div>`}
function rnSave(){const p=P(SP),i=$('#rnv');if(!p||!i)return;const n=i.value.replace(/[<>"'`]/g,'').trim().slice(0,10);p.nm=n===UB(SP).name?'':n;dirty=true;closeM();change()}
