/* choices.js — Sucesos con decisión: al terminar de explorar una anomalía de Lugares o una señal lunar se elige entre el premio seguro y uno mayor que puede fallar (LVP.ch). La ventana no tiene ✕ ni «Decidir luego»: sale de una en una y vuelve a salir hasta decidir.
 * Lee/Escribe: S.ch `[{k,to,t,s?,r?}]` (k = ano o tipo de LP; to = punto de interés o colonia; t = llegada; s = segundos de bonus; r = {m,c,g} premio seguro). Al elegir escribe además S.bo, los recursos de la colonia, S.af (afDrop) y S.hist, y guarda.
 * Los llaman poDone (poi) y lpPay (moon) con chAdd, y evNext (evcard) con chNext, chOpen y chStale. chPick está en RO (readonly).
 * NO debe: tirar el azar antes de elegir, tocar colas ni definir cifras (LVP) o fórmulas (rules). Los textos son nuevos, a aprobar. */
/* Trozos que se combinan: a = arranque según el suceso, b = lo que pasa, c = dilema */
const CHT={
a:{ano:['Algo respira en el vacío, lento, como si llevara siglos dormido.','Las brújulas de a bordo giran sin ponerse de acuerdo.','Una luz sin estrella que la explique parpadea delante del explorador.','La radio devuelve las voces de la tripulación antes de que hablen.','El espacio se pliega aquí como una tela mal guardada.','Los relojes de la nave han dejado de marcar la misma hora.'],
vet:['Bajo el polvo gris asoma un brillo que no engaña.','El taladro canta distinto al tocar la roca.','Una grieta deja ver una vena de metal gruesa como un brazo.','Los sensores llevan una hora pitando sobre el mismo cráter.','Un derrumbe reciente ha dejado al descubierto algo que brilla.','Hasta el explorador más escéptico se agacha a mirar dos veces.'],
cue:['La luna suspira por una grieta, y el suspiro arde.','Bajo los pies del explorador hay una sala hueca y fría.','Un géiser mudo levanta escarcha sobre el horizonte.','La sonda cae mucho más de lo que debería antes de tocar fondo.','Un silbido constante sale de las rocas, como de una tetera enorme.','El casco del explorador se empaña donde no debería haber aire.'],
res:['Un casco sin nombre duerme medio enterrado desde antes de tu Hogar.','La escotilla cede con un gemido de metal cansado.','Entre los restos aún parpadea un piloto de emergencia.','Alguien dejó la mesa puesta en el comedor de esta nave.','La bitácora se corta a mitad de una frase.','La proa asoma del regolito como el hocico de un animal dormido.']},
b:{ano:['La señal crece cada vez que te acercas.','Tus científicos discuten a gritos qué significa.','Los motores zumban con una energía prestada.','El fenómeno parece devolverte la mirada.','Nadie a bordo se atreve a parpadear.'],
lun:['Lo que está a mano es fácil de cargar.','Más abajo se adivina algo mucho mejor.','El suelo cruje con cada paso de más.','Tu explorador marca el sitio y pide órdenes.','Las paredes no parecen muy firmes.']},
c:['¿Recoges lo seguro o aprietas un poco más?','Basta con retirarse ahora. O no.','La prudencia tira de un brazo y la ambición del otro.','El explorador aguarda tu palabra.','Quien no arriesga vuelve entero, pero nunca cuenta historias.','Decide deprisa, aunque nadie te obligue a ello.'],
s:['Jugar sobre seguro','Tomar lo cierto','No tentar a la suerte','Retirarse a tiempo','Conformarse con esto'],
x:['Tentar a la suerte','Apurar hasta el fondo','Dar un paso más','Jugársela','Forzar la mano'],
ok:['La apuesta sale redonda.','El universo, por una vez, paga sus deudas.','Tu audacia tiene premio.','Contra todo pronóstico, aguanta.','Esta noche en la cantina no se hablará de otra cosa.'],
ko:['Todo se deshace entre los dedos.','El momento pasa y no queda nada que recoger.','Un crujido, una nube de polvo y adiós al premio.','La suerte miraba hacia otro lado.','Tu explorador vuelve con las manos vacías y una buena historia.'],
sf:['Sin alardes, pero con las bodegas en orden.','Lo que se tiene en la mano no se escapa.','La prudencia también gana batallas.','Misión cumplida, sin sobresaltos.','Mañana habrá más ocasiones de ser valiente.']};
const chKey=q=>`${q.to}_${q.t}_${q.k}`,chName=q=>q.k==='ano'?`${PN.ano} ${q.to-2999}`:`${LP[q.k].n} en ${U(q.to).name}`,
chPic=q=>q.k==='ano'?evInn('ano'):`<div class=ic>${gly(LP[q.k].g,64,LP[q.k].c)}</div>`,
chRnd=(q,n)=>{const r=rng((q.t%1e9)+q.to*7919+n);r();return a=>a[Math.floor(r()*a.length)]};
function chAdd(q){S.ch=(S.ch||[]).concat(q).slice(-20);dirty=true}
/* La primera decisión pendiente; las señales de una colonia que ya no es tuya se pierden */
function chNext(){if(!S||S.fin===1||!S.ch||!S.ch.length)return null;S.ch=S.ch.filter(q=>q.k==='ano'||S.cs.some(p=>p.id===q.to));return S.ch[0]||null}
const chStale=c=>{const q=chNext();return!q||chKey(q)!==c.dataset.ch};
/* Bloque «Recibes» de una opción (m = multiplicador) */
function chGain(q,m,t){const ch=[];
if(q.k==='ano')ch.push(['anomaly',`+${LVT.p(LVP.bo)} % de producción · ${fmtT(q.s*m)}`,'#b9a2ff']);
if((q.k==='ano'||q.k==='res')&&(S.af||[]).length<AF.length)ch.push(['relic','Posible artefacto','#76d6f2']);
return{t,s:'+',r:q.r?chMul(q.r,m):0,ch}}
function chFull(q){const p=q.r&&S.cs.find(x=>x.id===q.to);return p&&['m','c','g'].some(k=>q.r[k]*LVP.ch.x>capN(p,k)-R(p)[k])}
function chOpen(){const q=chNext();if(!q)return;const m=$('#md'),pick=chRnd(q,1),a=pick(CHT.a[q.k]),b=pick(CHT.b[q.k==='ano'?'ano':'lun']),c=pick(CHT.c),s=pick(CHT.s),x=pick(CHT.x),pc=Math.round(LVP.ch.p*100);
m.style.display='flex';
m.innerHTML=`<div class="card evx" id=evc data-k=ch data-ch="${chKey(q)}" style="width:100%;max-width:420px;max-height:85vh;overflow:auto"><div class=big>${chPic(q)}</div><b style="font-size:18px">${chName(q)}</b><p style="font-style:italic">${a} ${b} ${c}</p>${evRw([chGain(q,1,'Seguro'),chGain(q,LVP.ch.x,`Arriesgado, si sale bien (<b style="color:${semC(pc,70,40)}">${pc} %</b>)`)])}<p class=st>Si el riesgo falla, no recibes nada.${chFull(q)?' <b style="color:#f2c94c">Solo entra lo que quepa en el almacén.</b>':''}</p><button class=go style="background:#6fcf97" onclick="chPick(0)">${s} · seguro</button><button class=go style="margin-top:8px" onclick="chPick(1)">${x} · ${pc} %</button></div>`}
/* Acción real: tira el riesgo, entrega, anota y guarda al momento (recargar no permite repetir la tirada) */
function chPick(risk){const c=$('#evc'),q=chNext();if(!q||!c||chKey(q)!==c.dataset.ch){closeM();return}
advance(Date.now());S.ch=S.ch.filter(e=>e!==q);
const win=!risk||Math.random()<LVP.ch.p,m=risk?LVP.ch.x:1,name=chName(q),line=chRnd(q,2)(CHT[!risk?'sf':win?'ok':'ko']),rw={t:'Recibes',s:'+',ch:[]};let tx=`${name}: ${risk?'te arriesgas y no consigues nada.':''}`;
if(win){if(q.k==='ano'){const s=q.s*m;S.bo=Math.max(S.bo||0,Date.now()+s*1000);tx=`${name}: +${LVT.p(LVP.bo)} % de producción en todas las colonias durante ${fmtT(s)}.`;rw.ch.push(['anomaly',`+${LVT.p(LVP.bo)} % de producción · ${fmtT(s)}`,'#b9a2ff'])}
else{const p=S.cs.find(e=>e.id===q.to),r=R(p),w=chMul(q.r,m),g={};for(const k of['m','c','g']){g[k]=Math.max(0,Math.round(Math.min(w[k],capN(p,k)-r[k])));r[k]+=g[k]}rw.r=g;tx=`${name}: recoges ${g.m} de metal, ${g.c} de cristal y ${g.g} de gas.`}
if(q.k==='ano'||q.k==='res'){const a=afDrop();if(a){tx+=' '+a;rw.ch.push(...afCh(a))}}}
histAdd('x',q.to,tx,0,q.k==='ano'?'ano':q.k==='res'?'res':'exp');dirty=true;
const y=$('#app').scrollTop;change();$('#app').scrollTop=y;save();
$('#md').innerHTML=`<div class=card id=evc data-k=chr style="width:100%;max-width:420px;max-height:85vh;overflow:auto"><div class=big>${chPic(q)}</div><b style="font-size:18px${win?'':';color:#ff8a8a'}">${line}</b><div style="font-size:13px;margin:8px 0">${tx}</div>${win?evRw(rw):''}<button class=go onclick="evOk()">Entendido</button></div>`}
