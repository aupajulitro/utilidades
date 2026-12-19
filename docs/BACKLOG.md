# BACKLOG (ideas sin decidir; no se implementan hasta pedirlo)

- Formato: `idea — módulos probables — riesgo`.
- Cambiar el código de cuenta sin pasar por archivo (copiar el nodo `colonias/<viejo>` al código nuevo) — storage, games — riesgo: guardado.
- Mover los iconos de bloque `tgw`, `tgo`, `tgz` de techgroups.js y los de rasgo de zona `ztast`, `ztgas`, `ztneb` de zones.js (se añaden a `GLY` al cargar) a icons.js, como manda CONVENTIONS — icons, techgroups, zones — riesgo: bajo (hace falta icons.js).
- Revisar si Ingeniería defensiva (`d`) encaja mejor en Militar que en Economía (habría que cortar su dependencia de Logística) y confirmar los costes de las tres tecnologías de acceso (`w`, `o`, `z`) — data, rules — riesgo: regla (cambia dependencias y equilibrado).
- Edificio propio de cultura (además de Universidad, Ocio y Parque): imagen, icono, texto de info y requisitos — data, rules, info, ui-art, city, storage — riesgo: regla y guardado (clave nueva en `p.b`).
- Ilustraciones del Libro de crónicas: `img/chronicle/<clave>.webp`, 128×128, una por hito de `CRH` (43; el libro las prueba al abrirse y, si falta, usa un icono) — chronicle — riesgo: bajo (solo imágenes; hay que pasarle al usuario la tabla de prompts).
- Segunda galaxia, pendiente de contenido: imagen `img/galaxy/arrival.webp` (128×128; mientras, sale el icono del Arca), textos y nombre «Nuevo Horizonte» a aprobar, y qué hace el botón «Un nuevo comienzo» (hoy solo un aviso) — galaxy — riesgo: bajo (imagen y textos); alto si «Un nuevo comienzo» reinicia o cambia la partida (estado y guardado).
- Amigos, siguientes pasos: bloquear cuentas o no aceptar solicitudes, detalle de cuenta ampliado con logros e hitos, y enfriamiento al cambiar de nombre si se abusa — account, friends — riesgo: bajo (nodo `cuentas`).
- Mensajes, siguientes pasos: borrar de Firebase los chats con cuentas que ya no son amigas (hoy solo se ocultan) y avisar de mensajes nuevos con el juego cerrado — messages, friends — riesgo: bajo (nodo `chats`).
