# Guía de Assets e Imágenes del Juego

## 1. Prompts Base (Estilos Maestros)

Copia el bloque correspondiente a la categoría y **añade al final el texto de la columna `Motivo`**.

> **Estilo A — Iconos Estándar (1:1 · 256×256 px · `.webp`)**
> *Uso: Naves, Tecnologías, Edificios, Arca, Zonas, Eventos, Luna, Artefactos, Crónicas, Dominio, Mercado, Galaxia y Maravillas.*
>
> ```
> Flat vector game icon, single centered object, bold simple shapes, soft rim light from top-left, subtle glow, limited palette of deep navy, steel blue and warm amber (#e8a86a) with small cyan accents, solid dark navy background (#111c31), no text, no border, no extra objects, readable at 34 px, square 1:1, 
> 
> ```

> **Estilo B — Icono de Aplicación (1:1 · 256×256 px · Full-bleed)**
> *Uso: App icon.*
>
> ```
> Flat vector app icon, single centered object, soft light from the top left, palette of navy blue, steel blue and amber (#e8a86a) with touches of cyan, solid background #111c31, no text, no border, no rounded corners, no transparency, full-bleed square 1:1, bold simple shapes that stay readable at 60 px, 
> 
> ```

> **Estilo C — Ilustraciones Grandes / Fondos (1:1 · 512×512 px · `.webp`)**
> *Uso: Login (`hero`).*
>
> ```
> Flat vector illustration, one centered subject, soft light from the top left, navy blue / steel blue / amber #e8a86a palette with cyan accents, solid background #111c31, no text, no border, square 1:1, 
> 
> ```

> **Estilo D — Naves del Mapa (1:1 · 256×256 px · `.webp` · Fondo transparente)**
> *Uso: Iconos cenitales de naves en el mapa.*
>
> ```
> Flat vector spaceship seen strictly from directly above, nose pointing right, single centered object filling most of the canvas, symmetrical top and bottom, soft even light, palette navy / steel blue / amber #e8a86a with cyan accents, fully transparent background, no text, no border, no shadow, no engine flame, readable at 32 px, square 1:1. 
> 
> ```

> **Estilo E — Capas de la colonia (4:3 · Fondo transparente)**
> *Uso: capas sueltas de «Ver colonia». Adjuntar como referencia `img/city/scene/composicion.jpeg` (y `img/ark/ark.webp` para el Arca).*
>
> ```
> Same painted sci-fi style, three-quarter aerial view and warm dusk light from the left as the reference city. One single structure, centered, seen whole, resting on the ground, wider than tall (4:3). Transparent background (if not possible, flat pure magenta #ff00ff). No landscape, no sky, no text.
> ```

## 2. Catálogo de Imágenes por Carpeta

### Naves

* **Ruta:** `img/ships/` | **Estilo:** A | **Formato:** `256×256 .webp`

| ID | Nombre | Función en el juego | Motivo (Prompt) | 
| ----- | ----- | ----- | ----- | 
| `e` | Explorador | Revela planetas; se gasta al llegar | `small sleek scout spaceship with a long thin nose and a glowing cyan sensor dish, top-down three-quarter view` | 
| `c` | Colonizador | Funda colonias | `bulky rounded colony ship with a large domed habitat module on its back and landing legs` | 
| `r` | Corsario | Combate básico (poder 1) | `small agile fighter spaceship with swept wings and a single front cannon, amber accents` | 
| `f` | Fragata | Combate pesado (poder 2, menos carga) | `medium warship with armored hull, twin side cannons and a broad stern with engines` | 
| `k` | Carguero | Casi sin combate, mucha carga (800) | `wide boxy freighter spaceship with large stacked cargo containers clamped to its hull, weak engines` | 
| `a` | Acorazado | La más poderosa (poder 4) | `huge battleship with thick armor plating, multiple turrets along the hull and a glowing amber reactor core` | 
| `s` | Nave de suministros | Lleva recursos entre colonias | `medium transport ship with three glowing resource tanks (amber, cyan, violet) mounted along its sides` | 
| `m` | Misionero | Conversión / expansión pacífica | `small gentle starship with a cross-shaped prow, a sprout emblem on the hull and open cargo of seeds and books` | 

### Tecnologías

* **Ruta:** `img/researchs/` | **Estilo:** A | **Formato:** `256×256 .webp`

| ID | Investigación | Motivo (Prompt) | 
| ----- | ----- | ----- | 
| `p` | Propulsión | `rocket engine nozzle with a bright amber flame trail` | 
| `c` | Colonización | `small domed habitat on a barren planet surface with a flag` | 
| `m` | Flotas coordinadas | `three small spaceships flying in tight V formation` | 
| `n` | Redes de transporte | `three glowing nodes connected by lines in a triangle` | 
| `x` | Tácticas comerciales | `gold coin with a small cargo crate beside it` | 
| `d` | Ingeniería defensiva | `stone fortress wall with a glowing energy shield arc over it` | 
| `l` | Logística | `cargo truck-ship carrying stacked containers` | 
| `y` | Tácticas de combate | `two crossed energy swords over a small target reticle` | 
| `q` | Planificación | `holographic checklist panel with three rows and a stylus` | 
| `e` | Eficiencia | `lightning bolt inside a gear` | 
| `b` | Bodegas de carga | `open cargo bay of a spaceship with glowing crates` | 
| `a` | Armamento | `twin laser cannon turret firing a thin beam` | 
| `f` | Blindaje de campaña | `thick armored plate with rivets, one dent, and a faint shield glow` | 
| `r` | Rutas de saqueo | `curved dotted route line between two planets with a small ship on it` | 
| `v` | Ingeniería naval | `large battleship hull blueprint on a holographic grid` | 
| `i` | Convoyes de colonización | `small colonizer ship towing two cargo pods` | 
| `h` | Mantenimiento estelar | `wrench and drone repairing a damaged hull panel` | 
| `s` | Espionaje | `single eye inside a satellite dish or radar scope` | 
| `j` | Producción en serie | `a row of three identical small spaceship hulls on a glowing assembly line conveyor belt, with a robotic arm above, mass production of starships` | 

### Edificios Planetarios

* **Ruta:** `img-src/buildings/` (tira `img/strips/buildings.webp`) | **Formato:** `256×256 .webp`. La imagen no se genera aparte: se recorta de la capa del edificio en `img/city/scene/` sobre el fondo de su vista; el motivo sirve para generar esa capa.

| ID | Edificio | Motivo (Prompt) | 
| ----- | ----- | ----- | 
| `z` | Centro de mando | `central command tower with an antenna crown on an armored base` | 
| `m` | Mina de metal | `open-pit metal mine with a drill rig and amber ore carts` | 
| `c` | Mina de cristal | `cave mine with large glowing cyan crystal clusters and a mining rig` | 
| `g` | Extractor de gas | `gas extractor with a tall tank and pipes releasing violet vapor` | 
| `a` | Almacén | `large storage warehouse with stacked crates and wide doors` | 
| `s` | Astillero | `shipyard dock with a rocket on a scaffold gantry` | 
| `l` | Laboratorio | `research lab dome with glowing flasks and a rotating antenna` | 
| `u` | Universidad | `domed academy building with a telescope and a holographic book` | 
| `mu` | Museo | `a small museum with classical columns and a glowing amber artifact under a glass dome` | 
| `o` | Centro de ocio | `domed recreation center with a glowing star emblem` | 
| `k` | Parque | `garden dome with trees and a bench under a glass roof` | 
| `w` | Murallas | `defensive stone wall with watch towers` | 
| `t` | Torretas láser | `laser turret on a base firing a thin cyan beam upward` | 
| `d` | Fábrica de drones | `factory with a robotic arm assembling a small flying drone` | 
| `v` | Estación de vigilancia | `observation tower with a radar dish and a warning light` | 
| `p` | Puerto comercial | `landing pad with a cargo ship, stacked crates and a small crane` | 
| `h` | Hangar de transporte | `wide hangar with open doors and a transport ship docked inside` | 
| `r` | Portal al Arca | `large circular gateway ring with a glowing violet portal and a spaceship silhouette inside` | 

### Maravillas

* **Ruta:** `img-src/wonders/` (tira `img/strips/wonders.webp`) | **Formato:** `256×256 .webp`. Se recorta de la capa de la maravilla, igual que los edificios.

| ID | Maravilla | Motivo (Prompt) |
| ----- | ----- | ----- |
| `f` | Forja Estelar | `colossal foundry harnessing a small captive star` |
| `q` | Gran Ateneo | `monumental domed library with floating holographic orbits` |
| `x` | Bastión Orbital | `massive armored orbital fortress with shield arc over a moon` |
| `y` | Jardín de los Mundos | `huge glass biodome with a great tree and tiny planets` |

### El Arca (Módulos del Proyecto Final)

* **Ruta:** `img/ark/` | **Estilo:** A | **Formato:** `256×256 .webp`

| ID | Módulo | Motivo (Prompt) | 
| ----- | ----- | ----- | 
| `s` | Superestructura | `fully plated spaceship hull section with decks, finished steel structure` | 
| `m` | Motores | `massive warp drive ring with intense amber and cyan glow` | 
| `c` | Criogenia | `huge genetic archive vault full of glowing cyan pods` | 
| `h` | Hábitat | `large glass garden dome with a hospital wing, warm amber lights` | 
| `w` | Coraza | `fully reinforced armored hull with a glowing cyan deflector shield bubble` | 
| `a` | Armamento | `large laser cannon array with amber glow and a full defense grid` | 

### Colonia (capas de la ilustración)

* **Ruta:** `img/city/scene/` | **Estilo:** E | **Formato:** `.webp` con fondo transparente

| ID | Nombre | Motivo (Prompt) |
| ----- | ----- | ----- |
| `arkwip` (nueva) | Arca en obra | `The colossal ark ship from the reference under construction in a dry dock: exposed ribs and keel, partial hull plates, scaffolding, cranes, welding sparks` |
| `arkfull` (nueva) | Arca completa | `The same ark ship finished on its launch cradle: full armored hull, lit windows, amber engines, a few cyan lights` |
| `shield` (nueva) | Escudo activo (fondo negro, sin transparencia; se mezcla en modo pantalla). La actual está recortada de una composición con la cúpula; prompt para rehacerla sola | `Only a huge translucent hexagonal energy shield dome, thin glowing cyan edges fading to violet on the right, faint fill, on a pure black background, same 16:9 framing and dome position as the reference, no buildings, no ground` |
| `invsky` (nueva) | Incursión: naves y nubes (fondo transparente). Recortada de una composición con la invasión | `Alien invasion fleet in the upper sky: one huge organic dark warship with green and purple lights on the right, several small fighters, dark storm clouds with red vortexes, same 16:9 framing as the reference, city unchanged` |
| `invfire` (nueva) | Incursión: disparos e impactos sobre el escudo (fondo negro, modo pantalla) | `Orange and pink laser beams from the alien ships exploding with electric arcs on the energy shield dome, on a pure black background, same framing as the reference` |
| `stsky` (nueva) | Cielo de tormenta solar (solo el cielo, recortado con borde difuminado) | `The empty landscape from the reference with a solar storm in the upper right sky: fiery orange plasma flares and green and magenta auroras, landscape and framing unchanged` |

### Zonas del Mapa

* **Estilo:** A | **Formato:** `256×256 .webp`

| ID | Zona | Motivo (Prompt) | 
| ----- | ----- | ----- | 
| `ast` | Cinturón de asteroides | `a dense ring of grey-brown rocky asteroids with glinting metallic ore veins, small bright metal fragments catching amber light, a distant star glowing on the horizon` | 
| `gas` | Nube de gas | `a swirling cloud of luminous green-teal gas drifting in space, wispy tendrils and faint sparks of energy, a few stars visible through the haze` | 
| `neb` | Nebulosa | `a thick violet and magenta nebula with dark dust lanes that obscure the view, dim stars barely visible inside, an ominous foggy mood suggesting difficult navigation` | 

### Eventos

* **Ruta:** `img/events/` | **Estilo:** A | **Formato:** `256×256 .webp`

| ID | Evento | Motivo (Prompt) | 
| ----- | ----- | ----- | 
| `storm` | Tormenta solar | `a blazing sun flaring with a curved plasma arc and scattered sparks` | 
| `met` | Meteorito | `a glowing rock streaking down with a fiery amber tail` | 
| `find` | Hallazgo | `an open metal crate spilling glowing amber crystals and ore` | 
| `tech` | Hallazgo de tecnología | `an ancient data tablet with cyan circuit lines glowing on it` | 
| `vis` | Visita | `a small trader spaceship approaching with landing lights on` | 
| `rf` | Llegan refugiados | `a battered small shuttle with a glowing window, one wing damaged` | 
| `reb` | Ataque separatista | `a cracked defensive shield with a raised fist silhouette above it` | 
| `cx` | Contraataque rival | `an enemy spacewarship with amber thrusters firing a beam from the side` | 
| `pir` | Piratas | `a dark spaceship with a skull-and-crossbones sail emblem` | 
| `ano` | Anomalía detectada | `a swirling purple-cyan energy vortex with a bright core` | 
| `rui` | Ruinas antiguas | `broken stone columns half buried, with a faint cyan glow inside` | 
| `exp` | Exploración | `a small scout probe with a cyan scanner beam sweeping a planet` | 
| `col` | Colonización | `a colony ship landing on a planet with a small flag and dome` | 
| `rai` | Saqueo | `an attack ship carrying a glowing cargo crate in its claw` | 
| `sup` | Suministros | `a cargo freighter with stacked containers flying between two planets` | 
| `inv` | Incursión alienígena | `a small dark alien scout craft with glowing red lights emerging from a tear of red light in space` | 
| `ivp` | Punto de incursión | `a spiky alien beacon crystal pulsing with red light, floating above a planet horizon` | 
| `ivw` | Victoria en invasión | `retreating damaged alien scout ships against a clearing starry sky` *(propuesto)* | 
| `res` | Restos de batalla | `drifting wrecks of broken warship hulls and scrap in space` | 
| `aba` | Puesto abandonado | `a dark abandoned outpost station with unlit windows` | 
| `er` | Encargo de un vasallo | `a small envoy figure holding a sealed amber scroll in front of a tiny outpost banner` | 
| `aia` | | `a hostile alien warfleet of angular red ships approaching a small colony under siege` | 
| `aiw` | El Dominio Vorn ha caído | `a torn red alien banner falling over a dark horizon, fading red alien fleet silhouettes dispersing into space, a hint of amber dawn light` | 
| `ail` | Tu último mundo ha caído | `a lone planet under a huge red alien emblem looming over it, red glow on the surface, ruined amber city lights going dark` | 
| `spy` | Sondeo | `a small scout probe drone emitting a scanning beam, with a radar arc behind it` | 
| `imp` | El gran impacto | `a huge asteroid smashing into a planet, a bust of amber debris forming a small new moon` |

### Luna

* **Ruta:** `img/moon/` *(unificada con `images/moon/`)* | **Formato:** `.webp`

| ID | Nombre | Tamaño | Estilo | Motivo (Prompt) | 
| ----- | ----- | ----- | ----- | ----- | 
| `moon` | Luna (icono) | 256×256 | A | `a grey cratered moon seen from a colony, with a faint amber glow of a mining outpost on its surface` | 

### Vista Luna (capas de la ilustración)

* **Ruta:** `img/city/scene/` | **Formato:** `.webp` (capas con fondo transparente) | **Lienzo:** 1344×756
* Las capas se recortan de `composicion_luna.jpeg` comparándola con `lbg.webp`. Para añadir algo se edita la composición, sin moverle nada.

| ID | Nombre | Motivo (Prompt) |
| ----- | ----- | ----- |
| `e` (edición) | Muelle lunar sobre la composición | `Edit this image: add one lunar docking station on the flat ground in the center, between the small dome and the orange-light tower: a landing pad with guide lights, a small cargo spacecraft parked on it, a docking arm and a few crates. Same style, scale, lighting and camera angle. Do not move, redraw or change anything else; keep the same size (16:9).` |


### Edificios Lunares

* **Ruta:** `img-src/buildings/` (tira `img/strips/buildings.webp`) | **Formato:** `256×256 .webp`. La imagen no se genera aparte: se recorta de la capa del edificio en `img/city/scene/` sobre el fondo de su vista; el motivo sirve para generar esa capa.

| ID | Edificio | Motivo (Prompt) | 
| ----- | ----- | ----- | 
| `n` | Mina lunar | `lunar mining rig with a drill tower on grey regolith` | 
| `e` | Muelle lunar | `launch rail pier with a small ship ready to lift off` | 
| `b` | Búnker lunar | `half-buried armored dome bunker with a heavy door` | 
| `i` | Radar lunar | `radar dish pointing at the sky on a small base` | 
| `j` | Laboratorio lunar | `compact dome laboratory with a flask-shaped antenna` | 

### Artefactos (Reliquias)

* **Ruta:** `img/relics/` | **Estilo:** A | **Formato:** `256×256 .webp`

* **Nota:** Mientras falten, usan el icono de su familia como respaldo.

| ID | Artefacto | Motivo (Prompt) | 
| ----- | ----- | ----- | 
| `aegis` | Égida rota | `half of a cracked round shield with a faint energy glow along the break` | 
| `beacon` | Baliza centinela | `a small watchtower beacon emitting a ring of light` | 
| `chest` | Cofre sellado | `a heavy sealed chest with glowing amber seams` | 
| `codex` | Códice estelar | `a stack of engraved stone tablets with star-chart carvings` | 
| `coin` | Moneda sin cara | `a smooth blank coin with a faint amber rim` | 
| `compass` | Brújula del saqueador | `a compass with an amber needle pointing at a small glowing coin` | 
| `core` | Núcleo de resonancia | `a glowing crystal heart suspended in a metal cage, faint vibrating rings` | 
| `crystal` | Cristal de datos | `a faceted data crystal with thin circuit lines inside` | 
| `lattice` | Matriz de cosecha | `an ancient mechanical lattice with gears and a glowing core` | 
| `lens` | Lente de claridad | `a round glass lens in a brass ring with a bright focused glint` | 
| `plate` | Fragmento de coraza | `a curved armor plate of unknown alloy with a hexagon pattern` | 
| `prism` | Prisma de fase | `a triangular prism splitting a beam of starlight into amber and cyan rays` | 

### Crónicas (Libro de Hitos)

* **Ruta:** `img/chronicle/` | **Estilo:** A | **Formato:** `256×256 .webp` (se visualizan a `108 px` dentro de marco ámbar).

* **Nota:** El libro las detecta automáticamente sin tocar código.

| ID | Título de crónica | Motivo (Prompt) | 
| ----- | ----- | ----- | 
| `col` | El segundo hogar | `a small colony ship landing on a rocky planet, a tiny flag planted beside it` | 
| `red` | El hilo invisible | `two planets joined by a thin glowing cyan thread` | 
| `lab` | La llama del saber | `a glass flask with a glowing flame and a small star inside` | 
| `ast` | Del polvo, las naves | `a spaceship hull on a shipyard scaffold with sparks` | 
| `uni` | Flores en la piedra | `a small flower growing from a crack in a metal plate` | 
| `pla` | Un mundo con nombre | `a lone planet with a small marker pin and a dotted orbit line` | 
| `zon` | Más allá del horizonte | `a scout ship leaving a cloud of fog toward new stars` | 
| `zon5` | El mapa se ensancha | `a round star map with five lit regions and a compass` | 
| `col3` | Tres soles | `three small planets in a row, each with a tiny lit city` | 
| `col5` | Cinco estrellas en la mano | `an open hand holding five small stars in an arc` | 
| `riv` | No estamos solos | `a distant alien outpost with a faint signal rising, a rhombus-shaped beacon` | 
| `cor` | Velas negras | `a sleek dark corsair ship with angular sails on a starry sky` | 
| `sac` | El primer botín | `a ship cargo hold overflowing with glowing metal and crystal` | 
| `sac10` | Azote de las estrellas | `a fleet of ten small ships forming an arrowhead` | 
| `reb` | El pueblo alza la voz | `a raised fist in front of a cracked city wall` | 
| `cx` | La venganza llega del cielo | `enemy ships streaking down like comets toward a shield` | 
| `ano` | Una grieta en el cielo | `a glowing purple rift tearing open in space` | 
| `rui` | Voces de piedra | `ancient broken stone columns with carved glyphs` | 
| `pir` | Bandera sin patria | `a pirate flag on a ship mast with crossed blades` | 
| `vis` | Mercaderes del vacío | `a merchant ship with colorful cargo crates docking at a port` | 
| `tra` | Rutas del comercio | `two hands exchanging a crate and a coin` | 
| `ref` | Las puertas abiertas | `an open gate with a small family walking through` | 
| `bw` | El arte de la guerra | `a command table with a tactical map and a small chess piece` | 
| `bo` | La mano que cuenta | `a ledger book with coins and a balance scale` | 
| `bz` | Hacia lo desconocido | `a ship heading along a long dotted path into unknown space` | 
| `erd` | Peticiones de los vasallos | `a sealed envelope with a wax seal and a small messenger` | 
| `tit` | El primer vasallo | `a marionette on strings held by a crowned hand` | 
| `nat` | Pueblos que despiertan | `a tipi village under a rising sun` | 
| `ava` | Una bandera en la frontera | `a small outpost tower with a flag on a lonely rock` | 
| `pol` | La forma de gobernar | `a scroll with a seal, a law decree held by a quill` | 
| `gov` | Una mano firme | `a governor's crown above a command seat` | 
| `art` | La primera reliquia | `a single faceted glowing relic gem on a stone pedestal` | 
| `lun` | Una luna entre los escombros | `a crescent moon rising above scattered debris` | 
| `lxd` | Huellas en la luna | `footprints and a small flag on a grey moon surface` | 
| `inc` | El cielo se oscurece | `an alien head silhouette against a darkening red sky` | 
| `ivw` | Los invasores se retiran | `alien ships retreat into the distance` | 
| `art6` | La mitad de un enigma | `six relic gems in a ring around a glowing center` | 
| `art12` | El Archivo completo | `twelve relic gems forming a complete glowing circle` | 
| `log` | El imperio es reconocido | `a medal with a ribbon and a star` | 
| `ark0` | Se pone la primera piedra | `the first steel rib of a giant ship rising from the ground` | 
| `ark5` | El Arca a medio camino | `a half-built giant ark with its framework still exposed` | 
| `ark` | El Arca | `a complete majestic ark ship with glowing engines` | 
| `aiv` | La caída del Dominio Vorn | `a broken red alien emblem lying on the map surface, an amber star rising behind it` | 
| `por` | Un Arca en cada mundo | `a great starship ark seen from the front, with several small glowing portal rings connected to it by thin cyan beams` | 

### Logros

* **Ruta:** `img-src/achievements/` (tiras `img/strips/achievements1.webp` a `achievements4.webp`) | **Estilo:** A | **Formato:** `256×256 .webp`

| ID | Logro | Motivo (Prompt) | 
| ----- | ----- | ----- | 
| `g1` | Primera victoria | `A single small golden laurel wreath around a tiny planet` | 
| `g5` | 5 victorias | `A bronze trophy cup with a small star on it` | 
| `g10` | 10 victorias | `A silver trophy cup with two small stars` | 
| `g25` | 25 victorias | `A large golden trophy cup with a crown of stars above it` | 
| `sd_std` | Victoria estándar | `A calm blue planet with a small amber flag planted on it` | 
| `sd_h` | Victoria: Frontera hostil | `A rugged red-tinted planet with crossed blades and an amber flag` | 
| `sd_r` | Victoria: Universo rico | `A planet overflowing with glowing amber crystals and ore` | 
| `sd_a` | Victoria: Ritmo acelerado | `A planet with a bright speed trail and a small hourglass in amber` | 
| `sd_x` | Victoria: Ritmo extremo | `A planet wrapped in blazing cyan speed streaks and a cracked hourglass` | 
| `rival` | Victoria sobre el rival | `A fallen alien warship breaking apart in space, with an amber flag above it` | 
| `sa10` | Saqueador | `A small corsair spaceship carrying a single glowing cargo crate, amber crate` | 
| `sa50` | Asaltante veterano | `Two corsair spaceships flying together, each with an amber cargo crate, a small cyan spark between them` | 
| `sa200` | Terror de la galaxia | `A fleet of three corsair spaceships in a V formation behind a large glowing amber crate, with a small star burst` | 
| `tr10` | Mercader | `A single cargo freighter spaceship with one cyan crate on top, a small amber coin beside it` | 
| `tr50` | Magnate del comercio | `A large cargo freighter spaceship with a stack of three crates and a pile of amber coins, a small cyan star above` | 
| `sn10` | Espía | `A round probe drone with a single big cyan eye lens and a small antenna, amber ring around the lens` | 
| `sn50` | Ojo avizor | `A large cyan eye inside a hexagonal frame with amber rays radiating outward, a tiny alien-red dot in the pupil` | 
| `ex25` | Explorador (nueva) | `A small scout ship with a thin amber trail flying toward a small ringed planet` | 
| `ex100` | Cartógrafo estelar (nueva) | `A rolled star chart with an amber constellation of connected dots and a cyan compass rose` | 
| `arca` | Arca completa (nueva) | `A sleek ark spaceship seen in profile with six glowing amber segments along its hull, cyan engine glow` | 
| `gal` | Hacia el horizonte (nueva) | `A small ark spaceship flying toward a distant spiral galaxy glowing cyan and amber on the horizon` | 
| `art` | Coleccionista (nueva) | `A faceted cyan relic gem on a small pedestal surrounded by a ring of twelve tiny amber dots` | 
| `sn200` | Maestro espía (nueva) | `a glowing eye inside a ring of orbiting scanner beams, purple accent` | 
| `ex200` | Cartógrafo legendario (nueva) | `an ornate golden star chart compass over a fully drawn map, green accent` | 
| `tr200` | Rey del mercado (nueva) | `a golden crown resting on a stack of cargo crates, cyan accent` | 
| `an5` | Observador de anomalías (nueva) | `a small swirling purple energy anomaly, faint glow` | 
| `an20` | Analista de anomalías (nueva) | `a purple anomaly caught in a targeting reticle` | 
| `an50` | Maestro de anomalías (nueva) | `a large radiant purple vortex with a gold laurel ring` | 
| `ru5` | Excavador (nueva) | `a few broken amber stone columns` | 
| `ru20` | Arqueólogo (nueva) | `an ancient amber ruined temple with a brush and magnifier` | 
| `ru50` | Gran arqueólogo (nueva) | `a grand ancient amber city ruin with a golden laurel ring` | 
| `re5` | Rescatador (nueva) | `a few scattered steel blue hull fragments` | 
| `re20` | Recuperador de restos (nueva) | `a wrecked steel blue spaceship towed by a small grapple` | 
| `re50` | Chatarrero legendario (nueva) | `a huge steel blue wreck crowned with a gold laurel ring` | 
| `ab5` | Buscador de puestos (nueva) | `a small abandoned cyan outpost module` | 
| `ab20` | Rastreador de puestos (nueva) | `a cyan abandoned outpost with a tracking signal pulse` | 
| `ab50` | Dueño de lo abandonado (nueva) | `a cyan outpost with a gold flag planted on top and a laurel ring` | 
| `ci5` | Primeros contactos (nueva) | `a purple tipi with a small handshake spark` | 
| `ci20` | Civilizador (nueva) | `a purple tipi village with a glowing lantern` | 
| `ci50` | Madre de pueblos (nueva) | `a large purple settlement beneath a golden sun, laurel ring` | 
| `su5` | Mano de hierro (nueva) | `a green armored gauntlet gripping a small puppet outpost` | 
| `su15` | Puño imperial (nueva) | `a green puppet on strings held by a metallic hand, small crown` | 
| `su40` | Soberano de puestos (nueva) | `a golden crown over several green puppet strings, laurel ring` | 
| `cr` | Cronista (nueva) | `an amber stone chronicle tablet with a quill and a golden seal` | 
| `mwf` | Forjador de estrellas (nueva) | `hammer striking a glowing star on an anvil` | 
| `mwq` | Sede del saber (nueva) | `open book with a ringed planet rising from it` | 
| `mwx` | Bastión en órbita (nueva) | `shield with a fortress tower circled by an orbit` | 
| `mwy` | Jardinero de mundos (nueva) | `hand holding a sprout growing from a small planet` | 
| `zx1` | Frontera indomable (nueva) | `a fortified space outpost holding firm against a swarm of alien ships` | 
| `zx2` | Autosuficiencia (nueva) | `a self-sustaining mining rig with a closed cargo hatch` | 
| `zx3` | Un solo mundo (nueva) | `a single planet with one large glowing colony dome` | 
| `zx4` | Paso firme (nueva) | `a single bold forward arrow breaking through, with a locked padlock behind it` | 
| `zx5` | A golpe de talonario (nueva) | `a fat coin pouch trading for a small glowing temple column` | 
| `zx6` | Imperio S.A. (nueva) | `a corporate tower of stacked metal ingots and crystals crowned with a golden coin` | 
| `zy1` | Cadete graduado (nueva) | `a cadet graduation cap with an amber tassel resting on a small ringed planet` | 
| `zz1` | Cultura en venta (nueva) | `a small glowing purple temple on a market stall next to a few golden coins` |
| `zz2` | Más allá de la guerra (nueva) | `a sleek amber-lit ark spaceship leaving behind a fallen red war banner, heading to a distant galaxy` | 

#### Logros sin prompt hasta ahora (108)

| ID | Logro | Motivo (Prompt) |
| ----- | ----- | ----- |
| `co3` | Colono (nueva) | `four small planets linked in a square, each with a tiny lit dome` |
| `co5` | Red de colonias (nueva) | `a hexagonal network of six small colonized planets joined by cyan lines` |
| `co8` | Imperio planetario (nueva) | `a golden imperial crown encircled by seven small lit planets` |
| `pe10` | Curioso (nueva) | `a brass telescope pointed at a single small planet` |
| `pe20` | Conocedor de mundos (nueva) | `an astronaut helmet visor reflecting several colorful planets` |
| `pe30` | Todos los mundos (nueva) | `a golden globe surrounded by a complete ring of many tiny planets` |
| `zv5` | Zonas descubiertas (nueva) | `a partly unfolded star map with a few lit sectors amid fog` |
| `zv12` | Cartógrafo de zonas (nueva) | `a drafting compass drawing borders on a half revealed star map` |
| `zv20` | Dueño del mapa (nueva) | `a fully revealed golden star map held by two hands` |
| `zm1` | Dominio en marcha (nueva) | `three adjacent hexagon tiles glowing green with a small flag` |
| `zm4` | Gobernador del sector (nueva) | `a cluster of seven glowing green hexagons with a commander banner` |
| `zm8` | Hegemón (nueva) | `a golden crowned globe covered by a large honeycomb of green territories` |
| `vs1` | Vasallaje (nueva) | `a small green outpost bowing before an amber flag` |
| `vs4` | Corte de vasallos (nueva) | `a golden chair surrounded by four small green outpost banners` |
| `vs8` | Corte imperial (nueva) | `a tall golden crown above a wide circle of many small green banners` |
| `tc5` | Estudioso (nueva) | `an open book with a small cyan gear floating above it` |
| `tc15` | Sabio (nueva) | `a wise robed mentor hood with glowing knowledge orbs circling it` |
| `tcall` | Omnisciente (nueva) | `a radiant all seeing crystal brain inside a golden ring of technology icons` |
| `bw` | Maestría militar (nueva) | `crossed swords behind a thick shield with a golden star` |
| `bo` | Maestría económica (nueva) | `a golden balance scale holding a crate on one pan and coins on the other, laurel ring` |
| `bz` | Maestría de expansión (nueva) | `a compass rose with three rocket ships launching outward from its center` |
| `ed` | Ciudad perfecta (nueva) | `a perfect compact city of gleaming towers under a glass dome with a golden star` |
| `po2` | Dos doctrinas (nueva) | `two banners of different colors side by side` |
| `po3` | Tres doctrinas (nueva) | `three banners of different colors on a single standard` |
| `po4` | Todas las doctrinas (nueva) | `four colored banners around a golden crown seal` |
| `gv` | Gabinete completo (nueva) | `three ornate chairs in a semicircle under a single golden crown` |
| `lx` | Pionero lunar (nueva) | `an astronaut boot footprint next to a small amber flag on grey moon soil` |
| `lb` | Base lunar completa (nueva) | `a complete lunar base with five linked domes on grey regolith` |
| `pu` | Fortaleza avanzada (nueva) | `a massive fortified space outpost with turrets and a glowing energy shield` |
| `qm1` | Fundición (nueva) | `a small foundry furnace pouring molten amber metal` |
| `qm2` | Gran fundición (nueva) | `a large foundry with two crucibles and stacked metal ingots` |
| `qm3` | Titán del metal (nueva) | `a colossal metal titan fist holding a glowing ingot with a golden crown` |
| `qc1` | Cristalería (nueva) | `a small cluster of cyan crystals on a mining tray` |
| `qc2` | Gran cristalería (nueva) | `a crystal refinery with tall cyan shards and pipes` |
| `qc3` | Titán del cristal (nueva) | `a colossal cyan crystal titan emblem with a golden crown` |
| `qg1` | Extractor (nueva) | `a small violet gas canister with a pressure valve` |
| `qg2` | Gran extractor (nueva) | `a gas extraction platform with two tanks and violet vapor plumes` |
| `qg3` | Titán del gas (nueva) | `a colossal violet gas sphere held by golden mechanical arms` |
| `rf1` | Acogedor (nueva) | `an open hand offering a warm amber lantern to a small shuttle` |
| `rf2` | Hogar de refugiados (nueva) | `a cozy lit house dome with a small family silhouette at the door` |
| `rf3` | Puerto de esperanza (nueva) | `a great lighthouse guiding several small battered shuttles to harbor` |
| `bl1` | Constructor (nueva) | `an amber construction crane lifting a single steel beam` |
| `bl2` | Arquitecto (nueva) | `a rolled blueprint with a compass tool over a half built tower` |
| `bl3` | Maestro de obras (nueva) | `a golden trowel and hammer crossed in front of a finished skyscraper with a laurel ring` |
| `iv1` | Investigador (nueva) | `a single glass flask with cyan liquid and a small spark` |
| `iv2` | Científico (nueva) | `a microscope beside an orbiting atom model` |
| `iv3` | Gran sabio (nueva) | `an open glowing tome with a golden atom and laurel ring above it` |
| `sh1` | Astillero activo (nueva) | `a small ship hull on a launch cradle with welding sparks` |
| `sh2` | Flotista (nueva) | `a squadron of many identical small ships in neat rows` |
| `sh3` | Almirante de astillero (nueva) | `an admiral hat with a golden anchor above a long orbital shipyard` |
| `mi1` | Mensajero (nueva) | `a small capsule with a letter seal flying along a dotted line` |
| `mi2` | Capitán de rutas (nueva) | `a ship captain cap above three crossing dotted flight routes` |
| `mi3` | Leyenda de las rutas (nueva) | `a golden ship wheel with glowing routes radiating to many small planets` |
| `lo1` | Rapiñador (nueva) | `a small cloth sack of metal ore with an amber grappling hook` |
| `lo2` | Gran saqueador (nueva) | `an overflowing treasure chest of glowing crystals in a ship claw` |
| `lo3` | Fortuna robada (nueva) | `a mountain of stolen crates, crystals and gold inside a huge open cargo hold` |
| `tb1` | Cobrador (nueva) | `a small open coin purse with a few amber coins` |
| `tb2` | Recaudador (nueva) | `an iron strongbox with a slot, filled with coins and crystals` |
| `tb3` | Gran recaudador (nueva) | `a golden scepter standing on a pile of tribute coins` |
| `er1` | Buen vasallo (nueva) | `an open amber scroll with a green check seal` |
| `er2` | Hombre de confianza (nueva) | `a firm handshake between a metal glove and a small alien hand` |
| `er3` | Protector de vasallos (nueva) | `a green shield sheltering a tiny outpost, golden laurel ring` |
| `bu1` | Contrabandista (nueva) | `a hooded smuggler cloak and mask beside a small cargo crate` |
| `bu2` | Traficante (nueva) | `a stealthy dark cargo ship with its lights off carrying two crates` |
| `bu3` | Barón del Mercado negro (nueva) | `a hooded figure wearing a golden crown behind a pile of dim glowing crates` |
| `dc1` | Constante (nueva) | `a small desk calendar page with a single amber check mark` |
| `dc2` | Disciplinado (nueva) | `a calendar with a row of amber check marks and a small flame` |
| `dc3` | Incansable (nueva) | `a tall eternal flame on a golden pedestal ringed by small check marks` |
| `wc1` | Semanal (nueva) | `a weekly planner with seven slots and one amber star` |
| `wc2` | Retador (nueva) | `a silver cup with a small calendar emblem` |
| `wc3` | Campeón de la semana (nueva) | `a golden champion belt with a star and a calendar emblem` |
| `ob1` | Aspirante (nueva) | `a single amber target with one small arrow` |
| `ob2` | Cumplidor (nueva) | `a target with three arrows in the center and a green ribbon` |
| `ob3` | Leyenda de objetivos (nueva) | `a golden trophy shaped like a target with a green laurel ring` |
| `pp1` | Cazapiratas (nueva) | `a single broken pirate cutlass over a small skull emblem` |
| `pp2` | Perseguidor de piratas (nueva) | `a cyan targeting reticle locked on a fleeing pirate ship` |
| `pp3` | Pesadilla de piratas (nueva) | `a burning pirate flag torn apart by a golden lightning bolt` |
| `ls1` | Oído lunar (nueva) | `a single ear-shaped radio dish on a grey moon receiving one cyan wave` |
| `ls2` | Escucha de la luna (nueva) | `a tall lunar antenna array capturing several concentric cyan waves` |
| `ls3` | Voz de la luna (nueva) | `a golden radar dish on a full moon surrounded by signal rings and a laurel` |
| `ip1` | Defensor del sector (nueva) | `a red spiky alien beacon cracked by a single amber bolt` |
| `ip2` | Rompedor de incursiones (nueva) | `a red alien beacon shattering into pieces under a heavy hammer` |
| `ip3` | Azote alienígena (nueva) | `a golden spear piercing a broken red alien skull emblem` |
| `iw1` | Incursión aplastada (nueva) | `a red alien ship crushed against a cyan energy shield` |
| `iw2` | Muro del sector (nueva) | `a solid wall of three interlocked glowing shields` |
| `iw3` | Guardián de la galaxia (nueva) | `a winged golden shield guarding a small spiral galaxy` |
| `cq1` | Conquistador (nueva) | `an amber flag being planted over a fallen red alien banner on a small planet` |
| `cq2` | Caudillo (nueva) | `an amber armored commander helmet above two captured red planets` |
| `cq3` | Emperador de colonias (nueva) | `a golden imperial throne with several conquered small planets orbiting it` |
| `pa1` | Avanzadilla (nueva) | `a small single flag marker on a floating rock with a tiny antenna` |
| `pa2` | Cadena de puestos (nueva) | `three small outpost towers linked by green signal lines` |
| `pa3` | Red de avanzada (nueva) | `a wide web of green linked outposts spanning a star map with a golden center` |
| `pc1` | Primeros pasos (nueva) | `a tiny rocket lifting off from a small launch pad` |
| `pc2` | Fundador de mundos (nueva) | `a glowing hand shaping a new small planet` |
| `pc3` | Creador de universos (nueva) | `a golden orrery holding several miniature planets and stars` |
| `am1` | Primer amigo (nueva) | `two small spaceships side by side linked by a thin cyan beam` |
| `am5` | Buena compañía (nueva) | `five small spaceships gathered in a ring around a warm amber beacon` |
| `am10` | Círculo estelar (nueva) | `a circular space station with ten docked small ships around it` |
| `am25` | Flota de amigos (nueva) | `a huge swirling formation of many tiny ships shaped like a star` |
| `nv5` | Veterano (nueva) | `a bronze five pointed star medal with a single chevron` |
| `nv10` | Comandante (nueva) | `a silver commander insignia with two wings and a star` |
| `nv20` | Leyenda de la galaxia (nueva) | `a radiant golden star above a spiral galaxy with a laurel ring` |
| `vi1` | Vencedor del Dominio (nueva) | `a red alien helmet split by a single amber sword` |
| `vi3` | Cazador de imperios (nueva) | `three toppled red alien banners under an amber flag` |
| `vi10` | Fin del Dominio Vorn (nueva) | `a golden boot crushing a shattered red alien crown with a laurel ring` |
| `va1` | Hacia otra galaxia (nueva) | `an ark ship passing through a glowing cyan arrival ring` |
| `va3` | Viajero del Arca (nueva) | `three ark ships flying in line toward a distant galaxy` |
| `va10` | Gran migración (nueva) | `a great fleet of ark ships migrating across a golden spiral galaxy` |
| `mx_min` | Minas al máximo (nueva) | `a metal drill, a cyan crystal cluster and a violet gas tank side by side on one rocky base, framed by a golden laurel wreath` |
| `mx_ind` | Industria al máximo (nueva) | `a warehouse with a shipyard crane and a small cargo ship on one platform, framed by a golden laurel wreath` |
| `mx_sci` | Ciencia y mando al máximo (nueva) | `a command tower next to a research dome with a telescope, framed by a golden laurel wreath` |
| `mx_cul` | Cultura y bienestar al máximo (nueva) | `a museum dome surrounded by garden trees and a glowing star emblem, framed by a golden laurel wreath` |
| `mx_def` | Defensa al máximo (nueva) | `a fortified wall with a laser turret and a radar dish, framed by a golden laurel wreath` |
| `mx_r` | Portal al Arca al máximo (nueva) | `large circular gateway ring with a glowing violet portal and a spaceship silhouette inside, upgraded to its grandest form, framed by a golden laurel wreath` |
| `mxall` | Obra completa (nueva) | `a perfect miniature city with many different buildings on a round platform, a golden crown above it` |

### Naves del Mapa

* **Ruta:** `img-src/mapships/` | **Estilo:** D | **Formato:** `256×256 .webp` (fondo transparente)

| ID | Nombre | Motivo (Prompt) | 
| ----- | ----- | ----- | 
| `c` | Colonial | `A bulky colony ship with a rounded nose and side habitat modules.` | 
| `r` | Combate | `A sleek pointed fighter with swept wings and wingtip cannons.` | 
| `t` | Carga | `A cargo freighter with four rectangular containers and a small cockpit.` | 
| `x` | Exploradora | `A light scout ship with a slim hull, small wings and long antennae.` |

### Otros Módulos y Sistema

* **Formatos:** `256×256 .webp` salvo las ilustraciones grandes (`512×512`).

| ID | Nombre | Ruta | Estilo | Tamaño | Motivo (Prompt) | 
| ----- | ----- | ----- | ----- | ----- | ----- | 
| `outpost` | Puesto de avanzada | `img/dominion/` | A | 256×256 | `small fortified forward outpost on a rocky base with a flag and a signal antenna` | 
| `blackmarket` | Contrabando | `img/market/` | A | 256×256 | `a shadowy cargo crate half-open on a dim dock, with a hooded smuggler silhouette and a faint amber lantern glow` | 
| `arrival` | Llegada del Arca | `img/galaxy/` | A | 256×256 | `a vast ark spaceship approaching a small glowing blue-green planet, warm amber engine glow` | 
| `icon` | Icono de la App | `img/app/` | B | 256×256 | `a ringed planet in steel blue with an amber ring, a tiny cyan-lit colony dome on its surface and a small ship orbiting along the ring, centered with generous margin` | 
| `hero` | Portada de acceso | `img/login/` | C | 512×512 | `a small human colony on an alien planet with a glowing ring, seen from orbit, a tiny ship approaching, stars in the background` |
| `turret` | Torreta de la muralla (nueva) | `img/city/` | D (fondo transparente) | 256×256 | `Flat vector laser turret seen strictly from directly above, barrel pointing right, round armored base in steel blue with amber #e8a86a details and a small cyan glow at the muzzle, single centered object filling most of the canvas, fully transparent background, no text, no border, no shadow, readable at 28 px, square 1:1` |
