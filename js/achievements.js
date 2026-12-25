/* achievements.js — Logros de la cuenta (sección Logros del menú de la cuenta): ganar partidas de cada tipo y ganar N partidas, y logros de partida (saquear, comerciar, espiar, explorar, completar cada tipo de lugar de interés, civilizar nativos y someter puestos N veces entre todas tus partidas; completar el Arca, el Libro de crónicas, llegar a la nueva galaxia y reunir los artefactos) logros de contadores de partida (refugiados, edificios, investigaciones, naves, misiones, saqueo, tributos, encargos, Contrabando, desafíos, retos y objetivos) y logros de pico («máximo»: el valor más alto que alcanzas en una sola partida, como colonias a la vez, zonas dominadas, tecnologías al máximo o producción por hora) logros del grupo Edificios (familias de edificios al máximo, maravillas y ciudad perfecta) y logros de cuenta (partidas creadas, `cuentas/<id>/pc`; victorias por derrotar a la IA y por el Arca; amigos; nivel de la cuenta, calculado de los puntos de los demás logros). Casillas grises que se iluminan al desbloquearse; al tocar una sale cómo se logra, cuándo se desbloqueó y los puntos que da. Los puntos de los logros desbloqueados suman el nivel de la cuenta (caja con estrella y barra sobre los logros): subir del nivel N al siguiente cuesta `ACHN`×N puntos. Cada logro puede llevar su imagen en las tiras `img/strips/achievements<n>.webp` (strips.js: casillas cuadradas de 256 px, en tandas de 60; se cargan al abrir Logros por primera vez; si falta la tira, un icono de `GLY`). Los logros se muestran agrupados por temática (`ACHG`), cada tema con su «x/y» y de más básico a más difícil, y el título de la sección lleva «x de y desbloqueados». Textos a aprobar.
 * Lee/escribe: Firebase cuentas/<id>/vg/<idPartida> = {t,s?,a?,x?} (una victoria: ms, clave de semilla, 1 si había rival IA y `x` = 'i' si ganaste derrotando a la IA o 'a' llegando con el Arca; público, como el resto del perfil, para que otros jugadores vean los logros; lo escribe `achReg` con `acPatch`) Firebase cuentas/<id>/pg/<idPartida> = {t, y marcadores de 2-3 letras minúsculas con un entero de 1 a 1.000.000} (foto pública de los marcadores de una partida: contadores de `S.cnt` (saqueos, intercambios, espionajes, exploraciones, lugares de interés completados por tipo, civilizaciones y sumisiones), hitos de 1 (Arca, nueva galaxia, 12 artefactos, Libro de crónicas, bloques de tecnología, colonia con todos los edificios, luna, puesto de avanzada) y picos calculados del estado (`achDv`: colonias, planetas, zonas, vasallos, tecnologías al máximo, políticas, gobernadores y producción por hora); la reescribe `achPg`, como mucho cada 5 min por partida, solo si algo cambió y sin bajar nunca un valor) y, en el índice de la cuenta (games.js), `w` = ms de una victoria que no se pudo registrar y `achSync` reintenta. Los logros no se guardan: se calculan al leer desde `vg` y `pg`, así que una victoria o una partida no cuenta dos veces y un logro nuevo se aplica a lo ya registrado. Variables de módulo: ACHS (logro abierto, por defecto el primero); nada en S ni localStorage.
 * NO debe: escribir en S (solo la lee para la foto de partida; las funciones de otros módulos que usa `achDv` solo se llaman en ejecución), definir reglas de juego ni escribir fuera de cuentas/<id>/vg, /pg, /pc y /vis. Logros nuevos: desbloqueados que no están en `cuentas/<id>/vis` ({<clave>:1, _:1}; `_` = la cuenta ya se marcó una primera vez). */
let ACHS='g1';
const /* Qué es ganar (lo dice la ficha de Primera victoria) */
ACHW='Ganar es derrotar al Dominio Vorn (si la partida lo cuenta como victoria) o llegar con el Arca a la nueva galaxia y confirmar «Un nuevo comienzo».',
/* Logros de partida [clave, nombre, icono, color, contador de la foto `pg`, lo que exige, puntos, cómo se logra]: sa saqueos, ic intercambios (el Contrabando no cuenta), sn espionajes (sondeos a la IA y exploraciones de puestos rivales), ex exploraciones, an/ru/re/ab anomalías, ruinas, restos y puestos abandonados completados, ci civilizar nativos y su someter puestos con éxito (suman entre todas las partidas); ar Arca completa, gx llegada a la nueva galaxia, af los 12 artefactos y cr Libro de crónicas completo (1 en una sola partida) */
ACHP=[['sa10','Saqueador','raid','#ff8a8a','sa',75,5,'Saquea con éxito 75 veces, sumando todas tus partidas.'],
['sa50','Asaltante veterano','raid','#ff8a8a','sa',300,10,'Saquea con éxito 300 veces, sumando todas tus partidas.'],
['sa200','Terror de la galaxia','raid','#ff8a8a','sa',1000,20,'Saquea con éxito 1.000 veces, sumando todas tus partidas.'],
['tr10','Mercader','cargo','#76d6f2','ic',50,5,'Completa 50 intercambios en el Mercado (el Contrabando no cuenta), sumando todas tus partidas.'],
['tr50','Magnate del comercio','cargo','#76d6f2','ic',200,10,'Completa 200 intercambios en el Mercado (el Contrabando no cuenta), sumando todas tus partidas.'],
['tr200','Rey del mercado','cargo','#76d6f2','ic',750,20,'Completa 750 intercambios en el Mercado (el Contrabando no cuenta), sumando todas tus partidas.'],
['sn10','Espía','eye','#b9a2ff','sn',30,5,'Espía con éxito 30 veces, sumando todas tus partidas: explorar un puesto rival o sondear al Dominio Vorn.'],
['sn50','Ojo avizor','eye','#b9a2ff','sn',100,15,'Espía con éxito 100 veces, sumando todas tus partidas: explorar un puesto rival o sondear al Dominio Vorn.'],
['sn200','Maestro espía','eye','#b9a2ff','sn',200,25,'Espía con éxito 200 veces, sumando todas tus partidas: explorar un puesto rival o sondear al Dominio Vorn.'],
['ex25','Explorador','scout','#5be3b0','ex',60,5,'Explora con éxito 60 planetas, zonas o puestos, sumando todas tus partidas.'],
['ex100','Cartógrafo estelar','scout','#5be3b0','ex',200,10,'Explora con éxito 200 planetas, zonas o puestos, sumando todas tus partidas.'],
['ex200','Cartógrafo legendario','scout','#5be3b0','ex',500,20,'Explora con éxito 500 planetas, zonas o puestos, sumando todas tus partidas.'],
['an5','Observador de anomalías','anomaly','#b9a2ff','an',10,5,'Completa 10 anomalías, sumando todas tus partidas.'],
['an20','Analista de anomalías','anomaly','#b9a2ff','an',40,15,'Completa 40 anomalías, sumando todas tus partidas.'],
['an50','Maestro de anomalías','anomaly','#b9a2ff','an',100,25,'Completa 100 anomalías, sumando todas tus partidas.'],
['ru5','Excavador','city','#e8a86a','ru',10,5,'Completa 10 ruinas, sumando todas tus partidas.'],
['ru20','Arqueólogo','city','#e8a86a','ru',40,15,'Completa 40 ruinas, sumando todas tus partidas.'],
['ru50','Gran arqueólogo','city','#e8a86a','ru',100,25,'Completa 100 ruinas, sumando todas tus partidas.'],
['re5','Rescatador','ship','#8fa3c8','re',10,5,'Completa 10 restos de batalla, sumando todas tus partidas.'],
['re20','Recuperador de restos','ship','#8fa3c8','re',40,15,'Completa 40 restos de batalla, sumando todas tus partidas.'],
['re50','Chatarrero legendario','ship','#8fa3c8','re',100,25,'Completa 100 restos de batalla, sumando todas tus partidas.'],
['ab5','Buscador de puestos','cargo','#76d6f2','ab',10,5,'Completa 10 puestos abandonados, sumando todas tus partidas.'],
['ab20','Rastreador de puestos','cargo','#76d6f2','ab',40,15,'Completa 40 puestos abandonados, sumando todas tus partidas.'],
['ab50','Dueño de lo abandonado','cargo','#76d6f2','ab',100,25,'Completa 100 puestos abandonados, sumando todas tus partidas.'],
['ci5','Primeros contactos','native','#b57bff','ci',10,5,'Civiliza con éxito a los nativos de 10 planetas, sumando todas tus partidas.'],
['ci20','Civilizador','native','#b57bff','ci',30,15,'Civiliza con éxito a los nativos de 30 planetas, sumando todas tus partidas.'],
['ci50','Madre de pueblos','native','#b57bff','ci',75,25,'Civiliza con éxito a los nativos de 75 planetas, sumando todas tus partidas.'],
['su5','Mano de hierro','puppet','#5be3b0','su',10,5,'Somete con éxito 10 puestos rivales, sumando todas tus partidas.'],
['su15','Puño imperial','puppet','#5be3b0','su',30,15,'Somete con éxito 30 puestos rivales, sumando todas tus partidas.'],
['su40','Soberano de puestos','puppet','#5be3b0','su',80,25,'Somete con éxito 80 puestos rivales, sumando todas tus partidas.'],
['arca','Arca completa','ark','#e8a86a','ar',1,40,'Completa las seis partes del Arca en una partida.'],
['gal','Hacia el horizonte','planet','#76d6f2','gx',1,50,'Llega con el Arca a la nueva galaxia en una partida.'],
['art','Coleccionista','relic','#76d6f2','af',1,35,'Reúne los doce artefactos en una partida.'],
['cr','Cronista','chron','#e8a86a','cr',1,40,'Completa el Libro de crónicas de una partida. Con rival IA incluye la caída del Dominio Vorn; sin rival, no hace falta esa página.']],
/* Logros de pico («máximo»), mismos campos que ACHP: el valor es el más alto que llega a tener una sola partida (`achDv`), no la suma de las partidas. co colonias a la vez, pe planetas explorados, zv zonas desveladas, zm zonas dominadas, vs vasallos a la vez, tc tecnologías al máximo, bw/bo/bz bloque Militar/Economía/Expansión completo, ed colonia con todos los edificios al máximo, po políticas distintas, gv tareas de gobernador cubiertas, lx expedición lunar, lb edificios lunares, pu puesto de avanzada, wf/wq/wx/wy cada maravilla construida, hm/hc/hg producción por hora de metal, cristal y gas, sin el multiplicador de los ritmos rápidos */
ACHM=[['co3','Colono','planet','#5be3b0','co',4,5,'Llega a tener 4 colonias a la vez en una partida (las ocupadas no cuentan).'],
['co5','Red de colonias','planet','#5be3b0','co',6,15,'Llega a tener 6 colonias a la vez en una partida (las ocupadas no cuentan).'],
['co8','Imperio planetario','planet','#5be3b0','co',7,30,'Llega a tener 7 colonias a la vez en una partida (las ocupadas no cuentan).'],
['pe10','Curioso','scout','#5be3b0','pe',20,5,'Explora 20 planetas en una partida.'],
['pe20','Conocedor de mundos','scout','#5be3b0','pe',25,10,'Explora 25 planetas en una partida.'],
['pe30','Todos los mundos','scout','#5be3b0','pe',30,20,'Explora los 30 planetas en una partida.'],
['zv5','Zonas descubiertas','map','#76d6f2','zv',10,5,'Desvela 10 zonas del mapa en una partida.'],
['zv12','Cartógrafo de zonas','map','#76d6f2','zv',16,10,'Desvela 16 zonas del mapa en una partida.'],
['zv20','Dueño del mapa','map','#76d6f2','zv',21,25,'Desvela 21 zonas del mapa en una partida.'],
['zm1','Dominio en marcha','outpost','#5be3b0','zm',3,10,'Domina 3 zonas a la vez (sometiendo sus puestos rivales o con un puesto de avanzada) en una partida.'],
['zm4','Gobernador del sector','outpost','#5be3b0','zm',7,20,'Domina 7 zonas a la vez en una partida.'],
['zm8','Hegemón','outpost','#5be3b0','zm',12,35,'Domina 12 zonas a la vez en una partida.'],
['vs1','Vasallaje','puppet','#5be3b0','vs',4,10,'Ten 4 vasallos a la vez (puesto sometido o pueblo civilizado) en una partida.'],
['vs4','Corte de vasallos','puppet','#5be3b0','vs',8,20,'Ten 8 vasallos a la vez en una partida.'],
['vs8','Corte imperial','puppet','#5be3b0','vs',14,30,'Ten 14 vasallos a la vez en una partida.'],
['tc5','Estudioso','research','#76d6f2','tc',10,10,'Lleva 10 tecnologías a su nivel máximo en una partida.'],
['tc15','Sabio','research','#76d6f2','tc',20,20,'Lleva 20 tecnologías a su nivel máximo en una partida.'],
['tcall','Omnisciente','research','#76d6f2','tc',Object.keys(T).length,50,'Lleva todas las tecnologías a su nivel máximo en una partida.'],
['bw','Maestría militar','tgw','#e8a86a','bw',1,25,'Lleva al máximo todas las tecnologías del bloque Militar en una partida.'],
['bo','Maestría económica','tgo','#8fa3c8','bo',1,25,'Lleva al máximo todas las tecnologías del bloque Economía en una partida.'],
['bz','Maestría de expansión','tgz','#b9a2ff','bz',1,25,'Lleva al máximo todas las tecnologías del bloque Expansión en una partida.'],
['ed','Ciudad perfecta','city','#e8a86a','ed',1,40,'Lleva todos los edificios de una colonia a su nivel máximo (sin contar los lunares ni el Portal al Arca).'],
['po2','Dos doctrinas','govern','#e8a86a','po',2,10,'Ten 2 políticas distintas a la vez en tus colonias.'],
['po3','Tres doctrinas','govern','#e8a86a','po',3,15,'Ten 3 políticas distintas a la vez en tus colonias.'],
['po4','Todas las doctrinas','govern','#e8a86a','po',4,25,'Ten las 4 políticas distintas a la vez en tus colonias.'],
['gv','Gabinete completo','govern','#e8a86a','gv',3,15,'Ten gobernadores en las tres tareas (producción, obras y defensa) a la vez, repartidos entre tus colonias.'],
['lx','Pionero lunar','moon','#8fa3c8','lx',1,15,'Completa la expedición lunar en una colonia.'],
['lb','Base lunar completa','moon','#8fa3c8','lb',1,25,'Construye los cinco edificios lunares en una misma colonia.'],
['pu','Fortaleza avanzada','shield','#5be3b0','pu',1,25,'Ten un puesto de avanzada con guarnición y con Torretas y Escudo al máximo.'],
...[['mwf','Forjador de estrellas','build','wf','la Forja Estelar'],['mwq','Sede del saber','research','wq','el Gran Ateneo'],['mwx','Bastión en órbita','shield','wx','el Bastión Orbital'],['mwy','Jardinero de mundos','culture','wy','el Jardín de los Mundos']].map(([k,n,g,s,t])=>[k,n,g,'#e8a86a',s,1,30,`Construye ${t} en una partida.`]),
...[['qm','hm','metal','build','#e8a86a',['Fundición','Gran fundición','Titán del metal'],[1e5,3e5,7e5]],['qc','hc','cristal','anomaly','#76d6f2',['Cristalería','Gran cristalería','Titán del cristal'],[6e4,18e4,42e4]],['qg','hg','gas','storm','#b9a2ff',['Extractor','Gran extractor','Titán del gas'],[3e4,9e4,21e4]]].flatMap(([k,s,r,g,c,nm,qs])=>qs.map((q,i)=>[k+(i+1),nm[i],g,c,s,q,[5,15,30][i],`Alcanza ${String(q).replace(/\B(?=(\d{3})+$)/g,'.')} de ${r} por hora entre todas tus colonias, en una partida (en los ritmos rápidos se descuenta su multiplicador).`]))],
/* Logros de contadores de partida, de suma entre partidas (mismos campos que ACHP): rf refugiados acogidos, bl edificios construidos, iv investigaciones, sh naves, mi misiones completadas, lo recursos saqueados, tb tributos cobrados, er encargos de vasallos, bu unidades de Contrabando, dc desafíos diarios, wc retos semanales, ob objetivos reclamados, pp puestos piratas derrotados, ls señales lunares exploradas, ip puntos de incursión destruidos, iw incursiones aplastadas, cq colonias conquistadas a la IA y pa puestos de avanzada construidos */
ACHC=[['rf1','Acogedor','refugee','#5be3b0','rf',10,5,'Acoge refugiados 10 veces, sumando todas tus partidas.'],
['rf2','Hogar de refugiados','refugee','#5be3b0','rf',30,10,'Acoge refugiados 30 veces, sumando todas tus partidas.'],
['rf3','Puerto de esperanza','refugee','#5be3b0','rf',75,20,'Acoge refugiados 75 veces, sumando todas tus partidas.'],
['bl1','Constructor','build','#e8a86a','bl',250,5,'Termina 250 obras de edificios, sumando todas tus partidas.'],
['bl2','Arquitecto','build','#e8a86a','bl',1000,10,'Termina 1.000 obras de edificios, sumando todas tus partidas.'],
['bl3','Maestro de obras','build','#e8a86a','bl',3000,20,'Termina 3.000 obras de edificios, sumando todas tus partidas.'],
['iv1','Investigador','research','#76d6f2','iv',100,5,'Completa 100 investigaciones, sumando todas tus partidas.'],
['iv2','Científico','research','#76d6f2','iv',300,10,'Completa 300 investigaciones, sumando todas tus partidas.'],
['iv3','Gran sabio','research','#76d6f2','iv',700,20,'Completa 700 investigaciones, sumando todas tus partidas.'],
['sh1','Astillero activo','ship','#8fa3c8','sh',300,5,'Construye 300 naves, sumando todas tus partidas.'],
['sh2','Flotista','ship','#8fa3c8','sh',2000,10,'Construye 2.000 naves, sumando todas tus partidas.'],
['sh3','Almirante de astillero','ship','#8fa3c8','sh',10000,20,'Construye 10.000 naves, sumando todas tus partidas.'],
['mi1','Mensajero','queue','#b9a2ff','mi',200,5,'Completa 200 misiones (las que llegan a su destino), sumando todas tus partidas.'],
['mi2','Capitán de rutas','queue','#b9a2ff','mi',1000,10,'Completa 1.000 misiones (las que llegan a su destino), sumando todas tus partidas.'],
['mi3','Leyenda de las rutas','queue','#b9a2ff','mi',3000,20,'Completa 3.000 misiones (las que llegan a su destino), sumando todas tus partidas.'],
['lo1','Rapiñador','raid','#ff8a8a','lo',100000,5,'Saquea 100.000 de recursos a puestos rivales, sumando todas tus partidas.'],
['lo2','Gran saqueador','raid','#ff8a8a','lo',500000,10,'Saquea 500.000 de recursos a puestos rivales, sumando todas tus partidas.'],
['lo3','Fortuna robada','raid','#ff8a8a','lo',2000000,20,'Saquea 2.000.000 de recursos a puestos rivales, sumando todas tus partidas.'],
['tb1','Cobrador','cargo','#e8a86a','tb',20,5,'Cobra 20 tributos exigidos a puestos rivales, sumando todas tus partidas.'],
['tb2','Recaudador','cargo','#e8a86a','tb',75,15,'Cobra 75 tributos exigidos a puestos rivales, sumando todas tus partidas.'],
['tb3','Gran recaudador','cargo','#e8a86a','tb',200,25,'Cobra 200 tributos exigidos a puestos rivales, sumando todas tus partidas.'],
['er1','Buen vasallo','errand','#5be3b0','er',5,5,'Cumple 5 encargos de tus vasallos, sumando todas tus partidas.'],
['er2','Hombre de confianza','errand','#5be3b0','er',20,15,'Cumple 20 encargos de tus vasallos, sumando todas tus partidas.'],
['er3','Protector de vasallos','errand','#5be3b0','er',50,25,'Cumple 50 encargos de tus vasallos, sumando todas tus partidas.'],
['bu1','Contrabandista','cargo','#76d6f2','bu',200000,5,'Recibe 200.000 unidades de recursos en el Mercado negro, sumando todas tus partidas.'],
['bu2','Traficante','cargo','#76d6f2','bu',1000000,10,'Recibe 1.000.000 unidades de recursos en el Mercado negro, sumando todas tus partidas.'],
['bu3','Barón del Mercado negro','cargo','#76d6f2','bu',4000000,20,'Recibe 4.000.000 unidades de recursos en el Mercado negro, sumando todas tus partidas.'],
['dc1','Constante','reward','#e8a86a','dc',10,5,'Reclama 10 desafíos diarios, sumando todas tus partidas.'],
['dc2','Disciplinado','reward','#e8a86a','dc',45,15,'Reclama 45 desafíos diarios, sumando todas tus partidas.'],
['dc3','Incansable','reward','#e8a86a','dc',120,30,'Reclama 120 desafíos diarios, sumando todas tus partidas.'],
['wc1','Semanal','reward','#e8a86a','wc',6,5,'Reclama 6 retos semanales, sumando todas tus partidas.'],
['wc2','Retador','reward','#e8a86a','wc',18,15,'Reclama 18 retos semanales, sumando todas tus partidas.'],
['wc3','Campeón de la semana','reward','#e8a86a','wc',45,30,'Reclama 45 retos semanales, sumando todas tus partidas.'],
['ob1','Aspirante','reward','#6fcf97','ob',15,5,'Reclama 15 recompensas de objetivos, sumando todas tus partidas.'],
['ob2','Cumplidor','reward','#6fcf97','ob',40,15,'Reclama 40 recompensas de objetivos, sumando todas tus partidas.'],
['ob3','Leyenda de objetivos','reward','#6fcf97','ob',90,30,'Reclama 90 recompensas de objetivos, sumando todas tus partidas.'],
['pp1','Cazapiratas','raid','#ff8a8a','pp',5,5,'Derrota 5 puestos piratas, sumando todas tus partidas.'],
['pp2','Perseguidor de piratas','raid','#ff8a8a','pp',20,15,'Derrota 20 puestos piratas, sumando todas tus partidas.'],
['pp3','Pesadilla de piratas','raid','#ff8a8a','pp',50,25,'Derrota 50 puestos piratas, sumando todas tus partidas.'],
['ls1','Oído lunar','moon','#8fa3c8','ls',5,10,'Explora 5 señales lunares, sumando todas tus partidas.'],
['ls2','Escucha de la luna','moon','#8fa3c8','ls',25,20,'Explora 25 señales lunares, sumando todas tus partidas.'],
['ls3','Voz de la luna','moon','#8fa3c8','ls',75,30,'Explora 75 señales lunares, sumando todas tus partidas.'],
['ip1','Defensor del sector','alien','#ff8a8a','ip',3,10,'Destruye 3 puntos de incursión alienígena, sumando todas tus partidas.'],
['ip2','Rompedor de incursiones','alien','#ff8a8a','ip',10,20,'Destruye 10 puntos de incursión alienígena, sumando todas tus partidas.'],
['ip3','Azote alienígena','alien','#ff8a8a','ip',30,30,'Destruye 30 puntos de incursión alienígena, sumando todas tus partidas.'],
['iw1','Incursión aplastada','shield','#76d6f2','iw',1,15,'Aplasta una incursión alienígena (destruye su último punto), sumando todas tus partidas.'],
['iw2','Muro del sector','shield','#76d6f2','iw',3,25,'Aplasta 3 incursiones alienígenas, sumando todas tus partidas.'],
['iw3','Guardián de la galaxia','shield','#76d6f2','iw',10,40,'Aplasta 10 incursiones alienígenas, sumando todas tus partidas.'],
['cq1','Conquistador','planet','#ff8a8a','cq',2,15,'Conquista 2 colonias al Dominio Vorn, sumando todas tus partidas (recuperar una tuya no cuenta).'],
['cq2','Caudillo','planet','#ff8a8a','cq',8,25,'Conquista 8 colonias al Dominio Vorn, sumando todas tus partidas.'],
['cq3','Emperador de colonias','planet','#ff8a8a','cq',20,40,'Conquista 20 colonias al Dominio Vorn, sumando todas tus partidas.'],
['pa1','Avanzadilla','outpost','#5be3b0','pa',3,5,'Construye 3 puestos de avanzada, sumando todas tus partidas.'],
['pa2','Cadena de puestos','outpost','#5be3b0','pa',12,15,'Construye 12 puestos de avanzada, sumando todas tus partidas.'],
['pa3','Red de avanzada','outpost','#5be3b0','pa',30,25,'Construye 30 puestos de avanzada, sumando todas tus partidas.']],
/* Logros de cuenta (campo `a`): pc partidas creadas (`cuentas/<id>/pc`), am amigos (de `am`) y lv nivel de la cuenta, calculado de los puntos de los demás logros (nunca de sí mismo ni de los de nivel) */
ACHA=[['pc1','Primeros pasos','plus','#5be3b0','pc',1,5,'Crea tu primera partida.'],
['pc2','Fundador de mundos','plus','#5be3b0','pc',5,10,'Crea 5 partidas en tu cuenta.'],
['pc3','Creador de universos','plus','#5be3b0','pc',15,15,'Crea 15 partidas en tu cuenta.'],
['am1','Primer amigo','friends','#5be3b0','am',1,5,'Ten 1 amigo en tu cuenta.'],
['am5','Buena compañía','friends','#5be3b0','am',5,10,'Ten 5 amigos a la vez.'],
['am10','Círculo estelar','friends','#5be3b0','am',10,15,'Ten 10 amigos a la vez.'],
['am25','Flota de amigos','friends','#5be3b0','am',25,20,'Ten 25 amigos a la vez.'],
['nv5','Veterano','star','#e8a86a','lv',5,10,'Llega al nivel 5 de la cuenta con los demás logros.'],
['nv10','Comandante','star','#e8a86a','lv',10,20,'Llega al nivel 10 de la cuenta con los demás logros.'],
['nv20','Leyenda de la galaxia','star','#e8a86a','lv',20,40,'Llega al nivel 20 de la cuenta con los demás logros.'],
['zy1','Cadete graduado','reward','#e8a86a','tu',4,10,'Completa las cuatro lecciones del tutorial.']],
/* Edificios sin maravillas ni lunares (marcador `x`+clave de la foto): los piden las familias de `ACHE` y el Portal al Arca */
ACHB=Object.keys(B).filter(k=>!B[k].wd&&!B[k].lu),
/* Familias del grupo Edificios [clave, nombre, icono, edificios, puntos]: todos al máximo, aunque sea en colonias o partidas distintas */
ACHE=[['min','Minas al máximo','build',['m','c','g'],20],['ind','Industria al máximo','cargo',['a','s','h','d','p'],30],['sci','Ciencia y mando al máximo','research',['z','l','u'],20],['cul','Cultura y bienestar al máximo','culture',['mu','o','k'],20],['def','Defensa al máximo','shield',['w','t','v'],20]],
/* Lista de logros: k clave (y de la imagen), n nombre, g icono, col color, q victorias que exige (de las que cumplen f), p puntos que da (de 5 a 50 según la dificultad: tabla fija en cada lista), f filtro de victoria {t,s,a}, d cómo se logra */
achList=()=>[...[1,5,10,25].map((q,i)=>({k:'g'+q,n:q>1?q+' victorias':'Primera victoria',g:'trophy',col:'#e8a86a',q,f:()=>1,p:[20,30,40,50][i],d:q>1?`Gana ${q} partidas, de cualquier tipo.`:'Gana una partida, de cualquier tipo. '+ACHW})),
{k:'sd_std',n:'Victoria estándar',g:'planet',col:'#8fa3c8',q:1,p:10,f:w=>!SDK.includes(w.s),d:'Gana una partida sin semilla (Estándar).'},
...SDK.map(k=>{const s=LVP.sd[k];return{k:'sd_'+k,n:'Victoria: '+s.n,g:s.g,col:s.c,q:1,f:w=>w.s===k,p:{h:20,x:20}[k]||10,d:`Gana una partida con la semilla ${s.n}.`}}),
{k:'rival',n:'Victoria sobre el rival',g:'alien',col:'#ff8a8a',q:1,p:20,f:w=>w.a===1,d:'Gana una partida con rival IA.'},
{k:'zz1',n:'Cultura en venta',g:'culture',col:'#b9a2ff',s:'cbm',q:1,p:20,d:'Gana una partida con el mercado de cultura.'},
{k:'zz2',n:'Más allá de la guerra',g:'ark',col:'#e8a86a',s:'nw',q:1,p:30,d:'Con rival IA y sin que derrotarla dé la victoria, gana con el Arca.'},
...ACHP.map(([k,n,g,col,s,q,p,d])=>({k,n,g,col,s,q,p,d})),
...ACHM.map(([k,n,g,col,s,q,p,d])=>({k,n,g,col,s,q,p,d,m:1})),
...ACHC.map(([k,n,g,col,s,q,p,d])=>({k,n,g,col,s,q,p,d})),
...ACHA.map(([k,n,g,col,a,q,p,d])=>({k,n,g,col,a,q,p,d,...(a==='lv'?{lv:q}:{})})),
...[1,3,10].map((q,i)=>({k:'vi'+q,n:['Vencedor del Dominio','Cazador de imperios','Fin del Dominio Vorn'][i],g:'alien',col:'#ff8a8a',q,p:[25,35,50][i],f:w=>w.x==='i',d:q>1?`Derrota ${q} veces al Dominio Vorn, en partidas distintas.`:'Gana una partida derrotando al Dominio Vorn.'})),
...[1,3,10].map((q,i)=>({k:'va'+q,n:['Hacia otra galaxia','Viajero del Arca','Gran migración'][i],g:'ark',col:'#e8a86a',q,p:[25,35,50][i],f:w=>w.x==='a'||(!w.x&&w.a!==1),d:q>1?`Gana ${q} partidas llegando con el Arca a la nueva galaxia y confirmando «Un nuevo comienzo».`:'Gana una partida llegando con el Arca a la nueva galaxia y confirmando «Un nuevo comienzo».'})),
...Object.values(SCN).map(x=>({k:x.ak,n:x.an,g:x.g,col:x.c,s:x.am,q:1,p:x.p,d:`Gana el escenario ${x.n}.`})),
...ACHE.map(([k,n,g,bs,p])=>{const t=bs.map(x=>B[x].n);return{k:'mx_'+k,n,g,col:'#ff9f43',a:'fam',bs,q:bs.length,p,d:`Lleva ${t.slice(0,-1).join(', ')} y ${t[t.length-1]} a su nivel máximo, aunque sea en colonias o partidas distintas.`}}),
{k:'mx_r',n:B.r.n+' al máximo',g:'city',col:'#ff9f43',s:'xr',q:1,p:30,d:`Lleva ${B.r.n} a su nivel máximo en una colonia.`},
{k:'mxall',n:'Obra completa',g:'city',col:'#ff9f43',a:'mx',of:[...ACHE.map(x=>'mx_'+x[0]),'mwf','mwq','mwx','mwy','ed'],q:ACHE.length+5,p:50,d:'Consigue todos los demás logros de Edificios, aunque sea en partidas distintas.'}];
/* Logros de un conjunto de victorias `vg` y de fotos de partida `pg` (por defecto, las del mismo perfil, `ACPG`): cada uno con `v` (cuántas victorias cumplen, lo sumado entre las partidas o, en los de pico, el máximo de una partida) y `t` (ms en que se alcanzó el número exigido, 0 si no; en los de partida, la hora de la foto que lo completó) */
function achCalc(vg,pg){const ws=Object.values(vg||{}).sort((a,b)=>a.t-b.t),ps=Object.values(pg||ACPG.get(vg)||{}).sort((a,b)=>a.t-b.t),ax=ACX.get(vg)||{},am=Object.values(ax.am||{}).sort((a,b)=>a-b),pc=ax.pc||0;const l0=achList().map(e=>{if(e.a==='pc')return{...e,v:pc,t:pc>=e.q?1:0};if(e.a==='am'){const t=(ax.ma||{})['a'+e.q]||(am.length>=e.q?am[e.q-1]:0);return{...e,v:t?e.q:am.length,t}}if(e.a==='tu'){const d=Object.values(TUT).map(x=>ps.find(o=>o[x.m])).filter(Boolean).map(o=>o.t).sort((a,b)=>a-b);return{...e,v:d.length,t:d.length>=e.q?d[e.q-1]:0}}if(e.a==='fam'){const d=e.bs.map(k=>ps.find(o=>o['x'+k])).filter(Boolean).map(o=>o.t).sort((a,b)=>a-b);return{...e,v:d.length,t:d.length>=e.q?d[e.q-1]:0}}if(e.a)return{...e,v:0,t:0};if(e.s){let v=0,t=0;for(const x of ps){const y=x[e.s]||0;v=e.m?Math.max(v,y):v+y;if(!t&&v>=e.q)t=x.t}return{...e,v,t}}const l=typeof e.f==='function'?ws.filter(e.f):[];return{...e,v:l.length,t:l.length>=e.q?l[e.q-1].t:0}});for(const e of l0)if(e.a==='mx'){const d=l0.filter(x=>e.of.includes(x.k)&&x.t).map(x=>x.t).sort((a,b)=>a-b);e.v=d.length;e.t=d.length>=e.q?d[e.q-1]:0}const bs=l0.filter(e=>!e.lv&&e.t).sort((a,b)=>a.t-b.t),bl=achLv(bs.reduce((a,e)=>a+e.p,0)).L;return l0.map(e=>{if(!e.lv)return e;let c=0,t=0;if(bl>=e.lv)for(const x of bs){c+=x.p;if(c>=achCum(e.lv)){t=x.t;break}}return{...e,v:bl,t}})}
const achIm=(e,s)=>{const c=STRIP_AT[e.k];return c&&stpOk(c,e.k)?stp(c,e.k,`width:${s}px;height:${s}px`):gly(e.g,Math.round(s*.8),e.col)},
achDet=(e,o)=>`<div class=row style="justify-content:flex-start;gap:12px"><div class="ai${e.t?'':' off'}" style="width:52px;height:52px">${achIm(e,52)}</div><div style="min-width:0"><b>${e.n}</b><span class=glf style="color:#e8a86a;margin-left:8px">${e.p} puntos</span><span class=st style="display:block">${e.d}</span></div></div><p class=st style="color:${e.t?'#6fcf97':'#e8a86a'}">${e.t>1?'Desbloqueado el '+new Date(e.t).toLocaleDateString('es-ES',{dateStyle:'long'}):e.t?'Desbloqueado':'Sin desbloquear'+(e.q>1?` · ${o?'lleva':'llevas'} ${Math.min(e.v,e.q)} de ${e.q}`:'')}</p>`;
/* Nivel de la cuenta: pasar del nivel N al N+1 cuesta ACHN×N puntos (10, 20, 30…), así que el nivel L empieza en ACHN×L×(L−1)/2 puntos (nivel 2: 10, 3: 30, 4: 60, 5: 100, 6: 150…); no tiene tope. `achLv(p)` da el nivel `L`, los puntos hechos del nivel `i` y los que pide `n` */
const ACHN=10,achCum=L=>ACHN*L*(L-1)/2,achPt=l=>l.reduce((a,e)=>a+(e.t?e.p:0),0);
function achLv(p){let L=1;while(p>=achCum(L+1))L++;return{p,L,i:p-achCum(L),n:ACHN*L}}
/* Nivel de la cuenta con esas victorias, y la estrella ámbar con el nivel dentro (como la de la caja de Logros, de `s` px) que se pinta junto al nombre de un jugador; sin nivel (todavía sin cargar) da '' o, con `ph`, un hueco del mismo tamaño para que la fila no se mueva */
/* Estrella de nivel: cada `ACHX` niveles cambia el metal (bronce, plata, oro) y, al completar los tres, la forma (`ACHF` formas en `GLY` st0..st6: estrella hueca, rellena, en círculo, en hexágono, con laureles, con alas y con corona; al acabar la lista vuelve a la hueca). `achSg(L,s)` da el icono y el número ya con su color y tamaño */
const ACHX=5,ACHF=7,ACHK=['#cd7f32','#c9d1dc','#f5c542'],ACHQ=[1,1,.78,.78,.78,.78,.7],ACHT=[6,6,6,6,6,6,22],achSg=(L,s)=>{const t=Math.floor((L-1)/ACHX),f=Math.floor(t/3)%ACHF,c=ACHK[t%3];return{i:gly('st'+f,s,c),b:`<b style="font-size:${Math.round(s*(L>99?.26:L>9?.32:.38)*ACHQ[f])}px;padding-top:${ACHT[f]}%;color:${f?'#1a1305':c}">${L}</b>`}};
const achOf=vg=>achLv(achPt(achCalc(vg))).L,achSt=(L,s,ph)=>{s=s||34;const w=`style="width:${s}px;height:${s}px"`;return L?`<span class=lvs title="Nivel ${L}" ${w}>${(g=>g.i+g.b)(achSg(L,s))}</span>`:ph?`<span class=lvs ${w}></span>`:''};
/* Caja de puntos y nivel: estrella ámbar con el nivel, puntos y barra del nivel actual */
const achBx=l=>{const v=achLv(achPt(l));return`<div class="card achs"><div class=achl>${(g=>g.i+g.b)(achSg(v.L,52))}</div><div style="min-width:0;flex:1"><b>${v.p} puntos</b><div class=achp><i style="width:${Math.round(v.i/v.n*100)}%"></i></div><span class=st style="display:block">${v.i} / ${v.n} para el nivel ${v.L+1}</span></div></div>`};
/* Temas de la cuadrícula [nombre, icono, color, prefijos de clave por orden]; dentro de cada tema, de más básico a más difícil: `ACHR` fija el escalón de los logros únicos y los de serie usan su posición en la serie (1, 2, 3…); un logro sin tema va a «Otros» */
const ACHG=[['Victorias','trophy','#e8a86a',['g','sd','rival','zz','vi','va']],['Combate','raid','#ff8a8a',['sa','pp','lo','ip','iw','cq','pu']],['Exploración','scout','#5be3b0',['ex','pe','zv','sn','an','ru','re','ab']],['Economía','cargo','#76d6f2',['tr','bu','tb','qm','qc','qg']],['Imperio','outpost','#5be3b0',['co','pa','zm','po','gv']],['Pueblos','native','#b57bff',['vs','su','ci','er','rf']],['Desarrollo','build','#e8a86a',['bl','iv','sh','mi','tc','tcall','bw','bo','bz']],['Edificios','city','#ff9f43',['mx','mwf','mwq','mwx','mwy','ed','mxall']],['Luna y Arca','ark','#8fa3c8',['ls','lx','lb','mx_r','arca','gal','art']],['Retos','reward','#e8a86a',['dc','wc','ob','cr','zx']],['Cuenta','friends','#5be3b0',['pc','am','nv','zy']]],
ACHR={mxall:99,mx:1,mx_r:2,sd:2,rival:2,zz:2,tcall:3,bw:2,bo:2,bz:2,ed:4,gv:2,lx:2,lb:3,pu:3,mwf:3,mwq:3,mwx:3,mwy:3,arca:3,gal:3,art:3,cr:3},achBs=k=>k==='mx_r'?k:k.startsWith('sd_')?'sd':k.startsWith('mx_')?'mx':k.replace(/\d+$/,'');
function achOrd(l){const n={},m=l.map((e,i)=>{const b=achBs(e.k);let gi=ACHG.findIndex(g=>g[3].includes(b));if(gi<0)gi=ACHG.length;n[b]=(n[b]||0)+1;return{e,gi,si:gi<ACHG.length?ACHG[gi][3].indexOf(b):0,r:ACHR[b]||n[b],i}});
return[...ACHG,['Otros','star','#8fa3c8',[]]].map((g,gi)=>({g,l:m.filter(x=>x.gi===gi).sort((a,b)=>a.r-b.r||a.si-b.si||a.i-b.i).map(x=>x.e)})).filter(x=>x.l.length)}
/* Texto «x de y desbloqueados» de unas victorias `vg`; `achCt()` lo pinta a la derecha del título de la sección (games.js) y `achRp` lo actualiza en sitio */
const achTx=vg=>{const l=achCalc(vg);return`${l.filter(e=>e.t).length} de ${l.length} desbloqueados`},achCt=()=>`<span id=acct>${ACC&&ACD===key()?achTx(ACC.vg):''}</span>`;
/* Caja de nivel, ficha y cuadrícula de las victorias `vg` con el logro abierto `sel`; con `fn` (nombre de la función que abre un logro) es la de otra cuenta: sin etiquetas «Nuevo» y sin marcar nada como visto */
function achGrid(vg,sel,fn){const l=achCalc(vg),x=l.find(e=>e.k===sel)||l[0];
/* Barra de progreso de los de acumular (`q`>1), solo en los tuyos sin desbloquear; el resto reserva el hueco para que todas las casillas midan igual */
const nw=new Set(fn?[]:achNew()),pb=e=>{if(fn||e.t||e.q<2)return'<span class="apb no"></span>';const p=Math.min(100,e.v/e.q*100);return`<span class=apb><i style="width:${p}%;min-width:${e.v>0?3:0}px;background:${semC(p,70,40)}"></i></span>`},bt=e=>`<button type=button class="ach${e.t?' on':''}${e.k===x.k?' sel':''}" onclick="${fn||'achSel'}('${e.k}')"><span class=ai>${achIm(e,44)}</span>${e.n}${pb(e)}${nw.has(e.k)?'<span class="glf en">Nuevo</span>':''}</button>`;
return`${achBx(l)}<div class="card achc">${achDet(x,fn)}</div><div class=achg>${achOrd(l).map(({g,l:a})=>`<div class=achh>${gly(g[1],16,g[2])}<b>${g[0]}</b><span>${a.filter(e=>e.t).length}/${a.length}</span></div>${a.map(bt).join('')}`).join('')}</div>`}
function achView(){if(!ACC||ACD!==key())return typeof FRE!=='undefined'&&FRE?`<p class=st>No se pudieron cargar tus logros.</p><button class=go style="width:auto;padding:10px 18px" onclick="frRetry()">Reintentar</button>`:'<p class=st style="text-align:center">Cargando…</p>';
stpLoad('achievements',achRp);return`<div id=achb>${achGrid(ACC.vg,ACHS)}</div>`}
/* Repinta en sitio (sin render, para no mover el scroll; conserva el de la cuadrícula, que es lo único que se desplaza: la caja de nivel y la ficha quedan fijas arriba) */
function achRp(){achDot();const e=$('#achb');if(e&&ACC){const g=e.querySelector('.achg'),y=g?g.scrollTop:0;e.innerHTML=achGrid(ACC.vg,ACHS);const n=e.querySelector('.achg');if(n)n.scrollTop=y;const t=$('#acct');if(t)t.textContent=achTx(ACC.vg)}}
function achSel(k){ACHS=k;achSee(k);achRp()}
/* Logros nuevos (desbloqueados sin abrir). Se llama cada segundo por el bolito del perfil: solo recalcula si cambian los datos de la cuenta */
let APN=['',[]];
function achNew(){if(!ACC||ACD!==key()||!ACC.id||!ACC.vis||!ACC.vis._)return[];const s=JSON.stringify([ACC.id,ACC.vg,ACC.pg,ACC.am,ACC.ma,ACC.pc]);if(s!==APN[0])APN=[s,achCalc(ACC.vg).filter(e=>e.t).map(e=>e.k)];return APN[1].filter(k=>!ACC.vis[k])}
/* Primera vez de una cuenta: todo lo ya logrado queda visto, sin avisar. La llaman `acLoad` y `acSetName` */
async function achSeed(){try{if(!ACC||!ACC.id||!ACC.vis||ACC.vis._)return;const ks=['_',...achCalc(ACC.vg).filter(e=>e.t).map(e=>e.k)],o={};for(const k of ks){ACC.vis[k]=1;o[`cuentas/${ACC.id}/vis/${k}`]=1}await acPatch(o)}catch(e){}}
function achSee(k){if(!achNew().includes(k))return;ACC.vis[k]=1;acPatch({[`cuentas/${ACC.id}/vis/${k}`]:1})}
/* Pone o quita en sitio el bolito de la pestaña Logros del menú */
function achDot(){const b=$('#gsl');if(!b)return;const i=b.querySelector('.fdt'),n=achNew().length;if(n&&!i)b.insertAdjacentHTML('beforeend','<i class=fdt></i>');else if(!n&&i)i.remove()}
/* Registra la victoria de la partida `g` (semilla `s`, rival `a`, ms `t`) en la cuenta, una sola vez por partida; avisa de los logros nuevos. true si queda registrada */
async function achReg(g,s,a,t,w){try{if(!ACC||ACD!==key())await acLoad();if(!ACC||ACD!==key()||!ACC.id)return false;if(ACC.vg[g])return true;
const v={t:t||Date.now()};if(SDK.includes(s))v.s=s;if(a===1)v.a=1;if(w==='i'||w==='a')v.x=w;const l0=achCalc(ACC.vg),b=new Set(l0.filter(e=>e.t).map(e=>e.k)),n0=achLv(achPt(l0)).L;
if(!await acPatch({[`cuentas/${ACC.id}/vg/${g}`]:v}))return false;
ACC.vg[g]=v;const l1=achCalc(ACC.vg),nw=l1.filter(e=>e.t&&!b.has(e.k)),n1=achLv(achPt(l1)).L;if(nw.length)toast((nw.length>1?'Logros desbloqueados: ':'Logro desbloqueado: ')+nw.map(e=>e.n).join(', ')+(n1>n0?` · Subes al nivel ${n1}`:''));achRp();return true}catch(e){return false}}
/* Foto de la partida abierta: picos y hitos de `achDv` y contadores de `S.cnt` y hitos (Arca, nueva galaxia, 12 artefactos, crónicas); solo los mayores que 0 */
/* Picos y hitos calculados del estado de la partida abierta (solo lectura; un fallo no rompe el guardado) */
const achDv=()=>{const o={};try{const cs=(S.cs||[]).filter(p=>!p.oc),st=(k,v)=>{v=Math.min(1e6,Math.floor(+v||0));if(v>0)o[k]=v},tk=S.tech||{},mx=k=>(tk[k]||0)>=T[k].max,sz=x=>x.size!==undefined?x.size:Object.keys(x).length;
st('co',cs.length);st('pe',(S.known||[]).length);st('zv',sz(fgRv()));st('zm',cuN());st('vs',dmPu().length);st('tc',Object.keys(T).filter(mx).length);
TGR.forEach(g=>{if([g.k,...g.t].every(mx))o['b'+g.k]=1});
const bk=Object.keys(B).filter(k=>!B[k].lu&&!B[k].wd&&k!=='r'&&!(k==='mu'&&scV('mat',0)));if(cs.some(p=>bk.every(k=>lv(p,k)>=maxL(p,k))))o.ed=1;
['f','q','x','y'].forEach(k=>{if(cs.some(p=>lv(p,k)>0))o['w'+k]=1});
ACHB.forEach(k=>{if(cs.some(p=>lv(p,k)>=maxL(p,k)))o['x'+k]=1});
st('po',new Set(cs.map(p=>p.pl&&p.pl.k).filter(Boolean)).size);st('gv',new Set(cs.flatMap(p=>gvA(p))).size);
if(cs.some(p=>p.mn&&lxDone(p)))o.lx=1;const lk=Array.from(LUK);if(cs.some(p=>p.mn&&lk.every(k=>(p.b[k]||0)>=1)))o.lb=1;
const am=S.am||{},gr=S.gr||{};if(Object.keys(S.av||{}).some(z=>{const m=am[z]||{};return(m.t||0)>=LVP.am.t.x&&(m.e||0)>=LVP.am.e.x&&Object.values(gr[z]||{}).some(n=>n>0)}))o.pu=1;
[['hm',0],['hc',1],['hg',2]].forEach(([k,i])=>st(k,cs.reduce((a,p)=>a+prod(p,i),0)*3600/sdV('pd',1)));st('tb',Object.values(S.tb||{}).reduce((a,x)=>a+(+x.n||0),0))}catch(e){}return o};
const achSn=()=>{if(S.tu)return S.fin===1&&tuOk(S.tu)?{[TUT[S.tu].m]:1}:{};const c=S.cnt||{},o=achDv();[['sa','sac'],['ic','itc'],['sn','snd'],['ex','exp'],['an','pan'],['ru','pru'],['re','pre'],['ab','pab'],['ci','civ'],['su','sub'],['rf','ref'],['bl','bld'],['iv','inv'],['sh','shp'],['mi','mis'],['lo','loot'],['er','erc'],['bu','bmu'],['dc','dcc'],['wc','wcc'],['ob','obc'],['pp','pir'],['ls','lun'],['ip','ipt'],['iw','iaz'],['cq','cnq'],['pa','avb']].forEach(([k,n])=>{const v=Math.min(1e6,Math.floor(+c[n]||0));if(v>0)o[k]=v});if(S.ark&&arkDone())o.ar=1;if(S.gx&&S.gx.a>=1)o.gx=1;if(S.af&&S.af.length>=12)o.af=1;if(typeof crOrd==='function'&&crOrd().length>=crTot())o.cr=1;if(S.fin===1&&S.fw&&scOk(S.sc))o[SCN[S.sc].am]=1;if(S.fin===1&&S.fw&&S.cb===1)o.cbm=1;if(S.fin===1&&S.fw&&S.fw.x==='a'&&S.nw===1)o.nw=1;return o},APT={};
/* Escribe la foto de la partida abierta en `cuentas/<id>/pg/<idPartida>`: la llama `save` (como mucho cada 5 min por partida) y `toMenu` (con `f`, sin espera); solo si algo cambió y sin bajar ningún valor (una copia restaurada no quita logros); avisa de los logros nuevos */
async function achPg(f){try{const g=GAME;if(!S||!g||!ACC||ACD!==key()||!ACC.id)return;const now=Date.now();if(!f&&now-(APT[g]||0)<3e5)return;
if(!ACC.pg){ACC.pg={};ACPG.set(ACC.vg,ACC.pg)}const o=ACC.pg[g]||{},n=achSn();for(const k in o)if(k!=='t')n[k]=Math.max(n[k]||0,o[k]);const ks=Object.keys(n);if(!ks.length||ks.every(k=>n[k]===o[k]))return;
APT[g]=now;n.t=now;const l0=achCalc(ACC.vg),b=new Set(l0.filter(e=>e.t).map(e=>e.k)),n0=achLv(achPt(l0)).L;
if(!await acPatch({[`cuentas/${ACC.id}/pg/${g}`]:n}))return;
ACC.pg[g]=n;const l1=achCalc(ACC.vg),nw=l1.filter(e=>e.t&&!b.has(e.k)),n1=achLv(achPt(l1)).L;if(nw.length)toast((nw.length>1?'Logros desbloqueados: ':'Logro desbloqueado: ')+nw.map(e=>e.n).join(', ')+(n1>n0?` · Subes al nivel ${n1}`:''));achRp()}catch(e){}}
/* Al entrar en la cuenta: reintenta las victorias que no se pudieron registrar (`w` en el índice) y quita la marca */
/* Cuenta: `achSnap()` instantánea de los logros desbloqueados y `achNote(b)` avisa de los nuevos desde ella (los usan friends.js y `achPc`); `achPc(n)` sube a `n` el contador público `cuentas/<id>/pc` (partidas creadas; nunca baja) y avisa */
function achSnap(){try{if(!ACC||ACD!==key()||!ACC.id)return null;const l=achCalc(ACC.vg);return{k:new Set(l.filter(e=>e.t).map(e=>e.k)),L:achLv(achPt(l)).L}}catch(e){return null}}
function achNote(b){try{if(!b||!ACC||ACD!==key()||!ACC.id)return;const l=achCalc(ACC.vg),nw=l.filter(e=>e.t&&!b.k.has(e.k)),n1=achLv(achPt(l)).L;if(nw.length)toast((nw.length>1?'Logros desbloqueados: ':'Logro desbloqueado: ')+nw.map(e=>e.n).join(', ')+(n1>b.L?` · Subes al nivel ${n1}`:''));achRp()}catch(e){}}
async function achPc(n){try{n=Math.min(1e6,Math.floor(n));if(!ACC||ACD!==key())await acLoad();if(!ACC||ACD!==key()||!ACC.id||!(n>(ACC.pc||0)))return;const b=achSnap();if(!await acPatch({[`cuentas/${ACC.id}/pc`]:n}))return;ACC.pc=n;achNote(b)}catch(e){}}
async function achSync(){try{if(!GIDX)return;await achPc(Object.values(GIDX.g).filter(x=>!x.tu).length);if(!GIDX)return;const p=Object.entries(GIDX.g).filter(([,x])=>x.w>0);if(!p.length)return;
for(const[g,x]of p)if(!await achReg(g,x.s,x.a,x.w,x.v))return;
if(!await glIdx())return;let c=0;for(const[g]of p)if(GIDX.g[g]&&GIDX.g[g].w){delete GIDX.g[g].w;delete GIDX.g[g].v;c=1}if(c)await glSave()}catch(e){}}
