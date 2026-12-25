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
  * Las imágenes se sirven en tiras horizontales `WebP` por carpeta (`img/strips/`), con una casilla de 256×256 px por imagen.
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
    ├── strips.html     # Monta las tiras de imágenes de cada carpeta
    ├── convert-strip.html # Convierte imágenes y las monta en tiras
    ├── convert.html    # Conversor por lotes a WebP 128×128
    ├── vapid.html      # Genera la clave privada de los avisos
    └── avisos.mjs      # Envía los avisos de mensajes (lo lanza Actions)
```

---

## Desarrollo, pruebas y herramientas

Al ser una aplicación web estática sin paso de compilación, el flujo de desarrollo es inmediato:

1. **Entorno local:** Clona el repositorio y sírvelo con cualquier servidor HTTP local (`npx serve`, `python -m http.server` o *Live Server*) para permitir la carga de imágenes y peticiones `fetch` sin restricciones de `file://`.
2. **Pruebas de humo (`test/smoke.html`):** Ejecuta el juego en un entorno aislado (sin escribir en Firebase), navega automáticamente por todas las pestañas, sub-vistas y colonias verificando la ausencia de errores de ejecución o valores `NaN`/`undefined`, y audita el código fuente en busca de diálogos nativos (`alert`/`confirm`) o emojis no permitidos.
3. **Simulador de economía (`tools/sim.html`):** Ejecuta partidas completas a velocidad acelerada controladas por un bot voraz para analizar tiempos de desbloqueo, cuellos de botella de recursos y curvas de progresión.
4. **Imágenes (`tools/`):** Utilidades web propias para convertir imágenes a `WebP` y montar las tiras.

---

## Guía técnica del proyecto

Cada archivo `.js` comienza con una cabecera estandarizada que define su contrato de acoplamiento (**qué lee, qué escribe y qué tiene prohibido tocar**). Además, el repositorio mantiene viva su documentación interna:

* `ARCHITECTURE.md` — Mapa de responsabilidades por módulo, orden de carga y reglas de dependencia.
* `STATE.md` — Esquema completo del objeto de estado guardado (`S`), estructura en Firebase y retrocompatibilidad.
* `INDEX.md` — Índice de funciones, constantes y variables globales de cada archivo.
* `CONVENTIONS.md` — Normas de estilo, patrones de interfaz, modales y flujo de trabajo.
* `CHANGELOG.md` y `BACKLOG.md` — Registro histórico de versiones y hoja de ruta.

---

## Configurar todo desde cero

Valores actuales: repositorio `aupajulitro/utilidades` (rama `master`), web `https://aupajulitro.github.io/utilidades/` y proyecto Firebase `dominion-aebe6`. Los nombres de menú de GitHub y Firebase pueden cambiar; los marcados «a comprobar» no salen del código.

### 1. Repositorio de GitHub

1. Crea un repositorio **público** con rama principal `master` y sube todo el proyecto, incluida la carpeta `.github/workflows`.
2. *Settings → Pages → Build and deployment → Source*: **GitHub Actions**.
3. *Settings → Actions → General*: Actions permitido.

No subas nunca claves privadas ni el JSON de la cuenta de servicio. Los registros de Actions son públicos.

### 2. Proyecto de Firebase

1. En https://console.firebase.google.com crea un proyecto (Google Analytics no hace falta).
2. *Realtime Database → Crear base de datos*: región `europe-west1`, en modo bloqueado. Copia su URL.
3. Pestaña *Reglas*: pega entero `database.rules.json` y pulsa **Publicar**. Hay que repetirlo cada vez que cambie el archivo: el workflow no lo publica.
4. *Authentication → Comenzar → Método de acceso*: activa **Correo electrónico/contraseña** (sin el enlace por correo).
5. *Authentication → Plantillas*: revisa «Verificación de dirección de correo» y «Restablecimiento de contraseña». El juego las pide en español.
6. *Authentication → Configuración → Dominios autorizados*: añade `aupajulitro.github.io` (a comprobar: el juego no envía enlaces de vuelta propios).
7. *Configuración del proyecto → General*: registra una app web y copia la **clave de API web** (`apiKey`). Es pública por diseño; lo que protege los datos son las reglas.
8. Opcional (a comprobar): en Google Cloud Console puedes restringir esa clave. Si lo haces, deben seguir permitidos la web del juego, *Identity Toolkit API* y *Token Service API*.

### 3. Conectar el código con Firebase y con la web

Solo hace falta si cambias de proyecto Firebase o de cuenta de GitHub.

| Archivo | Qué cambiar |
|---|---|
| `js/storage.js` | `DB`: URL de la base de datos |
| `js/auth.js` | `AUTH_KEY`: clave de API web |
| `index.html` | La URL de la base en `connect-src` de la CSP |
| `tools/avisos.mjs` | `DB` (URL de la base) y `SUB` (URL de la web) |

Si cambias archivos `.js`, sube también el número `BUILD` en `index.html`.

### 4. Secretos de los avisos

Se guardan en *Settings → Secrets and variables → Actions → New repository secret*.

1. `VAPID_PRIVADA`: abre `tools/vapid.html` en el navegador, pulsa «Generar clave», cópiala y pégala como secreto. Se genera una sola vez: si la cambias, hay que volver a activar los avisos en cada dispositivo.
2. `FIREBASE_CUENTA`: en Firebase, *Configuración del proyecto → Cuentas de servicio → Generar nueva clave privada*. Pega el contenido completo del JSON y borra el archivo descargado. Esa clave da acceso total a la base.

La clave pública (`avisos_pub`) no se toca: la escribe la tarea sola.

### 5. Primera publicación

1. *Actions → Publicar en Pages → Run workflow* (después se lanza solo con cada cambio en `master`). Une y minifica los `.js`; si falla, sigue publicada la versión anterior.
2. *Actions → Avisos de mensajes → Run workflow*. Debe terminar sin errores y crear `avisos_pub` en la base.
3. A partir de ahí los avisos se envían cada 5 minutos aproximadamente. GitHub puede retrasarlos y desactiva la tarea tras 60 días sin actividad en el repositorio.

### 6. Comprobación

1. Abre la web, crea una cuenta, verifica el correo (mira en spam) y elige nombre.
2. Crea una partida, recarga la página y comprueba que se ha guardado.
3. **Modo dios:** mantén pulsada 1,5 s la pastilla del Hogar; la primera vez crea la contraseña global. Para cambiarla, borra `juego_espacial_modo` en la base y créala de nuevo.
4. **Avisos:** actívalos con la campana de la cuenta y prueba con una segunda cuenta amiga, con el juego cerrado. En iPhone hay que añadir antes el juego a la pantalla de inicio.
5. Abre `test/smoke.html` desde un servidor local o desde la web.

---

## Enlaces

* Repositorio: https://github.com/aupajulitro/utilidades
* Consola de Firebase (proyecto `dominion-aebe6`): https://console.firebase.google.com
