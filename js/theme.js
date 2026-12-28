/* theme.js — Tema visual por dispositivo: thGet() ('' Clásico, 'a' Acero) y thSet(v), que pone o quita la clase `th` en <html> (los estilos están en css/theme.css).
 * localStorage: lee y escribe je_th. No lee ni escribe S ni Firebase.
 * NO debe: cambiar textos, reglas ni estado de la partida. */
function thGet(){try{return localStorage.getItem('je_th')==='a'?'a':''}catch(e){return''}}
function thSet(v){try{v?localStorage.setItem('je_th',v):localStorage.removeItem('je_th')}catch(e){}document.documentElement.classList.toggle('th',v==='a')}
document.documentElement.classList.toggle('th',thGet()==='a');
