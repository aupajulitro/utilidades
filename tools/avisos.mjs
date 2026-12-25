// avisos.mjs — Envía los avisos push de mensajes sin leer (lo lanza .github/workflows/avisos.yml). Solo módulos de Node.
// Entorno: FIREBASE_CUENTA (JSON de la cuenta de servicio, acceso total a la base) y VAPID_PRIVADA (clave creada con tools/vapid.html).
// Lee avisos/<id>/<clave> y cuentas/<id>/{ch,am}; escribe avisos_pub, la hora t de cada suscripción y borra las caducadas.
// Los registros son públicos: nunca escribir ids, nombres, direcciones ni respuestas.
import crypto from 'node:crypto';
const DB='https://dominion-aebe6-default-rtdb.europe-west1.firebasedatabase.app',
SUB='https://juliozgz.github.io/utilidades/',
HOSTS=/^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([a-z0-9-]+\.)+push\.apple\.com|([a-z0-9-]+\.)+notify\.windows\.com)$/;
class Fallo extends Error{}
const b64=x=>Buffer.from(x).toString('base64url'),
jwt=(h,c,alg,key)=>{const d=b64(JSON.stringify(h))+'.'+b64(JSON.stringify(c));return d+'.'+b64(crypto.sign(alg,Buffer.from(d),key))};

async function main(){
  const {FIREBASE_CUENTA:fc,VAPID_PRIVADA:vp}=process.env;
  if(!fc||!vp){console.log('Faltan los secretos FIREBASE_CUENTA o VAPID_PRIVADA: no se envía nada.');return}
  let sa,pub,vkey;
  try{sa=JSON.parse(fc)}catch(e){throw new Fallo('FIREBASE_CUENTA no es un JSON válido')}
  try{const d=vp.trim(),c=crypto.createECDH('prime256v1');c.setPrivateKey(Buffer.from(d,'base64url'));
    const p=c.getPublicKey();pub=b64(p);
    vkey={key:crypto.createPrivateKey({key:{kty:'EC',crv:'P-256',d,x:b64(p.subarray(1,33)),y:b64(p.subarray(33))},format:'jwk'}),dsaEncoding:'ieee-p1363'}}
  catch(e){throw new Fallo('VAPID_PRIVADA no es una clave válida')}

  const now=Math.floor(Date.now()/1000),uri=sa.token_uri||'https://oauth2.googleapis.com/token';
  const tr=await fetch(uri,{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion:jwt({alg:'RS256',typ:'JWT'},{iss:sa.client_email,scope:'https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email',aud:uri,iat:now,exp:now+600},'sha256',sa.private_key)})});
  if(!tr.ok)throw new Fallo('Google rechazó la cuenta de servicio ('+tr.status+')');
  const tok=(await tr.json()).access_token;

  const db=async(path,method='GET',body)=>{const r=await fetch(`${DB}/${path}.json`,{method,headers:{Authorization:'Bearer '+tok},body:body===undefined?undefined:JSON.stringify(body)});
    if(!r.ok)throw new Fallo('La base respondió '+r.status);return r.json()};

  if(await db('avisos_pub')!==pub)await db('avisos_pub','PUT',pub);
  const all=await db('avisos')||{},n={revisadas:0,enviados:0,caducadas:0,fallos:0};

  for(const id in all){
    if(!/^c[a-z0-9]{9}$/.test(id))continue;
    const ch=await db(`cuentas/${id}/ch`)||{},am=await db(`cuentas/${id}/am`)||{},
    last=Math.max(0,...Object.keys(ch).filter(i=>ch[i].l===1&&am[i]).map(i=>+ch[i].t||0));
    for(const k in all[id]){
      const s=all[id][k];n.revisadas++;
      if(!(last>(+s.t||0)))continue;
      try{
        const u=new URL(s.e);
        if(u.protocol!=='https:'||u.port||!HOSTS.test(u.hostname)){await db(`avisos/${id}/${k}`,'DELETE');n.caducadas++;continue}
        const t=jwt({alg:'ES256',typ:'JWT'},{aud:u.origin,exp:now+43200,sub:SUB},'sha256',vkey);
        const r=await fetch(u,{method:'POST',redirect:'manual',signal:AbortSignal.timeout(15000),headers:{Authorization:`vapid t=${t}, k=${pub}`,TTL:'86400',Urgency:'normal'}});
        if(r.status===404||r.status===410){await db(`avisos/${id}/${k}`,'DELETE');n.caducadas++}
        else if(r.ok){await db(`avisos/${id}/${k}/t`,'PUT',last);n.enviados++}
        else{n.fallos++;console.log('El servidor de avisos respondió',r.status)}
      }catch(e){n.fallos++}
    }
  }
  console.log(`Suscripciones: ${n.revisadas} · enviados: ${n.enviados} · caducadas: ${n.caducadas} · fallos: ${n.fallos}`);
}
main().catch(e=>{console.error(e instanceof Fallo?e.message:'Error inesperado ('+e.name+')');process.exit(1)});
