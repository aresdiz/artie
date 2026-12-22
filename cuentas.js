// Generador de cuentas. nivel: 1 suave, 2 normal, 3 difícil. foco: tablas de la semana (del buzón)
const azar=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),mezcla=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const lleva=(a,b)=>{let c=0,si=false;while(a||b){c=(a%10)+(b%10)+c>9?1:0;if(c)si=true;a=a/10|0;b=b/10|0}return si};
const pide=(a,b)=>{while(b){if(a%10<b%10)return true;a=a/10|0;b=b/10|0}return false};
function cuenta(op,nivel,foco=[]){let a,b,c,r,n,mal,pista,explica;
 if(op==="mult"){
  if(nivel===3){a=azar(12,99);b=azar(3,9);r=a*b;const d=a-a%10;n=[a,b];mal=[r+10,r-10,r+b,r-b];pista=a%10?`Prueba por partes: ${d} × ${b} y ${a%10} × ${b}. Luego, suma.`:`Haz ${d/10} × ${b} y añade un cero.`;explica=a%10?`${d} × ${b} = ${d*b} y ${a%10} × ${b} = ${a%10*b}. En total, ${r}.`:`${d/10} × ${b} = ${d/10*b}, y con el cero, ${r}.`}
  else{const t=foco.length&&Math.random()<.65?foco:nivel===1?[2,3,4,5,10]:[4,6,7,8,9];a=t[azar(0,t.length-1)];b=azar(nivel===1?1:2,10);r=a*b;n=[a,b];mal=[r+a,r-a,r+b,r-b,r+1];pista=b>1?`Piensa en ${a} × ${b-1} = ${a*(b-1)} y suma ${a} más.`:`Una sola vez ${a}.`;explica=`${a} × ${b} = ${r}.`}
  return{op,n,s:"×",r,mal,pista,explica,pila:nivel===3}}
 if(op==="suma"){
  if(nivel===1)do{a=azar(11,79);b=azar(11,49)}while(a+b>99||lleva(a,b));
  else if(nivel===2)do{a=azar(125,799);b=azar(48,399)}while(a+b>999||!lleva(a,b));
  else{do{a=azar(1200,6900);b=azar(350,2900);c=azar(120,990)}while(!lleva(a,b)||a+b+c>9999)}
  n=c?[a,b,c]:[a,b];r=n.reduce((x,y)=>x+y);mal=[r+10,r-10,r+1,r-1,r+100];pista=nivel===1?"Suma primero las unidades y después las decenas.":nivel===2?"Empieza por las unidades y no te olvides de la que te llevas.":"Colócalas en la libreta, unidades con unidades, y ve columna a columna.";explica=`${n.join(" + ")} = ${r}.`;return{op,n,s:"+",r,mal,pista,explica,pila:nivel>1}}
 if(nivel===1)do{a=azar(25,99);b=azar(11,79)}while(b>=a||pide(a,b));
 else if(nivel===2)do{a=azar(210,990);b=azar(48,790)}while(a-b<15||!pide(a,b));
 else do{a=azar(2000,9900);b=azar(350,7900);if(Math.random()<.4)a=a-a%100}while(a-b<120||!pide(a,b));
 r=a-b;return{op,n:[a,b],s:"−",r,mal:[r+10,r-10,r+1,r-1,r+100],pista:nivel===1?"Resta las unidades y después las decenas.":"Si arriba tienes menos, pide una y acuérdate de devolverla. Compruébalo sumando.",explica:`${a} − ${b} = ${r}, porque ${r} + ${b} = ${a}.`,pila:nivel>1}}
const opciones=q=>mezcla([q.r,...mezcla([...new Set(q.mal.filter(x=>x>0&&x!==q.r))]).slice(0,2)]);
// Clave de clase: se guarda solo su huella. Frena a curiosos; no es una cerradura de verdad.
const llano=t=>String(t||"").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ");
function huella(t){let a=0xdeadbeef,b=0x41c6ce57;for(const c of "artie:"+llano(t)){const k=c.codePointAt(0);a=Math.imul(a^k,2654435761);b=Math.imul(b^k,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)}
