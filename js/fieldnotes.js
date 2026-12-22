/* fieldnotes.js — Notas de campo de los puntos de interés: frases según el tipo, la escolta y la veteranía; el id del punto elige la variante. Textos a aprobar.
 * Lee/Escribe: nada (solo recibe datos y lee PD de poi.js). La llaman poCard y poDone (poi).
 * NO debe: tocar S, definir cifras ni fórmulas. */
const FNT={
ano:['Tus sensores dan tres lecturas distintas del mismo punto.','La señal se repite con una paciencia inquietante.'],
rui:['Un arco intacto se alza sobre una ciudad sin nombre.','Entre columnas caídas quedan puertas que nadie ha abierto.'],
res:['Dos flotas se deshicieron aquí y nadie volvió a recoger.','Un casco abierto en canal gira despacio entre la chatarra.'],
aba:['La última entrada del registro habla de volver pronto.','Las compuertas siguen selladas y el muelle, desierto.']},
FNE=['La escolta en casa quita ganas de emboscadas.','Tus naves de guardia se dejan ver desde lejos.'],
FNV=['Tu gente ya sabe dónde mirar.','No es el primero: la tripulación va sobre seguro.'],
fnPick=(a,n)=>{const r=rng(n*31+7);r();return a[Math.floor(r()*a.length)]};
function fnNote(k,esc,vet,id){return[fnPick([PD[k],...FNT[k]],id),vet?fnPick(FNV,id+1):esc?fnPick(FNE,id+2):''].filter(Boolean).join(' ')}
/* Coletilla del resultado ('' sin escolta ni veteranía) */
function fnResult(esc,vet,id){const x=vet?fnPick(FNV,id+1):esc?fnPick(FNE,id+2):'';return x&&' '+x}
