/* sw.js — Recibe los avisos push con el juego cerrado: muestra un aviso genérico (sin autor ni texto) y, al tocarlo, abre el juego. No guarda caché ni intercepta peticiones. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('Colonias Estelares',{body:'Tienes mensajes nuevos',icon:'img/app/icon-192.png',tag:'msg'})));
self.addEventListener('notificationclick',e=>{e.notification.close();
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(c=>c.url.startsWith(self.registration.scope));return w?w.focus():clients.openWindow('./')}))});
