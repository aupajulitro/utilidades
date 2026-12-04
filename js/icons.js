/* icons.js — Iconos propios del juego: SVG planos de un solo color (currentColor, trazo 2 en una cuadrícula de 24) que sustituyen a los emojis en toda la interfaz. GLY = tabla nombre → trazos; gly(k,s,c) = SVG en línea (s = tamaño en px, por defecto 1,1 em; c = color opcional, por defecto el de `GLC` si el icono tiene uno —Arca, recompensa, red, escudo, tormenta, acelerador, aviso, anomalía— y si no el del texto).
 * Lee: nada. Escribe: nada (funciones puras). Las usan render, ui-views, ui-core, stats, objectives, ark, city, tree y map (esta última pinta `GLY[k]` dentro de su propio SVG).
 * NO debe: depender de S ni del DOM, ni contener reglas. Un icono nuevo = una entrada nueva en GLY, nunca un emoji (ver CONVENTIONS). */
const GLY={city:'<path d="M3 21h18"/><path d="M5 21V11l5-3v13"/><path d="M10 21V4l6 3v14"/><path d="M16 21v-8l3 2v6"/>',
map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
tree:'<circle cx="12" cy="5" r="2.2"/><circle cx="5.5" cy="19" r="2.2"/><circle cx="18.5" cy="19" r="2.2"/><path d="M12 7.2v4.3M12 11.5H5.5v5.3M12 11.5h6.5v5.3"/>',
build:'<path d="M13.5 4.5l6 6-2.5 2.5-6-6z"/><path d="M11 9L4.5 15.5a2 2 0 002.8 2.8L13.8 12"/>',
repair:'<path d="M15 3a5 5 0 00-4.5 7L4 16.5a2 2 0 003 3l6.5-6.5a5 5 0 007-4.5l-3 2.5-2.5-.5-.5-2.5z"/>',
research:'<path d="M9 3h6M10 3v6l-5.5 9.5A1.5 1.5 0 005.8 21h12.4a1.5 1.5 0 001.3-2.5L14 9V3"/><path d="M7.5 15h9"/>',
ship:'<path d="M12 3c3 2.5 4 6 3.5 10h-7C8 9 9 5.5 12 3z"/><circle cx="12" cy="9.5" r="1.5"/><path d="M8.5 13l-3 4M15.5 13l3 4M10 17l2 4 2-4"/>',
queue:'<path d="M6 3h12M6 21h12"/><path d="M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>',
raid:'<path d="M5 5l11 11M19 5L8 16"/><path d="M5 5v4M5 5h4M19 5v4M19 5h-4M16 16l3 3M8 16l-3 3"/>',
planet:'<circle cx="12" cy="12" r="5.5"/><ellipse cx="12" cy="12" rx="10" ry="3.2" transform="rotate(-20 12 12)"/>',
cargo:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
scout:'<circle cx="12" cy="12" r="9"/><path d="M12 12l5-5"/><circle cx="12" cy="12" r="1.3"/><path d="M12 6.5a5.5 5.5 0 015.5 5.5"/>',
reward:'<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5"/>',
guide:'<path d="M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5C17 4 14 4.5 12 6z"/><path d="M12 6v14.5"/>',
storm:'<path d="M7 16a4.5 4.5 0 01-.5-9A6 6 0 0118 8.5 3.7 3.7 0 0117 16"/><path d="M12.5 11l-2.5 4h3l-1.5 4"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
accel:'<path d="M13 2L5 13.5h6L10 22l9-12h-6z"/>',
anomaly:'<path d="M12 12c0-1.5 2-1.5 2 0s-1.5 3.5-4 3-4.5-3-4-6 3-6 6.5-5.5S21 6 20.5 12 15 21 10 20"/>',
ark:'<ellipse cx="12" cy="14" rx="9" ry="3.5"/><path d="M7.5 12.5C8 8.5 10 7 12 7s4 1.5 4.5 5.5M7 18l-2 3M17 18l2 3M12 17.5V21"/>',
net:'<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.3 11l9.4-4M7.3 13l9.4 4"/>',
warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
clock:'<circle cx="12" cy="13" r="8"/><path d="M12 8v5l3 2M9 2h6"/>',
refugee:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5a3 3 0 010 6M18 14.5c2 .7 3 2.6 3 5.5"/>',
fog:'<path d="M7 18a4.5 4.5 0 01-.5-9A6 6 0 0118 10a4 4 0 01-1 8z"/>',
unlock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 017.5-1.5"/>',
shipm:'<path d="M22 12L10 6 4 4l2 8-2 8 6-2z"/>',
repeat:'<path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 013-3h13"/><path d="M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 01-3 3H4"/>',
dipl:'<path d="M4 5h11v8H9l-3 3v-3H4z"/><path d="M15 9h5v8h-2v3l-3-3h-4v-2"/>',
tribute:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
recall:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>',
alien:'<path d="M12 3C7 3 4 6.5 4 10.5c0 4.5 3.5 8 6 10h4c2.5-2 6-5.5 6-10C20 6.5 17 3 12 3z"/><path d="M7 10.5c2 .2 3.4 1.4 4 3.2M17 10.5c-2 .2-3.4 1.4-4 3.2"/>'};
/* Color por defecto de los iconos con significado (el color pasado a gly lo sustituye; el resto hereda el del texto) */
const GLC={ark:'#e8a86a',reward:'#e8a86a',net:'#76d6f2',shield:'#76d6f2',storm:'#f2c94c',accel:'#f2c94c',warn:'#f2c94c',anomaly:'#b9a2ff',alien:'#ff8a8a'};
const gly=(k,s,c)=>(c=c||GLC[k],`<svg class="gi" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${s||c?` style="${s?`width:${s}px;height:${s}px;`:''}${c?`color:${c}`:''}"`:''}>${GLY[k]||''}</svg>`);
