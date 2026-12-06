# BACKLOG (ideas sin decidir; no se implementan hasta pedirlo)

- Formato: `idea — módulos probables — riesgo`.
- Autenticación real (Firebase Auth por REST, token en cada petición y reglas por `auth.uid`): es lo único que impide que quien conozca o adivine un código lea o pise esa partida; obliga a migrar las partidas y añade un servicio externo. Coste: email/contraseña es gratis en el plan Spark de Firebase (hasta 50.000 usuarios activos al mes, sin método de pago; consultado en nov. 2026); con un email sintético derivado del código no hay recuperación de cuenta, con email real sí (límite de 150 correos de recuperación al día en Spark) — storage, session — riesgo: alto, toca guardado.
- Cambiar el código de una partida existente sin pasar por archivo (copiar el nodo `juego_espacial/<viejo>` al nuevo y las copias) — storage — riesgo: guardado.
- Mover los iconos de bloque `tgw`, `tgo`, `tgz` de techgroups.js y los de rasgo de zona `ztast`, `ztgas`, `ztneb` de zones.js (se añaden a `GLY` al cargar) a icons.js, como manda CONVENTIONS — icons, techgroups, zones — riesgo: bajo (hace falta icons.js).
- Revisar si Ingeniería defensiva (`d`) encaja mejor en Militar que en Economía (habría que cortar su dependencia de Logística) y confirmar los costes de las tres tecnologías de acceso (`w`, `o`, `z`) — data, rules — riesgo: regla (cambia dependencias y equilibrado).
- Edificio propio de cultura (además de Universidad, Ocio y Parque): imagen, icono, texto de info y requisitos — data, rules, info, ui-art, city, storage — riesgo: regla y guardado (clave nueva en `p.b`).
