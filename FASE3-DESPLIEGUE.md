# Fase 3 · Despliegue y pruebas (hoja de un solo uso; no va al repo)

## Orden (importante: las reglas van las últimas)
1. Subir a GitHub Pages el código v471, v472 y v473 (todos los archivos de esta entrega).
2. Consola de Firebase, proyecto `dominion-aebe6` → Authentication:
   - Sign-in method → activar **Correo electrónico/contraseña** (sin enlace por correo).
   - Templates → verificación de correo y restablecer contraseña: idioma **Español**.
   - Settings → Authorized domains → añadir `juliozgz.github.io` (y `localhost` si pruebas en local).
3. (Recomendado) Google Cloud → APIs y servicios → Credenciales → la clave `AIzaSyAim…`: restringir por sitio web a `https://juliozgz.github.io/*` y a las APIs Identity Toolkit y Token Service.
4. Si hay partidas antiguas que migrar: Realtime Database (base nueva) → ⋮ → **Importar JSON** con la exportación de la base antigua `lista-compra-3e6a2`, **antes** de publicar las reglas. Si no hay, saltar.
5. Entrar en el juego, crear cuenta, verificar el correo, elegir nombre y, si toca, migrar el código antiguo.
6. Realtime Database → Reglas → pegar `database.rules.json` → **Publicar**.
7. Pruebas del simulador y reales (abajo).

## Simulador de reglas (consola → Reglas → Simulador)
Usa «Autenticado» con proveedor Firebase, UID de 28 caracteres inventado y, en el token, `email_verified: true` (para el caso «sin verificar», ponlo a `false`). Ids públicos de ejemplo: `caaaaaaaaa` (A) y `cbbbbbbbbb` (B).

| Prueba | Ruta | Resultado esperado |
|---|---|---|
| Sin sesión | leer `/cuentas/caaaaaaaaa` | Denegado |
| Sin verificar | leer `/cuentas/caaaaaaaaa` | Denegado |
| Verificado | leer `/cuentas/caaaaaaaaa` | Permitido |
| Dueño de sus partidas | leer y escribir `/colonias/<su uid>/i` | Permitido |
| Otro usuario | leer `/colonias/<uid ajeno>/i` | Denegado |
| Código antiguo sin reclamar | leer `/colonias/CODIGO/i` y `/colonias/CODIGO/p/g1/s` | `i` permitido, `s` denegado |
| Código antiguo reclamado por otro | leer `/colonias/CODIGO/i` | Denegado |
| Reclamo | escribir `/migrados/CODIGO` `{u:<su uid>,t:1}` dos veces | La primera sí, la segunda no |
| Propiedad | escribir `/propietarios/caaaaaaaaa` `{u:<su uid>}` con `/cuentas/caaaaaaaaa` ya existente | Denegado |
| Ajeno escribe nombre | escribir `/cuentas/caaaaaaaaa/n` siendo B | Denegado |
| Solicitud | B escribe `/cuentas/caaaaaaaaa/sr/cbbbbbbbbb` `{x:"hola",t:1}` | Permitido |
| Solicitud con id ajeno | B escribe `/cuentas/caaaaaaaaa/sr/ccccccccc` | Denegado |
| Amistad sin solicitud | B escribe `/cuentas/caaaaaaaaa/am/cbbbbbbbbb` sin `se/cbbbbbbbbb` en A | Denegado |
| Chat ajeno | C lee `/chats/caaaaaaaaa_cbbbbbbbbb/m` | Denegado |
| Nombre | B escribe `/nombres/xyz` `{i:"caaaaaaaaa",n:"xyz"}` | Denegado |

## Pruebas reales con dos cuentas (con las reglas publicadas)
Crear cuenta A y B; A busca a B y envía solicitud; B la acepta (comprueba la etiqueta «Nuevo» en A); chat en los dos sentidos, editar y borrar el último mensaje; eliminar amigo; cancelar una solicitud; cambiar nombre; migrar un código antiguo con partidas, copias e identidad; intentar migrar ese mismo código con otra cuenta; partida nueva y guardado; modo dios.

## Si algo falla
- «Permission denied» en una función concreta: mira en la pestaña Red del navegador qué ruta devolvió 401 y dímela.
- Aceptar una solicitud escribe cuatro rutas en un solo PATCH y las reglas miran `se/<id>` en el estado anterior; si el simulador o una prueba real lo rechaza, es lo primero que hay que revisar.
- Si la consola protesta por la complejidad de una regla de `chats`, también dímelo.
