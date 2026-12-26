/* rules.js — Fórmulas del juego: costes, tiempos, producción, capacidad, rebelión/defensa, requisitos, huecos de cola.
 * Lee: S (y, solo en ejecución, mpXY y MPR de map.js para la distancia desde una colonia, v241). Escribe: nada. Sin DOM.
 * NO debe: mutar S, llamar a toast/render ni tocar storage.
 * Movido tal cual de juego-espacial.html original; ver ARCHITECTURE.md. */
/* Cifra `k` del escenario de la partida (LVP.sc) o `d` si no tiene */
const scV=(k,d)=>{const q=S&&scOk(S.sc)?LVP.sc[S.sc]:0;return q&&q[k]!=null?q[k]:k==='cbm'&&S&&S.cb===1?LVP.sc.price.cbm:d};
const sdV=(k,d)=>{const x=SDK.includes(S&&S.sd)?LVP.sd[S.sd]:0;return x&&x[k]!=null?x[k]:d};
const tuF=()=>S&&S.tu?LVP.tu.f:1;
const tB=(k,L,p)=>Math.max(5,Math.round(BT[k]*Math.pow(1.5,L)/ef(p)*gvM(p,'b')*sdV('tm',1)*tuF()));
const tT=(k,L,p)=>Math.max(5,Math.round(90*Math.pow(1.8,L)/(1+LVP.lb*lv(p,'l'))/ef(p)*(1-LVP.af[2]*afN(1))*plM(p,'t')*(lv(p,'q')?LVP.wd.q:1)*sdV('tm',1)*tuF()));
const tS=(t,p)=>Math.max(5,Math.round(ST[t]/(1+LVP.lb*lv(p,'s'))/ef(p)*plM(p,'s')*sdV('tm',1)*tuF()));
/* Producción en serie (v258): lotes de naves. `sbN()` = tamaños que se pueden elegir ([1] sin la tecnología `j`), `sbD(n)` = reducción de tiempo del lote, `sbC(c,n)` = coste de un lote y `tSn(t,p,n)` = segundos de un lote de n naves (con n=1, igual que `tS`). */
const sbN=()=>[1,...LVP.sb.slice(0,S.tech.j||0).map(x=>x[0])],sbD=n=>{const b=LVP.sb.find(x=>x[0]===n);return b?b[1]:0},sbC=(c,n)=>Object.fromEntries(Object.entries(c).map(([k,v])=>[k,v*n])),tSn=(t,p,n)=>n>1?Math.max(5,Math.round(n*tS(t,p)*(1-sbD(n)))):tS(t,p);
const cost=(b,f,L)=>Object.fromEntries(Object.entries(b).map(([k,v])=>[k,Math.round(v*Math.pow(f,L)*sdV('co',1))]));
const cap=p=>Math.round(1000*Math.pow(1.7,p.dm&&p.dm.includes('a')?Math.floor(p.b.a/2):p.b.a)*scV('cap',1));
/* Tope de colonias (el Hogar incluido): 1 + Colonización, o el del escenario */
const colMax=()=>scV('col',1+S.tech.c);
/* Artefactos (v267, relics.js): afN(f) = piezas conseguidas de la familia f (0 producción, 1 investigación, 2 defensa, 3 botín; ids 3f a 3f+2); cifras en LVP.af = [probabilidad de caída, producción, investigación, defensa, botín] por pieza. */
const afN=f=>(S.af||[]).filter(i=>Math.floor(i/3)===f).length;
const prod=(p,i)=>{const L=lv(p,'mcg'[i]);return K[i]*(L*Math.pow(1.15,L)*(1+LVP.ee*S.tech.e+LVP.up*(lv(p,'u')+lv(p,'d')))+.2)*(p.st>Date.now()?LVP.ts[0]:1)*(S.bo>Date.now()?1+LVP.bo:1)*(arkBn(p)?1+LVP.ak[0]:1)*(1+LVP.af[1]*afN(0))*ztB(p.id,i)*ivB(p.id,i)*lmP(p,i)*plM(p,'p')*gvM(p,'p')*(lv(p,'f')?LVP.wd.f:1)*sdV('pd',1)};
/* Base lunar (v263): edificios de `B` con `lu:1` (`LUK`), de un nivel y solo en colonias con luna; cifras en `LVP.lu` = [puntos extra de la mina lunar, anillos extra del muelle, fracción del robo que frena el búnker, preaviso extra del radar, huecos extra de investigación del laboratorio lunar]. `lmP` (mina), `lmB` (muelle) y `rqN` (laboratorio) los leen aquí; búnker en battle.js y radar en events.js. Luna (v260): `lmP(p,i)` multiplicador de producción de la mina lunar (1 + % del recurso `i`; 1 sin luna) y `lmB(o)` anillos que resta la luna de la colonia `o` a la distancia de las misiones que salen de ella (`LVP.lm[1]`; 0 sin luna o sin origen) */
const lmP=(p,i)=>p.mn&&p.mr?1+(Math.max(0,Math.min(LVP.lm[0],+p.mr['mcg'[i]]||0))+(lv(p,'n')?LVP.lu[0]:0))/100:1,lmB=o=>{const p=o!=null?P(o):0;return p&&p.mn?LVP.lm[1]+(lv(p,'e')?LVP.lu[1]:0):0};
const lv=(p,k)=>p.dm&&p.dm.includes(k)?0:p.b[k];
/* Títeres (v277): `dmLv` niveles de mina [m,c,g] del puesto `u` sometido en `t` (1, +1 cada `LVP.dm[1]` s, tope `u.rich`) y `dmTr` tributo por segundo (`LVP.dm[2]` de la producción base de la mina, sin ningún bonus). v280: `dmLv` suma además los niveles que el jugador ha pagado (`S.sm['p'+id].n`, [m,c,g]), con el mismo tope; `dmTrL(L)` tributo por segundo de unos niveles dados y `dmIc(i,L)` coste de subir la mina `i` del nivel `L` al siguiente (el de tu propia mina × `LVP.dm[3]`) */
const dmLv=(u,t,now)=>{const b=((S.sm||{})['p'+u.id]||{}).n||[];return u.rich.map((r,i)=>Math.min(r,1+Math.floor(Math.max(0,now-t)/(LVP.dm[1]*1000))+(+b[i]||0)))},dmTrL=L=>L.map((l,i)=>K[i]*(l*Math.pow(1.15,l)+.2)*LVP.dm[2]),dmTr=(u,t,now)=>dmTrL(dmLv(u,t,now)).map(x=>x*ctM(u.id)),dmIc=(i,L)=>Object.fromEntries(Object.entries(cost(B['mcg'[i]].b,B['mcg'[i]].f,L)).map(([k,v])=>[k,Math.round(v*LVP.dm[3])]));
/* v285: edificios comprados en los títeres (`S.sm['p'+id].b` = {u,o,k}, Universidad, Centro de ocio y Parque): `dmBl(id)` sus niveles, `dmCuB(b)` cultura por hora de unos niveles (mismas cifras `LVP.cu` que las colonias), `cuRateP()` la suma de todos los títeres (la incluye `cuRate`) y `dmBc(x,L)` coste de subir el edificio `x` del nivel `L` al siguiente (el de tus colonias × `LVP.dm[3]`) */
const dmBl=id=>{const b=((S.sm||{})['p'+id]||{}).b||{};return{u:+b.u||0,o:+b.o||0,k:+b.k||0}},dmCuB=b=>LVP.cu[0]*b.u+LVP.cu[1]*b.o+LVP.cu[2]*b.k,cuRateP=()=>Object.keys(S.sm||{}).reduce((a,k)=>a+dmCuB(dmBl(+k.slice(1))),0),dmBc=(x,L)=>Object.fromEntries(Object.entries(cost(B[x].b,B[x].f,L)).map(([k,v])=>[k,Math.round(v*LVP.dm[3])]));
/* v288: control de zona. `ctZ(i)` control de la zona `i` (`S.ct['z'+i].v`, `LVP.ct[0]` = máximo si aún no hay entrada), `ctV(id)` el de la zona de un puesto, `ctM(id)` fracción del tributo que se cobra (control ÷ máximo; lo aplica `dmTr`). Relación de un títere: `dmRqN(n)` niveles de Parque y Ocio que pide con `n` niveles de mina sumados (⌈n ÷ `LVP.ct[3]`⌉), `dmRq(id)` lo que pide hoy, `dmRh(id)` lo que tiene (`dmBl`: Ocio + Parque) y `dmRl(id)` la relación: -1 mala, 0 neutra, 1 buena */
const ctZ=i=>{const e=i!=null&&S.ct&&S.ct['z'+i];return e?e.v:LVP.ct[0]},ctV=id=>ctZ(fgGeo().of[id]),ctM=id=>ctV(id)/LVP.ct[0],dmRqN=n=>Math.ceil(n/LVP.ct[3]),dmRq=id=>dmRqN(dmLv(U(id),S.sm['p'+id].t,Date.now()).reduce((a,x)=>a+x,0)),dmRh=id=>{const b=dmBl(id);return b.o+b.k},dmFv=id=>+((S.sm||{})['p'+id]||{}).fv||0,dmRlA=(id,f)=>{const g=dmRh(id)-dmRq(id),s=g+f;return Math.sign(g>=0?Math.max(0,s):s)},dmRl=id=>dmRlA(id,dmFv(id));
/* v357: favor de un vasallo (`S.sm[..].fv`, suma niveles equivalentes de Ocio+Parque; baja con el tiempo, errands.js). `dmRlA(id,f)` relación con un favor dado: si sus edificios bastan (Ocio+Parque ≥ lo que pide) el favor negativo nunca la baja de neutra; `dmRl` usa el favor guardado. Encargos: `erC()` coste en recursos (LVP.er[3] horas de producción de la red, sin pasar de `capN`, sin entradas a 0) y `erN(id)` corsarios que pide un puesto */
const erC=()=>{const h=S.cs[0],c={};for(let i=0;i<3;i++){const k='mcg'[i],v=Math.min(Math.floor(capN(h,k)),Math.round(prodN(h,i)*3600*LVP.er[3]));if(v>0)c[k]=v}return c},erN=id=>2+Math.ceil(U(id).dist/2);
/* Cultura (v283): `cuRate` por hora, sumando Universidad, Ocio, Parque y Museo de todas las colonias (dañados no cuentan), y `cuCoN(n)` coste de someter o construir un puesto de avanzada con `n` zonas dominadas; cifras en `LVP.cu` */
const cuRate=()=>scV('mat',0)?0:S.cs.reduce((a,p)=>a+(LVP.cu[0]*lv(p,'u')+LVP.cu[1]*lv(p,'o')+LVP.cu[2]*lv(p,'k')+LVP.mu[0]*lv(p,'mu'))*plM(p,'u')*(lv(p,'y')?LVP.wd.y[1]:1),0)+cuRateP(),cuCoN=n=>Math.ceil(LVP.cu[3]*Math.pow(LVP.cu[4],n));
/* Políticas de colonia (v320, policy.js): `plM(p,x)` factor que aplica la política de la colonia `p` (x: p producción, t tiempo de investigación, s tiempo de naves, d defensa, u cultura; r = puntos de rebelión, que se suman): 1 (0 en r) si no tiene política; `plC(p)` precio de cambiar de política = `LVP.pl.h` horas de la producción de cada recurso de la colonia, sin pasar de su almacén. Cifras en `LVP.pl` */
const plM=(p,x)=>{const f=p&&p.pl&&LVP.pl.f[p.pl.k];return f&&f[x]!=null?f[x]:(x==='r'?0:1)},plC=p=>Object.fromEntries([0,1,2].map(i=>{const k='mcg'[i];return[k,Math.min(Math.floor(capN(p,k)),Math.round(prod(p,i)*3600*LVP.pl.h))]}).filter(e=>e[1]>0));
/* Gobernadores (v325, staff.js): `gvCap(p)` cupo de la colonia según su Centro de mando (`LVP.gv.c`: 5 → 1, 10 → 2; se lee de `p.b.z`, no se guarda) y `gvM(p,x)` factor de `LVP.gv.f` de la tarea `x` (p producción, b tiempo de obras, d defensa) si algún gobernador de `p.gv.a` (solo los `gvCap(p)` primeros) la tiene; 1 si no. Se multiplica junto a `plM` en `prod` y `dfD` y, nuevo, en `tB` */
const gvCap=p=>LVP.gv.c.filter(x=>(p.b.z||0)>=x).length,gvM=(p,x)=>p&&p.gv&&p.gv.a&&p.gv.a.slice(0,gvCap(p)).includes(x)?LVP.gv.f[x]:1;
const arkDone=()=>'smchwa'.split('').every(k=>((S.ark||{})[k]||0)>=5),arkBn=p=>arkDone()&&(!p.id||lv(p,'r')>0);
const rbT=p=>Math.max(LVP.rm,Math.min(100,p.rb0+1.5*(p.b.m+p.b.c+p.b.g)-LVP.oc*(lv(p,'o')+lv(p,'k'))-(arkBn(p)?LVP.ak[1]:0)+plM(p,'r')-(lv(p,'y')?LVP.wd.y[0]:0)));
const dfPw=p=>rdPw(p.fl||{})*(1+LVP.ar*(S.tech.a||0)),dfD=p=>Math.max(dfPw(p),LVP.dd[0]*(lv(p,'w')+lv(p,'t')))*(1+LVP.w*lv(p,'w')+LVP.t*lv(p,'t'))*(p.mn?1+LVP.de[4]:1)*(1+LVP.af[3]*afN(2))*plM(p,'d')*gvM(p,'d')*(lv(p,'x')?LVP.wd.x:1),dfS=p=>Math.max(1,Object.keys(p.b).reduce((a,k)=>a+(B[k]&&(B[k].lu||B[k].wd)?0:p.b[k]||0),0)/LVP.rs),dfA=p=>Math.max(LVP.rm,p.rb)/100*dfS(p),dfC=c=>rdDef(U(c.from)),defRed=(p,a)=>{const D=dfD(p);return D/((a==null?dfA(p):a)+D)};
/* rqTk(j,n): texto del requisito «tecnología j nivel n»; si j es de un bloque cerrado, pide la rama (su tecnología de acceso) en vez de j. */
const rqTk=(j,n)=>{const g=tgOf(j);return g&&!tgOn(g)?`Rama ${g.n}: ${T[g.k].n} 1`:`${T[j].n} ${n}`};
const lxN=p=>Math.min(LVP.lx.length,Math.max(0,Math.floor(+(p.lx&&p.lx.n)||0))),lxDone=p=>lxN(p)>=LVP.lx.length;
const RQ=(p,k,tL,b=p.b)=>{const o=[],nd=(x,n)=>{if((b[x]||0)<n)o.push(`${B[x].n} ${n}`)};
if(B[k].lu){if(!p.mn)o.push('Luna');else if(!lxDone(p))o.push('Expedición lunar');return o}
if(B[k].wd){nd('z',LVP.wd.z);if(B[k].mo){if(!p.mn)o.push('Luna');else if(!lxDone(p))o.push('Expedición lunar')}const c=wdAt(k,p);if(c)o.push(`Ya la tienes en ${U(c.id).name}`);return o}
if(k==='mu'&&scV('mat',0))return['No disponible en este escenario'];
if(!'zok'.includes(k))nd('z',tL-2);
if(k==='mu')nd('u',3);
if(k in IDX&&tL>1&&(b.a||0)<10)nd('a',Math.ceil(tL/2));
if(k==='l')nd('u',tL-2);
if(k==='h'){nd('a',5);nd('s',1)}
if(k==='p'){nd('a',4);nd('s',2)}
if(k==='s'||k==='d')nd('a',1);
if(k==='w')nd('m',3);
if(k==='v')nd('l',2);
if(k==='r'&&(!p.id||!arkDone()))o.push('Arca completa (solo en colonias)');
if((k==='w'||k==='t')&&tL>2*(S.tech.d||0))o.push(rqTk('d',Math.ceil(tL/2)));
if((k==='a'||k==='d')&&tL>2*(S.tech.l||0))o.push(rqTk('l',Math.ceil(tL/2)));
if(k==='t'){nd('l',4);nd('w',tL)}
return o};
const reqTxt=k=>(!'zok'.includes(k)&&!B[k].lu&&!B[k].wd?' Máx. nivel: Centro de mando + 2.':'')+(B[k].wd?` Maravilla: solo una en todo el imperio. Requiere Centro de mando ${LVP.wd.z}${B[k].mo?', luna y expedición lunar':''}. Se destruye si la colonia cambia de manos.`:'')+(B[k].lu?' Solo en colonias con luna.':'')+({m:' Máx. nivel: el doble del Almacén (sin límite con Almacén 10).',c:' Máx. nivel: el doble del Almacén (sin límite con Almacén 10).',g:' Máx. nivel: el doble del Almacén (sin límite con Almacén 10).',l:' Máx. nivel: Universidad + 2.',h:' Requiere Almacén 5 y Astillero 1.',v:' Requiere Laboratorio 2.',s:' Requiere Almacén 1.',p:' Requiere Almacén 4 y Astillero 2.',mu:' Requiere Universidad 3.',w:' Requiere Mina de metal 3. Máx. nivel: el doble de Ingeniería defensiva.',a:' Máx. nivel: el doble de Logística.',d:' Requiere Almacén 1. Máx. nivel: el doble de Logística.',t:' Requiere Laboratorio 4 y nivel igual o menor que las Murallas. Máx. nivel: el doble de Ingeniería defensiva.',r:' Solo en colonias y con el Arca completa.'}[k]||'');
const repC=(p,k)=>Object.fromEntries(Object.entries(cost(B[k].b,B[k].f,p.b[k]-1)).map(([x,v])=>[x,Math.ceil(v/10)])),repT=(p,k)=>Math.max(5,Math.round(.25*tB(k,Math.max(0,p.b[k]-1),p)*(1-LVP.mt*(S.tech.h||0))));
const CM={m:1,c:.75,g:.5},capK=(p,k)=>Math.round(CM[k]*cap(p)),capN=(p,k)=>p.nj?mem().reduce((a,q)=>a+capK(q,k),0):capK(p,k),prodN=(p,i)=>p.nj?mem().reduce((a,q)=>a+prod(q,i),0):prod(p,i);
const maxL=(p,k)=>k in IDX?U(p.id).rich[IDX[k]]+((p.tf||{})[k]||0):B[k].max;
/* Terraformación (terraform.js): `LVP.tf` = [veces el coste del nivel que desbloquea, tope de riqueza hasta el que se puede subir] */
const tfCan=(p,k)=>k in IDX&&maxL(p,k)<LVP.tf[1],tfC=(p,k)=>Object.fromEntries(Object.entries(cost(B[k].b,B[k].f,maxL(p,k))).map(([x,v])=>[x,v*LVP.tf[0]]));
const tot=()=>{const r={m:0,c:0,g:0};S.cs.forEach(p=>{if(!p.nj)for(const k in r)r[k]+=p.r[k]});for(const k in r)r[k]+=S.net[k]||0;return r};
const slots=()=>1+(S.tech.q||0),used=p=>(p.q?1:0)+(p.bq||[]).length,sUsed=p=>(p.sq?1:0)+(p.sqq||[]).length;
/* Cola de investigaciones por colonia: `RQN` (3 en total: 1 en curso + 2 en cola), `rqUsed(p)` ocupadas, `rqL(p,k)` nivel que tendrá la tecnología k en esa colonia contando lo en curso y encolado, `rqLab(k,L)` Laboratorio que exige investigar el nivel L+1 (Mantenimiento, al menos 3), `rqOt(p,k)` ¿se investiga o está encolada en otra colonia? */
const RQN=3,rqN=p=>RQN+(lv(p,'j')?LVP.lu[4]:0),rqUsed=p=>(p.rq?1:0)+(p.rqq||[]).length,rqL=(p,k)=>(S.tech[k]||0)+(p.rq&&p.rq.k===k?1:0)+(p.rqq||[]).filter(i=>i.k===k).length,rqLab=(k,L)=>k==='h'?Math.max(3,L+1):L+1,rqOt=(p,k)=>S.cs.some(c=>c!==p&&(c.rq&&c.rq.k===k||(c.rqq||[]).some(i=>i.k===k)));
const vb=p=>{const b={...p.b};if(p.q&&!p.q.rep)b[p.q.k]++;(p.bq||[]).forEach(it=>{if(!it.rep)b[it.k]++});return b};
/* v241: distancia de viaje desde el origen `o` (id de colonia; sin o o el Hogar = la de siempre). Colonia→Hogar: dist de la colonia; si no, anillos del mapa (mín. 1); en zonas e incursiones se resta la ventaja de borde (anillos al centro − dist de la zona). */
const dst0=(to,o)=>{const u=U(to),h=S.hm;if(!h||to>=5000){if(!o)return u.dist;if(!to)return U(o).dist}const a=mpXY(o||0),b=mpXY(to);if(!a||!b)return u.dist;const g=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/MPR-.001),e=to>=1000&&to<3000?Math.max(0,Math.ceil(Math.hypot(b[0]-(h?h.x:0),b[1]-(h?h.y:0))/MPR-.001)-u.dist):0;return Math.max(1,g-e)},dst=(to,o)=>{const d=dst0(to,o),b=lmB(o);return b?Math.max(1,d-b):d},travT=(to,o)=>Math.ceil(dst(to,o)*20/(1+LVP.pv*S.tech.p)*sdV('vt',1)*tuF());
const gxT=()=>(mpPos(),LVP.gx[0]*Math.ceil((MPM+1)*20/(1+LVP.pv*S.tech.p)*sdV('vt',1)));
/* Distancia que muestran las fichas: desde el Hogar (con `S.hm`, geométrica; sin él, `dist`); las zonas, incursiones y puntos de interés ya traen su `dist` desde el Hogar */
const dsH=u=>S.hm&&u.id>0&&u.id<1000?dst0(u.id,0):u.dist;
const need=(u,o)=>Math.max(0,Math.ceil(((o!=null?dst(u.id,o):S.hm?dst0(u.id,0):u.dist)+ztD(u.iv?u.id-1000:u.id)-2)/2));
/* Rasgos de zona (zones.js, solo en ejecución): ztB(id,i) multiplica la producción de metal (cinturón de asteroides) o de gas (nube de gas) de la colonia `id`; ztD(id) suma distancia a los planetas y puestos de una nebulosa para el alcance (`need`). */
/* Crecimiento de los puestos rivales: +1 de poder por cada RGR[0] ms (24 h) desde S.rv['p'+id] (o desde el último saqueo, S.wr[..].t, si es más reciente), con tope RGR[1]; se calcula al leer, no se guarda. */
const RGR=[864e5,3],rdGr=(id,now=Date.now())=>Math.max(0,Math.min(RGR[1],Math.floor((now-Math.max((S.rv||{})['p'+id]||now,((S.wr||{})['p'+id]||{}).t||0))/RGR[0])));
const rdDef=u=>(u.df>0?u.df:Math.ceil(u.dist*u.dist/2))+(u.iv?LVP.iv[5]:2+rdGr(u.id)+(u.dp||0));
const rdPct=(fl,u)=>S.tu?1:Math.max(.15,Math.min(.95,.5+.15*(rdPw(fl)*(1+LVP.ar*(S.tech.a||0))-rdDef(u)))),rdLost=(n,t)=>n*SH[t].ls*(100-Math.round(100*LVP.bf)*(S.tech.f||0))/10000;
const RDN=10,wrW=(id,now=Date.now())=>{const e=S.wr&&S.wr['p'+id];return e?e.w*Math.max(0,Math.min(1,1-(now-e.t)/864e5)):0},wrP=id=>Math.round(100*(1-Math.pow(LVP.rt[0]+LVP.rt[1]*(S.tech.r||0),wrW(id))));
const rdLoot=(fl,u)=>{const g=(1+LVP.af[4]*afN(3))*sdV('lt',1),f=Math.pow(LVP.rt[0]+LVP.rt[1]*(S.tech.r||0),wrW(u.id))*g,mx={},real={};let t=0;[0,1,2].forEach(i=>{const v=Math.round(RDN*(40+25*u.dist)*u.rich[i]/6*f*(i===2?.5:1));mx['mcg'[i]]=v;t+=v});const cp=Math.round(rdCg(fl)*(1+LVP.bc*(S.tech.b||0))*g),q=Math.min(1,cp/Math.max(1,t));for(const k in mx)real[k]=Math.round(mx[k]*q);return{mx,real,t,cap:cp}};
const mtL=()=>Math.max(...S.cs.map(p=>'zaslu'.concat('hokwtpdv').split('').reduce((a,k)=>a+(p.b[k]||0),0)));
/* Dependencias entre tecnologías (TDEP, tabla única): {tecnología:[[requisito, n=>nivel exigido],…]}; la función recibe el nivel N que se va a investigar (N = nivel actual + 1) y devuelve el nivel que hay que tener del requisito (0 = nada). Así las ramas suben a la par (escalera: N; mitad: ⌈N/2⌉; cruce: varios requisitos). tree.js las usa para dibujar las líneas; trq las muestra con «(tienes N)». Mantenimiento (h) y los saqueos (f, r) suman además sus propios requisitos en trS. */
const tdH=n=>Math.ceil(n/2),TDEP={s:[['p',n=>n]],c:[['p',tdH]],m:[['p',n=>1+tdH(n)]],r:[['a',tdH]],q:[['l',n=>n]],e:[['l',tdH]],x:[['l',tdH]],n:[['l',()=>2],['x',()=>1]],h:[['f',tdH]],b:[['y',()=>1]],a:[['y',()=>1],['b',tdH]],f:[['a',n=>n],['b',tdH]],i:[['c',n=>2*n],['p',n=>2*n]],j:[['m',n=>n]],v:[['b',()=>5],['a',()=>5],['f',()=>3],['r',()=>3]]};
/* trDe(k,L): dependencias [[tecnología,nivel]] que exige el nivel L+1 de k. trM(k,n): lo que falta de ellas para el nivel n de k, en texto («Propulsión 2 (tienes 1)»; '' si se cumple). */
const trDe=(k,L)=>(TDEP[k]||[]).map(([j,f])=>[j,f(L+1)]).filter(([,x])=>x>0);
const trM=(k,n)=>trDe(k,n-1).filter(([j,x])=>(S.tech[j]||0)<x).map(([j,x])=>`${T[j].n} ${x} (tienes ${S.tech[j]||0})`).join(', ');
/* Requisitos propios de una tecnología para su nivel L+1, sin las dependencias de TDEP (array de textos sin «Requiere»): saqueos (f, r) y niveles de edificios (h); además, la tecnología de acceso de su bloque (TGR de data.js) mientras siga sin investigar. */
/* Bloques de tecnología: tgOf(k) = bloque de k (null si k es una tecnología de acceso), tgOn(g) = ¿está investigada la tecnología de acceso del bloque g? */
const tgOf=k=>TGR.find(g=>g.t.includes(k))||null,tgOn=g=>(S.tech[g.k]||0)>=1;
const trS=(k,L)=>{const o=[];{const g=tgOf(k);if(g&&!tgOn(g))o.push(T[g.k].n)}if(k==='f'&&S.cnt.sac<3*(L+1))o.push(`${3*(L+1)} saqueos exitosos (llevas ${S.cnt.sac})`);if(k==='r'&&S.cnt.sacT.length<L+2)o.push(`haber saqueado con éxito ${L+2} planetas rivales distintos (llevas ${S.cnt.sacT.length})`);if(k==='h'&&mtL()<[30,60,90,110][L])o.push(`${[30,60,90,110][L]} niveles de edificios en una colonia, sin contar las minas (llevas ${mtL()})`);return o};
const trq=(k,L)=>{const o=trS(k,L),m=trM(k,L+1),g=tgOf(k);if(m&&!(g&&!tgOn(g)))o.push(m);return o.length?'Requiere '+o.join(', '):''};
const trN=()=>trM('v',1);
const rdTy=()=>Object.keys(SH).filter(t=>SH[t].pw),rdN=fl=>rdTy().reduce((a,t)=>a+(fl[t]||0),0),rdPw=fl=>rdTy().reduce((a,t)=>a+(fl[t]||0)*SH[t].pw,0),rdCg=fl=>rdTy().reduce((a,t)=>a+(fl[t]||0)*SH[t].cg,0);
/* Rival IA (ai.js): `aiMy(fl)` poder de una flota tuya con tu Armamento y `aiPct(fl,df)` % de éxito de conquistar una colonia suya cuya defensa es `df` (`dfD` de la colonia, con las reglas de la IA, `aiDfC` de ai.js): `.5 + .15·(aiMy(fl) − df)` entre .15 y .95, la misma forma que `rdPct`; `aiAt(a,d)` lo mismo para un ataque de la IA a una colonia tuya, con su poder `a` (con su Armamento) y tu `dfD` `d` */
const aiMy=fl=>rdPw(fl)*(1+LVP.ar*(S.tech.a||0)),aiPct=(fl,df)=>Math.max(.15,Math.min(.95,.5+.15*(aiMy(fl)-df))),aiAt=(a,d)=>Math.max(.15,Math.min(.95,.5+.15*(a-d)));
/* sondeo entre jugadores: éxito de `n` exploradores con Espionaje `a` contra el Espionaje `b` del sondeado (por unidad `LVP.xb + LVP.xs·(a−b)` entre 10 % y 90 %, total 1−(1−p)ⁿ, máx. 95 %) y detalle según la tirada `r` (< `pr`): 1 flota y defensa, 2 + tecnologías, 3 + edificios (umbrales `LVP.ai.sq` sobre `1 − r/pr`) */
const aiPr=(n,a,b)=>Math.min(.95,1-Math.pow(1-Math.max(.1,Math.min(.9,LVP.xb+LVP.xs*(a-b))),n)),aiLv=(r,pr)=>{const q=1-r/pr;return 1+(q>=LVP.ai.sq[0])+(q>=LVP.ai.sq[1])};
/* Módulos defensivos del puesto de avanzada del jugador activo en la zona `i` (`S.am['z'+i]` = {t,e}): `amL(i,k)` nivel del módulo `k` (t Torretas, e Escudo) y `amC(i,q)` coste {m,c,g} de comprar `q` = {t,e} niveles más, nivel a nivel (`cost` con `LVP.am[k].b` y `.f`) */
const amL=(i,k)=>((S.am||{})['z'+i]||{})[k]||0,amC=(i,q)=>{const r={m:0,c:0,g:0};['t','e'].forEach(k=>{for(let j=0;j<(q[k]||0);j++){const c=cost(LVP.am[k].b,LVP.am[k].f,amL(i,k)+j);for(const x in r)r[x]+=c[x]||0}});return r};
/* Defensa de un puesto de avanzada del jugador activo en la zona `i`: `(LVP.av[0] + LVP.am.t.p·Torretas + poder de su guarnición `S.gr['z'+i]` con el Armamento del dueño) × (1 + LVP.am.e.p·Escudo)` (`x` = flota extra y `q` = {t,e} niveles de módulo extra, opcionales, para el pronóstico de un refuerzo o de una compra); no crece con el tiempo */
const avDf=(i,x,q)=>{q=q||{};return(LVP.av[0]+LVP.am.t.p*(amL(i,'t')+(q.t||0))+(rdPw((S.gr||{})['z'+i]||{})+(x?rdPw(x):0))*(1+LVP.ar*(S.tech.a||0)))*(1+LVP.am.e.p*(amL(i,'e')+(q.e||0)))};
/* Capacidad de carga de una flota de traslado `f` {modelo:n} (v246): suma de `cg` de cada nave (las que no llevan, como el explorador o el colonizador, 0) por (1 + LVP.bc × Bodegas), como en los saqueos; la usa transfer.js */
const xfCg=f=>Math.round(Object.keys(SH).reduce((a,t)=>a+((f||{})[t]||0)*(SH[t].cg||0),0)*(1+LVP.bc*(S.tech.b||0)));
const mFl=m=>m.f||{r:m.n},mTx=m=>m.f&&Object.keys(m.f).some(t=>t!=='r')?m.n+' naves':m.n+' corsarios';
const shUn=t=>t==='f'?S.cnt.sac>=10:t==='k'?!!(S.un&&S.un.k):t==='a'?(S.tech.v||0)>=1:t==='m'?(S.tech.c||0)>=2:true;
const shUnT=t=>t==='f'?`Se desbloquea con 10 saqueos exitosos (llevas ${S.cnt.sac})`:t==='k'?'Se consigue como recompensa al saquear con éxito':t==='a'?'Se desbloquea investigando Ingeniería naval':t==='m'?`Se desbloquea con Colonización 2 (tienes ${S.tech.c||0})`:'';
const trC=L=>trM('i',L+1),cvAt=L=>LVP.cv[L]||0,cvMax=()=>cvAt(S.tech.i||0);
const exDf=id=>1+(id*7)%5,exPc=(k,id,n)=>{if(S.tu)return 1;const p=Math.max(.1,Math.min(.9,(k==='x'?LVP.xb+LVP.xs*(S.tech.s||0):LVP.cb+LVP.xs*(S.tech.c||0))-LVP.xd*(exDf(id)-1)));return Math.min(.95,1-Math.pow(1-p,n))},exTx=m=>m.n>1&&'xc'.includes(m.k)?' ('+m.n+')':'';
const exEvP=()=>S.tu?0:LVP.ev[0]+LVP.ev[1]*(S.tech.s||0);
/* Dificultad máxima de los planetas y puestos que quedan ya explorados al desvelar una zona: Espionaje − 1 (0 = ninguno); exAv(L) con un nivel dado (la usa info.js), exAu() con el actual. */
const exAv=L=>Math.max(0,L-1),exAu=()=>exAv(S.tech.s||0);
const avT=(p,c)=>{let t=0;for(const k in c){const m=c[k]-R(p)[k];if(m<=0)continue;if(c[k]>capN(p,k))return -1;const q=prodN(p,IDX[k]);if(q<=0)return -2;t=Math.max(t,m/q)}return t};
const cxE=(n,id)=>Math.max(0,n+Math.floor(tbN(id)/2)-((S.tr||{})['p'+id]||0)),cxN=id=>cxE((S.rd||{})['p'+id]||0,id),cxPct=n=>S.tu||n<3?0:Math.min(.6,.15+.1*(n-3));
const dpC=u=>Object.fromEntries(['m','c','g'].map((k,i)=>[k,Math.round(.5*RDN*(40+25*u.dist)*u.rich[i]/6*(i===2?.5:1))])),dpCost=(u,n)=>Object.fromEntries(Object.entries(dpC(u)).map(([k,v])=>[k,v*n]));
/* Tributo que el jugador exige a un puesto rival (diplomacy.js): TBK = [fracción del botín máximo sin desgaste, enfriamiento en ms]; S.tb['p'+id]={t último intento, n cobrados}; cada 2 cobros cuentan como 1 saqueo en cxE (riesgo de contraataque); el éxito es el rdPct de la flota de saqueo que hay en casa (no se gasta nada); tbRk = riesgo de contraataque [ahora, tras un cobro]. */
const TBK=[.25,216e5],tbN=id=>((S.tb||{})['p'+id]||{}).n||0,tbW=(id,now=Date.now())=>Math.max(0,(((S.tb||{})['p'+id]||{}).t||0)+TBK[1]-now),tbG=u=>Object.fromEntries(Object.entries(dpC(u)).map(([k,v])=>[k,Math.round(v*TBK[0]/.5)])),tbFl=()=>Object.fromEntries(rdTy().map(t=>[t,selFl()[t]||0])),tbPct=id=>rdPct(tbFl(),U(id)),tbRk=id=>{const n=cxN(id),m=Math.floor((tbN(id)+1)/2)-Math.floor(tbN(id)/2);return[cxPct(n+1),cxPct(n+m+1)]};
/* v337 comercio por misión (barter.js). `bzE(u,i)` abundancia del recurso `i` (0 metal, 1 cristal, 2 gas) en el destino `u`: (riqueza − media) ÷ `LVP.bt[5]` más el rasgo de zona (`ztB`: asteroides en metal, nube de gas en gas) × `LVP.bt[4]`, acotada a ±`LVP.bt[3]`; `bzP(u,i)` precio local = peso (`W` de trade.js) × (1 − abundancia); `bzRel(u)` `{ok,mg,tx}`: títeres y pueblos (entrada en `S.sm`) según `dmRl` (mala cierra; neutra margen `comm()`; buena la fracción `LVP.bt[0]`), puestos rivales por saqueos que recuerdan (`cxN`): margen `comm()` + `LVP.bt[1]` por saqueo y cerrado desde `LVP.bt[2]`; `bzR(u,a,b)` unidades de `b` por unidad de `a`; `bzBm(a,b)` lo mismo en el Mercado negro; `bzCap(n)` carga de `n` Cargueros (`xfCg`). Sin estado: nada se guarda. */
const bzE=(u,i)=>{const r=u.rich,m=(r[0]+r[1]+r[2])/3;let z=0;try{z=(ztB(u.id,i)-1)/LVP.zt[0]}catch(e){}return Math.max(-LVP.bt[3],Math.min(LVP.bt[3],(r[i]-m)/LVP.bt[5]+z*LVP.bt[4]))},bzP=(u,i)=>W['mcg'[i]]*(1-bzE(u,i)),
bzRel=u=>{const s=(S.sm||{})['p'+u.id];if(s){const r=dmRl(u.id);return r<0?{ok:0,tx:'Mala relación'}:{ok:1,mg:r>0?comm()*LVP.bt[0]:comm(),tx:r>0?'Buena relación':'Relación neutra'}}const n=cxN(u.id);return n>=LVP.bt[2]?{ok:0,tx:'Recuerda tus saqueos'}:{ok:1,mg:comm()+LVP.bt[1]*n,tx:n?'Recela de ti':'Sin conflictos'}},
bzR=(u,a,b)=>bzP(u,a)/bzP(u,b)*(1-bzRel(u).mg),bzBm=(a,b)=>W['mcg'[a]]/W['mcg'[b]]*(1-comm()),bzCap=n=>xfCg({k:n});
/* Sucesos con decisión (choices.js): `chAnoS(e)` segundos del bonus seguro de una anomalía de Lugares con Espionaje `e`; `chMul(r,m)` premio {m,c,g} por el multiplicador `m` */
/* Puntos de interés (poi.js): escolta (poder con Armamento de la flota en casa de la colonia que explora) y veteranía (n = lugares completados de ese tipo) */
const poEsc=p=>aiMy(p.fl)>=LVP.po.esc[0],poPa=p=>poEsc(p)?LVP.po.esc[1]:LVP.po.pa,poVet=n=>Math.min(LVP.po.vet[2],Math.floor(n/LVP.po.vet[0])),poVm=n=>1+LVP.po.vet[1]*poVet(n);
const chAnoS=e=>(LVP.ch.an[0]+LVP.ch.an[1]*e)*60,chMul=(r,m)=>({m:r.m*m,c:r.c*m,g:r.g*m});
