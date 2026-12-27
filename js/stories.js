/* stories.js — Mundo con historia: de vez en cuando un pueblo civilizado trae una historia de 2 decisiones; la segunda depende de la primera. Usa las ventanas de choices.js (S.ch, k 'sto'). Cifras en LVP.sy = [segundos mínimos y aleatorios entre historias, mínimos y aleatorios hasta la segunda parte, horas de producción, favor, control]; riesgo y multiplicador en LVP.ch.
 * Lee/Escribe: S.sy {n,p,h,s,a}, S.ch, S.sm[..].fv, S.ct y recursos del Hogar (afDrop). Una historia a la vez; si el pueblo se pierde, se cancela sin castigo.
 * NO debe: tocar colas ni guardado, definir fórmulas, castigar por fallar. Textos a aprobar. */
/* k = premio: r recursos, f favor, c control. z = segunda parte según lo elegido en la primera [seguro, arriesgado] */
const SYH=[
{n:'El pozo que canta',k:'c',t:'Los ancianos aseguran que el pozo del pueblo canta de noche. Unos piden sellarlo; otros, bajar a ver.',a:'Sellar el pozo',b:'Bajar a mirar',z:[
{k:'f',t:'Con el pozo sellado, el canto sale ahora de las fuentes. El pueblo vuelve a pedirte consejo.',a:'Cambiar las tuberías',b:'Seguir el sonido'},
{k:'r',t:'Allí abajo había una galería con máquinas dormidas. Una de ellas acaba de encender una luz.',a:'Desmontar con calma',b:'Ponerla en marcha'}]},
{n:'La cosecha azul',k:'r',t:'Los campos han amanecido azules. El pueblo duda entre recoger ya o esperar a que el fruto madure.',a:'Recoger ya',b:'Esperar a que madure',z:[
{k:'f',t:'Sobró grano azul y dos familias se disputan quién lo guarda.',a:'Repartir a partes iguales',b:'Organizar un certamen'},
{k:'c',t:'La noticia del fruto azul corre por la zona y llegan forasteros a comprar.',a:'Abrir un mercado vigilado',b:'Abrir las puertas a todos'}]},
{n:'El emisario sin nombre',k:'f',t:'Un viajero sin papeles pide asilo en el pueblo y dice traer un aviso para ti.',a:'Darle cobijo',b:'Escuchar su aviso',z:[
{k:'c',t:'El viajero, ya repuesto, se ofrece a enseñar al pueblo las rutas que conoce.',a:'Anotar sus mapas',b:'Seguirle por las rutas'},
{k:'r',t:'El aviso hablaba de un depósito escondido. El viajero asegura recordar el camino.',a:'Enviar una partida pequeña',b:'Ir con todo el pueblo'}]}];
const SYL={sf:['El pueblo lo agradece sin grandes fiestas.','Todo queda en orden.','La prudencia ha bastado.'],ok:['Sale mejor de lo que nadie esperaba.','El pueblo lo contará durante años.','La audacia tiene premio.'],ko:['No sale bien, aunque nadie te lo reprocha.','El intento queda en anécdota.','Esta vez la suerte no acompaña.']};
const syNone=n=>({n,p:0,h:0,s:0,a:0}),syWait=(i,now)=>now+(LVP.sy[i]+Math.random()*LVP.sy[i+1])*1000,syOk=p=>!!(S.sm['p'+p]&&S.sm['p'+p].nt===1);
const syPart=()=>{const h=SYH[S.sy.h];return S.sy.s?h.z[S.sy.a]:h},syName=q=>`${SYH[S.sy.h].n} · ${U(q.to).name}`;
/* La llama advance: programa, lanza o cancela. Si falta la decisión pendiente y ya toca, la vuelve a crear */
function syRun(now){if(!S||S.tu)return false;const y=S.sy=S.sy||syNone(0),has=(S.ch||[]).some(q=>q.k==='sto');
if(y.p&&!syOk(y.p)){S.sy=syNone(syWait(0,now));S.ch=(S.ch||[]).filter(q=>q.k!=='sto');dirty=true;return true}
if(has&&y.p)return false;
if(has){S.ch=S.ch.filter(q=>q.k!=='sto');dirty=true;return true}
if(!y.n){y.n=syWait(0,now);dirty=true;return true}
if(now<y.n)return false;
if(!y.p){const l=dmPu().filter(u=>syOk(u.id));if(!l.length){y.n=syWait(0,now);dirty=true;return true}
Object.assign(y,{p:l[Math.floor(Math.random()*l.length)].id,h:Math.floor(Math.random()*SYH.length),s:0,a:0})}
const h=S.cs[0],r={};['m','c','g'].forEach((k,i)=>r[k]=Math.max(0,Math.round(prodN(h,i)*3600*LVP.sy[4])));
chAdd({k:'sto',to:y.p,t:now,r});toast(`${U(y.p).name} pide tu consejo.`);return true}
const syCtl=id=>{const z=fgGeo().of[id];return S.ct&&S.ct['z'+z]},syFv=id=>(S.sm['p'+id]||{}).fv||0;
/* Premio real: si el control o el favor están al tope, se pasa al siguiente */
function syKd(q){let k=syPart().k;const c=syCtl(q.to);if(k==='c'&&!(c&&c.v<LVP.ct[0]))k='f';if(k==='f'&&syFv(q.to)>=LVP.er[9])k='r';return k}
const syAmt=(q,k,m)=>k==='f'?Math.min(LVP.sy[5]*m,LVP.er[9]-syFv(q.to)):Math.min(LVP.sy[6]*m,LVP.ct[0]-syCtl(q.to).v);
const syChip=(k,n)=>k==='f'?['native',`+${n} de favor`,'#5be3b0']:['net',`+${n} de control de zona`,'#76d6f2'];
function syGain(q,m,t){const k=syKd(q),ch=k==='r'?[]:[syChip(k,syAmt(q,k,m))];
if(S.sy.s&&(S.af||[]).length<AF.length)ch.push(['relic','Posible artefacto','#76d6f2']);
return{t,s:'+',r:k==='r'?chMul(q.r,m):0,ch}}
/* Entrega y pasa a la segunda parte o termina. Devuelve el texto del historial y el bloque «Recibes» */
function syPick(q,risk,win,m){const name=syName(q),rw={t:'Recibes',s:'+',ch:[]};let tx=`${name}: te arriesgas y no consigues nada.`;
if(win){const k=syKd(q);
if(k==='r'){const p=S.cs[0],r=R(p),w=chMul(q.r,m),g={};for(const j of['m','c','g']){g[j]=Math.max(0,Math.round(Math.min(w[j],capN(p,j)-r[j])));r[j]+=g[j]}rw.r=g;tx=`${name}: recibes ${g.m} de metal, ${g.c} de cristal y ${g.g} de gas.`}
else{const n=syAmt(q,k,m),c=syChip(k,n);if(k==='f')S.sm['p'+q.to].fv=syFv(q.to)+n;else syCtl(q.to).v+=n;rw.ch.push(c);tx=`${name}: ${c[1]}.`}
if(S.sy.s){const a=afDrop();if(a){tx+=' '+a;rw.ch.push(...afCh(a))}}}
if(S.sy.s)S.sy=syNone(syWait(0,Date.now()));else Object.assign(S.sy,{s:1,a:risk?1:0,n:syWait(2,Date.now())});
return{tx,rw}}
