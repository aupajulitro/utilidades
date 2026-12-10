# INDEX — qué hay en cada módulo (generado del código)

Formato: `nombre(params)` — qué campos de S toca (lee o escribe) · efectos · llamadas a funciones de otros módulos.
Orden de carga = orden de este índice. Helpers pequeños declarados en la misma sentencia que otro (p. ej. `ST`, `ef`, `IDX`, `K`, `U`, `mem`, `capK`, `used`, `rebWin`, `repT`) viven en el mismo sitio que su vecino.

## util.js
- `$(s)`
- `afford(r,c)`
- `fmt(n)`
- `fmtT(s)`
- `rng(a)`
- `semC(v,g,y)` · color semántico (verde `#6fcf97` / amarillo `#f2c94c` / rojo `#ff8a8a`): con `g>y` más alto es mejor (≥g verde, ≥y amarillo), con `g<y` más bajo es mejor (<g verde, <y amarillo); lo usan `raidView` (desgaste), `mUpd` (éxito de saqueo), `tick` (rebelión, `semC(rb,40,50)`) `exLn` (éxito de explorar/colonizar, `semC(pc,70,40)`), `statsShips` e `infoS` (éxito por unidad de explorador y colonizador, mismos umbrales)

## state.js
- v328: `SUBP` arranca en `f` (Astillero) si no hay sub-pestaña explícita en `je_v`; `portView` cae a la primera visible si la colonia no tiene Astillero
- `S` · localStorage getItem:je_v,getItem:je_code · también `V` (pestaña: b Colonia · i Laboratorio · f Astillero · p Puerto · e Imperio), `SUBP`/`SUBE` (al arrancar: c y s; sub-pestaña de Puerto: c Lugares, con acordeones desde v230 (v228: antes Colonización y Saqueos; v229: se llama Lugares, antes Planetas), m Misiones; de Imperio: s Estadísticas, x Comercio, q Colas; no se guardan) y `TABMAP` (ids antiguos m,r,x,q → [pestaña, sub-pestaña]; lo usan state al leer `je_v` y `go`)
- `P(id)` · S.cs,S.u,S.ru · `U(id)` también resuelve ids ≥ 1000 como zona con `fgZ` (fog.js)
- `R(p)` · S.net,S.cs · p.nj,p.r
- `LOG`
- v210: `ivU(id)` (invasion.js) · `U` resuelve los ids ≥ 2000 como puntos de incursión (`ivU`: la zona `id−1000` con `name` «Incursión · Zona N», `iv:1`, `zn:0`) antes que como zona (`fgZ`)
- v215: `U` resuelve los ids ≥ 3000 como puntos de interés con `poU` (poi.js), antes que `ivU` (≥ 2000) y `fgZ` (≥ 1000)
- v238: `mOr(m)` colonia de origen de una misión (`P(m.o)` o, si falta o no existe, `S.cs[0]`) · `flSum(t)` total en casa de un modelo sumando `p.fl` de todas las colonias · `selFl()` flota `p.fl` de la colonia seleccionada

## data.js
- `RN`
- `B`
- `T` · tecnologías; desde v157 incluye tres de acceso de un solo nivel (`w` Mando militar, `o` Gestión económica, `z` Programa de expansión) · `TGR` bloques de tecnología `{k,n,c,t}` (k = tecnología de acceso, n = nombre, c = color de la interfaz: Militar ámbar, Economía azul, Expansión morado, t = tecnologías del bloque: Militar y, b, a, f, h, r, v; Economía l, q, e, x, n, d; Expansión p, c, m, s, i); ninguna dependencia cruza de bloque
- `SH`
- `BT` · S.tech · `LVP` cifras por nivel compartidas por las fórmulas y por info.js: `ut` (.08, velocidad de obras, investigaciones y naves por nivel de Universidad y de Fábrica de drones; la usa `ef`), `up` (.05, producción por nivel de ambas; la usa `prod`), `w` (.04) y `t` (.06) (reducción de la victoria rebelde por nivel de Murallas y de Torretas), `dx` (.9, tope; los usa `defRed`) y `cv` (carga de Convoyes por nivel: 0 / 500 / 1.500 / 3.000; la usa `cvAt`), `lb` (.15, tiempo por nivel de Laboratorio y de Astillero; `tT`, `tS`, `infS`), `ee` (.1, producción y velocidad por nivel de Eficiencia; `prod`, `ef`), `oc` (4, rebelión por nivel de Ocio y de Parque; `rbT`), `mt` (.15, tiempo de reparación por nivel de Mantenimiento; `repT`), `rt` ([.85,.03], desgaste del botín: base y suavizado por nivel de Rutas; `rdLoot`, `wrP`), `xb` (.5) y `cb` (.4) (% base de éxito de explorar y de colonizar), `xs` (.08, por nivel de Espionaje y de Colonización), `xd` (.08, por punto de dificultad) y `ev` ([.1,.03], hallazgo al explorar; `exEvP`), `bc` (.25, carga por nivel de Bodegas; `rdLoot`, `statsShips`, `infoS`, `INET.b`), `ar` (.1, poder por nivel de Armamento; `rdPct`, `statsShips`, `infoS`, `INET.a`) y `bf` (.2, naves perdidas menos por nivel de Blindaje; `rdLost`, `INET.f`) `pv` (.25, velocidad de viaje por nivel de Propulsión; `send`, `mpDur`, `mpPanel`, `raid`, `openRaid`, `rcT`, `raidView`, `mapView`, `spT`, `INET.p`), `pt` (.15, visitas por nivel de Puerto comercial; `advance`, `INEB.p`), `pm` (.05, lo que dejan los mercaderes; `visitor`, `INEB.p`), `pr` (.1, refugiados; `visitor`) `cm` ([.2,.03], comisión de los mercaderes: base y puntos por nivel de Tácticas comerciales; `comm`, `INET.x`), `vg` ([.08,.8], preaviso por nivel de Estación de vigilancia y tope; `warnP`, `B.v`), `pi` ([25,3], % base de piratas y puntos por nivel de Espionaje, en enteros; `exEvt`, `INET.s`), `ro` ([12,2,2], % que roban los piratas, puntos por nivel y mínimo), `ra` ([40,35], reparto anomalía:ruinas), `an` ([20,5]) y `rn` ([15,5]) (minutos base y por nivel de Espionaje de la anomalía y de las ruinas), `bo` (.25, bono de producción de la anomalía; `prod`, `exEvt`, `statsTmp`), `sc` (500), `sv` (1,5) y `sr` (riesgos en ruta) de los suministros (`SUC`, `SUR` y `spT` de rules; `SH.s`), `se` ([.08,.8]: fracción relativa que quita cada punto de poder de la escolta a los riesgos `sr` y tope; `supRk`, v187; también en el texto de `SH.s`), `ts` ([.5,600,300]: factor de producción de las minas con tormenta solar, duración en segundos y duración con preaviso; `prod`, `evento`, texto de `view`), `ak` ([.1,10]: bono de producción y puntos de rebelión que quita el Arca completa; `prod`, `rbT`, `B.r`, `INEB.r`), `ea` ([.35,.65,.95]: umbrales del tipo de evento aleatorio; `evento`), `ei` ([1200,1200,600]: segundos mínimos y aleatorios entre eventos y segundos de producción del hallazgo de recursos; `evento`) y `rg` ([8,2], enteros: rebelión que quitan los refugiados acogidos, ahora y en la base; `refugee`, `rfCard`), `zt` ([.25,.25,2]: bono de producción de metal del cinturón de asteroides, bono de gas de la nube de gas y distancia que suma la nebulosa a los planetas y puestos de su zona; `ztB`, `ztD` de zones.js) y `zr` ([.4,.4,.8]: probabilidad de que una zona tenga rasgo y umbrales acumulados del cinturón de asteroides y de la nube de gas sobre una tirada de 0 a 1, el resto es nebulosa; `ztR` de zones.js) · tras `SH`, una línea sustituye el `{s}` de las descripciones de las naves con `pw` por «Poder, carga y pérdida base» leídos de sus campos `pw`, `cg`, `ls` · `LVP` se declara la primera de data.js porque las descripciones de `B` y `T` la usan al cargarse · `LVT` formatos de texto para esas descripciones: `p(x)` porcentaje entero, `n(x)` decimal con coma, `k(n)` miles con punto, `r(x,L)` % de reducción de tiempo de un factor de velocidad `x` en el nivel `L` (`1-1/(1+x·L)`; lo usan las descripciones de Universidad y Fábrica de drones y `INEB.u`/`INEB.d` de info.js)
- v215: `LVP.po` (data.js, cifras de los puntos de interés) = {pn:[segundos mínimos y aleatorios entre apariciones 1800, 1800], mx:2 por zona, cd:48 horas, pa:.25 emboscada, dp:2 defensa extra del puesto pirata, mn:[20,5] minutos base y por nivel de Espionaje de restos y puesto abandonado, rw:{rui:[1,1,1],res:[2,1,0],aba:[0,1,2]} reparto metal/cristal/gas}
- v249: sin `SH.s` ni `LVP.sc/sv/sr/se`

- v259: `LVP.de` = [.3,.1,50,.45,.1]: el cuarto valor es la fracción del coste perdido que vuelve como escombros en una colonia con luna (`p.mn`; sin luna sigue `de[0]` = .3) y el quinto el bono de defensa con luna (+10 %, `dfD`)
- v260: `LVP.lm` = [5,2] (máximo % de bonus de la mina lunar por recurso; anillos que resta la luna a la distancia de las misiones que salen de la colonia)
- v258: `LVP.sb` = [[10,.1],[50,.2],[100,.3],[1000,.4]] (tamaño del lote y reducción de tiempo por nivel de la tecnología `j`) · `T.j` «Producción en serie» (b {m:300,c:250,g:120}, f 2, máx. 4) y `TGR` Expansión con `j`
- v263: `LVP.lu` = [3,1,.5,.25,1] (puntos extra de la mina lunar, anillos extra del muelle, fracción del robo que frena el búnker, preaviso extra del radar, huecos extra de investigación del laboratorio lunar) · `B` gana n Mina lunar, e Muelle lunar, b Búnker lunar, i Radar lunar y j Laboratorio lunar (`lu:1`, máx. 1, f 1) y `LUK` = sus claves; `BT` con sus tiempos
- v265: `LVP.ta` = [2, 1800, .2] (factor del acelerador temporal, duración en segundos y probabilidad de que un hallazgo de recursos lo dé; `advance`, `evento`, `statsTmp`)
- v280: `LVP.dm` = [[600,400,200],43200,.2,1] (el 4.º valor multiplica el coste de comprar niveles de mina de un títere, `dmIc`)
- v267: `LVP.af` = [.2,.02,.03,.04,.04] (probabilidad de que una ruina o anomalía explorada deje un artefacto y, por pieza, bono de producción, reducción del tiempo de investigación, bono de defensa y de botín; `afDrop`, `afN`)

- v274: `LVP.dm` = [[600,400,200]] (metal, cristal y gas por anillo de distancia de la zona de un puesto de avanzada; `dmCo` de dominion.js)
- v298: `SH.m` Misionero (b {m:200,c:150,g:80}, Astillero 2, sin carga) y `ST.m` = 90; texto de ambientación en `INLS.m` (info.js), a aprobar
- v302: `SH.m.cu` = 10 (cultura por nave al construirla, aparte de `b`)

- v320: `LVP.pl` = {cd:86400, h:2, f:{i:{p:1.1,t:1.15},c:{t:.9,p:.95},m:{d:1.15,s:.9,r:3},o:{r:-3,u:1.25,p:.95}}} (enfriamiento en segundos, horas de producción que cuesta cambiar y factores por política: p producción, t tiempo de investigación, s tiempo de naves, d defensa, u cultura, r rebelión que se suma) · `PL` = {i,c,m,o} con `n` nombre, `g` icono de `GLY` (build, research, shield, culture) y `d` frase de ambientación (a aprobar); la usa policy.js
- v325: `LVP.gv` = {cd:43200,c:[5,10],f:{p:1.05,b:.9,d:1.1}} (enfriamiento en segundos, niveles de Centro de mando que dan cada cupo y factor por tarea: p producción, b tiempo de obras, d defensa) · `GV` = {p,b,d} con `n` nombre, `g` icono de `GLY` (cargo, build, shield) y `d` frase de ambientación (a aprobar); la usa staff.js
- v331: `LVP.lx` = [[600,200,150,50],[1800,300,220,80],[3600,400,300,100],[7200,500,400,150]] (segundos, metal, cristal y gas de cada paso de la expedición lunar) · `LX` = [{n,d}] nombres y descripciones de los 4 pasos (a aprobar); declarada tras `LUK`
- v333: `LVP.lp` = {pn:[1800,1800],cd:48,ex:1200,mn:[20,5],rw:{vet:[2,1,0],cue:[0,1,2],res:[1,1,1]}} (segundos mínimos y aleatorios entre señales lunares, horas que duran, segundos de exploración, minutos de producción base y por nivel de Espionaje y reparto m/c/g por tipo) · `LP` = {vet,cue,res} con `n`, `d` (a aprobar), `g` icono de `GLY` y `c` color · `LPK` = sus claves; declaradas tras `LX`
## rules.js
- `tB(k,L,p)`
- `tT(k,L,p)`
- `tS(t,p)`
- `cost(b,f,L)`
- `cap(p)` · p.dm,p.b
- `prod(p,i)` · S.tech,S.bo · p.st · × `LVP.ts[0]` con tormenta solar (`p.st`) · ×(1+`LVP.ak[0]`) si `arkBn(p)` · × `ztB(p.id,i)` (zones.js, v171: ×(1+`LVP.zt[0]`) en metal si la zona de la colonia es un cinturón de asteroides y ×(1+`LVP.zt[1]`) en gas si es una nube de gas; afecta también a las colonias ya existentes)
- `lv(p,k)` · p.dm,p.b
- `rbT(p)` · p.rb0,p.b · −`LVP.ak[1]` si `arkBn(p)`
- `arkDone()` · S.ark · ¿las 6 partes del Arca al nivel 5? · `arkBn(p)` · p.id,p.b,p.dm · ¿recibe el bonus del Arca (`LVP.ak`: +10 % producción, −10 rebelión)? Hogar (`id` 0) con el Arca completa; colonia con Portal al Arca (`r`, sin dañar) y el Arca completa
- v252: `defRed(p,a)` = D÷(a+D) sin tope; `dfS(p)` suma de niveles de edificios ÷ `LVP.rs` (mín. 1); `dfA(p)` = máx(`LVP.rm`, rebelión)/100 × `dfS`; `dfC(c)` = `rdDef` del puesto `c.from`; `rbT` con suelo `LVP.rm`; `rebWin` sin uso · `LVP.dd` = [.5]; nuevas `rm`, `rk`, `rs`, `rr`, `rc`; `advance` dispara `attack` sin umbral (`rb/LVP.rk` por segundo, enfriamiento `LVP.rc`, `p.ra`); `attack` y `cxHit` sin tirada de victoria
- v259: `dfD(p)` se multiplica además por `1+LVP.de[4]` (1,10) si la colonia tiene luna (`p.mn`); sin luna, igual
- v260: `lmP(p,i)` multiplicador de producción de la mina lunar (`prod` lo aplica) · `lmB(o)` anillos que resta la luna de la colonia `o` (0 sin luna o sin origen) · `dst0` = la `dst` de v241; `dst(to,o)` = `dst0` menos `lmB(o)` (mín. 1) · `need(u,o)` aplica `dst` también con `o` = 0 (Hogar)
- `defRed(p,a)` · p.fl,p.rb,p.b · v250 (sustituida): fracción que frena la defensa a un atacante de poder `a` (por defecto `dfA(p)`): mín(`LVP.dx`, D÷(a+D)) con `dfD(p)` = máx(`dfPw(p)`, `LVP.dd[0]`×(Murallas+Torretas))×(1+`LVP.w`·Murallas+`LVP.t`·Torretas), `dfPw` = poder de `p.fl` con Armamento; `dfA(p)` poder rebelde y `dfC(c)` del contraataque (`LVP.dd`) · antes: `LVP.w·Murallas+LVP.t·Torretas` con tope `LVP.dx`
- `RQ(p,k,tL,b=p.b)` · S.tech · p.b
- `reqTxt(k)`
- `repC(p,k)` · p.b
- `CM()` · p.nj
- `maxL(p,k)`
- `tot()` · S.cs,S.net · p.nj,p.r
- `slots()` · S.tech · huecos de cola por colonia: solo `1+S.tech.q` (no lee colas); `used(p)` cuenta obras y `sUsed(p)` naves, `(p.sq?1:0)+(p.sqq||[]).length`: la cola de naves es una sola por astillero y la comparten todos los modelos
- `RQN` (3) · `rqUsed(p)` · p.rq,p.rqq · ocupadas de la cola de investigaciones (en curso + en cola) · `rqL(p,k)` · S.tech · p.rq,p.rqq · nivel que tendrá la tecnología `k` contando lo en curso y encolado en esa colonia · `rqLab(k,L)` Laboratorio que exige el nivel L+1 (Mantenimiento: al menos 3) · `rqOt(p,k)` · S.cs · ¿se investiga o está encolada en otra colonia?
- `vb(p)` · p.b,p.q,p.bq · niveles que tendrá cada edificio contando obras en curso y en cola (las entradas de reparación `rep` no suben nivel)
- v241: `dst(to,o)` · distancia de viaje desde la colonia `o` (sin `o` o el Hogar = `U(to).dist`; colonia→Hogar = `U(o).dist`; si no, `max(1, ⌈distancia del mapa ÷ MPR⌉)` con `mpXY`, restando en zonas e incursiones la ventaja de borde `max(0, ⌈|centro| ÷ MPR⌉ − dist)`; usa `mpXY` y `MPR` de map.js, solo en ejecución) · `travT(to,o)` · S.tech · segundos de ida `⌈dst·20/(1+LVP.pv·Propulsión)⌉` (la usan `send`, `raid`, `openRaid`, `exOpen`, `cvOpen`, `mpDur`, `mpBk`, `mpPanel`, `rcT`) · `need(u,o)` y `spT(to,o)` reciben el origen (sin él, como antes)
- `need(u,o)` · propulsión que exige un destino desde `o` (sin `o`, el Hogar): `⌈(dist + ztD(id) − 2)/2⌉`, con `ztD` = `LVP.zt[2]` si el planeta o puesto está en una nebulosa (zones.js, v171), 0 si no
- `avT(p,c)` · S.net · p.nj,p.r · segundos hasta poder pagar el coste `c` (máximo de los recursos que faltan; con red usa `R`, `capN`, `prodN`); 0 si ya se puede, -1 si `c` supera la capacidad del almacén, -2 si falta un recurso sin producción
- `rdDef(u)` · poder del puesto rival, `⌈dist²/2⌉+2` más el crecimiento `rdGr(u.id)` (v152; sin crecimiento: 3, 4, 7, 10, 15, 20, 27, 34 para dist 1-8); lo usan `rdPct` y la etiqueta «Defensa» de Saqueos
- `rdPct(fl,u)` · S.tech · % de éxito de un saqueo según el poder de la flota `fl` (usa Armamento, `LVP.ar`) frente a `rdDef(u)`; `rdLost(n,t)` · S.tech · pérdidas esperadas de `n` naves del modelo `t` si falla (Blindaje, `LVP.bf`; `n*ls*(100-100*bf*f)/10000`, idéntico al bit a la forma anterior `(50-10f)/5000`)
- `rdLoot(fl,u)` · S.tech,S.wr · botín máximo fijo del planeta (calculado con `RDN`=10 naves y su desgaste), capacidad de carga (suma por modelo) y botín real = el menor de ambos (Bodegas `LVP.bc`, Rutas) · `wrW(id,now)` · S.wr · desgaste actual en saqueos (baja lineal hasta 0 en 24 h) · `wrP(id)` · S.tech,S.wr · % de reducción del botín
- `mtL()` · S.cs · p.b · mayor suma, entre las colonias, de los niveles de z,a,s,l,u,h,o,k,w,t,p,d,v (sin minas ni Portal al Arca; máximo 116; los dañados cuentan completos); lo usa `trq` para Mantenimiento estelar (30/60/90/110)
- `TDEP` · tabla única de dependencias entre tecnologías `{tecnología:[[requisito, n=>nivel exigido],…]}`: la función recibe el nivel N que se va a investigar y devuelve el nivel que hay que tener del requisito (escalera N, mitad ⌈N/2⌉, cruce con varios requisitos; `tdH` = ⌈N/2⌉, global de rules.js). Valores: s←p N · c←p ⌈N/2⌉ · m←p 1+⌈N/2⌉ · r←a ⌈N/2⌉ · q←l N · e,x,d←l ⌈N/2⌉ · n←l2+x1 · h←f ⌈N/2⌉ · b←y1 · a←y1+b ⌈N/2⌉ · f←a N+b ⌈N/2⌉ · i←c 2N+p 2N · v←b5,a5,f3,r3 (desde v157 ninguna dependencia cruza de bloque, ver `TGR`); se piden en CADA nivel; la leen `trDe`, `tree.js` (dibuja las líneas) e `info.js` (`infoUnD`) · `trM(k,n)` · S.tech · lo que falta de los requisitos del nivel n de `k` («Propulsión 2 (tienes 1)», '' si se cumple)
- `trS(k,L)` · S.cnt · requisitos propios del nivel L+1 sin las dependencias de `TDEP` (array de textos sin «Requiere»): saqueos (f, r) y niveles de edificios sumados (h, con `mtL`) y, si el bloque de la tecnología sigue cerrado, el nombre de su tecnología de acceso (`tgOf`/`tgOn`) · `trDe(k,L)` · dependencias `[[tecnología,nivel]]` que exige el nivel L+1 calculadas de `TDEP` (las de nivel 0 se descartan)
- `trq(k,L)` · S.cnt,S.tech · texto del requisito de una tecnología para su nivel L+1 ('' si se cumple; «Requiere A, B»): suma de `trS` y de las dependencias de `TDEP` de ese nivel (`trM(k,L+1)`); `trN()` · S.tech · lo que falta para Ingeniería naval (`trM('v',1)`)
- `tgOf(k)` · bloque de `TGR` al que pertenece la tecnología `k` (null si es una de acceso) · `tgOn(g)` · S.tech · ¿está investigada la tecnología de acceso del bloque `g`? (v157)
- v246: `xfCg(f)` · S.tech · capacidad de carga de una flota de traslado `f` {modelo:n}: Σ naves × `SH[t].cg` (0 si no tiene, como el explorador, el colonizador y la nave de suministros) × (1 + `LVP.bc` × Bodegas), redondeada; la usa transfer.js
- `rdTy()` modelos de saqueo (los de `SH` con `pw`) · `rdN(fl)` nº de naves · `rdPw(fl)` poder · `rdCg(fl)` carga base · `mFl(m)` flota de una misión (`m.f`, o `{r:m.n}` si es antigua) · `mTx(m)` texto «N corsarios/naves»
- `shUn(t)` · S.cnt,S.un,S.tech · ¿modelo desbloqueado? · `shUnT(t)` · texto de cómo se desbloquea, con progreso
- `trC(L)` · S.tech · lo que falta de Colonización y Propulsión para el nivel L+1 de Convoyes ('' si se cumple; es `trM('i',L+1)`) · `cvAt(L)` · carga máxima por recurso de un colonizador con Convoyes a nivel L (`LVP.cv`; la usa también `info.js`) · `cvMax()` · S.tech · `cvAt` con el nivel actual
- `SUC` carga por nave de suministros (`LVP.sc`, 500) · `SUR` riesgo en ruta (`LVP.sr`: `{tot .1, par .2, lo [.3,.7], ship .3}`) · `spT(to,o)` · S.tech · (v241: con el origen `o`, `dst(to,o)`; sin `o`, el Hogar) · segundos de viaje de un envío de suministros (como las demás misiones, con la distancia del destino, mínimo 1, ×`LVP.sv` (1,5); usa `LVP.pv`) · `spTx(m)` texto «(N naves + M de escolta)» de una misión de suministros · `ESM` (['r','f','a']: modelos que pueden escoltar; no el Carguero) · `supPw(es)` · S.tech · poder de una escolta `es` ({modelo:n}) con Armamento (`pw` de `SH` × (1+`LVP.ar`×Armamento)) · `supRk(es)` · S.tech · `{tot,par}` = `SUR.tot` y `SUR.par` × (1 − mín(`LVP.se[1]`, `LVP.se[0]`×poder)); sin escolta, `SUR` tal cual (v187)

- `cxE(n,id)` · S.tr,S.tb · contador de saqueos efectivo: `n` más ⌊tributos cobrados/2⌋ (`tbN`, v151) menos los olvidados por tributo (mín. 0) · `cxN(id)` · S.rd,S.tr · saqueos que «recuerda» el puesto `id` · `cxPct(n)` probabilidad de que un saqueo con éxito programe un contraataque con `n` saqueos efectivos (0 con n<3; 15 % + 10 % por saqueo extra, máx. 60 %); el riesgo mostrado antes de saquear es `cxPct(cxN(id)+1)` · `dpC(u)` coste de un saqueo olvidado (50 % del botín máximo sin desgaste, con `RDN`) · `dpCost(u,n)` coste de `n`
- `TBK` ([.25, 216e5]: fracción del botín máximo sin desgaste que da un tributo y enfriamiento en ms por puesto) · `tbN(id)` · S.tb · tributos cobrados al puesto · `tbW(id,now)` · S.tb · ms que faltan para poder volver a exigirlo (0 si ya se puede) · `tbG(u)` · recursos que da un tributo (`dpC` × `TBK[0]` ÷ 0,5) · `tbFl()` · flota de saqueo que hay en casa (`selFl()`, v238) (`rdTy`) · `tbPct(id)` · S.tech · éxito = `rdPct(tbFl(),U(id))` · `tbRk(id)` · riesgo de contraataque `[ahora, tras un cobro]` (`cxPct` con `cxN`; cada 2 cobros suman 1 saqueo)
- `RGR` ([864e5, 3]: ms por punto de crecimiento y tope) · `rdGr(id,now)` · S.rv,S.wr · crecimiento del puesto rival `id` (0-3): +1 por cada 24 h desde el más reciente entre `S.rv['p'+id]` (hora de carga, de un tributo pagado o de un tributo cobrado con éxito) y la hora del último saqueo (`S.wr['p'+id].t`); se calcula al leer, no se guarda; sin `S.rv` da 0

- `exDf(id)` dificultad 1-5 de un planeta (sale de su id; no se guarda) · `exPc(k,id,n)` · S.tech · probabilidad de éxito de explorar (`x`: 50 % + 8 pts × Espionaje) o colonizar (`c`: 40 % + 8 pts × Colonización) con `n` unidades: por unidad, menos 8 pts por punto de dificultad sobre 1 (10 %-90 %); total 1−(1−p)ⁿ, máx. 95 % · `exTx(m)` texto « (N)» de una misión de exploración o colonización con varias unidades · `exAv(L)` dificultad máxima de lo que queda ya explorado al desvelar una zona con Espionaje `L` (L − 1; 0 = nada; la usa `info.js`) · `exAu()` · S.tech · `exAv` con el nivel actual (la usa `fgAu`) · `exEvP()` · S.tech · probabilidad de evento al explorar con éxito: 10 % + 3 pts × Espionaje (10-25 %)
- v210: `LVP.iv` (data.js, cifras de la incursión alienígena) = [segundos entre comprobaciones 21600, probabilidad .08, zonas descubiertas por punto 2, [mín 2, máx 5] de puntos, penalización de producción .3, defensa extra 4] · `prod` × `ivB(p.id,i)` (invasion.js) · `need(u)` usa `ztD(u.id−1000)` si `u.iv` · `rdDef(u)` = `⌈dist²/2⌉ + LVP.iv[5]` si `u.iv` (sin `rdGr`)
- v215: `rdDef(u)` suma `u.dp||0` (solo los puestos piratas de poi.js tienen `dp`; en el resto, sin cambio)
- v238: `tbFl()` lee la flota de saqueo de la colonia seleccionada (`selFl()`), no una flota global (en el código solo estuvo desde la v239)
- v247 (revertido en v249): `shUn('s')` falso; en v249 desaparece el modelo `s` y `shUn`/`shUnT` vuelven a su forma anterior · v249: se eliminan `SUC`, `SUR`, `spT`, `spTx`, `ESM`, `supPw`, `supRk`

- v258: `sbN()` · S.tech · tamaños de lote que se pueden elegir (`[1]` más los `LVP.sb` desbloqueados por el nivel de `j`) · `sbD(n)` reducción de tiempo del lote de `n` · `sbC(c,n)` coste `c` × `n` · `tSn(t,p,n)` segundos de un lote de `n` naves: `max(5, round(n·tS(t,p)·(1−sbD(n))))` (con `n`=1, `tS`) · `TDEP.j` = Flotas coordinadas (`m`) del mismo nivel
- v263: `RQ` devuelve solo `Luna` para un edificio `lu` sin luna · `reqTxt` no les pone «Máx. nivel» y dice «Solo en colonias con luna» · `lmP` suma `LVP.lu[0]` con Mina lunar (`lv(p,'n')`) · `lmB` suma `LVP.lu[1]` con Muelle lunar (`'e'`) · `dfS` no cuenta los `lu` · `rqN(p)` = `RQN` + `LVP.lu[4]` con Laboratorio lunar (`'j'`)
- v267: `afN(f)` · S.af · piezas de la familia `f` (0 producción, 1 investigación, 2 defensa, 3 botín) · `prod` × (1+`LVP.af[1]`·`afN(0)`) · `tT` × (1−`LVP.af[2]`·`afN(1)`) · `dfD` × (1+`LVP.af[3]`·`afN(2)`) · `rdLoot` multiplica el botín máximo y la capacidad de carga por 1+`LVP.af[4]`·`afN(3)`

- v277: `LVP.dm` = [[600,400,200],43200,.2] (coste del puesto de avanzada, segundos por nivel de mina de un títere y fracción de tributo) · rules: `dmLv(u,t,now)` niveles [m,c,g] de un títere · `dmTr(u,t,now)` tributo por segundo [m,c,g]
- v280: rules: `dmLv` suma `S.sm['p'+u.id].n` (niveles comprados, tope `u.rich`) · `dmTrL(L)` tributo por segundo de unos niveles dados (lo usa `dmTr`) · `dmIc(i,L)` · coste de subir la mina `i` (0 metal, 1 cristal, 2 gas) del nivel `L` al siguiente: `cost` de la mina propia × `LVP.dm[3]`

- v283: `LVP.cu` = [2,1,1,100,1.15,2] (cultura por nivel y hora de Universidad, Ocio y Parque; coste base; factor por zona dominada; tope en veces el coste siguiente)
- v283: rules: `cuRate()` · S.cs · cultura por hora · `cuCoN(n)` coste con `n` zonas dominadas
- v288: `LVP.ct` = [10,86400,2,4] (control máximo, segundos por paso, pasos máximos por evaluación, niveles de mina por nivel de Parque/Ocio) · rules: `ctZ(i)` control de la zona `i` (10 si no hay entrada) · `ctV(id)` el de la zona de un puesto · `ctM(id)` fracción del tributo (control ÷ máximo; `dmTr` la aplica) · `dmRqN(n)` Parque+Ocio que pide un títere con `n` niveles de mina · `dmRq(id)` lo que pide hoy · `dmRh(id)` lo que tiene (Ocio + Parque) · `dmRl(id)` relación (-1 mala, 0 neutra, 1 buena)
- v285: rules: `dmBl(id)` · S.sm · niveles {u,o,k} comprados en el títere `id` · `dmCuB(b)` cultura por hora de unos niveles (`LVP.cu`) · `cuRateP()` · S.sm · cultura por hora de todos los títeres (la suma `cuRate`) · `dmBc(x,L)` coste de subir el edificio `x` (u, o, k) del nivel `L` al siguiente: `cost` de `B[x]` × `LVP.dm[3]`
- v311: `rqTk(j,n)` · S.tech · texto del requisito «tecnología j nivel n»: «Nombre n» o, si j es de un bloque cerrado, «Rama X: <acceso> 1»; `RQ` la usa para Logística e Ingeniería defensiva · `trq` no añade las dependencias de `TDEP` si el bloque de `k` está cerrado (solo sale la rama, de `trS`)
- v298: `shUn('m')` exige Colonización 2 y `shUnT('m')` lo dice con «(tienes N)»; sin otras fórmulas nuevas (el éxito de civilizar es `exPc('c')` y el coste en cultura `cuCo`)

- v320: `plM(p,x)` · p.pl · factor de la política de la colonia `p` (x: p producción, t tiempo de investigación, s tiempo de naves, d defensa, u cultura; r = puntos de rebelión, aditivo): 1 (0 en r) sin política · `plC(p)` · p.pl,R(p) · precio de cambiar de política: `LVP.pl.h` horas de producción de la colonia por recurso, sin pasar de `capN`, sin entradas a 0 · `prod` × `plM(p,'p')` · `tT` × `plM(p,'t')` · `tS` × `plM(p,'s')` · `rbT` + `plM(p,'r')` (antes del suelo `LVP.rm`) · `dfD` × `plM(p,'d')` · `cuRate` multiplica cada colonia por `plM(p,'u')` (no los títeres) · `tB` sin factor
- v325: `gvCap(p)` · p.b · cupo de gobernadores: cuántos umbrales de `LVP.gv.c` alcanza `p.b.z` (0, 1 o 2) · `gvM(p,x)` · p.gv · factor `LVP.gv.f[x]` de la tarea `x` (p, b, d) si está entre las primeras `gvCap(p)` de `p.gv.a`; 1 si no (o sin `p`) · `prod` × `gvM(p,'p')` · `dfD` × `gvM(p,'d')` · `tB` × `gvM(p,'b')` (primer factor de `tB`; las obras en curso no cambian, guardan su `end`)
- v331: `lxN(p)` · p.lx · pasos de la expedición lunar hechos (0 a `LVP.lx.length`) · `lxDone(p)` ¿cadena completa? · `RQ` de un edificio `lu` con luna pero sin cadena completa devuelve «Expedición lunar» (`build` lo rechaza; las tarjetas ni se pintan)
## battle.js
- v252: `btRun(p,a,q,c)` · p.fl,R(p),p.dm,p.dc,p.mn · combate completo con poder atacante `a` y proporción `q`=A/(A+D) (`c` = causa del daño `a`/`c`): roba `LVP.rr`×`q` de `R(p)` (÷ nº de colonias de la red si `p.nj`), daña un edificio con probabilidad `q`, bajas y escombros/luna como sigue; devuelve `{st,t,q}` (robo, texto de daño, bajas y escombros, y `q`) · `btTx(st)` texto del robo («roban X de metal…» o «no logran robar nada.») · → dfD,mem,capN
- `btRun(p,a)` (v250, sustituida) · p.fl,R(p),p.mn · bajas de un combate de defensa con poder atacante `a` (`dfA` rebeldes, `dfC` contraataque): cada modelo de `p.fl` pierde `n·ls/100·(1−bf·Blindaje)·a/(a+D)` (azar en el redondeo; sin `ls`, `LVP.de[2]`); suma el `LVP.de[0]` del coste de lo perdido (propio y de corsarios virtuales atacantes) a `R(p)` sin pasar de `capN` y con `LVP.de[1]` forma luna (`p.mn=1`) si no la hay; devuelve el texto para el mensaje · → dfD,SH,R,capN

- v259: `btRun` usa `LVP.de[p.mn?3:0]` como fracción de escombros: 45 % si la colonia ya tiene luna al empezar el combate, 30 % si no

- v260: `moonMine(r)` · sortea la mina lunar `{m,c,g}` (% enteros 0 a `LVP.lm[0]`, al menos uno > 0) con la función de azar `r`; `btRun` la guarda en `p.mr` al formarse la luna; también la usan `norm` y el modo dios (`mn`)
- v263: `btRun` multiplica el robo por 1−`LVP.lu[2]` con Búnker lunar (`lv(p,'b')`) y no daña edificios `lu`

## engine.js
- `sync()` · S.cs,S.tech,S.net · p.nj,p.b · → toast
- `newGame()` · → rng
- `done(m)` · S.fg · exploración de zona (`m.to` ≥ 1000): con éxito añade la zona a `S.fg`, añade a `S.known`/`S.rk` lo que devuelve `fgAu` y el texto sale de `fgTx` (a cuántos planetas y puestos rivales desvela); el resto, igual · S.rk,S.known,S.fleet,S.rd,S.wr,S.cnt,S.cs,S.ev,S.tech,S.un · exploración y colonización con `n`/`pr`: tirada con `m.pr` (en exploración con éxito y `n`, `exEvt` puede añadir un evento: su texto va tras el de la exploración, en aviso e historial), se gastan todas las unidades (si falla una colonización, los recursos del convoy vuelven al origen; sin hueco de colonia vuelven los colonizadores; sin `n` = misión antigua, éxito seguro) · saqueo con flota mixta; en éxito, 12 % de desbloquear el Carguero; colonización: los recursos del convoy (`m.res`) se suman a la colonia nueva o, sin hueco, vuelven al planeta de origen (`m.o`) · misiones de vuelta (`k:'b'`) → `rcDone` (no se anotan en el historial) · saqueo (`r`), exploración y colonización (`x`) anotan su resultado con `histAdd` · → exEvt,norm,toast,rdPct,rdLoot,rdLost,rdTy,mFl,cxPlan,P,R,supDone,rcDone,histAdd
- `supDone(m)` · (desde v240 las naves y la escolta no reaparecen: ver abajo) S.fleet,S.ev · llegada de una misión de suministros (`m.k==='s'`): 70 % llega todo y las naves vuelven; 20 % saqueo parcial (se pierde 30-70 % de la carga, cada nave 30 %); 10 % pérdida total (con escolta `m.es`, esos dos porcentajes bajan con `supRk`; la escolta vuelve siempre a `S.fleet` y el texto lo dice) · suma la carga a `R(destino)` (si el destino ya no existe, al origen o al hogar) · anota el resultado en el historial (`s`) · → toast,P,R,U,histAdd
- `visitor()` · S.cs,S.rf,S.ev,S.tech · p.b · usa `LVP.pr` (refugiados) y `LVP.pm` (botín) por niveles de Puerto comercial · el botín ignora las tecnologías `i` (Convoyes), `h` (Mantenimiento) y `s` (Espionaje) y las de acceso a bloque (`w`, `o`, `z`, de `TGR`) al sumar niveles de tecnología, y los edificios `v` (Estación de vigilancia) y `r` (Portal al Arca) al sumar niveles de edificios · → toast,histAdd
- `attack(p)` · S.cnt,S.ev · p.rb,p.b,p.dm,p.dc (causa `a`) · → toast,histAdd
- `advance(now)` · próxima visita a los 15-30 min (÷ (1 + `LVP.pt` × niveles de Puerto comercial), 0,15) · S.t,S.sh,S.cs,S.net,S.tech,S.fleet,S.cnt,S.mis,S.rf,S.nv · p.nj,p.dm,p.q (obra o reparación `rep`; al acabar una reparación quita el edificio de `p.dm` y suma `S.cnt.rp`),p.b,p.rb,p.rq,p.sq · → prod,rbT,toast,startNext,nextShip,startNextR,evento,histRes,cxRun,rtRun,phTake
- `PHI` (6e5: ms entre muestras del histórico de producción) · `PHN` (144: muestras que se guardan) · `phTake(now)` · S.ph,S.cs · la llama `advance` al final: si han pasado `PHI` desde la última muestra, anota `{t,m,c,g}` (producción por hora del imperio, suma de `prod` de todas las colonias × 3600, redondeada), recorta a `PHN`, descarta muestras con fecha futura (reloj atrasado) y pone `dirty=true` para que se guarde en el siguiente ciclo (único sitio de engine que lo toca) · → prod
- `genRU()` · → rng

- v207: `visitor` y `attack` usan `evShow` (rf, vis, reb) en lugar de `toast`
- v210: `done(m)` · una misión `k:'r'` con `m.to` ≥ 2000 es un ataque a un punto de incursión y la resuelve `ivDone` (invasion.js) en vez del saqueo · `advance` llama a `ivRun(now,dt)` justo antes de `phTake`

- v212: `advance` llama a `gmRush(now)` (godmode.js) justo después de fijar `S.t` · `visitor(fk)`: con `'rf'` fuerza los refugiados (solo si no hay otros pendientes) y con `'vis'` fuerza la visita; sin argumento, igual que antes · `attack(p,w)`: `w` = 0 fuerza ataque repelido, 1 fuerza ataque con robo y daño; sin `w`, tirada normal
- v222: `advance` resuelve al llegar la flota los ataques a puntos: antes del `filter` de `S.mis`, cada misión `k:'r'` con `to` ≥ 2000 sin `m.rs` y con `rcOff(m)` (o `end` ≤ ahora) pasa por `poArr` (≥ 3000) o `ivArr` (2000-2999); `done` solo devuelve la flota cuando la misión ya lleva `rs` · → poArr,ivArr,rcOff
- v215: `done(m)` deriva las misiones con `m.to` ≥ 3000 a `poDone` (poi.js) antes de cualquier otra rama, así que no pasan por `fgZ`, `exEvt`, `S.rd` ni `ivDone` · `advance` llama a `poTick(now)` justo después de `ivRun`
- v238: la flota es `p.fl` por colonia: `advance` suma cada nave terminada a `p.fl` de la colonia que la construye; `done` (explorar sin `n`, saqueo con éxito o fallo, colonización sin hueco) y `supDone` (naves y escolta) devuelven las naves a `mOr(m).fl`; el botín sigue al Hogar
- v240: `supDone(m)` no devuelve nada a `p.fl`: tras entregar la carga crea la misión de vuelta `{k:'b',w:'s',to,o:mOr(m).id,n:supervivientes,es?,st:m.end,end:m.end+spT(to)·1000}` (no si `n`=0 y sin escolta) y la deja en `SVB` (global de módulo, no se guarda); `advance` la añade a `S.mis` justo después del `filter` (`if(SVB.length)S.mis.push(...SVB.splice(0))`; dentro del `filter` se perdería); el texto de llegada dice cuándo vuelven (`fmtT`) · → spT,mOr,fmtT

- v245: `done(m)` tiene la rama `m.k==='t'` → `xfDone(m)` (transfer.js), tras la de suministros
- v247: `advance` ya no llama a `rtRun`
- v249: `supDone` eliminada (y la rama `m.k==='s'` de `done`); `SVB` se queda para los traslados

- v258: `advance` suma `p.sq.n||1` naves a `p.fl` (y a `S.cnt.cor` si son corsarios) al terminar la nave en obra, con aviso «Lote ×N: Modelo completado»; `visitor` excluye `j` de la suma de niveles de tecnología del botín
- v263: `visitor` no suma los niveles de edificios `lu` al botín
- v265: `taShift(x)` (ms) resta `x` al `end` de `p.q`, `p.rq`, `p.sq` y de cada misión de `S.mis` (y al `st` de las de vuelta) · `advance(now)` calcula `ov` (segundos del tramo que caen antes de `S.ta`), `xt` = `ov`×(`LVP.ta[0]`−1) y `dp` = `dt`+`xt`: la producción (colonias y red) usa `dp` en vez de `dt`, y si `xt` > 0 llama a `taShift`; no toca `S.ne`, `S.nv`, `S.pn`, `S.iv.ne`, `dt` de los ataques ni `S.sh`/`S.bo`/`p.st`

- v274: `done(m)` deriva las misiones con `m.sb` (someter un puesto rival) o `m.av` (puesto de avanzada) a `dmDone` (dominion.js) justo después de la rama de los puntos de interés; nada más cambia

- v277: `advance` llama a `dmPay(now,dt)` (dominion.js) justo antes de `phTake`

- v283: `advance` llama a `cuPay(dt)` (dominion.js) tras la producción, con `dt` (sin el acelerador temporal)
- v298: `done(m)` deriva también las misiones con `m.nt` a `dmDone`; en una colonización con éxito sobre un planeta con entrada `S.sm[..].nt` (asimilar) borra esa entrada y lo dice en el aviso y el historial

- v322: `phTake` añade `cu` = `cuRate()` (redondeada a 2 decimales) a cada muestra de `S.ph` → cuRate

- v331: `advance` llama a `lxRun(now)` (moon.js) justo antes de `dmPay`
## events.js
- `warnP(p)` · p.b,p.dm · preaviso `min(LVP.vg[1], LVP.vg[0] × nivel de Estación)` · `dmTx(p,k)` · p.dc · texto «Dañado por un ataque rebelde / un meteorito / un contraataque rival» según `p.dc[k]` ('Dañado' si no hay causa); lo usan `view` (tarjeta de Colonia) e `infoB`
- `evento(now,dt)` · S.ne,S.ev,S.cs,S.tech · p.st,p.dm,p.dc,p.b · el meteorito anota la causa `m` · el hallazgo de tecnología solo elige tecnologías de bloques abiertos (`tgOf`/`tgOn`, v158) · usa `LVP.ts` (tormenta: factor, duración y duración con preaviso), `LVP.ea` (umbrales del tipo de evento) y `LVP.ei` (intervalo y hallazgo de recursos) · → warnP,prod,toast,histAdd
- `exEvt(to,end)` · S.tech,S.bo,S.sh,S.cs · evento al explorar con éxito (si sale `exEvP`; las cifras de piratas, robo, anomalía y ruinas salen de `LVP`: `pi`, `ro`, `ra`, `an`, `rn`, `bo`): piratas (solo al explorar un planeta o puesto, `to`<1000; en zonas no salen; 25 % − 3 pts × Espionaje; roban (12 − 2 × Espionaje) % del Hogar, mín. 2 %; el escudo los anula), anomalía (reparto 40:35 con las ruinas; +25 % de producción en todas las colonias durante 20 + 5 × Espionaje min, `S.bo`) o ruinas (15 + 5 × Espionaje min de producción del Hogar); devuelve el texto ('' si no hay) · → exEvP,prod,R,U

- v207: `evento` y `exEvt` muestran el suceso con `evShow`/`evRet` (evcard.js) en lugar de `toast` (tipos storm, met, tech, find; pir, ano, rui); `exEvt` sigue devolviendo el texto

- v212: `evento(now,dt,fk)` · con `fk` (`storm`, `met`, `find`, `tech`) lo lanza ya, sobre la colonia seleccionada y sin tocar `S.ne` ni mirar `dt`; sin `fk`, igual que antes (con `tech` y sin tecnologías posibles sale un hallazgo de recursos)

- v263: `warnP(p)` suma `LVP.lu[3]` con Radar lunar (`lv(p,'i')`; sigue acotado por `LVP.vg[1]`) · el meteorito de `evento` no daña edificios `lu`
- v265: `evento` (hallazgo de recursos `find`): con probabilidad `LVP.ta[2]` pone `S.ta` = máx(`S.ta`, ahora + `LVP.ta[1]` s) (renueva, no suma) y añade una frase al texto del suceso

## counter.js
- `cxPlan(to,n)` · S.cx,S.tr · resta los saqueos olvidados (`cxE`) y, con n efectivo ≥3, probabilidad `cxPct(n)` (15 % +10 % por saqueo extra, máx. 60 %); programa el golpe a 5-10 min con el n efectivo · → cxE,cxPct
- `cxHit(c)` · S.cx,S.sh,S.cs,S.ev · p.dm,p.dc (causa `c`) · resuelve: escudo → nada; si no, 30 % +5 % por saqueo sobre 2 (máx. 85 %) × (1−defRed); roba 20 % y daña un edificio · → defRed,histAdd,toast
- `cxRun(now,dt)` · S.cx · lanza los pendientes; si dt>120 (ausente) los aplaza 2 min

- v207: `cxHit` usa `evShow('cx',…)` en lugar de `toast`
- v214: `cxHit(c,w)` · `w` = 0 fuerza que las defensas lo repelan, 1 fuerza el robo y el daño (el escudo, si está activo, lo detiene igual); sin `w`, tirada normal (lo usa `gmEv` de godmode.js)

## actions.js
- `change()` · → render
- `reval(p)` · p.b,p.q,p.bq · → maxL,toast · las reparaciones en cola (`rep`) se mantienen mientras el edificio siga dañado
- `startNext(p,t)` · p.q,p.bq · una entrada `rep` arranca con `repT` en vez de `tB`
- `nextShip(p,t)` · p.sq,p.sqq
- `build(k)` · p.dm,p.q,p.bq · → cost,afford,maxL,slots
- `cancelQ(i)` · p.bq
- `cancelSQ(i)` · p.sqq · `i` = índice global en `p.sqq` (no por modelo)
- `research(k)` · S.tech,S.cs · p.rq,p.rqq · investiga o, con una en curso, encola (hasta `RQN` por colonia; coste pagado al momento; nivel `rqL`) · → rqL,rqUsed,rqOt,rqLab,cost,afford,trq
- `revalR(p)` · p.rq,p.rqq · cancela (con aviso y materiales devueltos) las investigaciones en cola que ya no se pueden hacer (nivel que no encaja, Laboratorio, `trq`) · `startNextR(p,t)` · p.rq,p.rqq · `revalR` y arranca la primera de la cola en `t` (la llama `advance` al terminar una y `cancelR`) · `cancelRQ(i)` · p.rqq · quita la i-ésima de la cola, devuelve su coste y llama a `revalR`
- `ship(t)` · p.sq,p.sqq · → afford,slots,shUn
- `repair(k)` · p.dm,p.q,p.bq · la reparación es una entrada más de la cola de obras: exige hueco (`used` < `slots`), paga `repC` y entra en `p.q` o en `p.bq` como `{k,c,rep:1}` (en serie con las obras; no se puede encolar dos veces el mismo edificio) · → afford,repC,used,slots
- `accel()` · p.q · acelerador de pago de la reparación en curso (`p.q.rep`): paga otra vez `repC`, mitad del tiempo restante, una vez (`acc`) · → afford,repC
- `cancelRR(k)` · p.q,p.bq · cancela la reparación de `k` (en curso con `cancelB`, en cola con `cancelQ`; devuelve todo)
- `refugee(a)` · S.rf,S.cnt,S.ev · p.rb,p.rb0 (acoger quita `LVP.rg[0]` y `LVP.rg[1]`) · → toast,histRes
- `cancelB()` · p.q
- `cancelR()` · p.rq · devuelve el coste y arranca la siguiente con `startNextR`
- `cancelS()` · p.sq · devuelve `p.sq.c`, borra `p.sq` y `nextShip` arranca al momento la primera de `p.sqq`
- `send(k,to,res,n)` · S.tech,S.mis,S.fleet,S.cs · `res` {m,c,g} opcional, solo al colonizar: se descuenta del planeta seleccionado y la misión guarda `res` y `o` (origen) · `n` unidades (1 por defecto) se descuentan de golpe y la misión guarda `n` y `pr` (con `exPc`) · → need,cvTake,exPc
- `sendSupply(to,o,n,res,es)` · S.fleet,S.mis · lanza una misión `{k:'s',to,end,n,res,o,es?}` (`es` = escolta `{r,f,a}`, acotada a lo que hay en casa y descontada de `S.fleet`; solo se guarda si hay alguna; v187); valida destino sin red, origen distinto y hueco de misión; la carga se descuenta del origen con `spTake` y las naves de `S.fleet.s` · → spTake,spT,change
- `refundOf(p)` · p.b,p.q,p.rq,p.rqq,p.sq,p.rr · → cost
- `abOpen(id)` · S.mis,S.cs · modal de confirmación para abandonar una colonia (`cfOpen`, rojo); `id` opcional (v229): sin él, la colonia seleccionada (`SP`, como el botón de Colonia); con él, esa colonia, sin cambiar la selección; avisa con `toast` si hay misiones hacia ella · → refundOf,cfOpen
- `abandon(id)` · (v240: `abOpen` y `abandon` ignoran la vuelta de suministros `k:'b'` `w:'s'` al buscar misiones hacia la colonia) S.mis,S.cs · `id` opcional (v229), como `abOpen`; devuelve la mitad de lo invertido y lo almacenado al Hogar y quita la colonia · → toast,selPlanet
- `useAcc(kind)` · S.acc
- v238: `send(k,to,res,n)` descuenta de `selFl()` y guarda siempre `o:SP` en la misión · `sendSupply(to,o,n,res,es)` descuenta naves y escolta de `P(o).fl` · `abOpen`/`abandon` pasan las naves de la colonia (`p.fl`) al Hogar y la confirmación lo dice

- v245: `abOpen`/`abandon` ignoran también la vuelta del traslado (`k:'b'`, `w:'t'`), como la de suministros; un traslado en ida hacia la colonia (`m.to`) sigue bloqueando abandonarla
- v247: `sendSupply` eliminada

- v258: `nextShip(p,t)` pasa `n` de la entrada de `p.sqq` a `p.sq` (solo si > 1) y usa `tSn` · `ship(t,n)` (n opcional, 1 por defecto; debe estar en `sbN()`) paga `sbC(SH[t].b,n)` y crea `{t,c,n?}` en `p.sq` o `p.sqq`; ocupa un solo hueco
- v263: `research` usa `rqN(p)` en vez de `RQN` (rules.js)
- v304: `send('x',to…)` con `to` 1000-1999 rechaza (`fgAdjWhy`) las zonas no contiguas a una desvelada
- v302: `ship` exige y descuenta `SH[t].cu`×n de `S.cu` y la anota en `cu` de la entrada; `nextShip` la copia; `cancelS`/`cancelSQ` la devuelven con `cuAdd`

## dismantle.js
- `DSP`
- `DSM`
- `dsRet(t,n)`
- `dsPl(t,n)` · SH · plural; usa `SH[t].pl` si existe
- `dsTxt(t,n)` · → dsRet,fmt
- `dsUpd()` · → dsTxt
- `dsEx(t)` · S.fleet · botón «Desmantelar» del Astillero; siempre se pinta (gris y deshabilitado si hay 0 naves del modelo, desde v172)
- `dsOpen(t)` · S.fleet,S.cs · → dsUpd
- `dsStep(d)` · S.fleet · → dsUpd
- `dsSl(v)` · S.fleet · → dsUpd
- `dsSend()` · → closeM,dismantle
- `dismantle(t,n)` · S.fleet,S.cs · → dsRet,toast,change
- v238: `dsEx`, `dsOpen`, `dismantle` usan `selFl()` y devuelven el 50 % a la colonia seleccionada (`P(SP)`), no al Hogar

## demolish.js
- `DBP`
- `DBM` (estado del modal: edificio; no se guarda)
- `dbWhy(p,k)` · p.b,p.q,p.bq,p.nj · motivo por el que no se puede bajar un nivel ('' si se puede): obra o cola del propio edificio, Hangar con la colonia en red, o requisito de otro edificio (incluidos los encolados) · → vb,RQ
- `dbRet(p,k)` · p.b · 50 % del coste del nivel que se quita · → cost
- `dbTx(c)` · → fmt
- `dbEx(p,k)` · p.b · (`view` no lo pinta en los edificios dañados, v205) botón «Desmantelar nivel N» de la tarjeta (deshabilitado: «Desmantelar nivel N · motivo»; nada si el nivel es 0) · → dbWhy
- `dbOpen(k)` · p.b · modal de confirmación; con el Almacén avisa si la capacidad nueva queda por debajo de lo almacenado (los % de cristal y gas del aviso salen de `CM` de rules) · → dbWhy,dbRet,dbTx,fmt,U,P,CM
- `dbSend()` · → closeM,demolish
- `demolish(k)` · p.b · R(p) · baja un nivel y suma el 50 % del coste a los recursos de la colonia · → dbWhy,dbRet,dbTx,toast,change

## convoy.js
- `CVM` (estado del modal: destino, nº de colonizadores `n` y recursos; no se guarda)
- `cvLim()` · S.tech,S.cs · máximo por recurso: carga máxima del nivel y lo disponible en el planeta seleccionado · → cvMax
- `cvTake(res)` · S.cs · descuenta `res` (acotado) del planeta seleccionado y lo devuelve; null si no queda nada · → cvLim
- `cvUpd()` · → exLn
- `cvOpen(to)` · S.tech,S.cs · cantidad de colonizadores (fila «Colonizadores N / M» con −/+ y slider, inicial 1; la línea de éxito va arriba, en `c.pre`) con % de éxito y, si hay Convoyes, una fila −/+ y un slider por recurso, inicial 0 · → cvLim,cvMax,exLn,fmt,U,P
- `cvStep(k,d)` · → cvLim,cvUpd
- `cvSl(k,v)` · → cvLim,cvUpd
- `cvQ(d)` · `cvQs(v)` · cantidad de colonizadores
- `cvSend()` · → closeM,send
- v238: `cvOpen` toma el máximo de colonizadores de `selFl().c`

## supply.js y routes.js (retirados en v247)
- Fuera de `MODS` y borrados del repo: `SUM`, `spOs`, `spLim`, `spTake`, `spFix`, `spUpd`, `spEs`, `spOpen`, `spDraw`, `spPick`, `spSet`, `spStep`, `spSl`, `spRp`, `spSend`, `spEx`, `rtOf`, `rtP`, `rtAdd`, `rtRun`, `rtEx`, `rtTog`, `rtDel` y `sendSupply` (actions.js) ya no existen. Los textos de este índice que los mencionan (rules, engine, actions, recall, ui-views, v187-v241) son historia.
- v249: el legado también se eliminó: `supDone`, `rcSe`, `rcSp`, `supRk`, `supPw`, `ESM`, `spT`, `spTx`, `SUC`, `SUR`, `SH.s` y `LVP.sc/sv/sr/se` ya no existen; `prep` elimina las misiones `k:'s'` y las vueltas `w:'s'` (carga y escolta vuelven al origen). Se conservan `SVB` (traslados) y los campos `S.rt`, `p.fl.s`, `S.fleet.s`.

## recall.js
- v283: `recall` copia `cu` a la vuelta; `rcDone` la devuelve con `cuAdd`; `rcOpen` lo avisa
- `RCM` (estado del modal: misión elegida por `to` y `end`; no se guarda)
- `rcFind(to,end)` · S.mis · misión de exploración, colonización o saqueo identificada por objetivo y hora de llegada (no por posición)
- `rcNm(m)` nombre del objetivo de una misión (las zonas dan su nombre, no «un puesto rival») · `rcT(m)` · S.tech · segundos totales de la misión (×2 en saqueos) · `rcEl(m)` · tiempo ya recorrido (con la Propulsión actual, acotado) · `rcOff(m)` · saqueo ya pasada la mitad (ya vuelve; no se puede cancelar) · `rcNm(m)` nombre del objetivo
- `rcEx(m)` · S.mis · botón «Cancelar misión» del panel del mapa (`mpPanel`, `mpShip`); desde v200 Misiones en curso ya no lo usa (tiene su propia casilla, `msSq` de ui-views.js) (deshabilitado «Cancelar misión · Ya está de vuelta» en saqueos pasada la mitad)
- `rcOpen(to,end)` · S.mis · modal de confirmación con el tiempo de vuelta · → rcFind,rcOff,rcEl,fmtT,mTx,U,P
- `rcSend()` · → closeM,recall
- `recall(to,end)` · S.mis · sustituye la misión por una de vuelta `{k:'b',w,to,st,end,n?,f?,res?,o?}` que llega en el tiempo ya recorrido (`st` = cuándo empieza a volver; lo usa el mapa para dibujarla) · → rcFind,rcOff,rcEl,toast,change
- `rcDone(m)` · S.fleet · llegada de una misión de vuelta: `n` exploradores, `n` colonizadores (y sus recursos a `R(origen)`) o flota de saqueo vuelven a `S.fleet` · → toast,mFl,rdTy,P,R,U
- v238: `rcDone` devuelve naves a `mOr(m).fl` (colonia de origen)
- v240: `rcDone(m)` rama `w:'s'` · S.mis · devuelve `m.n` a `mOr(m).fl.s` y la escolta `m.es` a `mOr(m).fl` con aviso «La nave de suministros ha vuelto de X» (o «La escolta ha vuelto…»); `rcSe(m)` · nº de naves de escolta de una misión · `rcSp(m)` · texto «N naves de suministros + M de escolta» (con `n`=0 solo la escolta; lo usan `queueView`, `missionsView` y `mpShip`) · no se puede cancelar (`rcFind` solo x, c, r)

- v246: `rcDone` rama `w:'t'` devuelve también `m.res` (carga de la ida cancelada o sobrante de la vuelta de un «ida y vuelta») a `R(mOr(m))` con «; los recursos vuelven a X»; `rcOpen` dice «Los recursos vuelven a X» en los traslados con carga (en los convoyes de colonización, «del convoy»); la vuelta `b`/`w:'t'` no se puede cancelar (`rcFind` solo acepta `x`,`c`,`r`,`t`)
- v245: `rcFind`, `rcEx` y `rcOpen` aceptan los traslados (`k:'t'`; `RCK.t` «traslado»; texto «Vuelven tus … en T»); `recall` crea la vuelta `k:'b'` con `w:'t'` copiando `n`, `f`, `o`; `rcDone` rama `w:'t'`: devuelve `m.f` a `mOr(m).fl` con aviso «La flota ha vuelto de X»
- v247: `rcDone` rama `w:'s'` ya no suma `m.n` a `p.fl.s`: las naves de suministros se desguazan al volver (aviso) y la escolta vuelve a `mOr(m).fl`
- v249: eliminados `rcSe`, `rcSp` y la rama `w:'s'` de `rcDone`
- v312: `rcEx` ya no mete «· Ya está de vuelta» en el botón: lo pone en una línea amarilla bajo él
- v298: `recall` copia `nt` a la vuelta; `rcDone` devuelve el misionero a `mOr(m).fl.m` («El misionero ha vuelto de X»); `rcOpen` y el aviso de cancelar dicen «civilización»/«misionero» si `m.nt`

## transfer.js
- `XFM` (estado del modal: destino `to`, origen `o`, cantidades por modelo `f`, carga elegida `r {m,c,g}` y `rr`; no se guarda) · `xfN(f)` total de naves de una flota `{modelo:n}` · `xfNm(t,n)` nombre de modelo en singular o plural (`SH[t].pl` si existe) · `xfTx(m)` texto «1 explorador, 3 corsarios» de una misión con `m.f` · `xfTop(m)` modelo con más naves de la misión (la imagen en Colas y Misiones) · `xfRt(r)` texto «900 de metal, 50 de gas» de una carga (v246) · `xfNet(o,d)` ¿origen y destino están los dos en la red? (v246; entonces no hay carga)
- `xfWhy(to)` · S.mis,S.tech,p.fl · motivo por el que no se puede enviar flota a la colonia `to` desde la seleccionada ('' si se puede): destino no propio o la propia colonia, hueco de misión (`1+S.tech.m`), Propulsión (`need(U(to),SP)`) o sin naves en la colonia · → need,U,P
- `xfOpen(to)` · p.fl · modal sobre `qtyOpen` (título «Enviar flota a X», viaje de ida con `travT(to,SP)` (y vuelta si `rr`), nº de naves en `#xft`, línea `#xfc` «Carga usada / capacidad»; una fila −/range/+ por cada modelo que haya en la colonia seleccionada, inicial = todas, mínimo 1 nave en total; v246: una fila −/range/+ (de 10 en 10) por recurso, inicial 0, salvo si origen y destino están en la red, y casilla «Ida y vuelta: dejan la carga y regresan» en `c.post`); `toast` con el motivo si `xfWhy` no está vacío · → xfWhy,qtyOpen,travT,fmtT,xfCg,xfNet
- v246: `xfLim(k)` · tope de un recurso en el modal = mín(`Math.floor(R(origen)[k])`, `xfCg(f)` menos los otros dos recursos elegidos, hueco libre del destino `capN(d,k) − R(d)[k]`), 0 si están los dos en red · `xfFix()` recorta la carga elegida a esos topes (la llama el `set` de las filas de naves) · `xfUpd()` repinta nº de naves, vuelta y carga · `xfRr(v)` casilla «Ida y vuelta»
- `xfSend()` · cierra la modal y llama a `xfGo` · `xfGo(to,o,f,res,rr)` · S.mis,p.fl,R(origen) · acción real: valida (`need`, hueco), descuenta de `P(o).fl` lo elegido (acotado a lo que hay) y, v246, de `R(P(o))` la carga `res` (acotada a lo que hay, a `xfCg` de la flota enviada y al hueco del destino; sin carga si los dos están en red) y añade la misión `{k:'t',to,end,n,f,o,res?,rr?}` (`res` solo si hay algo, porque Firebase descarta `{}`; `rr:1` solo si es ida y vuelta); `toast` con la duración y `change()` · → need,travT,xfCg,xfTx,xfRt,fmtT,change
- `xfDone(m)` · p.fl,R(destino),SVB · la llama `done` (engine) al llegar la ida: suma `m.res` a `R(destino)` hasta el hueco (`capN`; v246); sin `rr` suma `m.f` a `p.fl` del destino (Hogar si ya no existe) y lo que no cabía se pierde con aviso; con `rr` crea la vuelta `{k:'b',w:'t',to,o,n,f,st:m.end,end:m.end+travT(to,mOr(m).id)·1000}` (con `res` = el sobrante, si lo hay) y la deja en `SVB` de engine.js (no se guarda; `advance` la añade a `S.mis` tras el `filter`), así que las naves no se suman al destino; `toast` con lo entregado · → capN,R,travT,mOr,xfRt,toast


## expedition.js
- `EXM` (estado del modal: destino y nº de exploradores; no se guarda)
- `exLn(k,to,n)` · línea «Éxito X % · dificultad D/5» y «Se gastan los exploradores/colonizadores al llegar» (v192; la pasan a `c.pre` de `qtyOpen` `exOpen` y `cvOpen`); la usa también convoy; al explorar añade «Si sale bien, X % de hallazgo» (en zonas, «anomalía o ruinas»; sin piratas) · → exPc,exDf,exEvP
- `exUpd()` · → exLn
- `exOpen(to)` · S.fleet,S.tech · (con `to` ≥ 1000 explora una zona: título «Explorar una zona», «dificultad de la zona» y aviso de que aparecen los planetas de dentro) modal para elegir cuántos exploradores enviar (inicial 1) con % de éxito; avisa de que se gastan todos · → exUpd,exLn
- `exStep(d)` · `exSl(v)` · S.fleet · → exUpd
- `exSend()` · → closeM,send
- v215: `exLn`/`exOpen` distinguen los ids ≥ 3000 (lugar de interés: sin texto de zona ni línea de hallazgo `exEvP`) y limitan los textos de zona a los ids < 2000
- v238: `exOpen` toma el máximo de exploradores de `selFl().e`
- v304: `exOpen` con `to` 1000-1999 avisa con `toast(fgAdjWhy(to))` y no abre si la zona no es contigua a una desvelada

## storage.js
- `DB`
- `norm(p)` · p.bq,p.sqq,p.rqq,p.b,p.rb0,p.rb,p.dm,p.dc,p.q,p.rr,p.st · migra una reparación `p.rr` antigua a la cola (`p.q` o, si hay obra, delante de `p.bq` con el tiempo completo) y borra `p.rr` (v153)
- `key()`
- `escH(s)` escapa `& < > " ' `` para pintar texto en HTML · `san(o)` · S · sanea recursivamente lo que llega de fuera (quita `< > " ' ``, acota números a ±1e15, recorta arrays y textos de más de 2.000, descarta claves `__proto__`/`constructor`/`prototype`, anidado máx. 24); cuenta lo corregido en `SAN` (global de módulo) · `okS(d)` · ¿tiene `d` la forma mínima de una partida? (`t`, `u`, `tech`, `fleet`, `cs` con `id`, `b` y `r`) · `cdWeak(c)` ¿código de menos de 10 caracteres? · `cdHint()` pinta el aviso de código corto bajo el campo del login · `cdGen()` rellena el campo con un código largo aleatorio (`crypto.getRandomValues`, 16 caracteres en grupos de 4) y avisa
- `ET` (ETag de la última carga/guardado; global de módulo, no va en S), `SV` (guardando), `CK` (comprobando)
- `save()` · Firebase · PUT con if-match=ET; antes comprueba la sesión (`seOk`); si responde 412 avisa y recarga · → seOk,advance,toast,load
- `checkNew()` · Firebase · al volver a primer plano, sin cambios pendientes, recarga si el ETag cambió · → load
- `BK`
- `autoBackup()` · Firebase; localStorage getItem:lk,setItem:lk
- `dlBackup()` · el archivo se llama `colonias-AAAA-MM-DD-HH-MM.json` (sin el código) · → advance
- `restState(d)` · valida con `okS` · S.t,S.cs · Firebase · → toast,closeM,render
- `restFile(inp)` · rechaza archivos de más de 5 MB · → toast
- `openBk()` · Firebase · solo lista `s0`-`s2` y `previa`; avisa si el código es corto (`cdWeak`) · → fmtT,closeM
- `setSt()`
- `prep()` · lo primero es `san(S)` (si corrige algo, `console.warn`) · S.fg (`[]` por defecto) · tras poner a 0 las tecnologías, pone a 1 la tecnología de acceso de cada bloque de `TGR` si el jugador ya tiene, investiga o encola alguna del bloque (v157) · S.ph (`[]` por defecto; descarta las muestras sin `t`,`m`,`c`,`g` numéricos y recorta a `PHN`) · S.mis,S.known,S.fleet,S.rd,S.ru,S.rk,S.tech,S.cs,S.net,S.rq,S.sq,S.nv,S.cnt,S.acc,S.sh,S.ob,S.ne,S.hist,S.cx,S.rt,S.un,S.wr,S.tr,S.tb,S.rl,S.rv (`{}` por defecto; `S.rv` pone la hora actual a cada puesto de `S.ru` que no la tenga) · p.b · localStorage getItem:je_sp · pone a 0 en `S.ob` las categorías de `OB` que falten y en `S.ark` las seis partes del Arca · S.ark · → genRU,obOk
- `load(c)` · anota las entradas de `S.hist` previas a `advance` (`h0`) y pasa las nuevas a `showAway` · si lo que llega no pasa `okS`, error en el login y no toca nada ni reclama sesión · S.t · Firebase (guarda el ETag en ET); localStorage setItem:je_code · si `S` era nulo (login/arranque) reclama la sesión con `seClaim` · → seClaim,tot,showAway,newGame,advance,render
- `logout()` · localStorage removeItem:je_code · → render
- v210: `prep` pone `S.iv` (`{pts:[],ne:ahora+LVP.iv[0] s}`; `pts` filtrado a enteros > 0)
- v215: `prep` pone `S.po` (valida y deja como mucho 40; ids ≥ 3000, `k` de `PKS`, números finitos), `S.pi` (≥ 3000 y mayor que cualquier id de `S.po`) y `S.pn` (ahora + `LVP.po.pn`)
- v238: `norm(p)` pone `p.fl` (`e,c,r,f,k,a,s` a 0 por defecto) · `prep` suma `S.fleet` a `p.fl` del Hogar tras `norm` y la deja a cero (idempotente; `S.fleet` sigue existiendo y `okS` la sigue exigiendo)
- v247: `prep` pone `S.fleet.s` y `p.fl.s` a 0 en cada carga (idempotente) y saca de `p.sq`/`p.sqq` las naves `s` en obra o en cola devolviendo su coste a `R(p)` (`nextShip` arranca la siguiente); la nave de suministros está retirada
- v249: `prep` además elimina las misiones `k:'s'` y las vueltas `k:'b'` `w:'s'` de `S.mis`: la carga `res` de las `k:'s'` vuelve a `R(mOr(m))` y la escolta `es` de ambas a `mOr(m).fl` (idempotente)

- v260: `norm` pone `p.mr` (0 por defecto; genera la mina de las lunas existentes con azar fijo por `id`)

- v263: `norm` pone a 0 las claves `LUK` (n, e, b, i, j) de `p.b`
- v265: `prep` pone `S.ta` (`+S.ta||0`)
- v267: `prep` pone `S.af` (enteros 0-11 sin repetir; `[]` por defecto)

- v288: `prep` normaliza `S.ct` (claves `z<n>` con `v` y `t` numéricos y `v` > 0, `v` redondeado y acotado a `LVP.ct[0]`; `{}` por defecto)
- v285: `prep` normaliza `S.sm[..].b` ({u,o,k}, enteros 0..`B[x].max`; `{u:0,o:0,k:0}` si falta o está mal formado)
- v280: `prep` normaliza `S.sm[..].n` (enteros 0..`u.rich` de cada mina; `[0,0,0]` si falta o está mal formado)
- v274: `prep` pone `S.sm` (objetos `{t}` solo de puestos de `S.ru`) y `S.av` (números > 0 con clave `z<n>`); `{}` por defecto

- v283: `prep` pone `S.cu` (número ≥ 0; 0 por defecto)
- v298: `norm` pone también `p.fl.m` (0); `prep` conserva en `S.sm` las entradas de planetas (`id` < 100, no colonizados) con `nt:1` además de las de puestos rivales (`fu`), con el mismo saneo de `n` y `b`

- v320: `norm` pone `p.pl` = {k,t} (`k` clave de `LVP.pl.f` o ''; `t` ms ≥ 0; por defecto `{k:'',t:0}`)
- v322: `prep` quita `cu` de las muestras de `S.ph` donde no sea un número ≥ 0 (las antiguas no la tienen; sin valor por defecto)

- v325: `norm` pone `p.gv` = {a,t} (`a` = tareas de `LVP.gv.f` sin repetir, recortadas al cupo máximo `LVP.gv.c.length`; `t` ms ≥ 0; por defecto `{a:[],t:0}`)
- v331: `norm` pone `p.lx` = {n,t} (`n` entero 0..`LVP.lx.length`, `t` ms ≥ 0; por defecto `{n:0,t:0}`; si hay luna y algún edificio `lu` ya construido, `n` = total; con `n` completo `t` = 0)
- v333: `norm` pone `p.lp` = {k,t,e,n} (`k` clave de `LP` o ''; `t`, `e`, `n` ms ≥ 0; por defecto `{k:'',t:0,e:0,n:0}`; con `k` vacío `t` y `e` valen 0)
- v335: `prep` pone `S.dc` (`{d,ch}`; `ch` filtrado por `DC`, `b` numérico, `m` entero 1-999, `r` 0/1; máx. 3; `{d:0,ch:[]}` por defecto)
- v347: `prep` pone `S.wc` (`{w,ch}`; `ch` filtrado por `DC`, `b` numérico, `m` entero 1-999, `r` 0/1; máx. 3; `{w:0,ch:[]}` por defecto)
## session.js
- `SES` (id de esta carga de página, `ok` reclamada, `at` última comprobación, `out` expulsado; no se guarda) · `seUrl()`
- `seClaim()` · Firebase PUT `juego_espacial_sesion/<key>` = `{sid,ts}`; reinicia `SES.out`
- `seCheck()` · Firebase GET; si el `sid` es otro → `seKick`; si la reclamación falló, la reintenta; un fallo de red no expulsa · → seClaim,seKick
- `seOk()` · ¿se puede guardar? usa la última comprobación si tiene <10 s o la pestaña está oculta · → seCheck
- `seKick()` / `seDrop()` · S,dirty,err · expulsa: espera a que acabe un guardado en curso (`SV`), descarta lo pendiente y vuelve al login con aviso · → render
- `seBack()` · al volver a primer plano: comprueba la sesión y luego `checkNew` · → seCheck,checkNew

## godmode.js
- `GMS` (interruptores `{inf,ins,trv}`; no se guardan) · `GMB` (1e12, nivel de los materiales infinitos) · `GMI` (2e5, iteraciones PBKDF2) · `GMO`/`GME` (listas de interruptores y de sucesos forzables: storm, met, find, tech, vis, rf, re0, re1, cx0, cx1, inv, ivw, po, pa, mn (v251: crea la luna de la colonia seleccionada, `p.mn=1`)) · `GMU` (desbloqueado hasta recargar o salir; no se guarda) · `GMH` (nodo leído de Firebase, solo mientras se pide la contraseña) · `GMT`/`GMF`/`GMX` (pulsación larga)
- `gmOn()` · ¿algún interruptor activo? · `gmBd()` · aviso «Modo dios» de la cabecera (lo pinta `render`), '' si no hay ninguno · `gmDer(pw,salt,it)` · PBKDF2-SHA-256 de 256 bits en base64 (`crypto.subtle`) · `gmB64`, `gmUn` · base64 ⇄ bytes
- `gmOpen()` · S · ventana sobre `#md` (`#gmc` con `#gmb`, para no borrar la ✕ común); no abre si ya hay una modal; pide la contraseña (`gmAuth`) o, ya desbloqueado, pinta el panel (`gmDraw`) · `gmAuth()` · Firebase GET `juego_espacial_modo`: si no existe → `gmNew`; si existe, lo pasa por `san` y valida (sal y hash en base64, iteraciones 1e5-2e6) → `gmAsk`; sin `crypto.subtle` o sin red, aviso y Cerrar
- `gmNew()` · formulario de creación (contraseña y repetición) · `gmMake()` · valida (mín. 8, iguales), genera sal, calcula el hash y lo guarda con PUT `if-match: null_etag` (si ya existe, 412 → `gmAuth`) · `gmAsk()` · `gmEnter()` · compara el hash con el guardado y desbloquea (`GMU`)
- `gmDraw()` · S · panel: interruptores, sucesos forzables, sumar a la red (solo si hay colonias con `nj`), Apagar todo y Cerrar · `gmTog(k)` · `gmOff()` · activan, desactivan y apagan todo; al apagar los infinitos recortan con `gmClamp` · `gmTop()` · S · R(p) · pone a `GMB` los recursos de colonias y red que estén por debajo · `gmClamp()` · lo que esté por encima de `GMB`/2 pasa a `min(valor, capN)`
- `gmEv(k)` · S · lanza `visitor('vis'|'rf')`, `attack(P(SP),0|1)`, `cxHit({from:puesto rival al azar,n:3},0|1)`, `ivRun(ahora,0,1)` (avisa si no se puede) `poTick(ahora,1)` (avisa si no cabe), `poAmb(ahora)` (avisa si no hay punto libre) o `evento(ahora,0,k)` y anota el resultado en la ventana (los sucesos salen al cerrarla) · `gmNet(n)` · S.net · suma `n` de metal, cristal y gas a la red (sin tope de capacidad)
- v218: `gmZ()` · S.cs,S.mis,S.po · `{g,h,b}`: `h` = zonas descubiertas sin colonia (nunca la 0) que se pueden ocultar, `b` = las que se saltan por tener una misión en camino (a la zona, a su punto de incursión, a un planeta o a un punto de interés de dentro) · `gmHideAsk()` · confirmación con `cfOpen` (o aviso con `gmNote`) · `gmHide()` · S.fg,S.known,S.rk,S.po,S.iv · quita de `S.fg`, `S.known` y `S.rk` lo de esas zonas, borra sus puntos de `S.po` (`poClean`) y de `S.iv.pts` (si era el último, reprograma `S.iv.ne`), `toast` y `change`; conserva `S.rd`, `S.tr`, `S.wr`, `S.rv`, `S.cx`, `S.tb` · botón «Ocultar zonas sin colonia» en `gmDraw`
- `gmRush(now)` · S.mis,p.q,p.rq,p.sq · la llama `advance`: con «instantáneas» pone `end = now` en la obra o reparación, investigación y nave en curso de cada colonia; con «viajes», en todas las misiones (un elemento de cola por segundo, porque `startNext` programa el siguiente en el futuro) · `gmTick()` · la llama `tick` cada segundo: con infinitos, `gmTop`; sin sesión (`S` nulo) apaga todo y bloquea
- (arranque) listeners de documento: `pointerdown` sobre `.tab[data-pid="0"]` arranca 1,5 s hasta `gmOpen` (`pointermove` de más de 10 px, `pointerup` y `pointercancel` lo cancelan), `click` en captura descarta el clic que sigue a la pulsación larga y `contextmenu` se anula sobre esa pastilla
- v219: `GME` añade `ivw` «Victoria sobre la incursión»; `gmEv('ivw')` · S.iv · sin incursión activa avisa; si no, vacía `S.iv.pts`, reprograma `S.iv.ne` (`LVP.iv[0]` s) y llama a `ivEnd` (invasion.js)

- v260: el botón `mn` de `gmEv` también sortea la mina lunar (`p.mr`)
- v278: `GME` añade `sa` «Adelantar títeres 12 h»; `gmEv('sa')` llama a `dmAdv(12)` (avisa si no hay títeres)
- v267: `GME` añade `af` «Hallazgo de artefacto»; `gmEv('af')` · S.af · da un artefacto que falte con `afDrop(1)` (sin tirar la probabilidad), lo anota en el historial (`x`/`exp`) y avisa con `toast`; si ya están los 12, avisa en la ventana

- v284: `GME` añade `cu` «Llenar la cultura»; `gmEv('cu')` · S.cu · lo pone en `cuCap()` (avisa si ya está al tope)
- v289: `GME` añade `c1` «Bajar el control de las zonas a 1» y `c10` «Subir el control de las zonas a 10»; `gmEv` · S.ct · pone `v` (1 o `LVP.ct[0]`) en cada entrada existente de `S.ct` (con `c1`, además adelanta `t` un paso de `LVP.ct[1]` para que `ctRun` evalúe en el siguiente avance); avisa si no hay zonas con títeres
- v298: `GME` añade `nt` «Civilizar el planeta más cercano»; `gmEv('nt')` llama a `dmForce('nt')` (avisa si no hay planetas candidatos)

- v332: `GME` añade `lx` «Terminar el paso lunar en curso»; `gmEv('lx')` · p.lx · pone `p.lx.t` = ahora y llama a `lxRun` (avisa si no hay paso en curso) · `gmRush` con «Obras, investigaciones y naves instantáneas» también adelanta `p.lx.t`
- v334: `GME` añade `lp` «Señal lunar (colonia seleccionada)»; `gmEv('lp')` · p.lp · crea una señal al azar (`LPK`) en la colonia seleccionada (avisa si no hay luna con la cadena completa o ya hay señal) · `gmRush` con «Obras, investigaciones y naves instantáneas» también adelanta `p.lp.e`
- v335: `GME` añade `dc` «Completar los desafíos de hoy» (pone `b` de cada `S.dc.ch` para que el progreso llegue al objetivo; hay que reclamarlos) y `dn` «Nuevos desafíos de hoy» (`dcNew`, sal aleatoria)
- v347: `GME` añade `wc` «Completar los retos de la semana» (pone `b` de cada `S.wc.ch` para que el progreso llegue al objetivo; hay que reclamarlos) y `wn` «Nuevos retos de la semana» (`wcNew`, sal aleatoria)
## raids.js
- `raid(to,f)` · S.tech,S.fleet,S.mis · `f` = {modelo:cantidad}; la misión guarda `n` (total) y `f` · → change,need,rdN,rdTy
- `MR`
- `pctN(fl,u)` · → rdPct
- `mUpd()` · → rdLoot,pctN,fmt,semC · pinta el % de éxito con `semC(pc,70,40)`
- `openRaid(id)` · S.fleet,S.tech,S.rl · (cantidades iniciales = última flota enviada a ese puesto, `S.rl`, acotada a lo que hay en casa; si da 0 naves, el máximo) · contexto (v194): frase común + «Ida y vuelta X.» (sin Defensa ni aviso de último envío) · modal sobre el componente `qtyOpen` de ui-core (v193: el bloque de éxito y robo va en `c.pre`; una fila «modelo · poder · carga N / máximo» con `mt:1`, −/+ y slider por cada modelo en casa; «Todos los disponibles» en `c.post`) · → qtyOpen,fmtT,rdTy
- `mFix(t)` · deja al menos 1 nave en el envío
- `mAll()` · S.fleet · botón «Todos los disponibles» del modal: pone en `MR.f` todas las naves de cada modelo en casa y repinta · → rdTy,qtyUpd
- `closeM()`
- `sendRaid()` · S.rl · anota en `S.rl['p'+id]` la flota enviada (solo modelos con cantidad > 0) antes de llamar a `raid` · → closeM,raid,rdTy
- v210: `raid(to,f)` ignora los ids ≥ 2000 cuyo punto ya no existe (`ivHas`) · `mUpd` y `openRaid` con `u.iv`: título «Atacar», sin líneas de botín, solo el % de éxito
- v215: `raid(to,f)` aplica el filtro de la incursión (`ivHas`) solo a los ids 2000-2999
- v238: `raid`, `openRaid`, `mAll` usan `selFl()`; la misión guarda `o:SP`

- v274: `raid` rechaza los puestos sometidos (`dmSm`); `openRaid(id,sb)`: con `sb` el título es «Someter X», solo muestra el % de éxito (`MR.sb`; `mUpd` no pinta botín) y `sendRaid` llama a `dmGo` en vez de `raid` y no anota `S.rl`

## dominion.js
- v314: `ctCl(v)` = `semC(v,6,3)`; `dmIvUpd` colorea el control; `dmBd` sin texto
- v283: `cuN()` zonas dominadas sin la central · `cuCo()` coste siguiente · `cuCap()` tope · `cuAdd(x)` · S.cu · suma sin pasar del tope ni restar · `cuPay(dt)` · `cuBack(m)` · devuelve `m.cu` y lo borra; da la frase · `cuWhy()` motivo ('' si alcanza) · `cuLn()` coste en HTML con `lack` y tiempo que falta · intervalo propio de 1 s (`.dmcu`, `[data-dmzp]`) · `dmSbWhy`/`dmAvWhy` incluyen `cuWhy`; `dmGo`/`dmAvGo` pagan y guardan `m.cu`; `dmGo` avisa con `toast` si ya no se puede; `dmArr`/`dmDone` devuelven al fallar
- `DMA` (caché de contigüidad por objeto de `fgGeo`) · `DMT` (intervalo de repintado del coste del modal) · `DMI` (1 si carga `img/dominion/outpost.webp`); no se guardan · `dmSm(id)` ¿puesto sometido? (`S.sm`) · `dmHas(i)` ¿puesto de avanzada en la zona `i`? (`S.av`)
- `dmAdj()` · fgGeo · conjuntos de zonas contiguas (comparten un tramo de borde; el punto medio de una arista de una zona está en una arista de la otra) · `dmZ()` · S.ru,S.sm,S.av,S.cs · `{dom,anc}`: zonas dominadas (con puestos rivales y todos sometidos, o con puesto de avanzada; la central sin puestos cuenta) y zonas ancla (la 0, las dominadas y las que tienen una colonia) · `dmCan(i)` · '' si la zona `i` es ancla o contigua a una; si no, el motivo · `dmFree(i)` zona sin puestos rivales · `dmCand(i)` · S.fg · zona desvelada, no central, sin puestos rivales y sin puesto de avanzada
- `dmSbWhy(id)` · S.rk,S.mis,S.tech,p.fl · motivo por el que no se puede someter el puesto (sin explorar, ya títere, sin misiones libres, Propulsión, contigüidad, sin corsarios; '' si se puede) · `dmGo(to,f)` · S.mis,p.fl · lanza la misión `{k:'r',to,n,f,end,o,sb:1}` con la flota `f` (ida y vuelta, como `raid`) y `change()`
- `dmCo(i)` coste del puesto de avanzada de la zona `i` (`LVP.dm[0]` × anillos de la zona) · `dmAvWhy(i)` motivo por el que no se puede construir ('' si se puede) · `dmCs(i)` coste en HTML con `lack` en rojo y «en (tiempo)» · `dmAvOpen(i)` · modal de confirmación con `cfOpen` (viaje, % de éxito con `exPc`, coste que repinta `DMT` cada segundo) · `dmAvGo(i)` · R(origen),p.fl,S.mis · acción real: paga el coste, gasta el colonizador y lanza `{k:'c',to:1000+i,n:1,pr,end,res,o,av:1}`
- `dmDone(m)` · S.sm,S.av,S.cx,S.mis,p.fl,R(origen) · llegada de una misión `sb`: sin puesto o ya títere, la flota vuelve; éxito (`rdPct`): la flota vuelve, `S.sm['p'+id]={t}` y se quitan sus `S.cx`; fallo: pérdidas como un saqueo (`rdLost`); y de una `av`: éxito con `m.pr` → `S.av['z'+i]`; fallo → vuelven los recursos y se pierde el colonizador; anota `histAdd` (`r`/`rai` y `x`/`col`) y `toast`; no toca `S.rd`, `S.wr` ni `S.cnt`
- `dmBd(z,i)` · insignia SVG del puesto de avanzada en el centro de la zona (id tocable 4000 + `i`; desplazada 30 si la zona tiene rasgo) · `dmPn(i)` panel inferior del mapa del puesto de avanzada (foto `dmIm`, descripción `dmDs`) · `dmZp(zid)` panel de una zona construible (botón «Construir puesto de avanzada · motivo») que `mpPanel` añade al de rasgo de zona

- v277: `dmPay(now,dt)` · S.sm,S.ru · R(Hogar) · cobra el tributo de los títeres por el tramo avanzado (desde su sumisión como mucho, con el nivel de la mitad del tramo), sin pasar de `capN` · → dmTr,capN,R

- v280: `DIM` (compra en el modal: `{id,q:[m,c,g]}`) y `DIT` (intervalo), solo de sesión · `dmIvL(id)` niveles actuales del títere · `dmIvMx(i)` niveles que aún caben en la mina `i` del modal · `dmIvWhy(id)` · S.sm · motivo por el que no se puede invertir ('No es un títere', 'Minas al máximo'; '' si se puede) · `dmIvCo(id,q)` · coste total en {m,c,g} de comprar `q` niveles (suma `dmIc` nivel a nivel) · `dmIvUpd()` repinta niveles, tributo por hora antes → después y coste con `lack` (`dpLack` de diplomacy.js, sobre el Hogar) cada segundo · `dmIvOpen(id)` · modal sobre `qtyOpen` (una fila por mina con hueco) · `dmIvSend()` valida y cierra · `dmIvGo(id,q)` · S.sm,R(Hogar) · acción real: recorta `q` al hueco, paga, suma a `S.sm[..].n`, `toast`, `change()` conservando el scroll y `mpRef()` si el mapa está abierto
- v275: `dmArr(m)` · S.sm,S.cx,S.hist · resuelve la sumisión al llegar la flota (la llama `advance`), pone `m.rs=1` y deja en `m.f`/`m.n` las supervivientes; `dmDone` con `sb` solo devuelve la flota (antes la resolvía). `rbSq` pinta el icono con `currentColor`; `rbLn` dice «Volviendo» tras `rs`; `mpSvg` y `rbCard(u,1)` marcan los títeres con `puppet`

- v282: `dmBr(i,dom)` · fgGeo,dmAdj · trazo SVG de los tramos del borde de la zona `i` que dan al exterior del imperio (no compartidos con una zona de `dom`, el conjunto de `dmZ`; los del borde del mapa cuentan); caché `DMB` por objeto de `fgGeo`, como `dmAdj`; `dmDp(p,s,t)` distancia de un punto a un segmento; solo lectura, nada se guarda
- v278: `dmAdv(h)` · S.sm · solo modo dios: resta `h` horas a `S.sm[..].t` de todos los títeres y devuelve cuántos; sube sus niveles y el tributo sin cobro retroactivo (`dmPay` limita el tramo a `dt`)

- v276: `dmForce(k)` · S.sm,S.av,S.cx · solo modo dios: `sm` somete el puesto explorado más cercano que cumpla la contigüidad; `av` levanta un puesto de avanzada en la zona construible más cercana; devuelve el nombre o ''. `GME` añade `sm` y `av`

- v283: con `sb`, `openRaid` muestra el coste en cultura (`cuLn`)
- v288: `ctRun(now)` · S.ct,S.sm,S.ru · cada 24 h (máx. 2 pasos) suma al control de cada zona con títeres la relación de estos (`dmRl`), crea la entrada en 10 y borra las de zonas sin títeres; con control 0 llama a `ctRev(i,us)` (borra los títeres de la zona y su entrada, `histAdd` `r`/`rai`, `toast`, `dirty`); `dmPay` la llama al empezar · `dmIvUpd` muestra la relación (`#dmif`) y el tributo con `ctM`
- v285: `dmIvMb(x)` · niveles que aún caben en el edificio `x` del modal · `dmIvWhy` dice «Todo al máximo» si minas y edificios están al tope · `dmIvCo(id,q,b)` suma el coste de los niveles de Universidad, Centro de ocio y Parque (`dmBc`) · `dmIvOpen` añade una fila por edificio con hueco y las líneas `#dmid` (edificios) y `#dmie` (cultura por hora de este títere) · `dmIvGo(id,q,b)` · S.sm,R(Hogar) · paga y suma a `S.sm[..].b`

- v294: `dmBd(z,i,zt)` · con `zt` y rasgo en la zona pinta la insignia partida (mitad del icono del rasgo y mitad del puesto, `data-pid` = id de la zona); si no, la del puesto centrada (4000 + zona), sin desplazamiento · `dmZt(zid)` tarjeta única del rasgo (`ZT`, `ztZ`, `ztInfo` de zones.js) y del puesto (`dmIm`, `dmDs`); solo lectura
- v290: `ctUs(i)` títeres de la zona `i` · `ctHas(i)` ¿tiene alguno? · `ctDl(us)` balance diario · `ctSg(d)` texto con signo · `ctCl(v)` color del control · `ctBd(z,i)` insignia informativa del mapa (v292: no se toca; `ctPn` retirada); solo lectura
- v298 (modo dios): `dmForce('nt')` civiliza el planeta explorado, sin colonizar y de zona dominada más cercano (sin misión ni cultura)
- v298: `dmNt(id)` ¿nativo civilizado? · `dmPu()` · S.sm · todos los vasallos (puestos rivales sometidos y nativos) como objetos de `U`; `ctUs`, `ctRun` y `dmPay` los usan (los nativos cuentan en el control de su zona y pagan tributo igual que un títere) · `dmCivZ(id)` ¿zona del planeta dominada? · `dmCivWhy(id)` motivo por el que no se puede civilizar ('' si se puede: colonizable, explorado, zona dominada, hueco de misión, Propulsión, misionero en casa, cultura) · `DCM` (estado del modal `{id,n}`; no se guarda) · `dmCivOpen(id)` modal sobre `qtyOpen` (v301; cantidad inicial 1, viaje, éxito `dmCivPc`/`dmCivUpd` con `exPc('c',id,n)` y dificultad, coste en cultura repintado por `.dmcu`) · `dmCivSend()` · `dmCivGo(id,n)` · S.cu,S.mis,p.fl · paga la cultura una vez, descuenta `n` Misioneros y lanza `{k:'c',to,n,pr,end,o,nt:1,cu}` · `dmDone` con `m.nt`: éxito → `S.sm['p'+id]={t,nt:1}`; fallo → se pierde el misionero y vuelve la cultura (`cuBack`); `ctRev` dice «vasallos» si hay nativos entre los perdidos
- v302: `cuChT(v)`, `cuCh(v)` chip del coste en cultura (rojo si no alcanza; lo repinta el intervalo de 1 s) · `dmCivWhy`, `dmCivOpen` y `dmCivGo` ya no piden ni cobran cultura

- v309: `cuFly()` · S.mis · ¿hay una misión de cultura sin resolver? (`av`, o `sb` sin `rs`); `cuWhy` la comprueba antes que el saldo, así que `dmSbWhy`, `dmAvWhy`, `dmGo` y `dmAvGo` solo dejan una a la vez
- v312: `dmZp` deja el botón con su texto fijo y pone el motivo (`dmAvWhy`) en la línea `mpWy`; el intervalo de 1 s repinta esa línea y el `disabled` del botón
- v328: `DAM` (modal del puesto de avanzada `{i,n}`; solo de sesión) · `dmAvPc()` éxito y dificultad con `exPc('c',1000+i,n)` · `dmAvUpd()` · `dmAvOpen(i)` ahora sobre `qtyOpen` (fila «Colonizadores» 1..`selFl().c`, coste y cultura en `pre`, repintados cada segundo) · `dmAvSend()` · `dmAvGo(i,n)` paga recursos y cultura una vez, gasta `n` colonizadores y lanza `{k:'c',to,n,pr,…,av:1,cu}`; `dmDone` sin cambios (ya usa `m.n`)
- v327: `dmZy(w)` · devuelve '' si el motivo empieza por «Cultura insuficiente» (ya lo dice la línea roja `cuLn` del panel) y el motivo tal cual en el resto; lo usan `dmZp` y el intervalo de 1 s para la línea `mpWy`; el botón sigue deshabilitado con `dmAvWhy`

## diplomacy.js
- `DPM` (estado del modal: puesto y nº de saqueos a olvidar; no se guarda) · `DPT` (intervalo de repintado; se para solo al cerrar)
- `dpLack(k,v,p)` · coste de un recurso como texto; con `lack` en rojo, «en (tiempo)», «sin producción» o «mejora el almacén» si no se paga con `R(p)` · → fmt,fmtT,prodN,capN
- `dpUpd()` · repinta «Riesgo ahora», «Con este tributo» (con `semC(x,20,40)`) y el coste; se llama cada segundo mientras el modal está abierto · → cxN,cxPct,dpCost,dpLack,semC
- `dpOpen(id)` · S.rd,S.tr · modal sobre `qtyOpen`: una fila −/+ y un slider (1 al máximo que recuerda el puesto, inicial 1) · → cxN,qtyOpen,dpUpd
- `dpSend()` · valida con `afford` (si faltan recursos, `toast` y la modal sigue abierta) · → closeM,dpPay
- `dpPay(id,n)` · S.tr,S.rv · R(p) · reinicia el crecimiento del puesto (`S.rv`) · descuenta el coste de `R(P(SP))`, suma `n` a `S.tr['p'+id]`, `toast` con el riesgo antes → después y `change()` conservando el scroll · → cxN,cxPct,dpCost,afford,toast,change
- `dpEx(id)` · botón «Diplomacia» (deshabilitado «Diplomacia · Sin riesgo de contraataque» si `cxPct(cxN(id)+1)` es 0); lo pinta `raidView` (y `mpPanel`); devuelve además el botón de `tbEx` · → cxN,cxPct,tbEx
- `tbTx(g)` · texto de recursos «1.200 metal, 800 cristal» · `tbWhy(id)` · S.fleet,S.tb · motivo por el que no se puede exigir tributo ('' si se puede: «Sin naves de saqueo en casa» o «Disponible en X») · `tbEx(id)` · botón «Exigir tributo» (gris con «· motivo» si hay motivo; no deshabilitado, para que el aviso no se quede viejo hasta repintar) · `tbOpen(id)` · modal de confirmación con `cfOpen`: % de éxito con `semC(pc,70,40)`, lo que da, riesgo antes → después y enfriamiento; si hay motivo, `toast` · `tbDo(id)` · S.tb,S.rv · R(p) · tirada con `tbPct`, anota `{t,n}` (n sube solo si sale bien; si sale bien, además reinicia `S.rv`), suma `tbG` a la colonia seleccionada sin pasar de `capN`, `toast` y `change()` conservando el scroll; no toca `S.cnt`, `S.rd` ni `S.tr` · → tbWhy,tbG,tbPct,tbRk,tbN,cxN,cxPct,capN,R,P,U,toast,change

## trade.js
- `TF`, `TT`, `TA` (dar, recibir, cantidad que das; solo de sesión) · `BMI` (1 si carga `img/market/blackmarket.webp`) · `W` · `comm()` · S.tech · comisión de los mercaderes, `LVP.cm[0]-LVP.cm[1]×Tácticas` · `tq()` tasa por unidad · `tR(a)` lo que recibirías por `a` · `rate()`
- v341: `tMx()` · R(p),capN · `{h,fr,g,t,w}`: lo que tienes, hueco del almacén, máximo que puedes dar (mín. de ambos), lo que recibirías con él y aviso · `tf(k)`, `tt(k)` · `tin(v)`, `tmax()` · `tSl(w,v)`, `tSt(w,d)` sliders enlazados (`d` das, `r` recibes) · `tUp()` repinta en sitio (números, ranges, aviso `#tcw`, opacidad de `#tcb`) · `tWarn(m)` caja amarilla con icono · `tRow` fila de slider · `tcView(p)` tarjeta de Contrabando (la llama `tradeView`) · `bmInfo()` · P(SP) · ⓘ sobre `infoOpen`: imagen, ambientación (a aprobar) y cifras de `LVP`/`W` · → infoOpen,infoBx,comm
- `trade()` · S.cnt · avisos separados: sin cantidad, sin materiales, cantidad que no da ni 1 y (v341) sin hueco en el almacén · → toast,change,fmt

## barter.js
- v337: `BZM` (estado del modal `{id,a,b,n,g}`: destino, recurso que das y que recibes (0 metal, 1 cristal, 2 gas), Cargueros y cantidad que das; solo de sesión) · `bzK` · `bzF(x)` número con coma · `bzTx(m)` texto «2 cargueros · 500 de metal por 410 de cristal» de una misión `q` · `bzDs()` · S.ru,S.rk,S.u,S.sm · destinos al alcance (`need` ≤ Propulsión): puestos rivales explorados y visibles y pueblos civilizados · `bzBest(u)` mejor par de recursos frente al Mercado negro · `bzCh(f,c)` pestañas de recurso
- `bzCard(u)` ficha de un destino: relación, recurso barato, mejor cambio en grande (`semC(q,1.1,1)`) y Mercado negro al lado, margen (`semC(mg·100,10,20)`); sin relación, gris y sin clic · `bzView(p)` · p.fl.k · tarjeta de explicación (con los Cargueros de la colonia) y las fichas; la añade `tradeView` · → bzDs,bzCard
- `bzWhy(id,a,b,n,g)` motivo por el que no se puede lanzar ('' si se puede): relación, Propulsión, hueco de misión, Cargueros, cantidad, recursos y carga · `bzMx()` límites del modal: `r` tasa, `cap` carga de los Cargueros, `g` máximo que das (lo que tienes, la carga y lo que cabe en el almacén al volver), `t` máximo que recibes · `bzOpen(id)` · `bzDraw()` modal sobre `qtyOpen` con tres filas (Cargueros, das, recibes; las dos últimas enlazadas) y la tasa, la diferencia con el Mercado negro, la carga y el tiempo en `#bzx` · `bzA(i)`, `bzB(i)` cambian de recurso (si coinciden, intercambian) · `bzSend()` valida con `bzWhy`
- `bzGo(to,a,b,n,g)` · S.mis,p.fl,R(origen) · acción real: paga lo que das, saca `n` Cargueros y añade `{k:'q',to,end,n,f:{k:n},o,res,gt}` (2 × `travT`); `toast` y `change()` conservando el scroll · `bzDone(m)` · R(origen),p.fl,S.cnt · la llama `done` (engine): cobra `m.gt` sin pasar de `capN`, devuelve los Cargueros, suma `S.cnt.trd` y avisa

- v346: `bzDraw` (`u`) pinta los avisos del modal con `tWarn` de trade.js (caja amarilla con icono, una por aviso): recurso a 0, almacén lleno, almacén casi lleno («solo caben N más», nuevo, cuando el hueco limita lo que recibes) y el motivo de `bzWhy` si bloquea el envío; solo dibujo

## objectives.js
- `lvM(k)` · S.cs · p.b
- `OB` · S.known,S.cs,S.tech,S.cnt · p.nj,p.rb · 7 categorías; la última, Maestría (`mae`), tiene 6 niveles de fin de partida
- `obOk(o)` · v308: el objetivo «Explora un planeta» (`OB.exp`) cuenta `S.known` más `S.rk`
- `rwd(i,id)` · recompensa del nivel `i`; la categoría `mae` tiene tabla propia (60-180 min de producción, aceleradores y escudo)
- `rwAmt(i,id)` · S.cs · → rwd,prod
- `obReady()` · S.ob
- `claim(id)` · S.ob,S.cs,S.acc,S.sh · → toast,render
- `obCard(c)` · S.ob · → fmt,rwd,rwAmt
- `openObj()` · S.acc,S.sh · → fmtT,closeM

- v335 (desafíos diarios): `DC` · 7 plantillas `{k,ms,v(),x(m),av()}`: `v` contador acumulado (zon `S.fg.length`, pla `S.known`+`S.rk`, sac `S.cnt.sac`, trd `S.cnt.trd`, edi niveles de edificios sumados, inv niveles de tecnología sumados, nav `S.cnt.cor`), `x` texto, `av` cuántos caben ahora (0 = no se ofrece; usa `tabVis`, `fgAdjWhy`, `need`, `lvWhy`, `rsWhy`, `sqWhy`, `tB`, `tT`) · `DCD()` día local · `dcV(k)` · `dcP(e)` progreso acotado · `dcReady()` · `dcGen(d,x)` elige hasta 3 con LCG propio (`x` = sal opcional) · `dcChk()` · S.dc · genera si cambia el día (o si no hay ninguno, cada 60 s como mucho); no regenera con el reloj atrás; `dirty=true` · `dcNew()` (modo dios) · `claimDc(i)` · S.dc,S.acc,R(Hogar) · cobra `rwAmt(0,'dc')` (10 min de producción) y +1 acelerador al reclamar todos (mínimo 2) · `dcRow`, `dcCard()` tarjeta «Desafíos de hoy» con `data-end` (v336: con todos reclamados, solo la fila «completados ✓») · `obReady` llama a `dcChk` y suma `dcReady` · `openObj` llama a `dcChk` y pinta `dcCard`

- v347 (retos semanales): `WCD()` semana local (lunes a domingo) · `WCB` = {min:60,acc:2,sh:2} (minutos de producción por reto; aceleradores y horas de escudo al reclamar todos) · `WC` 7 plantillas `{k,ms}` con los mismos tipos que `DC` y objetivos mayores · `wcAmt()` recompensa por reto (`WCB.min` × producción) · `wcReady()` · `wcGen(w,x)` elige hasta 3 entre los tipos con `av()` > 0 de `DC` (zonas y planetas acotados a 2 × lo que cabe ahora; `x` = sal opcional) · `wcChk()` · S.wc · genera si cambia la semana (o si no hay ninguno, cada 60 s como mucho); no regenera con el reloj atrás; `dirty=true` · `wcNew()` (modo dios) · `claimWc(i)` · S.wc,S.acc,S.sh,R(Hogar) · cobra `wcAmt()` y, al reclamar todos (mínimo 2), +`WCB.acc` aceleradores y `WCB.sh` h de escudo · `wcRow`, `wcCard()` tarjeta «Retos de la semana» con `data-end` · `obReady` llama a `wcChk` y suma `wcReady` · `openObj` pinta `dcCard`, `wcCard` y los objetivos, por este orden (v348: sin la línea de aceleradores y escudo)
## history.js
- `HLBL`
- `histAdd(k,pid,x,f,e)` · S.hist · guarda una entrada (`k` n/v/a/c/r/x/s) y deja las 5 últimas de ese tipo; `f` marca refugiados sin decidir; `e` (v208, opcional) = subtipo = clave de imagen de `EVT` (storm, met, find, tech, vis, rf, reb, cx, pir, ano, rui, exp, col, rai, sup); lo pasan `evento` (`kd`), `visitor`, `attack`, `cxHit` y `done`/`supDone` de engine (en una exploración con evento, `EVK`) · `HK` (imagen genérica por `k` para entradas antiguas sin `e`) y `hk(e)` (clave de imagen de una entrada; solo acepta claves propias de `EVT`)
- `histRes(x)` · S.hist · pone el resultado en la última entrada con `f`
- `histView()` · S.hist · HTML de la lista (5 últimos por tipo: n, v, a, c, r saqueos, x exploración y colonización, s suministros) para la sub-pestaña Eventos de Imperio, cada entrada con su miniatura (`evIm(hk(e))`, clase `.hv` de style.css, v208) · → U,fmtT,evIm,EVT · `histOpen()` · pone `SUBE='h'` y va a Imperio · → go
- v210: `HLBL.i` «Incursión alienígena», `HK.i` = `inv`; `histAdd` guarda hasta 10 entradas del tipo `'i'` (5 el resto); `histView` pone `ivSt()` y `blk('i')` al principio (sección especial)

- v322: `HVA` (acordeones abiertos `{tipo:true}`; solo de sesión; `view` lo vacía al salir de Imperio → Eventos) · `hvTog(k)` abre o cierra en sitio · `histView` sin el aviso inicial y con un acordeón por tipo (cabecera con icono de `EVT`, nombre, nº de entradas y ▴/▾), cerrados al entrar

## stats.js
- `SK` (['m','c','g']) · `statsTm` (intervalo de repintado; global de módulo, no va en S)
- `statsFill(h,cp,q)` · texto y color («Almacén lleno» / «Sin producción» / «Se llena en X») con `semC(min,120,30)` · → semC,fmtT
- `statsBox(t,p,net)` · S.net · p.r · bloque de almacén (lleno/capacidad, barra, producción por hora) de la red (`net`=1) o de una colonia suelta · → statsFill,capN,capK,prodN,prod,fmt
- `statsTr(n,f,b)` · fila de la tabla de producción por hora
- `sn(x)` número con coma decimal
- `statsFl(t)` · S.fleet,S.mis · total de naves del modelo `t`: las de casa más las que van en misión (`x` exploradores, `c` colonizadores, `r` saqueo con `mFl`, `s` suministros, y las escoltas `es` de esas misiones; en las de vuelta `k:'b'` se usa `w`; sin `n` cuenta 1) · → mFl
- `statsTmp()` · S.acc,S.sh,S.bo,S.cs · p.st · bloque «Mejoras temporales»: aceleradores, tiempo de escudo restante, tiempo restante de la anomalía de exploración y una línea por colonia con tormenta solar activa (`p.st` > ahora) con su tiempo restante; solo lectura · → fmtT,U
- `statsShips()` · S.fleet,S.mis,S.tech · tabla «Naves»: una fila por modelo con `shUn(t)` o alguna unidad; Total (y «N en vuelo»), Poder (`pw` × (1+0,1×Armamento)), Carga (`cg` × (1+0,25×Bodegas); colonizador con `cvMax()`, suministros `SUC`) y Pérdidas (`rdLost(1,t)`), solo el valor con mejoras (sin base); nota con el éxito por unidad (`exPc` con dificultad 1, coloreado con `semC(pct,70,40)`) · → statsFl,sn,fmt,shUn,rdLost,cvMax,exPc
- `statsNice(v)` · primer 1, 2, 5 o 10 × 10ⁿ que no baja de `v` (techo del eje) · `statsChart()` · S.ph,S.cs · tarjeta «Producción a lo largo del tiempo»: SVG propio de 320×150 con tres líneas (metal, cristal y gas, con las clases `m`,`c`,`g` y `currentColor`), eje Y compartido de 0 a un techo redondo con 3 marcas, eje X de la primera muestra a ahora, un punto vivo al final con la producción actual (no se guarda), si hay más de 3×`PHI` entre dos muestras (ratos sin sesión) las une con una línea discontinua (estimada, sin guardar nada) y leyenda con lo actual por hora; con menos de 2 muestras solo un texto; solo lectura · → prod,fmt,fmtT,statsNice,PHI,PHN
- `statsBody()` · S.cs,S.net · HTML del panel: producción por hora, `statsChart`, Mejoras temporales, Naves, almacén de la red y de cada colonia suelta · → statsTmp,statsShips,statsBox,statsTr,prod,arkIc
- `statsLive()` · se repinta cada 2 s mientras `V==='e'` y `SUBE==='s'` y se para solo al salir · `statsView()` · devuelve `<div id=stb>` y arranca `statsLive`
- v210: `statsBody` añade `ivIc(p)` junto al nombre de las colonias afectadas por la incursión y una línea en la nota de la tabla
- v238: `statsFl(t)` = `flSum(t)` (todas las colonias) + lo que va en vuelo; la tabla de Naves usa `flSum` como «en casa»

- v245: `statsFl(t)` cuenta también `m.f[t]` de las misiones `k:'t'` (y de sus vueltas `b`/`w:'t'`)
- v249: `statsFl` ya no cuenta suministros ni escolta de `k:'s'`; la tabla de naves no usa `SUC` (el modelo `s` ya no existe)
- v254 (v255: tabla en vez de lista): `statsByCol()` · S.cs · p.fl · desplegable «Reparto por colonia» al final de la tarjeta Naves (solo con 2 o más colonias): tabla con una fila por colonia, una columna por modelo con naves en casa en alguna colonia (`SH[t].n`), «·» si 0 y fila final «En casa» con totales; lo añade `statsShips` bajo la tabla · `statsFt()` · abre o cierra en sitio (sin repintar) · `statsFo` (variable de módulo, no se guarda; `statsLive` la respeta al repintar cada 2 s)
- v265: `statsTmp` añade la línea «Acelerador temporal (×N)» (icono `clock`, tiempo restante de `S.ta`) y una frase en la nota
- v279: `statsPup()` · S.sm,S.ru · tarjeta «Títeres» (vacía sin puestos sometidos): totales por hora «Producen» (tributo ÷ `LVP.dm[2]`) y «Te dan» (`dmTr` × 3600) y desplegable «Por títere» (`statsPt`, estado `statsPo` solo de módulo) con `dmLv`/máximo (`u.rich`) y tributo por hora de cada mina; `statsBody` la añade tras `statsShips` · → dmSm,dmLv,dmTr
- v267: `statsBody` añade `afCard()` (relics.js) entre Mejoras temporales y Naves
- v268: `statsBody` ya no llama a `afCard` (retirada; el Archivo se abre desde la cabecera)

- v283: `statsCu()` · S.cu · tarjeta «Cultura» entre Naves y Títeres
- v288: `statsPup`: «Producen» sin el control (`dmTrL` de los niveles ÷ `LVP.dm[2]`), «Te dan» con él, y una fila por títere con control, relación (pide/tienes) y edificios
- v285: `statsCu` añade la fila «De los edificios de tus títeres» (`cuRateP`) y `statsPup` una fila bajo cada títere con Universidad, Ocio, Parque y su cultura si tiene edificios (`dmBl`, `dmCuB`)

- v290: `statsPup` agrupa el desplegable por zona («Por zona») con el control y el balance en la cabecera
- v298: `statsFl` cuenta `m.n` de las misiones `nt` como Misioneros (no como colonizadores) · `statsPup` usa `dmPu()`, titula «Títeres y pueblos» si hay nativos y pone el icono `native` junto a su nombre

- v322: Imperio en cinco sub-pestañas y `statsBody` repartido por `SUBE`: `statsProd()` (`s` Producciones: tabla sin leyenda, `statsChart`, `statsCu`, `statsBox` de la red y de las colonias sueltas, `statsPup`), `statsFleet()` (`f` Flota: `statsShips` sin notas + `statsCol()`, una tarjeta por colonia con una fila por modelo desbloqueado o con naves, también a 0) y `statsTmp()` (`o` Otros) · `statsGoFl(id)` · P(id) · tocar el nombre de una colonia en Flota: `selPlanet`, `SUBP='f'` y `go('p')`; sin Astillero (`tabAct('f',p)`), `toast` · `statsChart` añade la cultura por hora (`S.ph[..].cu`, eje derecho propio en el color de `GLC.culture`; solo con 2 muestras con `cu` y alguna > 0) y une todas las muestras con línea continua, sin nota · `statsPup`: el nombre de cada títere o pueblo llama a `mpGo(id)`, sin texto final · `statsCu` y `statsTmp` sin notas · retirados `statsByCol`, `statsFt`, `statsFo` · `statsLive` se repinta con `SUBE` en s, f u o

- v324: sin sub-pestaña Otros: `statsBody` solo reparte `s` (`statsProd`) y `f` (`statsFleet`); `statsProd` pinta tabla, `statsCu`, `statsChart`, `statsTmp`, almacenes y `statsPup` por este orden; `statsLive` con `SUBE` en s o f
- v343: `statsChart` pinta la cultura (línea, eje y leyenda) en rosa `#f28fb5`, no en `GLC.culture` (lila, igual que el gas) · `statsPup` colorea la palabra de la relación con `semC(dmRl(id),1,0)`

## ark.js
- `ARKIMG` (`let`; false hasta que carga `img/ark/ark.webp`, que se prueba al arrancar) · `AKC` coste por nivel (igual para todas las partes: 120k/90k/60k, 240k/180k/120k, 480k/360k/240k, 960k/720k/480k, 1,92M/1,44M/960k de metal/cristal/gas) · `AK` las 6 partes `{k,n,i,d,l}` (s Superestructura, m Motores, c Criogenia, h Hábitat, w Coraza, a Armamento; 5 niveles con nombre cada una; la parte i exige Superestructura i)
- `arkV(b)` · `AKV` iconos SVG de las 6 partes (`s`,`m`,`c`,`h`,`w`,`a`), 36 px en 48×48, que pinta la cabecera de `arkCard`; el emoji `i` de `AK` ya no se muestra
- `AKM` (Set de partes con imagen `img/ark/<parte>.webp` cargada; se prueba al arrancar) · `arkIco(k,big)` imagen de la parte (o su icono SVG `AKV`) pequeña o grande · `AKL` textos largos de las partes (a aprobar) · `arkRd(i)` aviso « · ▲ lista» si `arkWhy(i)` está vacío
- `arkPart(k)` · S.ark,S.cs · detalle de una parte sobre `infoOpen` de info.js: imagen grande, texto largo, lista de los 5 niveles, costes con `lack` (`data-ak`/`data-an`), botón «Construir nivel N» (`data-ai`) y «← Volver al Arca» (quita el «Cerrar» de `infoOpen`); arranca `arkLive` · → infoOpen,infoBx,arkIco,arkWhy,arkTx,R
- `arkLv(k)` · S.ark · `arkN()` niveles sumados · `arkPct()` % del Arca
- `arkReq()` · S.cs · edificios del Hogar exigidos para iniciar el Arca (Almacén, Hangar, Laboratorio, Centro de mando, Astillero): `[nombre, nivel, máximo]`, con el máximo de `maxL` · → maxL
- `arkWhy(i)` · S.cs · motivo por el que no se puede subir la parte i ('' si se puede): nivel máximo, mientras `arkN()==0` los edificios del Hogar que falten según `arkReq` («Requiere Almacén 12 (tienes 9)»), Hogar fuera de la red, Superestructura insuficiente, `capN` por debajo del coste («Sube el Almacén») o recursos de `R(Hogar)` insuficientes · → R,capN
- `arkSvg()` dibujo provisional con una capa por parte (opacidad según nivel) · `arkImg()` si `ARKIMG`, la imagen `img/ark/ark.webp` dos veces en caja cuadrada (abajo plano oscuro, arriba a color recortada según `arkPct`); si no, `arkSvg`
- `arkIc(p)` · icono 🛸 sin texto, solo si `arkBn(p)` (Hogar con el Arca completa; colonia con Portal y el Arca completa); si no, cadena vacía; lo pintan `render` (a la izquierda del 🔗 bajo el nombre de la colonia) y `statsBody` (tras el 🔗 junto al nombre en la tabla de producción) · → arkBn
- `arkBtn()` · S.ark · botón «🛸 El Arca · X %» (lo pone `view` al principio de Edificios) · `arkCard(x,i)` tarjeta de una parte (compacta y tocable, abre `arkPart`: imagen o icono con punto ámbar `data-ab` si se puede subir, nombre con ⓘ, N/5, 5 segmentos y «Siguiente: …» con « · ▲ lista» `data-al`; completa: «Completa», segmentos en verde y «✓ último nivel»); los chips de coste (en el detalle) llevan `data-ak`/`data-an` (para que `tick` no los toque) y usan la clase `lack` si falta ese recurso en `R(Hogar)`; `arkTx(k,n)` da el texto, igual que `tick`
- `arkLive()` · S.cs · mientras `#md` muestra el Arca, cada segundo (intervalo `AKT`, se para solo al cerrar) repinta los chips (`lack` y texto con `arkTx`) y habilita/deshabilita los botones con `arkWhy`; en la lista repinta los avisos `data-al`/`data-ab` · → R,arkWhy
- `arkOpen()` · S.ark,S.cs · ventana dedicada sobre `#md` (con botón «Cerrar» al final): título, imagen (`arkImg`), barra gruesa con el % dentro, descripción, sin iniciar la línea «Para empezar, en el Hogar: …» y una tarjeta por parte · → arkImg,arkCard,arkReq · arranca `arkLive`
- `arkBuy(k)` · S.ark · R(Hogar) · paga el coste del siguiente nivel, sube la parte, toast, `dirty`, reabre el detalle de la parte conservando el scroll y `render()` · → arkWhy,toast,arkPart,render

## confirm.js
- `CFM` (confirmación pendiente; no se guarda; no lee ni escribe S)
- `cfOpen(o)` · `o` = `{t,i,g,f,c?,x?}` (título, texto, texto de la acción, función que la ejecuta, color opcional, onclick de cancelar opcional) · tarjeta `.card` sobre `#md` con Cancelar (`o.x` o `closeM()`) y la acción (color `o.c` o `#e8a86a`) · → $
- `cfGo()` · vacía `CFM`, cierra con `closeM` y ejecuta `f` · → closeM

## info.js
- `INLB` / `INLT` textos largos de ambientación por edificio y por tecnología (solo texto; desde v162 `INLT` también tiene `w`, `o`, `z`, los textos de los tres bloques: hablan del grupo sin nombrar tecnologías; los usa `tgBig`) · `INEB` / `INET` qué da el nivel L (edificio: `(L,p,q)`, con `q` = copia de la colonia con ese nivel; tecnología: `L`) · `INUT` qué desbloquea el nivel L de una tecnología · `infN` número con coma, `infS` % de reducción de tiempo por nivel de Laboratorio y Astillero (`LVP.lb`; desde la v127 también salen de `LVP` Eficiencia, Ocio, Parque, Mantenimiento, Rutas, éxito de explorar y colonizar y hallazgos; las de Universidad, Fábrica de drones, Murallas, Torretas y Convoyes salen de `LVP`/`cvAt` y la de la Estación de vigilancia de `warnP` de events.js; desde la v128 también Bodegas, Armamento y Blindaje y, desde la v129, Propulsión (`INET.p`) y, desde la v130, Puerto comercial y Tácticas comerciales (`INEB.p`, `INET.x`); desde la v131 también Espionaje, Estación de vigilancia y suministros y, desde la v133, el bono del Arca, `INEB.r`, con lo que ya no queda nada a mano), `infQ` copia de la colonia con el edificio a nivel L
- `infoUnB(p,k,L)` · p.b · qué desbloquea el nivel L de un edificio: recorre `RQ` de los demás edificios (hasta `maxL`) y apunta los requisitos que pasan a cumplirse al subir de L−1 a L; para `z` devuelve '' (su efecto ya sale en «da») · → RQ,maxL
- `infoBox(t,d,u,r)` · bloque «Nivel …» con lo que da (`d`), lo que desbloquea (`u`) y lo que falta para subirlo (`r`) · `infoOpen(img,name,sub,lore,sum,boxes)` · modal sobre `#md` con botón «Cerrar» (`closeM`)
- `infoB(k)` · P(SP) · modal de un edificio de la colonia seleccionada: imagen `bic`, nivel actual y siguiente (`RQ` para «para subirlo»; si está dañado avisa) · → bic,maxL,RQ,prod,rbT,capK,reqTxt,U,P · `infoT(k)` · S.tech · modal de una tecnología: imagen `tic`, nivel actual y siguiente (laboratorio y `trq` para «para subirlo»; «Permite subir: Tecnología nivel(es) …» con `infoUnD`, que recorre `TDEP` y agrupa los niveles que se habilitan al llegar a L, junto a `INUT`) · → tic,lv,trq,P
- `INLS` textos largos de ambientación por nave (solo texto) · `infoBx(t,a)` bloque con título y líneas (las que empiezan por `<div` van sin `<p>`) · `infoS(t)` · S.fleet,S.tech · P(SP) · modal de una nave: imagen `sic`, «Tu flota» (`statsFl`; poder y carga con Armamento y Bodegas; `rdLost`; `exPc` con dificultad 1, coloreado con `semC(pct,70,40)`; `cvMax`; `SUC`, `SUR`) y «Construirla en este planeta» (`chipsS`, `tS`, `lv(p,'s')`, `shUn`/`shUnT`) · → sic,statsFl,rdLost,exPc,cvMax,tS,shUn,shUnT,chipsS,fmtT,fmt,lv,infoOpen
- v238: `infoS` dice «En este planeta» (`p.fl`), «en otros planetas o en vuelo» y total (`statsFl`)
- v247: `INET.s` («Puede construir») no lista la nave de suministros
- v249: `infoS` sin la línea de carga y riesgo de la nave de suministros e `INLS` sin su texto largo

- v258: `INLT.j`, `INET.j` (lotes y reducción de tiempo por nivel) e `INUT.j` (lote que desbloquea el nivel L)
- v263: `INEB` y `INLB` ganan n, e, b, i, j (efectos con cifras de `LVP.lu`; textos de ambientación a aprobar)
- v298: `INLS.m` (texto largo, a aprobar) e `infoS` con la línea de éxito del Misionero
- v302: `infoS` muestra el coste en cultura (`cuCh`) junto a los materiales

## icons.js
- `GLY` · tabla nombre → trazos SVG (viewBox 24, trazo 2, `currentColor`): city, map, tree, build, repair, research, ship, queue, raid, planet, cargo, scout, reward, guide, storm, shield, accel, anomaly, ark, net, warn, lock, unlock, pin, clock, refugee, fog, repeat, abandon (v229: edificio con una ✕; casilla roja de abandonar colonia), shipm (nave de perfil con el morro a la derecha, ángulo 0; la usa `mpSvg` de map.js para las misiones en vuelo)
- `GLC` · color por defecto de los iconos con significado (ark y reward ámbar, net y shield cian, storm, accel y warn amarillo, anomaly lila) · `gly(k,s,c)` · SVG en línea con clase `gi`; `s` tamaño en px (por defecto 1,1 em por CSS), `c` color opcional (por defecto el de `GLC` y, si no tiene, el del texto) · lo usan render, ui-views, ui-core, stats, objectives, ark, city y tree; map usa `GLY[k]` dentro de su propio SVG (`mpBd`, etiqueta de zona)
- v210: `GLY.alien` (cabeza de alienígena) y `GLC.alien` rojo `#ff8a8a`
- v256 (v257: rellena y centrada): `GLY.moon` (luna creciente) y `GLC.moon` azul acero `#8fa3c8`; los pintan `render` (cabecera, tras `arkIc`) y `statsBody` si `p.mn`

- v263: `GLY.sun` y `GLC.sun` (ámbar `#e8a86a`), para la pastilla Colonia de la vista de colonia
- v268: `GLY.relic` (gema facetada) y `GLC.relic` cian `#76d6f2`, para el icono del Archivo de artefactos en la cabecera

- v293: `GLY.culture` (templo) y `GLC.culture` lila `#b9a2ff`, para la cultura en la cabecera

- v274: `GLY.outpost` (bandera sobre una base) y `GLY.puppet` (marioneta), ambos con `GLC` verde `#5be3b0`
- v298: `GLY.native` (tipi) y `GLC.native` morado `#b57bff`

## ui-art.js
- `icon(p,c)`
- `INV` (Set de ids de investigación con imagen cargada) · `INVN` (contador de pruebas terminadas; al llegar a todas y con `S`, hace `render`) · `tic(k)` · icono de investigación: imagen `img/research/<k>.webp` si está en `INV`, si no el SVG de `TI`; lo usa la vista Laboratorio (`view`)
- `BLD` (objeto `id → nº de variantes` de las tiras `img/buildings/<id>.webp` cargadas) · `BLDN` (pruebas terminadas; con todas y con `S`, hace `render`) · `bic(k,L,dm)` usa la tira si `k in BLD` (variante 1-4 / 5-7 / 8+, acotada a las que haya), si no el SVG de `BI`
- `NAV` · `NAVN` · `sic(t)` · igual que `tic` para las naves: imagen `img/ships/<t>.webp` si está en `NAV`, si no el SVG de `SI`; lo usa la vista Astillero (`view`)
- `bic(k,L,dm)`
- `BI`
- `TI` · SVG de respaldo de cada tecnología, incluidas las tres de acceso `w`, `o`, `z` (v157) hasta que existan sus imágenes en `img/research/`
- `SI`
- `gid`
- `planet(id,sz,unk)` · → rng
- `orb(id)`
- `prg(img,end,seg)` · progreso en la imagen de lo que está en curso (estándar, ver CONVENTIONS): envuelve la imagen con una capa oscura que se abre en sentido horario desde las 12 según el % hecho y con el % en el centro; `end` en ms, `seg` duración total en segundos (`tB`/`tT`/`tS`); lo usa `view` en el edificio en obra (Colonia), la tecnología en curso (Laboratorio; en la colonia que la investiga, aunque no sea la seleccionada) la nave en construcción (Astillero), el nodo en curso del árbol (`trNd`), los edificios con obra o reparación de la ciudad (`ciTile`) y el edificio dañado que se repara (Colonia; en curso se pinta sin el gris de dañado, con `bic(k,L,false)`, para que el barrido lo «recupere») · `prgUpd()` · pone `--p` y el texto de todos los `.pg` con `Date.now()` (acotado 0-100 %); la llama `tick` cada segundo

- v258: `TI.j` (cadena de montaje: tres cajas sobre una cinta) hasta que exista `img/research/j.webp`
- v263: `BI` gana n, e, b, i, j (SVG de respaldo; también hacen que `BLD` y `CIT` prueben `img/buildings/<id>.webp` e `img/city/<id>.webp` de los edificios lunares)
- v298: `SI.m` (SVG de respaldo del Misionero hasta que exista `img/ships/m.webp`)

## ui-core.js
- v310: `goReq(kind,k)` · P(SP),V,CMA,LBA,TRB,TRS · lleva al edificio (`b`: Colonia, acordeón Planeta/Luna) o la tecnología (`t`: Laboratorio con su bloque abierto; con el árbol abierto, `trBl`/`trRef`) de un aviso amarillo y llama a `hlCard(e)` (centra y resalta 1,6 s con la clase `.hl`); avisa con `toast` si falta Laboratorio · → tgOf,tabAct,trBl,trRef,trClose
- `tabVis(k)` · S.tech · solo condiciona m (Propulsión), r (saqueos), x (comercio) y q (laboratorio), que ahora son sub-pestañas; el resto, siempre visible
- `tabAct(k,p)` · S.cs · p.b · i: la colonia tiene Laboratorio; f: tiene Astillero; p: alguna colonia tiene Astillero
- `warn(p)` · p.rb,p.dm
- `chips(c)` · → fmt
- `chipsS(c)` · → fmt
- `card()` · → fmtT · 13.º parámetro opcional `inf` (onclick de la ⓘ; si viene, abre el modal de info en vez de desplegar la descripción; lo pasan `view` con `infoB`/`infoT`/`infoS`) y 14.º `nb` (si es verdadero, no pinta el botón principal; `extra` sigue saliendo; lo usa `view` en los edificios) y 15.º `rv` (si es verdadero y no hay coste ni tiempo, reserva una fila de chips vacía de 23 px para que la ficha no encoja a nivel máximo; lo pasa `view` en edificios y en investigaciones, v181)
- `showAway(ms,t0,ev,hn)` · S.rf · aviso al volver tras más de 15 min: recursos ganados, «Novedades» (textos de `LOG`, hasta 20), «Sucesos» (`hn` = entradas de `S.hist` nuevas desde la carga, sin repetir `ev`, últimas 10, con `HLBL`) y «Sigue en marcha» (`stripL`, las 6 que acaban antes, tiempo fijo al abrir) · → fmt,fmtT,tot,closeM,stripL,HLBL,U,gly
- `toast(t,pid,v)` · localStorage setItem:je_sp · → render · v348: `#toast` sale arriba (`top`, bajo `--sat`) con z 25, sobre `#md`, `#mpo`, `#cio` y `#tro` (style.css)
- `QTY` (modal de cantidad abierta; no se guarda)
- `qtyOpen(c)` · modal de cantidad común sobre `#md` (raids, dismantle, convoy, supply, expedition): `c.t` título · `c.i` contexto · `c.pre`/`c.post` HTML · `c.rows` filas con el nombre (`h`) y N a la derecha y, debajo, −, range y + en una sola línea (v190); con `mt:1` en la fila, N va seguida de « / máximo» (`mx()`), solo en las filas de naves (v191: suministros; v192: también explorar y colonizar) `{mn,mx(),get(),set(v),st,fm(n),h,x}` · `c.gt`/`c.go` texto y onclick de la acción (`c.gid`, `c.gm`, `c.sc`) · `c.u()` refresca líneas propias · el estado vive en el módulo que abre, nunca en S · → qtyUpd
- `qtyUpd()` · repinta números y ranges y llama a `c.u()` · `qtyStep(i,d)` · `qtySl(i,v)` · → qtyUpd
- `QO`
- `qBlock(h,nm,end,inner)` · cabecera plegable de una cola, siempre en una línea (v170): `h` título, `nm` nombre de lo que está en curso (o «vacía»; se recorta con «…» si no cabe), `end` ms de fin (0 = sin tiempo; el tiempo y el ▾ no se recortan) e `inner` lo que se despliega; clases `.qh`/`.qs`/`.qn` de style.css · con `inner` vacío (cola vacía, v178) la cabecera no se despliega (sin ▾, sin clic, sin `#qb`) y pone `QO=false`, así que una cola que se vacía se pliega sola; `view` ya no pinta `qe` (la tarjeta «Nada en…» con el Cancelar gris), que queda definida sin uso · `card` pinta su botón principal con la clase `nw` (una línea con «…»; también `dbEx` y «Encolar otro» de Astillero)
- `qToggle()`
- `bqList(p)` · p.bq · «En cola: Reparar X» para las entradas `rep` · → cancelQ
- `sqList(p)` · p.sqq · → cancelSQ
- `rqList(p)` · p.rqq · tarjetas «En cola: tecnología → nivel N» con «Quitar de la cola» · → cancelRQ
- `rpAcc(p)` · p.q · botón «Acelerar» (media fila, v205) de la reparación en curso: paga otra vez `repC` y deja la mitad del tiempo restante (`data-cost`; si `acc`, gris con `data-off` y `toast` con el motivo al tocarlo); lo pinta `view` junto a «Cancelar» en la ficha del edificio dañado · → repC,accel
- `rfCard()` · S.rf · los puntos de rebelión del texto salen de `LVP.rg` · sin uso desde v207 (`view` ya no la pinta: lo hace la modal de `evcard`; antes salía tras la cola de cada pestaña, v185) · → refugee
- `qe(t)`
- `qc(t,e,f)` · S.acc · → cancelB,cancelR,cancelS,useAcc
- `stripL()` · S.mis,S.cs · lista `[texto,fin]` de misiones, obras (con «Reparando» si `rep`), investigaciones y naves en curso; la usan `strip` y `showAway` · `strip()` · pinta `stripL()` · p.q,p.rq,p.sq
- `goTo(pid,v)` · localStorage setItem:je_sp
- `tabGo(v)` · entrada desde el menú de secciones: pone `SUBP` (primera visible: c (Lugares, si `tabVis('m')` o `tabVis('r')`) o m) o `SUBE='s'` y llama a `go`; las redirecciones usan `go` directamente (respetan su sub-pestaña) · → tabVis,go
- `go(v)` · localStorage setItem:je_v · traduce ids antiguos con `TABMAP` (fija `SUBP`/`SUBE`) · → render
- `subTabs(g,l,c)` · fila de sub-pestañas (`g` p/e, lista `[id,texto]`, actual `c`) · `subGo(g,k)` · cambia `SUBP`/`SUBE` y repinta · → render
- `selPlanet(id)` · localStorage setItem:je_sp · → render

- v245: `stripL()` pone «Trasladando a X» a los traslados (`t`)
- v249: `stripL` sin «Suministros a»

- v258: `stripL` y `sqList` añaden « ×N» a las naves en obra o en cola con lote
## evcard.js
- `EVT` · 11 tipos de evento `{g icono GLY, t título, l texto de ambientación (a aprobar)}`: storm, met, find, tech, vis, rf, reb, cx, pir, ano, rui, más exp, col, rai y sup (v208, solo miniaturas del historial: nunca abren modal, sin texto `l`) · `EVK` (último tipo que pasó por `evRet`; lo pone `evRet` y lo lee `done` de engine; no se guarda) · `evIm(k)` · miniatura de 52 px (`.qi`) del tipo `k`: `img/events/<k>.webp` si está en `EVI`, si no su icono `GLY`; la usa `histView` · `EVQ` (cola, máx. 8) · `EVI` (Set de tipos con imagen `img/events/<tipo>.webp` cargada; se prueba al arrancar); nada se guarda
- `evShow(k,pid,x)` · con `LOG` activo solo anota `x`; si no, encola (salvo `rf`) y llama a `evNext` · `evRet(k,pid,x)` · igual, anota `EVK=k` y devuelve `x` (lo usa `exEvt`)
- `evNext()` · S.rf · cada segundo (`setInterval` propio): si hay una modal de evento, repinta la cuenta atrás de los refugiados o la cierra si caducaron; si hay otra modal, espera; si no, abre los refugiados pendientes (`S.rf`, con su texto de coste y efecto) o el siguiente de `EVQ` · → evOpen,closeM,P,fmtT
- `evOpen(k,pid,x)` · modal sobre `#md` (`#evc`, `data-k`): imagen o icono, título, planeta, ambientación y texto; «Entendido» (`evOk`) o, en refugiados, Aceptar / Rechazar (`evRf`) y la clase `evx` que oculta la ✕ · `evOk()` · cierra y pasa al siguiente · `evRf(a)` · cierra y llama a `refugee(a)`
- v210: `EVT` añade `inv` (modal de lanzamiento, con texto de ambientación nuevo, a aprobar) e `ivp` (solo miniatura del historial)
- v215: `EVT` añade `res` y `aba` (restos de batalla y puesto abandonado, textos a aprobar; sus imágenes `img/events/res.webp` y `aba.webp` son nuevas) · `evInn(k)` devuelve solo el interior de la imagen del tipo (imagen o icono `GLY`, sin el `.qi` de `evIm`), para envolverlo con `prg` (la usa `poCard`)
- v219: `EVT` añade `ivw` (modal de victoria de la incursión, «Incursión aplastada», texto de ambientación nuevo, a aprobar; su imagen `img/events/ivw.webp` es nueva); el subtipo `ivw` lo admite `hk()` de history.js
- v302: `card` admite un 16.º parámetro `xc` (HTML de chips extra tras los materiales)

## fog.js
- `FGON` (1; 0 apaga la niebla) · `FGG` (zonas; caché por `MPM` y nº de planetas) · `FGV` (zonas desveladas; caché por contenido de `S.fg`, `S.known`, `S.rk` y colonias); no se guardan
- `fgGeo()` · S.u,S.ru · `{z,of}`: `z[i]` = `{id:1000+i,name,po (polígono),c (centro),dist (anillos del borde de la zona más cercano al Hogar; 0 la central)}` y `of[id planeta]` = zona del planeta (semilla más cercana a su posición); semillas: la 0 en el Hogar y `round(MPM×1,5)−1` en espiral con azar fijo (`rng(4242)`); cada zona es la celda de Voronoi de su semilla recortada al círculo del mapa · → mpPos,MPM,MPR,rng
- `fgRv()` · S.fg,S.known,S.rk,S.cs · conjunto de zonas desveladas (índices): las de `S.fg` y las que contienen una colonia o un planeta o puesto explorado · → fgGeo
- `fgVis(id)` · ¿se ve el planeta o puesto `id`? Sí si su zona está desvelada o hay una misión hacia él · `fgZ(id)` · la zona `id` como «planeta» `{id,name,dist,rich:[0,0,0],zn:1}` (lo usa `U`) · `fgIs(id)` · ¿zona desvelada? · `fgC(id)` · centro de la zona
- v304: `fgAdjWhy(id)` · S.fg,S.known,S.rk,S.cs · motivo por el que no se puede explorar la zona `id` (1000-1999): '' si está desvelada, `FGON`=0 o es contigua (`dmAdj`, dominion.js) a una desvelada (`fgRv`); si no, «Requiere una zona contigua a una explorada»; la usan `mpPanel`, `exOpen` y `send`
- `fgN(rv)` · planetas (rv=0) o puestos rivales (rv=1) ocultos · `fgZN()` · zonas con niebla · `fgNote(rv,sep)` · frase «Sin descubrir: N …» para las listas ('' si no hay) · `fgAu(id)` · S.tech,S.u,S.ru · ids de los planetas y puestos de la zona `id` con `exDf` ≤ `exAu()` (solo calcula) · `fgTx(id)` · texto del resultado de explorar una zona («Zona 3 explorada: aparecen 2 planetas y 1 puesto rival» o «está vacía»)

## zones.js
- v314: `ztBd` sin texto
- (al cargarse) añade a `GLY` los iconos `ztast` (cinturón de asteroides), `ztgas` (nube de gas) y `ztneb` (nebulosa) y prueba `img/zones/<rasgo>.webp` (`ZTI`, rasgos con imagen cargada; si falta, se usa el icono) · `ZTC` (caché del rasgo de cada zona); ninguno se guarda
- `ZT` · rasgos `{n nombre, c color, e() efecto con las cifras de LVP, l texto de ambientación (a aprobar)}` con claves `ast`, `gas`, `neb`
- `ztR(i)` · rasgo de la zona de índice `i` (null si no tiene; la central, la 0, nunca; con `FGON=0` tampoco): `rng(9100+i)`, probabilidad `LVP.zr[0]` y reparto por `LVP.zr[1]`/`zr[2]`; una semilla por zona, sin estado: nada en `S` · `ztZ(zid)` · rasgo de la zona con id 1000+i · `ztP(id)` · rasgo de la zona de un planeta o puesto (esté desvelada o no; lo usan las reglas) · `ztS(id)` · lo mismo, pero solo si la zona está desvelada (lo que se muestra) · → fgGeo,fgRv
- `ztB(id,i)` · multiplicador de producción de la colonia `id` para el recurso `i` (0 metal con cinturón de asteroides, 2 gas con nube de gas; 1 en el resto): lo usa `prod` de rules · `ztD(id)` · distancia extra de la nebulosa para `need` de rules (`LVP.zt[2]`, 0 si no es nebulosa)
- `ztIm(k,s)` · imagen del rasgo o, si falta, su icono, en un recuadro de `s` px · `ztTg(id)` · etiqueta tocable « · icono Nombre» (abre `ztInfo`) si la zona del planeta o puesto está desvelada y tiene rasgo, si no ''; la usan `mapView`, `raidView` y `mpPanel` · `ztLn(id)` · línea compacta de Colonia «icono + nombre del rasgo + ⓘ» (v183; el efecto sale al tocarla, en `ztInfo`) si la zona de la colonia tiene rasgo, si no '' (la pinta `view`)
- `ztBd(z,i)` · insignia SVG tocable (`data-pid` = id de la zona, `data-t` para que `mpApply` la escale) en el centro de una zona desvelada con rasgo: círculo con el icono y el nombre; la pinta `mpSvg` · `ztPn(zid)` · panel inferior del mapa de esa zona: nombre, efecto y botón «Ver rasgo»; lo devuelve `mpPanel`
- `ztInfo(k)` · tarjeta del rasgo sobre `infoOpen` de info.js: imagen o icono, nombre, texto, «Efecto» y «Zonas descubiertas con este rasgo» (nombres de las zonas desveladas con él) · → fgGeo,fgRv,infoOpen,infoBx,ztIm
- v294: `ztBd(z,i)` devuelve '' si la zona tiene puesto de avanzada (`dmHas`; lo pinta la insignia partida de `dmBd`)
## invasion.js
- v314: `ivBd` sin texto
- `ivOn()` · S.iv · ¿hay incursión activa? · `ivHas(id)` · ¿existe el punto de incursión con ese id (2000 + zona)? · `ivNm(z)` nombre de la zona `z` (`fgZ(1000+z)`) · `ivU(id)` · punto de incursión como «planeta» para `U` (`{…fgZ, id, name:'Incursión · Zona N', zn:0, iv:1}`)
- `ivB(id,i)` · S.iv · multiplicador de producción de la colonia `id`: `1 − LVP.iv[4]` si su zona (`fgGeo().of[id]`) tiene un punto activo, 1 si no; lo usa `prod` de rules · `ivIc(p)` icono `alien` si `ivB(p.id,0)<1` (lo usa `statsBody`) · `ivTop()` icono con el nº de puntos en la cabecera, tocable (`histOpen`; lo pinta `render`)
- `ivRun(now,dt)` · S.iv,S.ev,S.hist · la llama `advance`: cada `LVP.iv[0]` s, con probabilidad `LVP.iv[1]`, si no hay incursión, `FGON` y al menos `LVP.iv[3][0]` zonas descubiertas aparte de la central (`fgRv`); no si `dt>120`; elige `n` zonas distintas (zonas ÷ `LVP.iv[2]`, entre `LVP.iv[3]`), las pone en `S.iv.pts`, anota `histAdd('i',…,'inv')`, abre `evShow('inv',…)` y pone `dirty` · → fgRv,histAdd,evShow
- `ivDone(m)` · S.iv,S.fleet,S.ev,S.hist · llegada de una misión `k:'r'` a un punto: si ya no existe, la flota vuelve; con éxito (`rdPct`) la flota vuelve, quita el punto y, si era el último, termina la incursión (`S.iv.ne` = llegada + `LVP.iv[0]` s); si falla, pérdidas como en un saqueo (`rdLost`) y el punto sigue; anota `histAdd('i',…,'ivp' o 'inv')` y `toast`; sin botín ni contraataque · → mFl,rdTy,rdPct,rdLost,histAdd,toast,U
- `ivSt()` · tarjeta de la sección especial de Eventos con los puntos que quedan (la pone `histView`) · `ivBd(z,i,d)` · resalte rojo de la zona `i` (trazado `d`) e insignia tocable `data-pid` = 2000 + zona, desplazada si la zona tiene rasgo (`ztZ`) (la pinta `mpSvg`) · `ivPn(u)` · panel del mapa del punto tocado: Defensa (`rdDef`), penalización, botón «Atacar» (`openRaid`) o la misión en curso con `rcEx`; motivos: sin misiones libres, Propulsión (`need`), sin corsarios
- v214: `ivRun(now,dt,f)` · con `f` lanza la incursión sin mirar `S.iv.ne`, la probabilidad ni `dt` (lo usa `gmEv` de godmode.js; devuelve false si ya hay una, `FGON` apagado o faltan zonas descubiertas) y no toca `S.iv.ne`; sin `f`, igual que antes
- v222: `ivArr(m)` · S.iv,S.mis,S.ev,S.hist · la llama `advance` al llegar la flota a un punto de incursión: pone `m.rs` ({m:0,c:0,g:0}); éxito (`rdPct`): quita el punto de `S.iv.pts` y, si era el último, `S.iv.ne` = `m.end` + `LVP.iv[0]` s y `ivEnd`; fallo: pérdidas en `m.f`/`m.n` y el punto sigue · `ivDone(m)` con `m.rs` solo devuelve la flota
- v219: `ivEnd(x,pid)` · S.ev,S.hist · fin de la incursión: anota `histAdd('i',pid,x,0,'ivw')` y abre la modal de victoria con `evShow('ivw',pid,x)`; la llaman `ivDone` (en lugar del `toast`, solo al caer el último punto) y `gmEv` (modo dios) · → histAdd,evShow
- v238: `ivDone` devuelve la flota y las supervivientes a `mOr(m).fl`; el estado de la casilla de atacar usa `selFl()`

## map.js
- v314: `mpGo(id)` abre el mapa centrado en `id` con su panel (muestra las colonias si estaban ocultas) · `mpPnX()` `mpPanel` con una ✕ encima (la usan `mpOpen` y `mpRef`) · `mpX()` cierra la tarjeta · borde de zona dominada: verde azulado desde control 6, si no `ctCl`
- `MPR` (34, unidades por anillo) · `MPGS` (escala actual de los elementos que crecen con el zoom; la fija `mpApply` y la usa `mpSh`) · `MPH` (medio lado del viewBox, 300 como mínimo; crece con el planeta más lejano) · `MPM` (distancia máxima de todos los planetas, mínimo 8: nº de anillos) · `MPK` colores por tipo de misión · `MPV` (vista `{x,y,z}`, zoom 1-5) · `MPS` (planeta tocado) · `MPN` (nave en vuelo tocada: clave `to_end` de su misión; elegir una quita el planeta y al revés) · `MPF` (pastillas de filtro: 1 se dibuja, 0 oculto; `col` colonias, `pla` planetas no colonizados, `riv` puestos rivales, `x`/`c`/`r`/`s` tipos de misión) y `MPFL` (los dos grupos, `v` Lugares y `m` Misiones, cada uno con sus pastillas: clave, texto y color) · `MPFO` (grupo desplegado: `v`, `m` o null) · `MPT` (intervalo) · `MPC` (caché de posiciones) · `MPQ` (firma de lo pintado) · `MPG`/`MPP` (gesto y punteros activos) · `MPB` (caché del fondo, por semilla y `MPH`); ninguno se guarda
- `mpBg()` · S.u · fondo por código sin teselas (cacheado en `MPB`): 5 capas de estrellas como puntos propios (trazos redondos de longitud 0 en `<path>`; tamaño y brillo distintos, 2 capas de color; hasta ±3×`MPH`) y 7 nebulosas de 4 lóbulos con degradados radiales; la semilla sale de los planetas de `S.u` (cada partida, un fondo) · → rng · `mpBd(x,e)` insignia redonda con un emoji en la esquina de un planeta (🔗 red, 🛸 Arca) · `MPIC` icono SVG del botón de centrar
- `mpXY(id)` · posición de un planeta o, si es una zona, su centro (`fgC`) · `mpPos()` · S.u,S.ru · posición `[x,y]` de cada planeta: anillo = `dist`, ángulo desde `rng(id*104729+17)` y reparto para que no se pisen (Hogar en el centro); se recalcula solo si cambia el nº de planetas, y con él `MPM` y `MPH` · → rng
- `mpDur(m)` · S.tech · segundos de una misión (explorar/colonizar `⌈dist·20/(1+0,25·Propulsión)⌉` con `LVP.pv` (la misma fórmula, con `LVP.pv`, está también en `mpPanel`, `send`, `raid`, `openRaid`, `rcT`, `raidView` y `mapView`), ×2 en saqueos, `spT` en suministros, 0 en las de vuelta) · `mpBk(m,a,b,now)` · `[x,y,ángulo]` de una misión de vuelta `k:'b'`: del objetivo a casa; duración de la vuelta = `end − st`, distancia ya recorrida = ésta ÷ tiempo de ida con la Propulsión actual (acotada a 1); null si no tiene `st` · `mpDot(m,now)` · `[x,y,ángulo]` de una misión en vuelo (las `k:'b'` con `mpBk`) (origen `m.o` o el Hogar; en saqueos ida y vuelta; el ángulo en grados apunta al destino y se gira 180° en la vuelta de un saqueo) · `mpSh(e,d)` · coloca, gira y escala (con `MPGS`) el grupo de una nave a partir de `[x,y,ángulo]` y guarda los tres en `data-x`/`data-y`/`data-a` · → mpPos,mpDur
- `mpSvg()` · S.u,S.ru,S.known,S.rk,S.cs,S.mis,S.tech,S.fg · SVG: fondo (`mpBg`), zonas (con niebla: oscuras con trama, borde discontinuo y nombre «☁ Zona N · sin explorar», tocables; desveladas: más claras con borde), anillos 1 a `MPM`, solo los planetas visibles (`fgVis`), zona fuera de alcance oscurecida (alcance = `2+2·Propulsión`), líneas de misiones, planetas con el mismo dibujo `planet` de ui-art.js a 26 px (sin aros: una colonia lleva un puntito verde y un puesto rival un rombito ámbar en la esquina inferior derecha, y su nombre sale en verde, ámbar o gris azulado; sin explorar con su «?»; insignias 🔗 si `nj` y 🛸 si `arkBn`, con `mpBd`), selección, aro parpadeante si hay misión y naves de misiones (icono `GLY.shipm` con trazo oscuro, color de `MPK`, grupo con id `mpd<to>_<end>`, `data-d` y `data-mn`, con una zona táctil transparente de 16 unidades y un aro blanco si es la nave tocada; las de vuelta `k:'b'` también se dibujan si tienen `st`); planetas, nombres y rótulos llevan `data-t`/`data-x`/`data-y` y los escala `mpApply` · las pastillas saltan los planetas que oculta `mpPh` y las líneas, naves y anillos de las misiones que oculta `mpSm` · → mpBg,mpBd,mpPos,mpDot,mpPh,mpSm,planet,arkBn,P,need · las zonas desveladas con rasgo llevan además la insignia `ztBd` (zones.js), que se toca como un planeta (`data-pid` = id de la zona), y su etiqueta en la línea de distancia del panel `ztTg` · → ztBd
- `mpSm(m)` · ¿se dibuja la misión `m`? (la pastilla de su tipo; las de vuelta siguen a `w`) · `mpPh(id)` · S.mis · ¿está oculto el planeta o puesto `id` por una pastilla? (las zonas con niebla nunca) · `mpPills()` · HTML de `#mpf`: una fila con los botones de grupo (nombre y «encendidas/total», en amarillo con `semC(1,0,2)` si alguna está apagada) y, si hay un grupo abierto, debajo sus pastillas (botones `data-f` con un punto de color; apagada = discontinua, punto hueco), que saltan de línea si no caben · `mpGt(k)` · abre o cierra el grupo `k` (`MPFO`) y repinta `#mpf` · `mpFt(k)` · pone o quita la pastilla `k`, repinta `#mpf` y llama a `mpRef`; solo oculta el dibujo, nada de S · → semC,mpRef
- `mpMis(k)` · S.mis · misión de cualquier tipo (también las de vuelta) con la clave `to_end` · `mpShip(m)` · panel de la nave tocada (`MPN`): tipo de misión, objetivo (`rcNm`; en suministros origen → destino), unidades (`mTx` en saqueos), tiempo restante (`data-end`, lo cuenta `mpLive`) y `rcEx` (no en suministros ni en las de vuelta, que dicen «Volviendo de X · Llega a casa en …») · → U,gly,rcNm,mTx,rcEx,fmtT
- `mpPanel()` · S.fleet,S.mis,S.cs,S.tech,S.known,S.rk · tarjeta del planeta o zona tocados ('' si no hay; zona con niebla: «Explorar zona (tiempo)» con `exOpen` y cancelar si hay misión) con los mismos botones y motivos que `mapView` (planetas: Ir a la colonia —cierra el mapa—, Explorar, Colonizar, cancelar) y `raidView` (puestos: Explorar, Saquear, Diplomacia, cancelar), más dificultad (`exDf`); la lógica de botones está duplicada de esas dos vistas · → U,P,need,wrP,cxPct,cxN,rdDef,rdN,exDf,rcEx,dpEx,planet,semC,fmtT · una zona desvelada con rasgo muestra `ztPn` (zones.js) en vez del panel de niebla; las desveladas sin rasgo no se seleccionan · → ztPn,ztTg
- `mpOpen()` · crea `#mpo` (capa a pantalla completa: mapa, arriba a la izquierda `.mph` con la línea de alcance/misiones/colonias `mpIn` y los botones de grupo `#mpf` (`mpPills`), ✕, botones ＋ － (solo con ratón: en táctiles se omiten, `matchMedia('(pointer:coarse)')`) y 🎯, y panel inferior `#mpan`) y arranca `mpLive` · `mpClose()` · quita `#mpo` · `mpRef()` · repinta mapa, panel y línea sin tocar el zoom (quita `MPN` si su misión ya no está o está oculta, y `MPS` si una pastilla lo oculta o si es una zona desvelada sin rasgo, `ztZ`) · `mpSg()` · firma de misiones, flota y planetas · → mpSvg,mpPanel,mpApply
- `mpLive()` · cada segundo mueve y orienta las naves de las misiones en vuelo (`mpSh`), pone los tiempos de `[data-end]` del panel y repinta (`mpRef`) si cambia la firma, sin modal encima ni gesto en curso; se para solo cuando `#mpo` ya no está (como `statsLive`) · `mpSel(id)` · tocar otra vez el mismo planeta, o el vacío, quita la selección (también la de la nave) · `mpSelN(k)` · selecciona o quita la nave de la misión `k` y quita el planeta · `mpApply()` · pone el viewBox según el tamaño de la capa y guarda la escala en `MPGS` y hace que los planetas, nombres, insignias y naves crezcan con el zoom (7 px de radio en pantalla con zoom ×1, 15 px con ×5) · `mpCl()` `mpZ(f)` `mpCen()` · zoom, límites y centrar (en el planeta tocado, o vista completa) · `mpDn` `mpMv` `mpUp` `mpWh` `mpD` · punteros: un dedo arrastra, dos dedos hacen zoom, un toque sin mover selecciona el planeta o la nave (`data-mn`) de debajo
- v210: `mpXY(id)` usa `fgC(id−1000)` para ids ≥ 2000 · `mpSvg` añade `ivBd(z,i,d)` tras `ztBd` en las zonas desveladas · `mpPanel` devuelve `ivPn(u)` si `u.iv` · `mpRef` no quita `MPS` ≥ 2000 mientras el punto exista · `mpSg` incluye `S.iv.pts` · `mpIn` añade « · Incursión N» · `mpShip` dice «Atacando» en misiones a puntos (`m.to` ≥ 2000)
- v220: `MPF.poi` y su pastilla «Interés» en `MPFL` (grupo Lugares) · `mpPh(id)` oculta los ids ≥ 3000 con esa pastilla · `mpSvg` dibuja cada punto de `S.po` con `poBd(poU(id),MPS===id)` (poi.js) tras los planetas y antes de las naves, solo si `MPF.poi` · `mpPanel` devuelve `poPn(u)` si `u.po` · `mpIn` añade « · Lugares de interés N» · `mpSg` incluye los ids de `S.po` y si son piratas · `mpRef` limita el filtro de `ivHas` a 2000-2999 y quita `MPS` ≥ 3000 si `poHas` es falso
- v226: `MPF.zt` y una pastilla «Rasgos 1/1» (`mpFt('zt')`) junto a los botones de grupo de `mpPills`, sin desplegable: con `MPF.zt` a 0 `mpSvg` no pinta `ztBd` (las insignias de rasgo de zona; `ivBd` no cambia) y `mpPh` oculta la selección de una zona desvelada, así que `mpRef` cierra su panel `ztPn`; solo dibujo, no se guarda
- v234: `mpSvg` pinta los planetas y puestos sin explorar (`!vis`) con un disco propio (r 13, relleno `#2a3b5e`, borde `#8fa3c8`), un «?» de 18 en negrita y un aro discontinuo de r 17, en vez de `planet(id,26,unk)`; los explorados, igual
- v223: `mpCl()` · el límite del centro de la vista pasa de `MPH − mitad de la vista` (`bx`/`by`) a crecer con el zoom hasta ±`MPH` (`bx+(MPH−bx)·f`, `f` = mín(1, zoom−1)), para poder centrar lo que está en el borde
- v224: `mpPanel` devuelve `rbCard(u,1)` (puesto rival) o `cbCard(u,1)` (planeta) en lugar de sus botones propios (texto de dificultad, «Colonizado», Explorar/Colonizar/Saquear, `dpEx`, `rcEx`); las ramas de nave, zona, incursión y punto de interés no cambian · `cbTap('g',id)` (colbar.js) cierra el mapa con `mpClose` si está abierto antes de ir a la colonia
- v221: `mpSvg` ya no pinta `ztBd`/`ivBd` dentro del bucle de zonas: las acumula en `zb` y las añade tras las zonas y las líneas de misiones, antes de las etiquetas de niebla y los planetas, para que una zona vecina con niebla no las recorte
- v215: `mpXY(id)` resuelve los ids ≥ 3000 con `poXY` (poi.js): se dibuja la nave de una misión a un punto de interés; los puntos aún no se dibujan en el mapa
- v242: `mpSvg` dibuja también los anillos de distancia y sus números centrados en la colonia seleccionada (`cx`,`cy`), hasta `MPM` + los anillos entre ella y el Hogar
- v241: `mpDur(m)` y `mpBk` usan `travT`/`spT` con el origen `mOr(m).id`; `mpSvg` centra el círculo de alcance y el oscurecido en la colonia seleccionada (`ps[SP]`) y `far` usa `need(u,SP)`; `mpPanel` (zona con niebla) usa `need(u,SP)`, `travT(u.id,SP)` y `selFl().e` (antes `S.fleet.e`, a cero); `mpSg` usa `SP`, `selFl().e`, `selFl().c` y `rdN(selFl())` (antes `S.fleet`)
- v240: `mpBk(m,a,b,now)` usa `spT(m.to)` como tiempo de ida para `m.w==='s'` (antes la fórmula de explorar, sin el factor de suministros) · `mpShip` usa `rcSp(m)` en la vuelta de suministros (sin «1 nave» fantasma con `n`=0)

- v245: `MPK.t` y `MPF.t` («Traslados» en el grupo Misiones de `MPFL`); `mpShip` dice «Trasladando · Origen → Destino», usa `xfTx(m)` y lleva `rcEx` (cancelable; la vuelta `b` no); `mpSg` incluye `xfN(selFl())`, así que la casilla de enviar flota del panel se repinta al cambiar la flota
- v249: sin `MPK.s`, sin pastilla «Suministros» en Misiones (`MPF.s`) y sin ramas `s` en `mpDur`, `mpBk` y `mpShip`

- v272: `mpCirc(x,y,r)` trazo de un círculo · `mpRange(g,rv,cx,cy,rg)` · LVP.zt,ztR · dibuja el alcance de la colonia actual (la llama `mpSvg` en lugar del círculo fijo): tinte rojo fuera de `rg`, línea verde sólida y, en cada nebulosa desvelada (`ztR`=`neb`), un círculo de `rg − LVP.zt[2]×MPR` recortado a su zona (`clipPath` `mpco`/`mpcn<i>`); solo dibujo · `mpLp()` · S.cs · pulsación larga (`setTimeout` `MPL`, 500 ms, armado en `mpDn`, anulado en `mpMv`/`mpUp`/`mpClose`) sobre una colonia propia: `selPlanet` y marca `MPG.lp`; `mpUp` repinta con `mpRef` al soltar y no abre el panel · `mpSvg` marca la colonia actual (aro verde con halo, nombre en negrita) y el SVG lleva `oncontextmenu` y sin selección · `mpIn` empieza por «Desde <colonia>»
- v260: `mpSvg` (círculo de alcance) y `mpIn` («Alcance N») suman `lmB(SP)`; `pgView` (places.js) también en «Alcance actual»
- v288: `mpSvg`: el borde verde de una zona dominada pasa a `semC(control,7,4)` si `ctZ(i)` < 7; `mpSg` incluye `S.ct`
- v282: `mpSvg`: las zonas dominadas ya no pintan su polígono en verde; acumula en `gb` los trazos de `dmBr` (borde verde grueso solo en la frontera del imperio; no en la zona seleccionada, que lleva su contorno blanco) y los añade con `s+=gb+zb` tras anillos, alcance y líneas de misiones
- v274: `mpPh(id)` oculta los ids ≥ 4000 si ya no existe el puesto (`dmHas`) y la selección de una zona desvelada solo se oculta con «Rasgos» apagado si tiene rasgo · `mpXY(id)` resuelve 4000 + zona con el centro de la zona · `mpSvg` calcula `dmZ()`: el borde de las zonas dominadas es verde y grueso, las zonas construibles (`dmCand`) son tocables (`data-pid` = id de zona) y añade `dmBd` tras `ivBd` · `mpPanel` devuelve `dmPn` para ids 4000+ y, en una zona desvelada, el panel de rasgo (si lo hay) más `dmZp` · `mpRef` no suelta una zona construible ni los ids 4000+ · `mpSg` incluye `S.sm` y `S.av` · `mpShip` dice «Construyendo puesto» en las misiones `av`

- v290/v292: `mpSvg` pinta `ctBd`; las zonas con títeres no se tocan
- v296: `mpSvg` pinta la marca (`mkSh`) y el nombre de cada planeta con los colores de `MKC` (raidbar.js): colonia verde con bolito, puesto rival ámbar con rombo, títere azul acero con bolito, colonizable blanco sin marca; sin la insignia de marioneta
- v294: `mpSvg` llama a `dmBd(z,i,MPF.zt)` y `ztBd` no pinta si hay puesto; `mpPanel` devuelve `dmZt` en una zona con rasgo y puesto; `mpRef` pasa `MPS` de 1000+zona a 4000+zona (y al revés) al apagar o encender «Rasgos»
- v304: `mpPanel` (zona con niebla) añade `fgAdjWhy` como último motivo del botón «Explorar zona»
- v308: `mpSvg` solo pinta el rombo (`mkSh`) de un puesto rival si está explorado (`vis`)
- v317: `MPF`/`MPFL` con pastillas Pueblos (`nat`), Títeres (`pup`) e Incursión (`inv`) en Lugares y Civilizar (`nt`), Someter (`sm`) y Avanzada (`av`) en Misiones · `mpKy(m)` clave de pastilla de una misión (`sb`→`sm`, `av`→`av`, `nt`→`nt`; las vueltas siguen a `w`); `mpSm`, las líneas y las naves la usan y `MPK` gana `sm`, `av`, `nt` · `mpPh` separa rivales de títeres (`dmSm`), planetas de nativos e incursión (2000-2999) · `mpSvg` solo pinta `ivBd` con `MPF.inv`
- v329: `mpSvg` pinta, tras `gb+zb` y antes de las etiquetas de niebla, un rótulo con el nombre (`z.name`) de cada zona desvelada (`<g data-t>` escalado por `mpApply`, `y`=40 bajo el centro, `pointer-events:none`); solo dibujo, no depende de `MPF` y no entra en `mpSg`
- v327: `mpSg` añade a la firma `selFl().m` (misioneros en casa), `cuFly()`, `S.cu` ≥ `cuCo()` y las marcas `sb`/`av`/`nt`/`rs` de cada misión, para que `mpLive` repinte las casillas de Someter, Civilizar y Construir cuando cambia su motivo (dominion.js, solo en ejecución)
- v312: `mpWy(w)` · línea amarilla de alto fijo (2 líneas, `data-why`) con el motivo de un botón gris; la usan `mpPanel` (zona con niebla; el botón ya no lleva «· motivo»), `poPn`, `ivPn` y `dmZp`; solo dibujo
- v298: `mpSvg` pinta los nativos con `mkSh('nat')` y el nombre en `MKC.nat`; `mpShip` dice «Civilizando» (`m.nt`), «Asimilando» o «N misionero(s)»

- v312: `poPn` e `ivPn` dejan «Explorar»/«Atacar» sin motivo en el botón y lo ponen en `mpWy` (map.js)

## moon.js
- `MNI` (1 si `img/moon/moon.webp` está cargada; se prueba al arrancar; no se guarda) · `mnPc(x)` fracción → «45 %»
- `moonBd(p)` · p.mn · HTML del icono de la luna para la vista de colonia (círculo de 14 % del lienzo, arriba a la derecha de `#cit`, fuera del terreno; imagen o icono `moon`; `onclick="moonOpen()"`); '' si la colonia no tiene luna; lo añade `ciHtml` de city.js · `moonOpen()` · P(SP),LVP · tarjeta sobre `#md` (no abre si ya hay otra modal): foto, «Luna de X», ambientación y «Mejoras de la luna» (escombros `LVP.de[3]` frente a `de[0]`, defensa `de[4]`, mina lunar con `lmP`, viajes `LVP.lm[1]`), con «Cerrar» · → P,U,LVP,lmP,gly,closeM

- v263: `CIV` (0 Colonia, 1 Luna; solo de sesión; vuelve a 0 al abrir) y `MNB` (¿existe `img/moon/moonbg.webp`?) · `moonSet(v)` cambia la vista y repinta · `moonTabs(p)` pastillas Colonia (icono `sun`) y Luna, solo con luna · `moonBg(p)` luna de fondo (`moonbg.webp`, si falta `moon.webp`, si falta un dibujo) · `moonBd(p)` ahora es el botón ⓘ de la vista Luna (antes el icono de la luna en la ciudad, que se quita) · `cmAcc(k,t,ic,c,n,x,inner)` y `cmTog(k)` acordeón de la pestaña Colonia (Planeta / Luna) con estado `CMA` (no se guarda) · `moonOpen` dice `lmB(p.id)` anillos

- v331 (expedición lunar): `lxC(n)` coste {m,c,g} del paso `n` · `lxWhy(p)` motivo por el que no se puede iniciar el paso («Completa», «Expedición en curso», «Requiere un explorador en casa», «Faltan recursos»; '' si se puede) · `lxCard(p,b)` · p.lx,R(p) · tarjeta «Expedición lunar» (estilo `arkPart`): lista de pasos con ✓ amarilla, paso siguiente con chips de coste `data-k`/`data-n` (rojo con `lack` lo pone `tick`), duración, cuenta atrás `data-end` y botón «Iniciar paso N · motivo»; con `b` va sin `.card` · `lxCity(p)` resumen tocable en el centro de la vista Luna · `lxOpen()` modal sobre `#md` (`#lxb`; `lxLive` la repinta cada segundo solo si cambia `lxSg`, se para sola; `LXT`, `LXQ` de sesión) · `lxGo()` · p.lx,p.fl.e,R(p) · acción real: paga el paso, gasta 1 explorador, fija `p.lx.t` = ahora + duración, `toast` y `change()` conservando el scroll · `lxRun(now)` · S.cs · p.lx,p.fl.e · termina los pasos con `t` ≤ ahora: suma 1 a `p.lx.n`, `t` = 0, devuelve el explorador y avisa (la llama `advance`)
- v333 (señales lunares): `lpT()` ms hasta el próximo intento de aparición (`LVP.lp.pn`) · `lxIn(p,b)` contenido de la modal: `lxCard` con la cadena sin completar y `lpCard` con ella completa · `lpWhy(p)` motivo por el que no se puede explorar la señal («Exploración en curso», «Requiere un explorador en casa»; '' si se puede) · `lpCard(p,b)` · p.lp · tarjeta «Señal lunar: tipo» (texto, duración, «Desaparece en» con `data-end`, botón «Explorar · motivo» o «Explorando · cuenta atrás»; '' sin señal salvo con `b`, que pone un texto) · `lpBd(p)` insignia tocable de la señal en la vista Luna (abre `lxOpen`) · `lpGo()` · p.lp,p.fl.e · acción real: gasta 1 explorador y pone `p.lp.e` = ahora + `LVP.lp.ex`; sin recursos ni misión · `lpPay(p,q)` · R(p),S.af · paga `prod`×60×minutos×reparto sin pasar de `capN`, `afDrop()` si son restos de nave, `histAdd` y `toast` · `lpRun(now)` · S.cs · p.lp,p.fl.e · la llama `lxRun`: paga las exploraciones terminadas y devuelve el explorador, caduca las señales sin explorar (`LVP.lp.cd` h) y, cuando `now` ≥ `p.lp.n`, crea una al azar (solo con luna y cadena completa; como mucho una por luna); `lxSg` incluye `p.lp`
## city.js
- `CI1` (anillo interior: a s l u d h) · `CI2` (anillo exterior: m c g o k p v w t r) · `CIT` (objeto `id → nº de variantes` de las tiras `img/city/<id>.webp` cargadas) · `CITN` (pruebas terminadas; con todas y con la ciudad abierta, repinta) · `CIL` (intervalo) · `CIQ` (firma de lo pintado); ninguno se guarda · se prueban al arrancar las 17 claves de `BI`
- `ciPos` · huecos `[x,y]` en un lienzo de 400×400 centrado en 0 (z en medio, anillo interior de 6 a 84 y exterior de 10 a 146)
- `ciBic(k,L,dm)` · tira `img/city/<k>.webp` si está en `CIT` (variante 1-4 / 5-7 / 8+); si no, `bic` · → bic
- `ciSvg(p)` · p.b,p.dm · terreno (tono según el id del planeta), anillo de murallas (grosor 3 + 1,1 × nivel; discontinuo y apagado a nivel 0; amarillo si están dañadas) y una torrecilla por nivel de torretas; solo adorno (no se tocan; Murallas y Torretas se tocan en su tarjeta)
- `ciTile(p,k)` · p.b,p.dm,p.q (`q.rep` = reparación) · edificio en su hueco: mismo tamaño siempre, apagado a nivel 0, nivel, ⚠️ solo si está dañado y sin reparar; con obra o reparación en curso envuelve la imagen con `prg` y no lleva icono de obra ni de reparación (a color aunque sea nivel 0; la reparación, sin el gris de dañado); tocarlo abre `infoB` · → ciBic,infoB,prg,tB,repT
- `ciHtml(p)` · HTML de la capa (el Portal al Arca solo en colonias con el Arca completa) · → ciSvg,ciTile,arkDone,U
- v261: `ciHtml` añade `moonBd(p)` (moon.js) dentro de `#cit`, tras los edificios; `ciSg` incluye `p.mn`, `p.mr` y `MNI`
- `ciSg(p)` firma de lo pintado (incluye el fin de la obra y de la reparación, por si se aceleran) · `ciRef()` repinta la capa con la colonia `P(SP)` y llama a `prgUpd` · `ciOpen()` crea `#cio` y arranca `ciLive` · `ciClose()` · `ciLive()` · cada segundo repinta solo si cambia la firma (otra colonia, niveles, daños, obras, Arca); se para solo al cerrar · → P,ciSg,ciRef

- v263: `ciPos` + `ciLp` (5 huecos de los edificios lunares, anillo de radio 100 desde −90° cada 72°) · `ciTile` usa `ciPos[k]||ciLp[k]` · `ciHtml` con `CIV`: la vista Luna pinta `moonBg` y `LUK`; `ciSg` incluye `MNB` y la vista · `ciOpen` pone `CIV=0`

- v331: `ciHtml` con luna y vista Luna y la cadena sin completar (`!lxDone(p)`) no pinta los edificios lunares sino `lxCity(p)`; `ciSg` incluye `p.lx`
- v333: `ciHtml` pinta `lpBd(p)` en la vista Luna con la cadena completa y una señal activa; `ciSg` incluye `p.lp`
## tree.js
- `TRN` (posición `[columna, fila]` de cada nodo, a mano, con medias columnas y filas; la raíz de cada bloque va con la clave de su acceso `w`, `o`, `z`; una tecnología nueva se coloca aquí además de en `T` y `TGR`, y si falta sale en una fila extra) · `TRX`/`TRY`/`TRD`/`TRG`/`TRO` (separación de columnas y de filas, diámetro del nodo, margen y distancia del centro a la que acaba cada línea) · `TRB` (índice del bloque que se ve, 0 Militar; no se guarda) y `trCols()` (las tecnologías de `TGR[TRB].t` si su acceso está investigado; si no, solo el acceso) · `trBl(i)` cambia de bloque (pastillas de arriba), quita el nodo tocado, ajusta el zoom con `trFit` y vuelve al inicio del lienzo · `TRK` (color de cada recurso) · `TRS` (tecnología tocada, la del panel; no se guarda) · `TRL` (intervalo) · `TRQ` (firma de lo pintado) · `TRZ` (zoom actual, continuo de 0,3 a 1,6) · `TRW`/`TRH` (tamaño del lienzo sin zoom) · `TRP` (punteros activos) · `TRM` (cuánto se ha movido el gesto; si pasa de 8, se descarta el clic) · `TRCSS` (estilos de la capa: nodos redondos, etiquetas, aro, panel inferior); ninguno se guarda
- `trWhy(k,p)` · atajo de `rsWhy` (levels.js) · → rsWhy
- `trLay()` · con el bloque bloqueado devuelve un lienzo vacío (no se usa: `trHtml` pinta solo la tarjeta); si no, `{cols,root,X(k),Y(k),W,H}`: centro en píxeles de cada nodo (y de la raíz, `g.root`) a partir de `TRN` y tamaño del lienzo · `trFit()` zoom que cabe a lo ancho de la pantalla (entre 0,6 y 1)
- `trEd(g)` · dependencias entre tecnologías del bloque `[exigida, que la pide, nivel de la exigida en el primer nivel que la pide]`, una por pareja, de `trDe` de todos los niveles · → trDe
- `trLines(g)` · S.tech · SVG con una línea recta por cada dependencia (acaba a `TRO` = 48 px del centro de cada nodo: a unos píxeles del aro, sin tocarlo) de `trEd` y, de la raíz, a cada tecnología que no exige nada del bloque; con el color del bloque y más gruesa si se cumple el requisito (o si sale de la raíz), apagada si no · → trEd
- `trRq(p,k,L,q)` · S.tech · textos de lo que falta para el nivel L+1 (tecnologías con «tienes», Laboratorio, `trS`; con `q`, el siguiente nivel a investigar, también otra colonia y «Hueco en la cola»); mismas condiciones que `rsReq`; ya no pinta nada: lo usa `trSg` para saber cuándo repintar · → trDe,rqLab,trS,rqOt,rqUsed,lv
- `trCl(k,L,r,p)` · coste de un recurso en texto con «en (tiempo)», «sin producción» o «mejora el almacén» comparado con `R(p)` · → cost,R,prodN,capN,fmt,fmtT
- `trRing(sg)` · SVG del aro de un nodo: un tramo por nivel (un círculo si hay uno solo), cada uno `[color, opacidad]`
- `trNd(k,g,p)` · S.tech,S.cs · nodo de la tecnología k: imagen redonda (`tic`; oscurecida si no tiene ningún nivel; con `prg` y a color si se investiga en esta colonia o en otra), aro (color del bloque = hecho, como las líneas; amarillo = en curso; amarillo apagado = en cola o en otro planeta; verde = el siguiente nivel, si se puede investigar; gris = resto), nombre y «Nivel N/máx»; borde blanco si es el tocado; tocarlo llama a `trSel` · → rqL,rsWhy,prg,tic,tT,trRing
- `trRoot(g)` · raíz del bloque: imagen de su tecnología de acceso (`tic`, como en Laboratorio; si no hay `img/research/<w|o|z>.webp`, el SVG de `TI`) y nombre del bloque, con el aro del color del bloque; no se toca
- `trPn(k,p)` · S.tech · panel inferior de la tecnología tocada: imagen, nombre con la ⓘ (`infoT`) pegada y nivel (con lo en curso o en cola); sin ✕ (se cierra tocando fuera o el nodo otra vez, como el panel del mapa), las casillas de `rsBar` (levels.js) con `rsTap(` cambiado por `trTap(` para repintar al momento, y el coste (`data-tc`, los pone `trTick`) y el tiempo del siguiente nivel · → rqL,tic,rsBar,cost,tT,fmtT,gly
- `trBig(k,p)` · tarjeta de la tecnología de acceso de un bloque bloqueado (v161-v162): ocupa toda la ventana, centrada, con borde verde / amarillo / discontinuo según `tgSt` y dentro `tgBig` con el botón `trTap(k,1)` y los costes `data-tc` (los repinta `trTick`); con el bloque bloqueado `trHtml` no pinta lienzo, líneas, botones de zoom, ni panel: solo la barra de arriba (colonia y pastillas) y esta tarjeta · → tgSt,tgBig,cost,tT,fmtT,gly
- `trHtml()` · S.cs,SP · HTML de la capa: estilos (`TRCSS`), `#trs` con scroll en los dos ejes (`touch-action:none` en línea; el arrastre lo hacen `trDn`/`trMv`/`trUp`; con el panel abierto, margen inferior extra para poder subir los nodos), barra fija `#trb` (`position:sticky` bajo el título) con la colonia donde se investiga (y botones `selPlanet` si hay varias con Laboratorio) y las pastillas de bloque, lienzo escalado por el zoom con líneas, raíz y nodos, panel `#trp` si hay un nodo tocado, título, ✕ y botones ＋/－ (clase `trzb`, a la derecha, a un tercio de la altura; no se pintan con `matchMedia('(pointer:coarse)')`, como en el mapa: en táctiles se hace zoom con dos dedos) · → trLay,trLines,trRoot,trNd,trPn,trBig,P,U,lv,rqUsed
- `trTap(k,n)` · llama a `rsTap` (levels.js: investigar, encolar, confirmar cancelación o motivo) y repinta · → rsTap · `trSel(k)` · toca un nodo (abre su panel; otra vez o `null`, lo cierra) y repinta · `trOut(e)` · clic en el lienzo vacío (ni nodo ni barra de arriba): cierra el panel con `trSel(null)`; la escucha `trOpen` en `#tro`, y tras un arrastre `trCk` descarta ese clic
- `trSetZ(z,cx,cy)` · cambia la escala del lienzo sin repintar conservando el punto de pantalla (cx,cy) · `trZ(d)` · botones ＋/－ (×1,25 / ×0,8 sobre el centro) · `trDn`/`trMv`/`trUp` · punteros: un dedo arrastra, dos dedos hacen zoom con `trSetZ` · `trCk` · clic en captura que se descarta tras un arrastre · `trTick()` · repinta, sin rehacer el árbol, los costes `data-tc` (de su color y, en el siguiente nivel, con `lack` en rojo) y las cuentas atrás `data-end` (nodos en curso, panel y tarjeta grande) · → trCl,cost,R,fmtT
- `trSg()` · SP,S.tech,S.cs · firma de lo pintado (colonia, bloque, nodo tocado, niveles, laboratorios, investigaciones y colas, `trRq` de cada nivel y `rsWhy` de cada tecnología, imágenes cargadas `INV.size`; el zoom ya no entra, se aplica en sitio) · → trRq,rsWhy
- `trRef()` repinta conservando el scroll en los dos ejes y llama a `prgUpd` · `trOpen()` crea `#tro`, ajusta el zoom con `trFit` y arranca `trLive` · `trClose()` · `trLive()` · cada segundo repinta solo si cambia la firma y, si no, `trTick`; se para sola al cerrar · lo único que escribe es `research`/`cancelR`/`cancelRQ`, y solo vía `rsTap`/`rsAsk`

- v258: `TRN.j` = [3,2] (Expansión, bajo Flotas coordinadas)
- v263: `trRq` y la cabecera del árbol usan `rqN(p)` en vez de `RQN`

## levels.js
- v310: `lvCp(t,h,g)` · `g` = `[tipo,clave]` opcional: el chip se toca y llama a `goReq`; lo pasan `lvReq` (edificio o tecnología por su nombre), `rsReq` (tecnologías y Laboratorio) y `sqReq` (Astillero)
(edificios de Colonia, `lv*`, e investigaciones de Laboratorio y árbol, `rs*`)
- `lvWhy(p,k)` · p.b,p.q,p.bq · motivo por el que no se puede subir el siguiente nivel ('' si se puede; mismas condiciones que `build`, sin los recursos): nivel máximo, requisitos (`RQ`) o cola llena · → vb,maxL,RQ,used,slots
- `lvCp(t,h)` etiqueta amarilla «✗ texto (tienes N)» · `lvSl(h,rs)` hueco del bloque «Nivel N exige:» (con `rs`, `min-height` 44 px siempre; sin `rs`, solo si `h` no está vacío) · `LVMX` etiqueta verde «✓ Nivel máximo alcanzado» de 44 px de alto (las dos filas del hueco, v180) · `LVOK(n)` título «Nivel n exige:» y etiqueta verde «✓ Cumple todos los requisitos», del tamaño de las amarillas (v179) · `lvReq(p,k,rs)` · p.b,p.q,p.bq,p.dm,p.dc,S.tech · (edificio dañado, v205: en vez de los requisitos, la causa del daño con `dmTx` en una etiqueta amarilla) bloque «Nivel N exige:» con solo los requisitos de `RQ` que faltan (con `rs`: hueco fijo; `LVOK(L+1)` si no falta ninguno; `LVMX` en nivel máximo; `lvBar` lo pasa siempre); el «(tienes N)» sale del nivel del edificio (con lo encolado) o de la tecnología por su nombre · → vb,maxL,RQ
- `lvBar(p,k)` · p.b,p.q,p.bq,p.dm · HTML de las casillas (una por nivel hasta `maxL`: verde lleno hecho, amarillo lleno en obra, borde amarillo en cola, borde verde siguiente nivel posible, gris el resto), «Construyendo nivel N · tiempo» (`data-end`) y `lvReq`; lo pasa `view` como `extra` de `card` (con `nb`), antes de `dbEx` (en un edificio dañado, antes de los botones Reparar / Cancelar / Acelerar; v205: con `p.dm` que incluye `k`, todas las casillas salen grises y sin `onclick`, la línea de estado dice «Reparándose · tiempo» (`data-end`) o «En cola de reparación»; sin `cur`) · → lvWhy,lvReq,vb,maxL
- `lvTap(k,n)` · casilla tocada: amarilla → `lvAsk`; la siguiente → `toast` con el motivo, `toast` si faltan recursos o `build(k)` · → lvAsk,lvWhy,afford,cost,R,toast,build
- `lvAsk(k,n)` · confirmación (`cfOpen`) con aviso de niveles posteriores en cola y de dependientes · → cfOpen,lvCancel · `lvCancel(k,n)` · p.q,p.bq · cancela con `cancelB()` (obra en curso) o `cancelQ(i)` (en cola); `reval` cancela solo lo que deja de ser posible · → cancelB,cancelQ

- `rsWhy(p,k)` · S.tech,p.rq,p.rqq · motivo por el que no se puede investigar o encolar el siguiente nivel ('' si se puede; sin recursos): nivel máximo, sin Laboratorio, `trq`, Laboratorio, otra colonia o cola llena; lo usa también `trWhy` del árbol · → rqL,rqLab,rqOt,rqUsed,trq,lv
- `rsReq(p,k,rs)` · bloque «Nivel N exige:» con solo lo que falta (con `rs`, hueco fijo y `LVOK(L+1)` si no falta nada, v179; sin `rs`, como antes: lo usan `tgBig` y el árbol) (`trDe` con «tienes N», Laboratorio, `trS`, otra colonia; desde v170 ya no sale «Hueco en la cola», la cola llena la dice `rsWhy`) · → lvCp,trDe,trS
- `rsBar(p,k)` · p.rq,p.rqq · casillas (hecho, en curso, en cola, siguiente posible, gris), «Investigando nivel N · tiempo» (`data-end`) y `rsReq`; lo pasa `view` como `extra` de `card` (con `nb`) en Laboratorio · → rsWhy,rsReq,rqL
- `rsTap(k,n)` · casilla tocada: amarilla → `rsAsk`; la siguiente → `toast` con el motivo, `toast` si faltan recursos o `research(k)` · `rsAsk(k,n)` · confirmación (`cfOpen`) · `rsCancel(k,n)` · `cancelR()` o `cancelRQ(i)`; `revalR` cancela solo lo que deja de ser posible

- v263: `rsWhy` usa `rqN(p)` en vez de `RQN`
- v311: `lvReq` admite el prefijo «Rama X: » en los textos de `RQ` · `rsReq` no lista las dependencias de `TDEP` si el bloque de la tecnología está cerrado
- v306: `rcSt(p,c,g,n,cu)` · R(p),S.cu · atributos HTML (`data-rc` coste, `data-rcu` cultura, `data-rg` estilo verde, `data-rn` estilo gris, y el `style` inicial según se pague con `R(p)`) de una casilla o botón que solo es verde si hay materiales; `lvBar` y `rsBar` lo usan en la casilla del siguiente nivel; `tick` (render.js) lo repinta cada segundo

## techgroups.js
- (al cargarse) añade a `GLY` los iconos `tgw` (Militar), `tgo` (Economía) y `tgz` (Expansión); se pintan con `gly('tg'+g.k,tamaño,g.c)` (tree.js y guide.js también)
- `LBA` · acordeones de Laboratorio abiertos `{clave:true}`; no se guarda; `view` lo vacía al pintar cualquier pestaña que no sea Laboratorio, así se entra siempre con todos cerrados
- `lbAcc(g,tc)` · TGR,S.tech · bloque `g`: cabecera (icono, nombre, «N tecnologías», «· bloqueado» si su acceso no está investigado y, a la derecha, «Al máximo: x/y» = tecnologías del bloque con `S.tech[k]` ≥ `T[k].max`, v232) tocable, y debajo, plegable y cerrado al entrar: bloqueado → la tarjeta grande de su tecnología de acceso (`tgBig`); desbloqueado → sus tarjetas `tc(k)` · → tgOn,gly,tgBig,lbCs,P
- `tgSt(k,p)` · p.rq,p.rqq · estado de la tecnología de acceso `k` en la colonia `p`: `cur` en curso aquí, `qd` en cola, `go` se puede (`rsWhy` vacío), `no` · `tgBtn(k,p,f)` · botón «Desbloquear» (verde / amarillo lleno con cuenta atrás `data-end` / borde amarillo «En cola» / gris), `f` = onclick · `tgBig(k,p,f,cf)` · S.cs,S.tech · interior de la tarjeta grande de una tecnología de acceso bloqueada: imagen (`prg` si se investiga en alguna colonia), nombre, texto de ambientación `INLT[k]` (si falta, `T[k].d`), costes (`cf()`, no salen en curso ni en cola), `rsReq` y `tgBtn`; solo lectura; la usan `lbAcc` y `trBig` de tree.js · `lbCs(k,p)` · costes de la tarjeta grande en Laboratorio (`chips` y tiempo)
- `lbTog(k)` · abre o cierra el acordeón en sitio (sin repintar la vista)
- v306: `tgBtn` pinta «Desbloquear» en verde solo si se paga con `R(p)` (`rcSt` de levels.js); si no, gris

## shipq.js
- `sqWhy(p,t)` · p.sq,p.sqq,S.tech · motivo por el que no se puede encolar la nave `t` ('' si se puede; sin los recursos): modelo bloqueado (`shUnT`), cola llena (`sUsed`/`slots`) o astillero bajo; mismas condiciones y orden que `ship` · → shUn,shUnT,sUsed,slots,lv
- `sqBar(p,t)` · p.sq,p.sqq · HTML (parámetro `extra` de `card`, con `nb`) de la fila de casillas de 30 px de un modelo: amarilla llena = la que se construye, borde amarillo = en cola (una por unidad de ESE modelo, cada una con su índice real en `p.sqq`), «+» a la derecha (verde si `sqWhy` está vacío, gris si no), y debajo una línea de altura fija «Construyendo · tiempo» (`data-end`; vacía si no se construye ese modelo) · → sqWhy,gly
- `sqAdd(t)` · «+»: `toast` con el motivo (`sqWhy`) o con «Faltan recursos…» (`afford`), o `ship(t)` (empieza a construir o encola) · → sqWhy,afford,R,toast,ship
- `sqTap(t,i)` · casilla tocada (`i` = -1 la que se construye, `i` ≥ 0 índice de `p.sqq`; no hace nada si esa casilla ya no es de ese modelo) · → sqAsk · `sqAsk(t,i)` · confirmación con `cfOpen` · → cfOpen,sqCancel · `sqCancel(t,i)` · acción real: `cancelS()` o `cancelSQ(i)` · → cancelS,cancelSQ

- v299: `sqReq(p,t)` · p.b,S.cnt,S.un,S.tech · bloque «Construirla exige:» bajo la fila de casillas (lo añade `sqBar`): chips amarillos con `lvCp` (modelo bloqueado con `shUnT`, que ya lleva su «tienes/llevas»; «Astillero N (tienes M)») o etiqueta verde «✓ Cumple todos los requisitos», en hueco fijo `lvSl(…,1)` (levels.js, solo en ejecución); sin cola llena (la dice el «+»); solo lectura
- v258: `SQB` (lote elegido por modelo, `{t:n}`; solo de sesión) · `sqN(t)` lote actual (1 si no hay `j` o ya no está disponible) · `sqBn(t)` rota al siguiente lote desbloqueado y repinta (`render`) · `sqBar` pinta, solo con `sbN().length>1`, la casilla «×N» antes del «+» y pone «×N» en las casillas amarilla y de cola de un lote (`min-width` 30 px, mismo alto) · `sqAdd` comprueba el coste del lote y llama a `ship(t,n)` · `sqAsk` dice «este lote de N naves»
- v306: `sqBar` pinta el «+» en verde solo si se paga con `R(p)` (lote ×N con `sbC`) y hay cultura (`SH[t].cu`×N); si no, gris (`rcSt` de levels.js)

## raidbar.js
- v314: `rbBl(id)` · S.sm · fila Universidad / Ocio / Parque (nivel/máximo) de un títere o pueblo; la pintan `rbCard` y `cbCard` · → dmBl
- `RBS` estilos de casilla (ok verde, off gris, run amarilla, red) · `rbM(id)` · S.mis · misión hacia el puesto `id`
- `rbAct(id,k)` · S.mis,S.rk,S.fleet,S.tech · `[estado,motivo]` de la casilla `k` (r explorar/saquear, d diplomacia, t tributo, c cancelar): mismas condiciones y motivos que los botones de `raidView`, `dpEx`, `tbEx` y `rcEx` · → need,rdN,cxPct,cxN,tbWhy,rcOff
- `rbSq(ic,s,k,id,lb)` · casilla cuadrada de 44 px con icono (`gly`) · `rbTap(k,id)` · casilla tocada: verde → `openRaid`/`exOpen`/`dpOpen`/`tbOpen`; roja → `rcOpen`; amarilla o gris → `toast` con el motivo
- `rbLn(id)` · línea de estado de altura fija: «Explorando/Saqueando/Volviendo · tiempo» o «Tributo disponible en tiempo» (`data-end`, lo repinta `tick`) · → tbW
- `RBD` (3 listas de 8 frases: aspecto, rumor, cierre) · `rbH(id,k)` hash entero del id · `rbDs(id)` · descripción literaria de un puesto rival: una frase de cada lista elegida por `rbH`; no se guarda nada
- `rbCard(u,mp)` · S.rk,S.mis · (v224: con `mp` verdadero omite la descripción `rbDs` y añade « · Saqueable» en amarillo (`semC(1,0,2)`) a la distancia si el puesto está explorado, y el rombo ámbar en la esquina inferior derecha del planeta (SVG con las coordenadas del mapa); lo pasa `mpPanel` del mapa) ficha del puesto `u`: planeta (con `prg`/`mpDur` si explora o saquea), Defensa (+crecimiento `semC(gr,1,2)`), Desgaste (`semC(wp,10,30)`), Contraataque (`semC(cp,20,40)`), en tres líneas a la derecha del nombre y la distancia, fila fija con el rasgo (`ztTg` sin su «·» inicial, o «Sin rasgo de zona»), descripción literaria de 4 líneas (`rbDs`), casillas y línea de estado; «—» en los datos si no está explorado; la llama `raidView` · → planet,prg,mpDur,ztTg,rdDef,rdGr,wrP,cxPct,cxN,semC,gly
- v238: `rbAct` lee `selFl()` (naves de la colonia seleccionada)

- v274: `rbAct` gana la casilla `s` («Someter», icono `puppet`; `dmSbWhy`) y marca saquear, diplomacia y tributo como «Es un puesto títere»; `rbTap` abre `openRaid(id,1)`; `rbLn` dice «Sometiendo»; `rbCard` pone «Títere» junto a la distancia, «—» en Desgaste y Contraataque y no pinta las casillas de saquear, diplomacia, tributo y someter en un puesto sometido

- v280: casilla `i` «Invertir» (icono `build`; `dmIvWhy`, `dmIvOpen`) en los puestos sometidos, entre las casillas de la ficha y la de cancelar misión; `rbTap` abre `dmIvOpen`
- v288: la cuarta línea de un títere en `rbCard` es «Control N/10 · mala/neutra/buena» (`ctV`, `dmRl`, `semC`), no «Cultura»
- v285: en un títere, `rbCard` añade la cuarta línea «Cultura» (`dmCuB(dmBl(id))` por hora)
- v277: en un puesto sometido, `rbCard` cambia Defensa, Desgaste y Contraataque por nivel/máximo y tributo por hora de cada mina, y `rbLn` (sin misión) dice a dónde va el tributo y cuándo suben · → dmLv,dmTr

- v296: `MKC` {col,riv,pup,pla} colores por tipo de planeta y `mkSh(k)` marca (bolito o rombo) en coordenadas 26×26; `rbCard(u,1)` pinta la marca del puesto (rombo ámbar o bolito azul en los títeres, en lugar de la insignia de marioneta) y colorea «Títere» y «Saqueable» con `MKC`
- v290: la cuarta línea de un títere en `rbCard` es «Relación» y su efecto en la zona (`ctSg`)
- v298: `MKC.nat` morado `#b57bff` y `mkSh('nat')` (bolito como el de colonias y títeres); arreglo: «Títere» en `rbCard` usa plantilla y aplica `MKC.pup`
- v308: `rbCard(u,1)` solo pinta la marca (`mkSh`) si el puesto está explorado o sometido
- v302: `sqAdd` avisa si falta cultura o supera el tope; `sqAsk` dice que se recupera

## colbar.js
- v314: `cbTap('s',id)` sin mapa abierto llama a `mpGo(id)`; `cbCard` de un pueblo añade `rbBl`
- v300: `cbSq` pinta el icono con `currentColor` (el color de su estado, no el de `GLC`)
- v296: `cbBd(p)` pinta el bolito con `mkSh('col')` y «Colonizado» / «Colonia actual» con `MKC.col` (raidbar.js)
- v272: `cbAct(id,'s')` siempre `ok` · `cbTap('s',id)` · casilla «Cambiar a esta colonia» (icono `pin`; solo con `mp`, colonia propia y `id!==SP`): `selPlanet(id)` y, con el mapa abierto, `mpRef()`; en la colonia actual `cbCard` dice «Colonia actual» en vez de «Colonizado»
- `cbAct(id,k)` · S.known,S.cs,S.mis,S.fleet,S.tech · `[estado,motivo]` de la casilla `k` (r explorar/colonizar, g ir a la colonia, a abandonar colonia (v229: solo en colonias que no son el Hogar; roja, o gris con «No puedes abandonarla con misiones en curso hacia ella»), c cancelar): mismas condiciones y motivos que los botones anteriores de `mapView` · → rbM,need,rcOff
- `cbSq(ic,s,k,id,lb)` · casilla de 44 px (estilos `RBS` de raidbar.js) · `cbTap(k,id)` · casilla tocada: verde → `exOpen`/`cvOpen` o `selPlanet`+`go('b')`; roja → `rcOpen` (o, en la casilla `a`, `abOpen(id)` de actions.js, sin cambiar la colonia seleccionada); amarilla o gris → `toast` con el motivo
- `cbLn(id)` · línea de estado de altura fija: «Colonizado» o «Explorando/Colonizando/Volviendo · tiempo» (`data-end`, lo repinta `tick`)
- `CBD` (3 listas de 8 frases: cielo, rareza, cierre) · `cbH(id,k)` hash entero del id · `cbDs(id)` · descripción literaria de un planeta: una frase de cada lista elegida por `cbH`; no se guarda nada
- `cbBd(p)` · punto verde (abajo a la derecha) e insignias redondas de 22 px sobre el planeta de una colonia, como las del mapa: red (`gly('net')` cian, arriba a la derecha, si `nj`) y Arca (`gly('ark')` ámbar, arriba a la izquierda, si `arkBn(p)`); solo las pone `cbCard` con `mp` · → gly,arkBn
- `cbCard(u,mp)` · S.known,S.cs,S.mis · (v224: con `mp` verdadero omite la descripción `cbDs` y añade a la distancia « · Dificultad D/5» o, si es una colonia, « · Colonizado» en verde (`semC`), pone sobre el planeta las insignias de `cbBd` y deja vacía la línea de estado; lo pasa `mpPanel` del mapa) ficha del planeta `u`: planeta (con `prg`/`mpDur` si explora o colonizan), máximos de minas de metal, cristal y gas (`u.rich`; «—» si no está explorado) en tres líneas a la derecha del nombre y la distancia, fila fija con el rasgo (`ztTg` sin su «·» inicial, o «Sin rasgo de zona»), descripción literaria de 4 líneas (`cbDs`), casillas y línea de estado; la llama `mapView` · → planet,prg,mpDur,ztTg,rbM,gly
- v238: `cbAct` lee `selFl()` (colonizador o explorador de la colonia seleccionada)

- v245: `cbAct(id,k)` casilla `f` (enviar flota; `xfWhy`), `cbTap` abre `xfOpen(id)`, `cbCard` la pinta (icono `ship`) entre ir a la colonia y abandonar, solo si `id!==SP`; la casilla `a` ignora la vuelta de suministros y de traslado, como `abOpen`
- v298: `cbAct` gana las casillas `n` (Civilizar, icono `native`; `dmCivWhy`) e `i` (Invertir; `dmIvWhy`); `cbTap` las abre (`dmCivOpen`, `dmIvOpen`) y el botón Asimilar de un nativo pasa por `cfOpen` antes de `cvOpen`; `cbCard` de un nativo: bolito morado (`mkSh('nat')`), «Civilizado», tres minas (nivel/máximo y tributo por hora) y «Relación», casillas Invertir y Asimilar (la Civilizar solo en planetas explorados de zona dominada); `cbLn` usa `rbLn` en un nativo sin misión y dice «Civilizando»/«Asimilando»; las misiones `nt` no cuentan en el hueco de colonias

## poi.js
- v314: `poBd` sin texto
- `PKS` (['ano','rui','res','aba']; la usa `prep`) · `PN` nombres de los cuatro tipos · `PD` descripciones breves (a aprobar)
- `poU(id)` · S.po · punto de interés como «planeta» para `U` (ids ≥ 3000): `{id,name,dist,rich,dp,po:1,k,pir,z,t}`; `name` = tipo (o «Puesto pirata») + nº; `dp` = `LVP.po.dp` si es puesto pirata (lo suma `rdDef`); si el punto ya no existe devuelve un marcador «Lugar de interés» con `gone:1` · `poXY(id)` · S.po · `[x,y]` en el mapa (lo usa `mpXY`) · `poAmb(now)` · S.po,S.mis · modo dios: convierte en puesto pirata el primer punto sin pirata ni misión en camino (false si no hay) · `poClean()` · S.rl,S.po · borra de `S.rl` las entradas de puntos que ya no existen
- `poTick(now,f)` · con `f` (modo dios) crea uno ya, sin mirar `S.pn` ni caducidades ni tocar `S.pn` (false si no cabe) · S.po,S.pn,S.pi,S.mis · la llama `advance` justo después de `ivRun`: caducan los puntos de más de `LVP.po.cd` horas sin misión en camino; si `now ≥ S.pn`, reprograma `S.pn` (`LVP.po.pn`) y crea un punto en una zona desvelada (`fgRv`) con menos de `LVP.po.mx`: tipo al azar, posición dentro de la zona (hacia un vértice del polígono de `fgGeo`), `dist` = anillos al centro, `rich` de `rng`; solo uno por llamada · → fgGeo,fgRv,rng,toast
- `poDone(m)` · S.po,S.fleet,S.bo,S.ev,S.hist,R(Hogar) · la llama `done` (engine) con `m.to` ≥ 3000: exploración (`k:'x'`): sin punto, el explorador vuelve; fallo (`m.pr`), se pierde el explorador y el punto sigue; con éxito, `LVP.po.pa` de emboscada (`pir=1`, `t=m.end`, `evShow('pir')`, historial `x`/`pir`) o recompensa y el punto desaparece (anomalía: `S.bo` = ahora + (`LVP.an[0]` + `LVP.an[1]`×Espionaje) min; ruinas: `LVP.rn`; restos y puesto abandonado: `LVP.po.mn`; recursos = producción del Hogar × 60 × minutos × reparto `LVP.po.rw`, sin pasar de `capN`; `evShow` con su tipo y `histAdd('x',…,tipo)`); ataque (`k:'r'`): éxito con `rdPct` (botín `rdLoot` al Hogar, la flota vuelve, el punto desaparece) o pérdidas como `rdLost`; no toca `S.cnt`, `S.rd`, `S.wr` ni contraataques · → rdPct,rdLoot,rdLost,rdDef,mFl,rdTy,capN,prod,R,histAdd,evShow,toast,poU,poClean
- `poM(id)` misión hacia el punto · `poAct(id,k)` · S.mis,S.fleet,S.tech · `[estado,motivo]` de la casilla `k` (r explorar o atacar, c cancelar), mismos colores y motivos que `cbAct`/`rbAct` · `poSq(ic,s,k,id,lb)` casilla de 44 px (`RBS`) · `poTap(k,id)` casilla tocada: verde → `openRaid` (puesto pirata) o `exOpen`; roja → `rcOpen`; gris o amarilla → `toast` con el motivo · `poLn(u)` línea de estado de altura fija: «Explorando/Atacando/Volviendo · tiempo» o «Desaparece en tiempo» (`data-end`, lo repinta `tick`)
- v220: `poHas(id)` · S.po · ¿existe el punto? · `PIK` icono de `GLY` y color por tipo (`ano` anomaly lila, `rui` city ámbar, `res` ship azul acero, `aba` cargo cian, `pir` raid rojo) · `poBd(u,sel)` · S.po,S.mis · insignia SVG tocable del punto en el mapa (`data-pid` = su id, `data-t`/`data-x`/`data-y` para que `mpApply` la escale; aro blanco si está tocado, aro parpadeante `mpb` si hay misión visible hacia él, borde discontinuo si es pirata, nombre `mpt`); la pinta `mpSvg` · `poPn(u)` · S.mis,S.fleet,S.tech · panel inferior del mapa del punto tocado: icono, nombre, distancia, zona, dificultad o Defensa, «Desaparece en» (`data-end`, lo cuenta `mpLive`), descripción `PD` y botón Explorar / Atacar con su motivo (`poAct`, `poTap`) o, con misión, `poLn` y `rcEx`; lo devuelve `mpPanel` · → poM,poAct,poLn,rcEx,fgGeo,rdDef,exDf,gly,mpSm
- `poCard(u)` · ficha del punto: imagen del evento (`evInn`, con `prg`/`mpDur` si hay misión), nombre, distancia y zona, dificultad (o Defensa si es puesto pirata), descripción de alto fijo, casillas y línea de estado · `poView()` · S.po · lista de fichas con una línea de introducción, ordenada por antigüedad ('' si no hay); la añade `mapView` al final de Colonización · → evInn,prg,mpDur,fgGeo,exDf,rdDef,gly
- v222: `poArr(m)` · S.po,S.mis,S.ev,S.hist · la llama `advance` al llegar la flota a un puesto pirata: pone `m.rs` ({m,c,g} y, si hay éxito, `x,y,d,nm` del punto); éxito (`rdPct`): quita el punto (`poClean`), guarda el botín `rdLoot` en `m.rs`, `histAdd('r',…,'rai')` y `toast`; fallo: quita las pérdidas de `m.f`/`m.n` (`rdLost`) y el punto sigue; sin el punto, `toast` y la flota vuelve · `poDone(m)` con `m.rs`: devuelve la flota y suma el botín al Hogar con `toast` · `poU`/`poXY` usan la copia `m.rs.{x,y,d,nm}` de la misión que vuelve cuando el punto ya no existe
- v238: `poDone` devuelve exploradores y flota a `mOr(m).fl`; el estado de las casillas usa `selFl()`; el botín sigue al Hogar
- v267: `poDone` (exploración con éxito de ruinas o anomalías) añade a su texto la frase de `afDrop()` si cae un artefacto, antes de `histAdd` y `evShow`

## places.js
- `PGA` · grupos abiertos `{clave:true}` (i lugares de interés, u sin explorar, s saqueos, c colonizados, k sin colonizar); no se guarda; `view` (ui-views.js) lo vacía al pintar cualquier pestaña o sub-pestaña que no sea Puerto → Lugares, así se entra siempre con todo cerrado
- `pgAcc(k,t,ic,c,n,w,inner,x)` · cabecera tocable (icono `gly`, nombre recortable con «…», «N» + singular/plural `w`, filas de texto `x` opcionales a la derecha, ▴/▾) y debajo, plegable, `inner`; mismo estilo que `lbAcc` de techgroups.js · `pgTog(k)` · abre o cierra el grupo en sitio, sin repintar la vista
- `pgView()` · S.u,S.ru,S.po,S.known,S.cs,S.mis,S.tech,S.fleet · contenido de Puerto → Lugares (v231: ya no hay líneas de alcance ni de flota encima, y «Sin descubrir: N» ya no se muestra): los grupos, por este orden y solo si no están vacíos, con «Alcance actual: N» y «Misiones: x/y» a la derecha de la cabecera (y «Colonias: x/y» en colonizados y sin colonizar): lugares de interés (`poView`, `tabVis('m')`), planetas sin explorar, saqueos (`rbCard(u,1)`, `tabVis('r')`), planetas colonizados (los de `P(id)`; el Hogar entra desde v245) y planetas sin colonizar (conocidos y no colonizados) (`cbCard(u,1)`, `tabVis('m')`); cada uno por distancia · → tabVis,fgVis,P,cbCard,rbCard,poView,pgAcc,gly

- v245: `pgView` incluye el Hogar en «Planetas colonizados» (`!u.id||fgVis(u.id)`; antes `u.id&&…`): su ficha no lleva «Abandonar» y, siendo la colonia seleccionada, tampoco «Enviar flota»
- v274: `pgView` saca los puestos sometidos de Saqueos y los pone en un grupo nuevo, «Puestos sometidos» (clave `m`, icono `puppet`, entre Saqueos y colonizados), con `rbCard(u,1)`
- v298: `pgView` saca los nativos de «Planetas sin colonizar» y los pone en un grupo nuevo «Pueblos civilizados» (clave `n`, icono `native`, `cbCard(u,1)`) entre Puestos sometidos y Planetas colonizados

## relics.js
- `AF` · las 12 piezas `{n,d}` (nombre y texto de ambientación, a aprobar; ids 0-11) · `AFE` · las 4 familias `{n,g,c,t(n)}` (nombre, icono de `GLY`, color y texto del efecto con `n` piezas, con cifras de `LVP.af`): 0 Producción, 1 Investigación, 2 Defensa, 3 Botín; la pieza `i` es de la familia ⌊i/3⌋
- `afDrop(f)` · S.af · si `f` es falso, con probabilidad `LVP.af[0]`; elige al azar una pieza que falte, la añade a `S.af`, pone `dirty` y devuelve la frase «Entre los restos hallas un artefacto: X (efecto).»; '' si no cae o ya están las 12; con `f` (modo dios) no tira la probabilidad · la llaman `poDone` y `gmEv`
- `AFL` (v268) textos largos de las fichas, a aprobar · `AFI` ids de imagen (`img/relics/<id>.webp`, en el orden de `AF`: core, prism, lattice, codex, lens, crystal, aegis, plate, beacon, compass, chest, coin) · `AFM` (Set de las que han cargado; se prueban al arrancar; si falta, icono de la familia) · `AFS` (pieza abierta, -1 = cuadrícula; solo de sesión, no se guarda)
- `afIm(i,ok,s)` imagen de la pieza (o icono de su familia), oscurecida con «?» si no está conseguida · `afCell(i)` casilla tocable de la cuadrícula · `afDraw()` · S.af · pinta en `#afb` la cuadrícula de 3 columnas × 4 filas (una fila por familia, con n/3) o, con `AFS` ≥ 0, la ficha (imagen grande, nombre, familia, efecto, texto largo, un solo botón «Volver»; la ✕ común cierra el Archivo); se repinta al cargar una imagen · `afSel(i)` abre una ficha o vuelve (-1) · `afOpen()` · ventana sobre `#md` (card con `#afb` dentro, para no borrar la ✕ común); la llama el icono de la cabecera de `render`; solo lectura · → gly,afN,closeM
- v268: sin `afCard` (la tarjeta de Estadísticas se retira)

## policy.js
- v320: `plTx(k)` · LVP.pl · `{b,m}` listas de frases de bonus y malus de la política `k`, generadas de `LVP.pl.f` (nada escrito a mano) · `plLn(k)` frase «Bonus: … Malus: …» en HTML · `plW(p)` · p.pl · ms que faltan para poder cambiar (0 si ya se puede)
- `plBar(p)` · p.pl · tarjeta «Política: X» de Colonia, toda ella tocable (`plOpen`; sin botón, v321): icono de `PL[k].g`, título y dos líneas fijas de una sola fila con «…» (Bonus y Malus; sin política, «Toca para elegir una política.» y una línea vacía), así que todas miden lo mismo; el aviso de enfriamiento sale al tocarla; la pinta `view` tras `ztLn` · → gly,plTx
- `plOpen()` · P(SP),p.pl · con enfriamiento activo, `toast` con lo que falta; si no, modal sobre `#md` con una opción por política (la actual con borde ámbar) y Cancelar · `plAsk(k)` · confirmación con `cfOpen` (cancelar vuelve a `plOpen`): primera elección gratis; cambio con el coste en `chips` (el rojo `lack` lo repinta `tick` si los chips llevan `data-k`/`data-n`) y el aviso del enfriamiento en `<b>` · → plC,cfOpen,chips
- `plSet(k)` · P(SP),p.pl,R(p) · acción real: comprueba enfriamiento y `afford`, descuenta `plC(p)` de `R(p)` (sin coste si no había política), pone `p.pl={k,t}` (`t`=ahora al cambiar; 0 en la primera elección), `toast` y `change()` conservando el scroll · → plW,plC,afford,toast,change
- v345: `plBar` · p.pl · con enfriamiento (`plW` > 0) pinta a la derecha, en vez del ▾, «No cambiable · tiempo» en rojo (`data-cd` = fin, `data-end` interior); altura sin cambios · `plOpen` sigue avisando con `toast`
## staff.js
- v325: `gvA(p)` · p.gv · tareas asignadas que cuentan (las primeras `gvCap(p)`) · `gvW(p)` · p.gv · ms que faltan para poder cambiar una asignación (0 si ya se puede) · `gvTx(k)` frase del efecto de la tarea `k`, generada de `LVP.gv.f` · `gvNo(w)` `toast` del enfriamiento
- `gvBar(p)` · p.gv,p.b · tarjeta «Gobernadores: n/cupo» de Colonia, toda ella tocable (`gvOpen`) y de altura fija (título y dos líneas de una sola fila con «…»: Tareas y Efecto; sin cupo, «Requiere Centro de mando 5 (tienes N)»); la pinta `view` tras `plBar` · → gly,gvCap,gvA,gvTx
- `gvOpen()` · P(SP),p.gv · sin cupo, `toast` con el requisito; si no, modal sobre `#md` con una sección por gobernador (cada tarea como botón: actual con borde ámbar, «en uso» deshabilitada si la tiene el otro) y «Quitar gobernador» en los ocupados · `gvAsk(i,k)` · puesto vacante: llama a `gvSet` sin confirmar (gratis); ocupado: `toast` si hay enfriamiento o confirmación con `cfOpen` (cancelar vuelve a `gvOpen`) · `k` = '' quita
- `gvSet(i,k)` · P(SP),p.gv · acción real: comprueba cupo, tarea válida y no repetida y enfriamiento (solo al cambiar o quitar), pone `p.gv = {a,t}` (`t` = ahora solo al cambiar o quitar; ocupar un vacante no lo toca), `closeM`, `toast` y `change()` conservando el scroll · → gvCap,gvA,gvW,closeM,toast,change
- v345: `gvBar` pinta lo mismo que `plBar` si `gvW` > 0 y hay algún gobernador · `gvOpen` se abre siempre (con cupo): los puestos ocupados con enfriamiento llevan «No cambiable · tiempo» en rojo (`data-cd`/`data-end`) y sus botones (otras tareas y Quitar) deshabilitados; los vacantes siguen libres; la tarjeta lleva `id=gvm` y conserva su scroll al repintar · `gvSet` ya no llama a `closeM()`: tras `change()` vuelve a llamar a `gvOpen()` (también tras confirmar con `cfOpen`)

## ui-views.js
- `aR(a,r)` · antepone la acción al motivo de un botón deshabilitado («Encolar nivel 3 · Requiere Almacén 2»); '' si no hay motivo; helper declarado junto a `DW`
- `queueView()` · (misiones a zonas: nombre de la zona y enlace a Puerto) S.cs,S.tech,S.mis,S.rk · p.q,p.b,p.rq,p.rqq,p.sq,p.bq,p.sqq · obras, reparaciones, investigaciones, naves y misiones llevan su imagen (`bic`, `tic`, `sic`, en `.qi` de 52 px) en lugar del icono: en curso con `prg` (`tB`/`tT`/`tS`, `repT`, `mpDur` en misiones), en cola oscurecida y sin progreso; las misiones usan la imagen de una tecnología (explorar → Espionaje `s`, colonizar → Colonización `c`, saquear → Rutas de saqueo `r`) o de la nave de suministros (`sic('s')`); las de vuelta (`k:'b'`) usan la de su tipo original (`m.w`) sin progreso, porque no se conoce su duración total · → goTo,mTx,spTx,exTx,prg,bic,tic,sic,tB,tT,tS,repT,mpDur
- `raidView()` · (desde v196 cada puesto lo pinta `rbCard` de raidbar.js: casillas con iconos, ya sin los botones de texto; lo que sigue describe los datos que muestra) (el rasgo de zona, `ztTg`, v171, va desde v202/v203 en su propia fila de la ficha, igual que en la lista de Colonización) · solo puestos rivales de zonas desveladas (`fgVis`) y, si faltan, «Sin descubrir: N puestos rivales» (`fgNote`) · S.fleet,S.mis,S.tech,S.ru,S.rk,S.wr,S.rd,S.tr · «Contraataque X %» por puesto con `semC(cp,20,40)`, «Defensa N» con el crecimiento `(+G)` en `semC(gr,1,2)` si G > 0 (`rdGr`) y botón `dpEx` · desgaste del planeta con color (`semC(wp,10,30)`: verde <10 %, amarillo <30 %, rojo) · → fmtT,planet,need,exOpen,openRaid,rdTy,rdN,wrP,rdDef,semC,cxPct,cxN,dpEx
- `msSq(m)` · S.mis · casilla cuadrada de 44 px de cancelar de una ficha de Misiones en curso (v200; estilos `RBS` de raidbar.js): roja si la misión es de explorar, colonizar o saquear y no ha pasado la mitad (abre `rcOpen`); gris con `toast` si no («Ya está de vuelta»; «Los suministros no se pueden cancelar») · → rcOff,rcOpen,gly · `missionsView()` · S.mis,S.tech · lista de Puerto → Misiones en curso (v200): ficha como las de Colas (`queueView`) con imagen (`tic`/`sic`, con `prg` y `mpDur` en ida, sin progreso en las `k:'b'`), título, «Misión», cuenta atrás `data-end` y `msSq`, ordenadas por llegada · → sic,tic,prg,mpDur,spTx,exTx,U,gly,msSq
- v230: `portView` pinta la sub-pestaña `c` con `pgView()` (places.js) en vez de `mapView` + `raidView` + `poView`, que quedan sin uso (no se borran); `view` pone `PGA={}` si no está Puerto → Lugares
- v229: la sub-pestaña `c` de `portView` se llama «Lugares» (antes «Planetas»; el id no cambia) · `cbCard` pinta en las colonias que no son el Hogar una casilla roja nueva «Abandonar colonia» (`a`, icono `abandon`) junto a «Ir a la colonia»; también sale en el panel del mapa (`cbCard(u,1)`)
- v228: `portView(p,ev)` tiene dos sub-pestañas, Planetas (`c`: `mapView` si `tabVis('m')`, `raidView` si `tabVis('r')` y `poView` si `tabVis('m')`, una detrás de otra; visible si cualquiera de las dos) y Misiones en curso (`m`); un `SUBP` antiguo `s` cae a la primera sub-pestaña; `mapView` pinta `cbCard(u,1)` y `raidView` `rbCard(u,1)`, cada una ordenada por distancia, y `poView` ya no lo añade `mapView` sino `portView`; la cabecera de `raidView` ya no repite las misiones (las dice `mapView`); `TABMAP.r` pasa a `['p','c']`
- `portView(p)` (hasta v227) · sub-pestañas Colonización (`mapView`, lista), Saqueos (`raidView`, lista) y, encima de las sub-pestañas, el botón «🗺️ Abrir mapa» (`mpOpen` de map.js) y, justo debajo de él, los avisos de evento `ev` que recibe como segundo parámetro (`portView(p,ev)`, v186), Saqueos (`raidView`) y Misiones en curso (`missionsView`); cada una solo si `tabVis` lo permite (Misiones, siempre) · `empireView(p)` · sub-pestañas Estadísticas (`statsView`), Eventos (`histView`), Comercio (`tradeView`) y Colas (`queueView`) · → tabVis,subTabs,histView
- `view(p)` · pestañas Colonia (con `ztLn` bajo «Ver colonia» si la zona de la colonia tiene rasgo, v171; primera fila `.btr` (v182, dos botones al 50 %): «🏙️ Ver colonia» (`ciOpen` de city.js) + El Arca (`arkBtn`, solo en el Hogar) o + «Abandonar colonia» (resto de colonias); debajo, `ztLn`, «Pedir suministros»/rutas, y justo después la cola de construcción, que también lleva las reparaciones (`p.q`/`p.bq` con `rep`; el edificio dañado muestra Reparar / Reparándose / En cola de reparación), antes de la primera ficha de edificio), Laboratorio (botón «🌳 Árbol de tecnologías» al principio, `trOpen` de tree.js, desde donde también se puede investigar; tres acordeones por bloque con `lbAcc` de techgroups.js, cerrados al entrar), Astillero (cada nave con `sqBar` y `dsEx`, sin botones de construir ni encolar, v172), Puerto (`portView`) e Imperio (`empireView`) · S.tech,S.cs,S.fleet,S.mis,S.net,S.u,S.known · p.q,p.b,p.rq,p.sq,p.dm · → rfCard,infoB,infoT,infoS,lvBar,rsBar,sqBar,arkBtn,arkDone,cost,fmt,fmtT,prod,reqTxt,trq,shUn,shUnT,tabVis,tabAct,repC,maxL,icon,bic,planet,card,slots,build,qBlock,bqList,sqList,research,ship,repair,cancelRR,rpAcc,cancelB,cancelR,cancelS,need,send,selPlanet,comm,tin,tmax,trade,abandon,dsEx,cvOpen,exOpen,spEx,dbEx,rcEx,ciOpen,trOpen,prg · el edificio dañado (v205) sale por la misma ruta que el sano (ficha con ⓘ `infoB`, `lvBar`, `nb`, `rv`, con el reborde `DW`); abajo, en el sitio de `dbEx` (que no se pinta en los dañados): «Reparar» a todo el ancho (`data-cost`; con la cola llena, `aR` y deshabilitado con `data-off`), «Cancelar» a todo el ancho si está en cola de reparación (`cancelRR`) o «Cancelar» + `rpAcc` al 50 % si se repara; los chips son el coste de Reparar, el de Acelerar mientras se repara sin haber acelerado, nada tras acelerar, o lo ya pagado en gris si está en cola · los avisos de evento (desde v207 sin `rfCard`, que sale en la modal de `evcard`; en Colonia, la tarjeta de tormenta solar, que lee `LVP.ts`) salen justo después de la cola de la pestaña (v185), arriba en Imperio y, en Puerto, bajo el botón «Abrir mapa» (v186: `view` pasa `ev` a `portView`)
- v215: `mapView` añade `poView()` (poi.js) al final de la lista de Colonización
- v238: Astillero: «Disponibles» = `p.fl[t]` de la colonia mostrada; `raidView` (sin uso) lee `selFl()`
- v240: `queueView` y `missionsView` pintan la vuelta de suministros (`k:'b'`,`w:'s'`) con `sic('s')` sin progreso, icono `cargo` y el texto «Volviendo de X (N naves de suministros + M de escolta)» (`rcSp`; sin `exTx`); `msSq` no cambia (dice «Ya está de vuelta»)

- v246: `queueView` y `missionsView` añaden a los traslados « · con recursos» (`m.res`) y « · ida y vuelta» (`m.rr`) tras la lista de naves
- v245: `queueView`, `missionsView` y `msSq` tratan `k:'t'` (y la vuelta `b`/`w:'t'`): «Trasladando a X (naves)», imagen de la nave más numerosa (`sic(xfTop(m))`, con `prg` en la ida), icono `ship`, sin `exTx`; `msSq` permite cancelar `t`
- v247: `view` ya no pinta `spEx`/`rtEx` en Colonia y el Astillero salta el modelo `s`
- v249: `queueView`, `missionsView` y `msSq` sin ramas de suministros (`rcSp`, `spTx`, `sic('s')`)

- v258: la ficha del Astillero (`view`) muestra coste (`sbC`) y tiempo (`tSn`) del lote elegido (`sqN`) y el progreso de la nave en obra con `tSn(t,p,p.sq.n||1)`; `queueView` pone « ×N» y usa `tSn` en el progreso
- v263: `view` (Colonia): con luna (`p.mn`), la lista de edificios sale en dos acordeones, Planeta (`kp`, los de siempre) y Luna (`LUK`, con «Construidos: x/y»), con `cmAcc`; el bucle de edificios es ahora `bl(ks)` (mismo código, recibe la lista de claves); sin luna, igual · la cabecera de la cola de investigación usa `rqN(p)` · `view` vacía `CMA` al salir de Colonia o sin luna
- v302: la ficha del Astillero pasa `cuCh` (coste en cultura del lote) a `card`

- v320: `view` (Colonia) añade `plBar(p)` (policy.js) justo tras `ztLn(p.id)`
- v322: `empireView` con cinco sub-pestañas (`s` Producciones, `f` Flota, `h` Eventos, `q` Colas si `tabVis('q')`, `o` Otros; sin sub-pestaña válida va a la primera) y `statsView` para s, f y o · `queueView`: las misiones dicen «Misión · desde X» (`mOr(m)`) · `view` vacía `HVA` al salir de Imperio → Eventos

- v325: `view` (Colonia) añade `gvBar(p)` (staff.js) justo tras `plBar(p)`
- v331: `view` (Colonia, acordeón Luna): con la cadena sin completar, el contenido es `lxCard(p)` y la cabecera dice «Expedición N/total»; completa, los edificios `bl(LUK)` de siempre
- v333: `view` (Colonia, acordeón Luna): con la cadena completa pone `lpCard(p)` sobre los edificios y «· Señal lunar» en la cabecera si hay señal
## guide.js
- v315: textos al día con v313-v314 (página «Puerto: astillero») · `gdGo(v,s)` va a la sub-pestaña `s` si Lugares es visible (`tabVis('m')` o `tabVis('r')`); si no, `tabGo`
- `GD` (página abierta; no se guarda) · `gdNew()` · localStorage getItem:je_guide · ¿no se ha abierto nunca la guía? (la usa `render` para el puntito) · `gdSf(f)` ejecuta `f` y devuelve '' si falla (por si falta un icono) · helpers de dibujo `gdSq`, `gdLg`, `gdRow`, `gdIc`
- v248: la página «Red y suministros» pasa a «Red y traslados» (envío de flota con carga) y «Astillero: naves» ya no menciona la nave de suministros
- `GUIDE` · las 10 páginas (la 5, «Puerto: explorar y colonizar», explica los rasgos de zona con sus tres iconos de `ZT`) `{t,v,b,g?}`: título, visual (función que devuelve HTML con `bic`, `tic`, `sic`, `planet`), texto y botón opcional `g` = `{l,v,s?}` (ir a la pestaña `v`, sub-pestaña `s`) o `{l,f}` (código a ejecutar); textos cualitativos, sin cifras de reglas · → bic,tic,sic,planet,RN
- `openGuide()` · localStorage setItem:je_guide · modal sobre `#md` (tarjeta `#gdc` con `#gdb` dentro, para no borrar la ✕ común), quita el puntito `#gdd` · → gdDraw · `gdDraw()` · pinta la página `GD`: título, visual, texto, botón «Ir a…» (deshabilitado «· aún no disponible aquí» si `tabAct` dice que esa sección no está activa en la colonia), Anterior / Siguiente (en la última, «¡A jugar!»), puntos y Cerrar · → tabAct,P
- `gdTo(i)` · `gdStep(d)` · cambian de página · `gdGo(v,s)` · cierra la guía y va a la sección (con `s`, a esa sub-pestaña si `tabVis('r')`; si no, `tabGo`) · → closeM,tabVis,tabGo,go

- v264: `GUIDE` · la página «Astillero: naves» añade un párrafo (sin cifras) sobre la casilla «×N» y los lotes de Producción en serie

- v266: `GUIDE` · las páginas «Colonia: construir» (acordeones Planeta / Luna y pastillas de la vista de colonia) y «Rebelión y sucesos» (vista Luna y base lunar) ganan texto sin cifras
- v267: `GUIDE` · las páginas «Puerto: explorar y colonizar» e «Imperio: el panel de control» mencionan los artefactos y el Archivo, sin cifras
- v268: `GUIDE` · esas dos páginas dicen que el Archivo se abre desde el icono de la cabecera (entre las recompensas y la guía), sin cifras
- v273: `GUIDE` · «Puerto: explorar y colonizar» explica el cambio de colonia en el mapa (casilla o pulsación larga), el aro de la colonia actual y la línea de alcance, sin cifras
- v281: `GUIDE` · «Puerto: saqueos» menciona la casilla «Invertir» de los títeres (niveles de mina pagados), sin cifras
- v279: `GUIDE` · «Imperio: el panel de control» menciona la tarjeta Títeres de Estadísticas, sin cifras
- v278: `GUIDE` · «Puerto: saqueos» añade un párrafo sin cifras: el títere crece solo, paga tributo, dónde se ve su ficha y que el puesto de avanzada no produce
- v271: `GUIDE` · «Rebelión y sucesos» explica el acelerador temporal de los hallazgos de recursos e «Imperio: el panel de control» menciona Mejoras temporales (aceleradores y bonos activos), sin cifras

- v286: `GUIDE` · «Puerto: saqueos» añade que la cultura también sale de los edificios de los títeres y que «Invertir» permite levantar universidad, ocio y parque, sin cifras
- v289: `GUIDE` · «Puerto: saqueos» explica el control de zona, la relación de los títeres y la rebelión; «Imperio: el panel de control» dice que la tarjeta Títeres muestra control y relación, sin cifras
- v284: `GUIDE` · «Puerto: saqueos» explica la cultura (origen, gasto, devolución y tope) e «Imperio: el panel de control» menciona la tarjeta Cultura, sin cifras

- v291: `GUIDE` · «Puerto: saqueos» e «Imperio: el panel de control» presentan el control como algo de la zona (insignia en el mapa, desplegable por zona), sin cifras
- v295: `GUIDE` · «Puerto: explorar y colonizar» explica la insignia partida de rasgo y puesto de avanzada y la tarjeta única, sin cifras
- v297: `GUIDE` · «Puerto: saqueos» dice que el títere se distingue por su color azul (ya no por la marioneta), sin cifras
- v298: `GUIDE` · «Astillero: naves» nombra al misionero y «Puerto: saqueos» explica los nativos civilizados (Civilizar, Pueblos civilizados, Invertir, control de zona y asimilar), sin cifras
- v305: `GUIDE` · «Puerto: explorar y colonizar» dice que solo se explora una zona con niebla si toca otra ya descubierta, sin cifras
- v303: `GUIDE` · «Astillero: naves» explica el coste en cultura del misionero y «Puerto: saqueos» el envío de varios misioneros y que la misión ya no cuesta cultura, sin cifras

- v320: `GUIDE` · «Colonia: construir» explica las políticas de colonia (tarjeta «Política», primera gratis, cambio con coste y enfriamiento), sin cifras
- v323: `GUIDE` · «Imperio: el panel de control» describe las cinco sub-pestañas de Imperio (Producciones, Flota, Eventos, Colas, Otros) con el Archivo de artefactos en párrafo aparte, sin cifras

- v324: `GUIDE` · «Imperio: el panel de control» sin Otros: las mejoras temporales pasan al párrafo de Producciones, tras la gráfica

- v325: `GUIDE` · «Colonia: construir» explica los gobernadores (cupo por Centro de mando, tareas, una por tarea, enfriamiento al cambiar), sin cifras
- v332: `GUIDE` · «Rebelión y sucesos» explica la expedición lunar antes de la base lunar (cadena de pasos en lugar de los edificios, un explorador por paso), sin cifras
- v334: `GUIDE` · «Rebelión y sucesos» añade las señales lunares (explorarlas con un explorador, recursos, artefacto en los restos de nave, desaparecen), sin cifras
- v335: `GUIDE` · «Objetivos y El Arca» explica los desafíos de hoy (metas cortas posibles, se renuevan cada día, recursos y acelerador extra), sin cifras
- v342: `GUIDE` · la primera página explica las dos sub-pestañas de Mercado (Contrabando e Intercambios) y la ⓘ del Contrabando, sin cifras
- v344: `GUIDE` · «Imperio: el panel de control» dice que la relación de cada títere sale en rojo, amarillo o verde, sin cifras
- v347: `GUIDE` · «Objetivos y El Arca» explica los retos de la semana (metas más largas, se renuevan cada lunes, aceleradores y escudo al completarlos todos), sin cifras
## scroll.js
- (arranque) añade la clase `sc` a `<html>`; style.css (`html.sc #app`) hace de `#app` un contenedor fijo con scroll y deja el documento sin scroll · ya no redefine `window.scrollY` ni `window.scrollTo` (v136): `trade`, `diplomacy`, `dismantle`, `demolish` y `recall` guardan y restauran el scroll con `const y=$('#app').scrollTop;change();$('#app').scrollTop=y` y `go` de ui-core hace `$('#app').scrollTop=0` · ya no hay interruptor `SCON`

## totop.js
- `ttOk()` · V,SUBP,SUBE · ¿es una vista con botón de subir? (Colonia, Laboratorio, Puerto → Astillero y Lugares, Imperio → Estadísticas y Eventos) · `ttUp()` sube `#app` al inicio con scroll suave · `ttRef()` muestra u oculta `#tt` (scroll de `#app` > 300, `ttOk`, sin modal abierta); la llama el `scroll` de `#app` y un `setInterval` de 400 ms · botón `#tt` creado al cargar en `<body>`; solo lectura, nada se guarda

- v322: `ttOk()` devuelve siempre true: el botón ▴ sale en todas las vistas (solo con el scroll de `#app` > 300 y sin modal)

## render.js
- `render()` · guarda `#app.scrollTop` antes de repintar y lo restaura al final (v174; el scroll no se mueve solo) · pantalla de login: código escapado con `escH` (máx. 40), aviso `cdHint`/`cdWeak` y botón `cdGen` · S.cs · p.nj · cabecera: `v${BUILD}` junto al estado de guardado (v155) · botón 📖 de la guía a la derecha de la 🏅 (`openGuide`, con puntito `gdd` si `gdNew()`) · el menú de secciones llama a `tabGo` · → tabVis,tabAct,warn,planet,orb,selPlanet,openBk,openObj,openGuide,gdNew,load,logout,view,arkIc
- `tick(skip)` · S.sh · p.rb,p.st,p.b · → warnP,lv,afford,fmt,fmtT,rbT,defRed,advance,obReady,avSet,prgUpd
- `avTx(s)` · texto corto de un tiempo (45 s, 3 min, 2 h) · `avSet(b,c,p)` · añade « · en X» / «Sube el Almacén» / «Sin producción» al botón deshabilitado por recursos (solo `build`, `research`, `ship`, sin hijos); guarda el texto original en `data-t0` y lo restaura al poder pagar · → avT,avTx
- v210: `render()` pone o quita la clase `inv` de `<html>` según `ivOn()` y pinta `ivTop()` en la fila del Arca y la red

- v256: `render()` pinta `gly('moon')` en la cabecera, a la derecha de `arkIc(p)`, si `p.mn`; `view` ya no pinta la línea «Esta colonia tiene una luna» de Colonia (ui-views.js)
- v268: `render()` pinta entre la medalla de recompensas y el 📖 el icono `relic` con `onclick="afOpen()"` (relics.js; sin contador desde v293)
- v293: `render()` pinta tras el Archivo la cultura (icono `culture` y `#cun`; no se toca) · `tick` · S.cu · escribe «saldo/coste siguiente» en `#cun`, en verde si alcanza · → cuCo,fmt,semC
- v306: `tick` recorre `[data-rc]` (casillas y botones de `rcSt`, levels.js) y pone su estilo verde o gris según `afford(R(p),coste)` y la cultura (`data-rcu`)
- v212: `render()` pone `data-pid` en las pastillas de colonia y `gmBd()` en la fila del Arca y la red · `tick` llama primero a `gmTick()`
- v345: `tick(skip)` · si, sin `skip`, algún `[data-cd]` (enfriamiento en rojo de policy.js/staff.js) ha vencido, llama a `render()` y, si la modal `#gvm` estaba abierta, a `gvOpen()`

## main.js
- (arranque) setInterval(()=>tick(),1000);
- (arranque) setInterval(()=>{if(dirty)save()},15000);
- (arranque) document.addEventListener('visibilitychange',()=>{if(documen… (oculta: guarda si dirty; visible: seBack)
- (arranque) setInterval(()=>{if(!document.hidden)seCheck()},20000);
- (arranque) render();
- (arranque) if(code)load(code);

## test/smoke.html (herramienta aparte; no es un módulo ni entra en `MODS`)
- (script inline) `run()` · abre `../index.html` en un iframe (el código se ejecuta dentro con `ev(c,v)`, que inyecta una etiqueta `script` en línea; no usa `eval`, que la CSP prohíbe), anula `fetch`/`save`/`seClaim`/`seCheck`/`checkNew`/`autoBackup` dentro de él, inyecta el JSON elegido en `S` (`prep`, `norm` por colonia, `advance`) y recorre colonias × pestañas (`selPlanet`, `go`, `tick`) y el modal `openObj` · localStorage: guarda, borra y restaura `je_code`,`je_v`,`je_sp` · informa de errores de JS, pestañas vacías y textos con undefined/NaN · `scan(mods)` (async, solo lectura): con `fetch` (sin caché: `cache:'no-store'` y `?t=` con la hora) lee `../js/<m>.js` de cada módulo de `MODS` del iframe y busca por línea `confirm(`/`alert(`/`prompt(` y los emojis (mismo rango que CONVENTIONS); cada búsqueda es un paso más, en ✗ con `archivo.js:línea` y fragmento si hay coincidencias o no se puede leer un archivo · `esc(s)` escapa HTML para los fragmentos

- v322: `TABS` añade Imperio · Flota e Imperio · Otros (Estadísticas pasa a Producciones): 12 vistas por colonia

## tools/strips.html, strips2.html, convert.html y sim.html (herramientas aparte; no son módulos ni entran en `MODS`)
- `strips.html` · arrastras las variantes (1.png, 2.png…) de UN edificio y descarga la tira `<id>.webp` (cada variante recortada al centro a 128×128, en orden alfabético del nombre) · no toca el juego ni localStorage
- `strips2.html` · arrastras UNA imagen y genera N variantes (2-5) con filtros de canvas (brillo, saturación, contraste y resplandor, de menos a más; slider de diferencia) y descarga la tira `<id>.webp` · no toca el juego ni localStorage
- `convert.html` · arrastras varias imágenes y las convierte a WebP 128×128 (recorte cuadrado al centro); un campo de nombre por imagen (el id) y descarga individual o de todas · no toca el juego ni localStorage
- `sim.html` · simulador de ritmo: abre `../index.html` en un iframe oculto, quita `je_*` de localStorage (y los restaura), anula `save`/`seClaim`/`seCheck`/`checkNew`/`autoBackup`/`toast`/`render`/`tick` y sustituye `Date.now` (reloj simulado) y `Math.random` (semilla) dentro del iframe; inyecta el script `#bot` como `<script>` en línea del documento del iframe (no con `eval`, que la CSP de `index.html` prohíbe) (`SIM`: `init`, `run(n)`, `report`) que parte de `newGame()`+`prep()` o de un JSON exportado y avanza con `advance` en pasos de 60 s (por debajo de los 120 s que exigen ataques y contraataques) · el bot voraz (`bot`) usa solo funciones globales del juego: `build`/`lvWhy`, `research`/`rsWhy` (abre antes los bloques con `w`, `o`, `z`), `ship`, `send` (explorar zonas, planetas y puestos; colonizar), `raid`, `dpPay`, `repair` (en la cola de obras, o `p.rr` si el código es anterior a v153), `refugee(1)` y `arkBuy` (con `SP` en el Hogar); no encola, no usa aceleradores, objetivos, comercio, suministros ni escudo · informa de hitos con su hora (`hits`), una fila por día (`row`), motivos de atasco (`why`, solo cuando no hay nada en marcha ni acción) y acciones bloqueadas (`nb`), y de los fallos del bot (`ER`) · no toca el juego, Firebase ni archivos · v243: el bot usa la flota del Hogar (`S.cs[0].fl`), construye las naves solo en el Hogar, envía desde él (`need(u,SP)`) y la tabla suma `flSum`; ya no lee `S.fleet`
- v305: `exT` solo lista zonas con niebla que cumplan `fgAdjWhy` (contiguas a una desvelada); sin eso, `send` las rechazaba sin avisar al bot
- v316: la cabecera ya no escribe «Red interplanetaria» junto al icono de red

## v318 (sustituye a lo que digan las secciones anteriores)
- state.js: `V` admite `k` (Mercado); `TABMAP.x` = `['k']`
- ui-core.js: `tabVis('k')` (Tácticas comerciales) sustituye a `tabVis('x')`
- ui-views.js: `view` pinta `tradeView` con `V==='k'`; `empireView` sin Comercio
- render.js: menú con Mercado; `tick` ya no escribe «ataque cada ~…»
- events.js: `exEvt` llama a `afDrop()` en anomalía y ruinas · → afDrop
- data.js: `LVP.af[0]` = .35
- dominion.js: `dmZ()` la zona 0 siempre en `dom`; `anc` = `dom` (sin zonas con colonia)
- v319: `GUIDE` (guide.js) al día con v318 (Mercado; punto de partida para someter y construir)

## v337 (comercio por misión)
- data.js: `LVP.bt` = [.5,.05,3,.3,.15,10] (fracción del margen con buena relación, margen extra por saqueo recordado, saqueos que cierran, tope de abundancia, bonus de rasgo de zona, divisor de la diferencia de riqueza)
- rules.js: `bzE(u,i)` abundancia · `bzP(u,i)` precio local · `bzRel(u)` `{ok,mg,tx}` (títeres y pueblos por `dmRl`; rivales por `cxN`) · `bzR(u,a,b)` tasa · `bzBm(a,b)` tasa del Mercado negro · `bzCap(n)` carga de `n` Cargueros (`xfCg`)
- engine.js: `done(m)` llama a `bzDone` con `m.k==='q'`
- recall.js: `rcFind`, `rcEx` y `msSq` aceptan `q`; `rcT` y `rcOff` la tratan como un saqueo (×2); `RCK.q` «comercio»; `rcOpen` («Vuelven tus N Cargueros»); `rcDone` rama `w:'q'` devuelve `m.f` y `m.res` a la colonia de origen
- map.js: `MPK.q`, `MPF.q` y pastilla «Comercio» en Misiones; `mpDur` y `mpDot` como un saqueo; `mpShip` dice «Comerciando» y usa `bzTx`
- stats.js: `statsFl` cuenta los Cargueros de las misiones `q` y de sus vueltas
- ui-core.js: `stripL` dice «Comerciando con»
- ui-views.js: `tradeView` pasa a «Mercado negro» (texto: instantáneo, sin Cargueros) y añade `bzView(p)`; `queueView` y `missionsView` pintan las misiones `q` con la imagen del Carguero, icono `cargo` y `bzTx`; en Colas llevan a Mercado; `msSq` acepta `q`
- index.html: `barter` en `MODS` tras `trade`; BUILD 337

## v338 (Mercado en dos sub-pestañas)
- barter.js: `SUBK` ('c' Contrabando, 'i' Intercambios; solo de sesión, no se guarda) · `bzTabs()` fila de sub-pestañas · `bzTab(k)` cambia y repinta; la tarjeta de `bzView` se titula «Intercambios»
- ui-views.js: `tradeView` pinta `bzTabs()` y, según `SUBK`, `bzView(p)` o la tarjeta del comercio de siempre (titulada «Contrabando en …»); `queueView` pone `SUBK='i'` al tocar una misión de comercio
- ui-core.js: `tabGo('k')` pone `SUBK='c'` (primera sub-pestaña, como manda CONVENTIONS)
- index.html: BUILD 338

## v341 (Contrabando)
- trade.js: ver sección trade.js (sliders enlazados, tasa en grande, aviso de almacén, ⓘ `bmInfo`); ui-views.js: `tradeView` = `bzTabs()` + `bzView(p)` o `tcView(p)`; index.html: BUILD 341

## v339 (Intercambios)
- barter.js: `bzView(p)` ya no pinta la tarjeta explicativa (solo las fichas o el aviso de que no hay nadie al alcance); `bzCard` pone debajo solo «Contrabando: 1 X → Y Z» y su `onclick` es `bzOpen(id,i,j)` con el mejor par; `bzOpen(id,a,b)` abre el modal con esos recursos (por defecto metal → cristal)
- index.html: BUILD 339

## v349 (tablet)
- map.js: `mpBg` pinta las nebulosas en un lienzo de 1024 px y las pone como `<image>` (data:) · `mpSoon()` agrupa `mpApply` a uno por fotograma (`MPA`; lo usa `mpMv`) · `mpApply` solo reescala los elementos si cambian zoom o tamaño (`data-k` del SVG)
- style.css: `html.sc #app` a todo el ancho con el contenido centrado por relleno; `nav` con los botones en una columna de 640 px
