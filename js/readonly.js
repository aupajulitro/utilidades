/* readonly.js — Órdenes bloqueadas: en una partida finalizada (S.fin = 1) deja inactivos todos los controles de orden y rechaza en silencio las órdenes; en «Sin marcha atrás» (nb de LVP.sc) solo las que deshacen algo, con aviso. Todo desde aquí; mapa, árbol, crónicas, estadísticas, guía y copias siguen disponibles.
 * Lee: S.fin, S.sc, EVQ, p.pl, p.gv. No escribe en S (solo clases y disabled en el DOM).
 * NO debe: tocar S, guardado, reglas ni localStorage. Una orden nueva se añade a RO y el control que la lanza, a ROU; las declaradas con const no se pueden envolver (aviso en consola). */
const RO=['build','cancelB','cancelQ','repair','accel','cancelRR','research','cancelRQ','cancelR','ship','cancelS','cancelSQ','refugee','send','abandon','useAcc','dismantle','demolish','recall','xfGo','gaGo','raid','dpPay','tbDo','dmGo','dmAvGo','dmCivGo','dmIvGo','erGo','erNo','bzGo','mcGo','trade','claim','claimDc','claimWc','arkBuy','gxGo','lxGo','lpGo','chPick','plSet','gvSet','amGo','aiGo','terraform','gmEv','gmNet','gmHide','gmTog','rnSave'];
const roOn=()=>!!S&&S.fin===1,roW=(n,g,on=roOn)=>{const f=window[n];if(typeof f!=='function'){console.warn('readonly: no se puede envolver '+n);return}window[n]=function(){return on()?g.apply(this,arguments):f.apply(this,arguments)}};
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
/* «Sin marcha atrás»: no se cancela, desmantela ni abandona, y la doctrina y el gobernador ya puestos no se cambian ni se quitan */
const nbOn=()=>!!S&&!!scV('nb',0),nbSay=()=>toast('Sin marcha atrás: lo hecho, hecho está'),
nbPl=id=>{const p=P(+id);return !!(p&&p.pl&&p.pl.k)},nbGv=(id,i)=>{const p=P(+id);return !!(p&&gvA(p)[+i])};
['cancelB','cancelQ','cancelRR','cancelR','cancelRQ','cancelS','cancelSQ','recall','dismantle','demolish','abandon','lvAsk','rsAsk','sqAsk','rcOpen','dsOpen','dbOpen','abOpen'].forEach(n=>roW(n,nbSay,nbOn));
['plOpen','plSet'].forEach(n=>{const f=window[n];roW(n,function(id){return nbPl(id)?nbSay():f.apply(this,arguments)},nbOn)});
['gvAsk','gvSet'].forEach(n=>{const f=window[n];roW(n,function(id,i){return nbGv(id,i)?nbSay():f.apply(this,arguments)},nbOn)});
/* Controles en gris (clase ro); .nbx marca los que avisan al tocarlos. Las casillas en curso o en cola conservan su color: avisan desde lvAsk, rsAsk y sqAsk */
const NBU=/(?:^|[^\w$.])(cancelRR|cancelB|cancelQ|cancelR|cancelRQ|cancelS|cancelSQ|dbOpen|dsOpen|abOpen|rcOpen|plOpen|gvAsk|gvSet|cbTap|rbTap|poTap|zpTap)\(([^)]*)/;
function nbMark(){if(!nbOn())return;document.querySelectorAll('[onclick]').forEach(e=>{const m=NBU.exec(e.getAttribute('onclick'));if(!m)return;const f=m[1],a=m[2].split(',').map(x=>x.replace(/['" ]/g,''));
if(/Tap$/.test(f)&&!(a[0]==='c'||f==='cbTap'&&a[0]==='a'))return;
if(f==='plOpen'&&!nbPl(a[0])||/^gv/.test(f)&&!nbGv(a[0],a[1]))return;
e.classList.add('ro','nbx')})}
new MutationObserver(nbMark).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{if(nbOn()&&e.target.closest&&e.target.closest('.nbx')){e.preventDefault();e.stopPropagation();nbSay()}},true);
