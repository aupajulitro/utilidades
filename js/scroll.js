/* scroll.js — Scroll propio: #app es el único elemento que se desplaza y el documento queda fijo, para que nada del contenido se vea bajo la hora en Safari de iPhone. El código que conserva el scroll (trade, diplomacy, dismantle, demolish, recall) y `go` de ui-core usan `$('#app').scrollTop` directamente.
 * Lee: nada. Escribe: clase `sc` en <html> (el CSS de style.css cuelga de ella); nunca S ni localStorage.
 * NO debe: tocar S, reglas, colas ni guardado.
 */
try{document.documentElement.classList.add('sc')}catch(e){}
