/* choices.js — Sucesos con decisión: al terminar de explorar una anomalía de Lugares o una señal lunar se elige entre el premio seguro y uno mayor que puede fallar (LVP.ch). Se elige pulsando la caja del premio (verde la segura, amarilla la arriesgada). La ventana no tiene ✕ ni «Decidir luego»: sale de una en una y vuelve a salir hasta decidir.
 * Lee/Escribe: S.ch `[{k,to,t,s?,r?}]` (k = ano, cad (segunda señal de una cadena, chains.js; premio al Hogar), sto (historia de un pueblo, stories.js; `to` = pueblo, premio al Hogar) o tipo de LP; to = punto de interés o colonia; t = llegada; s = segundos de bonus; r = {m,c,g} premio seguro). Al elegir escribe además S.bo, los recursos de la colonia, S.af (afDrop) y S.hist, y guarda.
 * Los llaman poDone (poi) y lpPay (moon) con chAdd, y evNext (evcard) con chNext, chOpen y chStale. chPick está en RO (readonly).
 * NO debe: tirar el azar antes de elegir, tocar colas ni definir cifras (LVP) o fórmulas (rules). Los textos son nuevos, a aprobar. */
/* Trozos que se combinan: a = arranque según el suceso, b = lo que pasa, c = dilema */
const CHT={
a:{ano:['Algo respira en el vacío, lento, como si llevara siglos dormido.','Las brújulas de a bordo giran sin ponerse de acuerdo.','Una luz sin estrella que la explique parpadea delante del explorador.','La radio devuelve las voces de la tripulación antes de que hablen.','El espacio se pliega aquí como una tela mal guardada.','Los relojes de la nave han dejado de marcar la misma hora.'],
vet:['Bajo el polvo gris asoma un brillo que no engaña.','El taladro canta distinto al tocar la roca.','Una grieta deja ver una vena de metal gruesa como un brazo.','Los sensores llevan una hora pitando sobre el mismo cráter.','Un derrumbe reciente ha dejado al descubierto algo que brilla.','Hasta el explorador más escéptico se agacha a mirar dos veces.'],
cue:['La luna suspira por una grieta, y el suspiro arde.','Bajo los pies del explorador hay una sala hueca y fría.','Un géiser mudo levanta escarcha sobre el horizonte.','La sonda cae mucho más de lo que debería antes de tocar fondo.','Un silbido constante sale de las rocas, como de una tetera enorme.','El casco del explorador se empaña donde no debería haber aire.'],
res:['Un casco sin nombre duerme medio enterrado desde antes de tu Hogar.','La escotilla cede con un gemido de metal cansado.','Entre los restos aún parpadea un piloto de emergencia.','Alguien dejó la mesa puesta en el comedor de esta nave.','La bitácora se corta a mitad de una frase.','La proa asoma del regolito como el hocico de un animal dormido.'],
cad:['El eco repite, palabra por palabra, algo que aún no has transmitido.','La señal vuelve a sonar, más clara y más cerca.','Flotando en silencio hay un cofre que no lleva la marca de nadie.','El rastro dibuja en la pantalla una flecha demasiado perfecta.']},
b:{ano:['La señal crece cada vez que te acercas.','Tus científicos discuten a gritos qué significa.','Los motores zumban con una energía prestada.','El fenómeno parece devolverte la mirada.','Nadie a bordo se atreve a parpadear.'],
lun:['Lo que está a mano es fácil de cargar.','Más abajo se adivina algo mucho mejor.','El suelo cruje con cada paso de más.','Tu explorador marca el sitio y pide órdenes.','Las paredes no parecen muy firmes.']},
c:['¿Recoges lo seguro o aprietas un poco más?','Basta con retirarse ahora. O no.','La prudencia tira de un brazo y la ambición del otro.','El explorador aguarda tu palabra.','Quien no arriesga vuelve entero, pero nunca cuenta historias.','Decide deprisa, aunque nadie te obligue a ello.'],
ok:['La apuesta sale redonda.','El universo, por una vez, paga sus deudas.','Tu audacia tiene premio.','Contra todo pronóstico, aguanta.','Esta noche en la cantina no se hablará de otra cosa.'],
ko:['Todo se deshace entre los dedos.','El momento pasa y no queda nada que recoger.','Un crujido, una nube de polvo y adiós al premio.','La suerte miraba hacia otro lado.','Tu explorador vuelve con las manos vacías y una buena historia.'],
sf:['Sin alardes, pero con las bodegas en orden.','Lo que se tiene en la mano no se escapa.','La prudencia también gana batallas.','Misión cumplida, sin sobresaltos.','Mañana habrá más ocasiones de ser valiente.']};
const chKey=q=>`${q.to}_${q.t}_${q.k}`,chP=q=>q.k==='cad'||q.k==='sto'?S.cs[0]:S.cs.find(c=>c.id===q.to),chName=q=>q.k==='sto'?syName(q):q.k==='cad'?`${CNN[2]} ${q.to-2999}`:q.k==='ano'?`${PN.ano} ${q.to-2999}`:`${LP[q.k].n} en ${U(q.to).name}`,
chPic=q=>q.k==='sto'?`<div class=ic>${gly('native',64)}</div>`:q.k==='ano'||q.k==='cad'?evInn('ano'):`<div class=ic>${gly(LP[q.k].g,64,LP[q.k].c)}</div>`,
chRnd=(q,n)=>{const r=rng((q.t%1e9)+q.to*7919+n);r();return a=>a[Math.floor(r()*a.length)]};
function chAdd(q){S.ch=(S.ch||[]).concat(q).slice(-20);dirty=true}
/* La primera decisión pendiente; las señales de una colonia que ya no es tuya se pierden */
function chNext(){if(!S||S.fin===1||!S.ch||!S.ch.length)return null;S.ch=S.ch.filter(q=>q.k==='ano'||q.k==='cad'||q.k==='sto'||S.cs.some(p=>p.id===q.to));return S.ch[0]||null}
const chStale=c=>{const q=chNext();return!q||chKey(q)!==c.dataset.ch};
/* Bloque «Recibes» de una opción (m = multiplicador) */
function chGain(q,m,t){if(q.k==='sto')return syGain(q,m,t);const ch=[];
if(q.k==='ano')ch.push(['anomaly',`+${LVT.p(LVP.bo)} % de producción · ${fmtT(q.s*m)}`,'#b9a2ff']);
if((q.k==='ano'||q.k==='res')&&(S.af||[]).length<AF.length)ch.push(['relic','Posible artefacto','#76d6f2']);
return{t,s:'+',r:q.r?chMul(q.r,m):0,ch}}
function chFull(q){const p=q.r&&(q.k!=='sto'||syKd(q)==='r')&&chP(q);return p&&['m','c','g'].some(k=>q.r[k]*LVP.ch.x>capN(p,k)-R(p)[k])}
function chOpen(){const q=chNext();if(!q)return;const m=$('#md'),op=(n,g)=>`<button type=button class="chb${n?' chx':''}" onclick="chPick(${n})">${evRw(g)}</button>`,st=q.k==='sto'?syPart():0,pick=chRnd(q,1),tx=st?st.t:`${pick(CHT.a[q.k])} ${pick(CHT.b[q.k==='ano'||q.k==='cad'?'ano':'lun'])} ${pick(CHT.c)}`,s=st?st.a:'Asegurar el hallazgo',x=st?st.b:'Tentar a la suerte';
m.style.display='flex';
m.innerHTML=`<div class="card evx" id=evc data-k=ch data-ch="${chKey(q)}" style="width:100%;max-width:420px;max-height:85vh;overflow:auto"><div class=big>${chPic(q)}</div><b style="font-size:18px">${chName(q)}</b>${st?`<p class=st>Parte ${S.sy.s+1} de 2</p>`:''}<p style="font-style:italic">${tx}</p>${op(0,chGain(q,1,s))}${op(1,chGain(q,LVP.ch.x,x))}${chFull(q)?'<p class=st><b style="color:#f2c94c">Solo entra lo que quepa en el almacén.</b></p>':''}</div>`}
/* Acción real: tira el riesgo, entrega, anota y guarda al momento (recargar no permite repetir la tirada) */
function chPick(risk){const c=$('#evc'),q=chNext();if(!q||!c||chKey(q)!==c.dataset.ch){closeM();return}
advance(Date.now());if(q.k==='sto'&&!S.ch.includes(q)){closeM();return}S.ch=S.ch.filter(e=>e!==q);
const win=!risk||Math.random()<LVP.ch.p,m=risk?LVP.ch.x:1,name=chName(q),line=chRnd(q,2)((q.k==='sto'?SYL:CHT)[!risk?'sf':win?'ok':'ko']),sy=q.k==='sto'?syPick(q,risk,win,m):0,rw=sy?sy.rw:{t:'Recibes',s:'+',ch:[]};let tx=`${name}: ${risk?'te arriesgas y no consigues nada.':''}`;
if(sy)tx=sy.tx;else if(win){if(q.k==='ano'){const s=q.s*m;S.bo=Math.max(S.bo||0,Date.now()+s*1000);tx=`${name}: +${LVT.p(LVP.bo)} % de producción en todas las colonias durante ${fmtT(s)}.`;rw.ch.push(['anomaly',`+${LVT.p(LVP.bo)} % de producción · ${fmtT(s)}`,'#b9a2ff'])}
else{const p=chP(q),r=R(p),w=chMul(q.r,m),g={};for(const k of['m','c','g']){g[k]=Math.max(0,Math.round(Math.min(w[k],capN(p,k)-r[k])));r[k]+=g[k]}rw.r=g;tx=`${name}: recoges ${g.m} de metal, ${g.c} de cristal y ${g.g} de gas.`}
if(q.k==='ano'||q.k==='res'){const a=afDrop();if(a){tx+=' '+a;rw.ch.push(...afCh(a))}}}
histAdd(sy?'e':'x',q.to,tx,0,sy?'er':q.k==='ano'||q.k==='cad'?'ano':q.k==='res'?'res':'exp');dirty=true;
const y=$('#app').scrollTop;change();$('#app').scrollTop=y;save();
$('#md').innerHTML=`<div class=card id=evc data-k=chr style="width:100%;max-width:420px;max-height:85vh;overflow:auto"><div class=big>${chPic(q)}</div>${win?`<b style="font-size:18px">${line}</b><div style="font-size:13px;margin:8px 0">${tx}</div>${evBx(rw,'evOk()')}<button class="go mbt${evBx(rw,'evOk()')?' mbo':''}" onclick="evOk()">Entendido</button>`:`<b style="font-size:18px">${name}</b><button type=button class="chb chn" onclick="evOk()"><div class="rw rwl chko"><div class=rwt>Sin premio</div>${line}</div></button><button class="go mbt mbo" onclick="evOk()">Entendido</button>`}</div>`}
