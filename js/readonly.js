/* readonly.js — Partida finalizada (S.fin = 1): deja inactivos los controles de orden según se pintan y rechaza en silencio las órdenes, todo desde aquí; mapa, árbol, crónicas, estadísticas, guía y copias siguen disponibles.
 * Lee: S.fin, EVQ. No escribe en S (solo clases y disabled en el DOM).
 * NO debe: tocar S, guardado, reglas ni localStorage. Una orden nueva se añade a RO y el control que la lanza, a ROU; las declaradas con const no se pueden envolver (aviso en consola). */
const RO=['build','cancelB','cancelQ','repair','accel','cancelRR','research','cancelRQ','cancelR','ship','cancelS','cancelSQ','refugee','send','abandon','useAcc','dismantle','demolish','recall','xfGo','gaGo','raid','dpPay','tbDo','dmGo','dmAvGo','dmCivGo','dmIvGo','erGo','erNo','bzGo','mcGo','trade','claim','claimDc','claimWc','arkBuy','gxGo','lxGo','lpGo','chPick','plSet','gvSet','amGo','aiGo','terraform','gmEv','gmNet','gmHide','gmTog','rnSave'];
const roOn=()=>!!S&&S.fin===1,roW=(n,g)=>{const f=window[n];if(typeof f!=='function'){console.warn('readonly: no se puede envolver '+n);return}window[n]=function(){return roOn()?g.apply(this,arguments):f.apply(this,arguments)}};
RO.forEach(n=>roW(n,()=>{}));
/* Refugiados y encargos no se abren (no habría forma de resolverlos): pasa el siguiente aviso de la cola */
const roSkip=()=>{const e=EVQ.shift();if(e)evOpen(e.k,e.pid,e.x,e.r,e.w)};
roW('erOpen',roSkip);
{const f=window.evOpen;if(typeof f==='function')window.evOpen=function(k){return roOn()&&k==='rf'?roSkip():f.apply(this,arguments)}}
/* Controles que lanzan una orden o abren su modal; en las fichas, las casillas de solo consulta quedan activas */
const ROU=/(?:^|[^\w$.])(lvTap|rsTap|trTap|sqTap|sqAdd|sqBn|repair|accel|cancelRR|cancelB|cancelQ|cancelR|cancelRQ|cancelS|cancelSQ|useAcc|dbOpen|dsOpen|abOpen|exOpen|cvOpen|openRaid|dpOpen|tbOpen|rcOpen|xfOpen|gaOpen|amOpen|tfOpen|dmAvOpen|dmCivOpen|dmIvOpen|bzOpen|mcOpen|trade|tSl|tSt|tin|tmax|claim|claimDc|claimWc|plOpen|gvOpen|erIc|erGo|erNo|arkBuy|gxAsk|lxGo|lpGo|cbTap|rbTap|poTap|zpTap|gmEv|gmNet|gmTog|gmHideAsk|rnOpen)\(/,ROV={cbTap:'gsp',zpTap:'rp'};
/* .ro = gris y sin clic; .rob = sin clic, conserva su color (niveles hechos, en curso o en cola) */
function roMark(){if(!roOn())return;document.querySelectorAll('[onclick],[oninput]').forEach(e=>{const c=e.getAttribute('onclick')||e.getAttribute('oninput'),m=ROU.exec(c);if(!m)return;const f=m[1],k=/\('(\w+)'/.exec(c.slice(m.index));
if(ROV[f]&&k&&ROV[f].includes(k[1]))return;
e.classList.add(/^(lvTap|rsTap|trTap|sqTap)$/.test(f)&&!e.hasAttribute('data-rc')?'rob':'ro');if(e.tagName==='INPUT')e.disabled=true})}
new MutationObserver(roMark).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{if(roOn()&&e.target.closest&&e.target.closest('.ro,.rob')){e.preventDefault();e.stopPropagation()}},true);
