/* totop.js — botón flotante para subir arriba del todo en las vistas largas.
 * Lee: V, SUBP, SUBE (solo de sesión) y el scroll de #app. Escribe: su propio botón #tt en <body> (fuera de #app, para que render() no lo borre).
 * NO debe: tocar S, colas, guardado, localStorage ni reglas. */
function ttOk(){return V==='b'||V==='i'||(V==='p'&&(SUBP==='f'||SUBP==='c'))||(V==='e'&&(SUBE==='s'||SUBE==='h'))}
function ttUp(){const a=$('#app');if(a)a.scrollTo({top:0,behavior:'smooth'})}
function ttRef(){const b=$('#tt'),a=$('#app');if(b&&a)b.classList.toggle('on',!!S&&a.scrollTop>300&&ttOk()&&$('#md').style.display!=='flex')}
(function(){const b=document.createElement('button');b.id='tt';b.type='button';b.setAttribute('aria-label','Subir');b.textContent='\u25B4';b.onclick=ttUp;document.body.appendChild(b);$('#app').addEventListener('scroll',ttRef,{passive:true});setInterval(ttRef,400)})();
