# BACKLOG (ideas sin decidir; no se implementan hasta pedirlo)

- Formato: `idea — módulos probables — riesgo`.
- Autenticación real (Firebase Auth por REST, token en cada petición y reglas por `auth.uid`): es lo único que impide que quien conozca o adivine un código lea o pise esa partida; obliga a migrar las partidas y añade un servicio externo. Coste: email/contraseña es gratis en el plan Spark de Firebase (hasta 50.000 usuarios activos al mes, sin método de pago; consultado en nov. 2026); con un email sintético derivado del código no hay recuperación de cuenta, con email real sí (límite de 150 correos de recuperación al día en Spark) — storage, session — riesgo: alto, toca guardado.
- Cambiar el código de una partida existente sin pasar por archivo (copiar el nodo `juego_espacial/<viejo>` al nuevo y las copias) — storage — riesgo: guardado.
- Margen de 44 px de `--sat` en móvil (`@media (hover:none)` de style.css): revisar si sigue haciendo falta, porque en Safari de iPhone `env(safe-area-inset-top)` vale 0 y esos 44 px son espacio muerto bajo la hora; solo se puede comprobar en un iPhone real — style — riesgo: visual.
