# Colonias Estelares

Juego web de estrategia espacial incremental, exploración y gestión de imperios en tiempo real, diseñado con progreso continuo incluso con la aplicación cerrada. Desarrollado íntegramente en JavaScript clásico (ES6+), HTML y CSS puros, **sin *build*, sin *frameworks* y sin dependencias externas**, optimizado tanto para escritorio como para dispositivos móviles (PWA / Safari con soporte táctil y área segura).

[**Jugar en vivo**](https://aupajulitro.github.io/utilidades/)

---

## Mecánicas de juego en detalle

### 1. Colonias, producción y logística interplanetaria
* **Planeta Hogar y expansión:** Comienzas en tu mundo natal y expandes tu imperio fundando nuevas colonias o abandonando las que ya no interesen (recuperando la mitad de lo invertido en edificios más todos los recursos almacenados y flotas).
* **Economía de tres recursos:** Gestión de **Metal**, **Cristal** y **Gas**, con límites de almacenamiento por edificio, tasas de producción calculadas en tiempo real y eventos dinámicos como *Tormentas solares* que reducen temporalmente el rendimiento de las minas.
* **Red de recursos y traslado de flotas:** Las colonias conectadas comparten una red común de almacenamiento. Para mundos aislados, puedes despachar flotas de transporte cargadas con materiales y configurar órdenes de **ida y vuelta** (si el destino tiene el almacén lleno, las naves regresan automáticamente con el excedente o lo descargan según la orden).
* **Rebelión, daños y reparaciones:** El crecimiento descontrolado eleva el nivel de rebelión; los edificios pueden sufrir daños que exigen reparación en la cola de construcción (con opción de acelerar la obra pagando un sobrecoste o usando aceleradores).
* **Bases lunares y proyecto final:** Tras los combates espaciales pueden formarse lunas alrededor de tus mundos, desbloqueando expediciones lunares, señales orbitales e instalaciones exclusivas. El desarrollo culmina con la construcción de **El Arca**, un proyecto de solo ida para viajar hacia una segunda galaxia.

### 2. Investigación y Árbol de Tecnologías interactivo
* **Tres ramas de progreso:** *Militar*, *Economía* y *Expansión*, cada una bloqueada inicialmente tras una tecnología de acceso con su propia tarjeta de desbloqueo.
* **Árbol de habilidades navegable:** Vista a pantalla completa con grafo de nodos circulares conectados dinámicamente según dependencias (`TDEP`), aros segmentados por nivel (completado, en curso, en cola, en otro planeta, disponible o bloqueado), arrastre libre, *pinch-to-zoom* táctil y controles de escala.
* **Colas múltiples y navegación directa:** Cada colonia con Laboratorio gestiona su propia cola de investigación. Al tocar cualquier requisito incumplido en una tarjeta, el sistema navega y resalta automáticamente el edificio o tecnología necesaria.

### 3. Exploración, Niebla de Guerra y Rasgos de Zona
* **Mapa estelar en SVG con celdas de Voronoi:** El universo se divide en sectores cubiertos por niebla de guerra que deben explorarse de forma contigua mediante naves exploradoras.
* **Rasgos de zona:** Al desvelar una región, esta puede revelar propiedades únicas que alteran la estrategia local:
  * **Cinturón de asteroides:** Aumenta porcentualmente la producción de Metal en todas las colonias del sector.
  * **Nube de gas:** Aumenta porcentualmente la producción de Gas en las colonias del sector.
  * **Nebulosa:** Interfiere con los sensores y aumenta la distancia efectiva del sector, exigiendo mayor nivel de tecnología de *Propulsión* para alcanzar sus planetas y puestos (sin aumentar el tiempo de viaje).

### 4. Comercio, Contrabando y Diplomacia
* **Contrabando en los bajos fondos:** Intercambio instantáneo de recursos sin necesidad de cargueros ni tiempos de viaje. Funciona mediante tasas relativas de valor (`1 Metal : 1,7 Cristal : 3,4 Gas`) sujetas a una comisión de mercaderes que se reduce con cada nivel de *Tácticas comerciales*, con deslizadores bidireccionales enlazados (das / recibes) y control automático de hueco en almacén.
* **Rutas comerciales, vasallos y saqueos:** Comercio de mayor rendimiento mediante cargueros, gestión de puestos títere que pagan tributo, diplomacia, acogida o rechazo de refugiados (que reduce la rebelión a cambio de recursos) y misiones de saqueo con flotas de combate.

### 5. Rival IA: *Dominio Vorn*
* **Facción autónoma en tiempo real:** En las partidas con IA activada, el *Dominio Vorn* nace en un sector lejano y evoluciona de forma determinista por pasos temporales: acumula flotas (corsarios, fragatas, acorazados), investiga armamento y blindaje, coloniza o civiliza planetas y expande sus fronteras a sectores adyacentes.
* **Inteligencia y sondeo:** Antes de atacar, puedes enviar exploradores a sondear sus planetas o sectores desvelados. Cada sondeo exitoso guarda una "foto" con marca de tiempo de su composición exacta de flotas, poder ofensivo, defensa y niveles tecnológicos.
* **Guerra de fronteras y conquista:** Solo puedes lanzar campañas de conquista contra sectores o mundos de la IA que sean contiguos a tus zonas dominadas, invirtiendo puntos de *Cultura* para anexionar sectores completos o someter sus planetas como pueblos tributarios.

---

## Arquitectura técnica y decisiones de diseño

El proyecto está construido siguiendo una arquitectura modular estricta sobre el ámbito global del navegador, evitando cualquier complejidad de compilación o dependencias de terceros:

* **Carga determinista (`MODS` y `BUILD`):** `index.html` carga todos los scripts en orden estricto de dependencia (utilidades → estado → tablas de datos → fórmulas puras → motor temporal → subsistemas → interfaz), con invalidación de caché centralizada.
* **Separación estricta de responsabilidades:**
  * **Fórmulas puras (`rules.js` y `data.js`):** Todos los costes, tiempos, capacidades de carga, probabilidades y constantes de balanceo (`LVP`) están centralizados sin efectos secundarios.
  * **Motor de simulación (`engine.js`):** Calcula el avance temporal (`advance`) tanto en tiempo real como al volver tras horas desconectado, generando un resumen detallado de producción, eventos y misiones completadas (*"Mientras no estabas"*).
  * **Renderizado y progreso en vivo sin repintar (`prgUpd` / `tick`):** Los contadores regresivos, costes dinámicos en rojo cuando faltan recursos y los relojes radiales de progreso sobre las imágenes (`conic-gradient`) se actualizan cada segundo directamente sobre el DOM sin reconstruir las vistas.
* **Sistema gráfico híbrido (`WebP` + `SVG`):**
  * Los edificios utilizan tiras horizontales en `WebP` (128×128 px por fotograma) cuya variante visual evoluciona automáticamente según el nivel construido (niveles 1–4, 5–7 y 8+).
  * Todas las imágenes de edificios, investigaciones, naves y zonas cuentan con respaldo vectorial `SVG` integrado en código (`BI`, `TI`, `SI`, `GLY`), garantizando que la interfaz sea 100% funcional incluso sin conexión o si falta un recurso gráfico.
* **Persistencia en la nube sin SDK (`storage.js`):**
  * Comunicación directa con **Firebase Realtime Database** mediante peticiones REST (`fetch`).
  * Control de concurrencia optimista con cabeceras `ETag` (`if-match`) y bloqueo de sesión activa por partida para evitar conflictos entre pestañas o dispositivos.
  * Copias de seguridad rotativas y exportación/importación manual en formato JSON.

---

## Estructura del repositorio

```text
├── index.html          # Punto de entrada, CSP estricta, lista MODS y control de versión BUILD
├── css/
│   └── style.css       # Estilos, variables de tema, animaciones y diseño responsivo
├── js/                 # Módulos del juego (autodocumentados con contrato Lee / Escribe / NO debe)
│   ├── util.js         # Utilidades puras, formateo numérico/temporal y PRNG determinista (rng)
│   ├── state.js        # Estado global de sesión (S) y selectores de acceso
│   ├── data.js         # Definiciones de edificios (B), tecnologías (T), naves (SH) y constantes LVP
│   ├── rules.js        # Fórmulas puras de economía, alcance, tiempos de viaje y combate
│   ├── engine.js       # Simulación temporal (advance), resolución de colas y llegada de misiones
│   ├── ai.js           # Lógica del Rival IA (Dominio Vorn): expansión, sondeo y conquista
│   ├── zones.js        # Generación determinista y efectos de rasgos de zona
│   ├── transfer.js     # Traslado de flotas y carga entre colonias propias (con ida y vuelta)
│   ├── trade.js        # Contrabando instantáneo con deslizadores enlazados y cálculo de comisiones
│   ├── tree.js         # Árbol de tecnologías interactivo con gestos táctiles y zoom
│   ├── map.js          # Mapa estelar interactivo en SVG con niebla de guerra y fronteras
│   ├── ui-art.js       # Renderizado de iconos SVG, tiras de edificios y relojes de progreso
│   ├── ui-core.js      # Componentes reutilizables, modales de cantidad, colas y navegación
│   ├── ui-views.js     # Vistas principales (Colonia, Laboratorio, Puerto, Comercio, Imperio)
│   ├── actions.js      # Acciones del jugador, validación de colas y abandono de colonias
│   ├── storage.js      # Persistencia en Firebase REST, ETags, backups y migraciones
│   └── ...             # Subsistemas adicionales (diplomacy, dominion, relics, chronicle, etc.)
├── img/                # Recursos gráficos WebP (buildings, research, ships, zones, market)
├── test/
│   └── smoke.html      # Suite de pruebas automáticas de interfaz, vistas y auditoría de código
└── tools/              # Herramientas internas de desarrollo y balanceo
    ├── sim.html        # Simulador acelerado de partidas con bot voraz para medir ritmo y economía
    ├── strips.html     # Ensamblador de tiras horizontales de variantes para edificios
    ├── strips2.html    # Generador de variantes de nivel mediante filtros de canvas
    └── convert.html    # Conversor por lotes de recursos gráficos a WebP 128×128
```

---

## Desarrollo, pruebas y herramientas

Al ser una aplicación web estática sin paso de compilación, el flujo de desarrollo es inmediato:

1. **Entorno local:** Clona el repositorio y sírvelo con cualquier servidor HTTP local (`npx serve`, `python -m http.server` o *Live Server*) para permitir la carga de imágenes y peticiones `fetch` sin restricciones de `file://`.
2. **Pruebas de humo (`test/smoke.html`):** Ejecuta el juego en un entorno aislado (sin escribir en Firebase), navega automáticamente por todas las pestañas, sub-vistas y colonias verificando la ausencia de errores de ejecución o valores `NaN`/`undefined`, y audita el código fuente en busca de diálogos nativos (`alert`/`confirm`) o emojis no permitidos.
3. **Simulador de economía (`tools/sim.html`):** Ejecuta partidas completas a velocidad acelerada controladas por un bot voraz para analizar tiempos de desbloqueo, cuellos de botella de recursos y curvas de progresión.
4. **Pipeline gráfico (`tools/`):** Incluye utilidades web propias para convertir imágenes en lote a `WebP` 128×128 y generar las tiras de evolución visual de los edificios.

---

## Guía técnica del proyecto

Cada archivo `.js` comienza con una cabecera estandarizada que define su contrato de acoplamiento (**qué lee, qué escribe y qué tiene prohibido tocar**). Además, el repositorio mantiene viva su documentación interna:

* `ARCHITECTURE.md` — Mapa de responsabilidades por módulo, orden de carga y reglas de dependencia.
* `STATE.md` — Esquema completo del objeto de estado guardado (`S`), estructura en Firebase y retrocompatibilidad.
* `INDEX.md` — Índice de funciones, constantes y variables globales de cada archivo.
* `CONVENTIONS.md` — Normas de estilo, patrones de interfaz, modales y flujo de trabajo.
* `CHANGELOG.md` y `BACKLOG.md` — Registro histórico de versiones y hoja de ruta.

---

## GITHUB
 
https://github.com/aupajulitro/utilidades (login: aupajulitro@gmail)

---

## FIREBASE

https://console.firebase.google.com/u/1/  (login: julio.gregorio.zgz@gmail.com)

Key: 50918b9b21c889c4d0610e5adc9b81f979cd6aee6d4dfd0b923031d5eb45c972

### vieja ddbb (lista-compra-3e6a2   Número del proyecto 318630862271):  
	
	const firebaseConfig = {
		apiKey: "AIzaSyCvuMySdCWkrXrqnShFH-GeKmskViXeK-U",
		authDomain: "lista-compra-3e6a2.firebaseapp.com",
		databaseURL: "https://lista-compra-3e6a2-default-rtdb.europe-west1.firebasedatabase.app",
		projectId: "lista-compra-3e6a2",
		storageBucket: "lista-compra-3e6a2.firebasestorage.app",
		messagingSenderId: "318630862271",
		appId: "1:318630862271:web:274daedb93fe6955ed150a"
	};
	
### nueva ddbb (dominion-aebe6   Número del proyecto 462700497434): 

	const firebaseConfig = {
		apiKey: "AIzaSyAimTsBnUKZuX8oy6kNjZYDk-UKKSCy60w",
		authDomain: "dominion-aebe6.firebaseapp.com",
		databaseURL: "https://dominion-aebe6-default-rtdb.europe-west1.firebasedatabase.app",
		projectId: "dominion-aebe6",
		storageBucket: "dominion-aebe6.firebasestorage.app",
		messagingSenderId: "462700497434",
		appId: "1:462700497434:web:53022c138facf257fd1fa3",
		measurementId: "G-L4EHY86YET"
	};
	
---

## CUENTAS

1. **Apple** (cnhprjhmvt@privaterelay.appleid.com) 
2. **Julio** (julio.gregorio.zgz@gmail.com)  
3. **Julitro** (aupajulitro@gmail)
