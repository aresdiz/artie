// Generador de cuentas. nivel: 1 suave, 2 normal, 3 difícil. foco: tablas de la semana (del buzón)
const azar=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),mezcla=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const lleva=(a,b)=>{let c=0,si=false;while(a||b){c=(a%10)+(b%10)+c>9?1:0;if(c)si=true;a=a/10|0;b=b/10|0}return si};
const pide=(a,b)=>{while(b){if(a%10<b%10)return true;a=a/10|0;b=b/10|0}return false};
function numeros(op,nivel,foco=[]){let a,b,c;
 if(op==="mult"){if(nivel===3)return[azar(12,99),azar(3,9)];const t=foco.length&&Math.random()<.65?foco:nivel===1?[2,3,4,5,10]:[4,6,7,8,9];return[t[azar(0,t.length-1)],azar(nivel===1?1:2,10)]}
 if(op==="suma"){if(nivel===1)do{a=azar(11,79);b=azar(11,49)}while(a+b>99||lleva(a,b));else if(nivel===2)do{a=azar(125,799);b=azar(48,399)}while(a+b>999||!lleva(a,b));
  else do{a=azar(1200,6900);b=azar(350,2900);c=azar(120,990)}while(!lleva(a,b)||a+b+c>9999);return c?[a,b,c]:[a,b]}
 if(nivel===1)do{a=azar(25,99);b=azar(11,79)}while(b>=a||pide(a,b));
 else if(nivel===2)do{a=azar(210,990);b=azar(48,790)}while(a-b<15||!pide(a,b));
 else do{a=azar(2000,9900);b=azar(350,7900);if(Math.random()<.4)a=a-a%100}while(a-b<120||!pide(a,b));return[a,b]}
// de los números, la cuenta entera: resultado, respuestas falsas, pista y explicación
function monta(op,n,nivel){const[a,b]=n;let r;
 if(op==="mult"){r=a*b;if(nivel===3){const d=a-a%10;return{op,n,l:3,s:"×",r,mal:[r+10,r-10,r+b,r-b],pista:a%10?`Prueba por partes: ${d} × ${b} y ${a%10} × ${b}. Luego, suma.`:`Haz ${d/10} × ${b} y añade un cero.`,explica:a%10?`${d} × ${b} = ${d*b} y ${a%10} × ${b} = ${a%10*b}. En total, ${r}.`:`${d/10} × ${b} = ${d/10*b}, y con el cero, ${r}.`,pila:true}}
  return{op,n,l:nivel,s:"×",r,mal:[r+a,r-a,r+b,r-b,r+1],pista:b>1?`Piensa en ${a} × ${b-1} = ${a*(b-1)} y suma ${a} más.`:`Una sola vez ${a}.`,explica:`${a} × ${b} = ${r}.`,pila:false}}
 if(op==="suma"){r=n.reduce((x,y)=>x+y);return{op,n,l:nivel,s:"+",r,mal:[r+10,r-10,r+1,r-1,r+100],pista:nivel===1?"Suma primero las unidades y después las decenas.":nivel===2?"Empieza por las unidades y no te olvides de la que te llevas.":"Colócalas en la libreta, unidades con unidades, y ve columna a columna.",explica:`${n.join(" + ")} = ${r}.`,pila:nivel>1}}
 r=a-b;return{op,n,l:nivel,s:"−",r,mal:[r+10,r-10,r+1,r-1,r+100],pista:nivel===1?"Resta las unidades y después las decenas.":"Si arriba tienes menos, pide una y acuérdate de devolverla. Compruébalo sumando.",explica:`${a} − ${b} = ${r}, porque ${r} + ${b} = ${a}.`,pila:nivel>1}}
const cuenta=(op,nivel,foco)=>monta(op,numeros(op,nivel,foco),nivel);
// la prueba de la resta: Artie trae una resta hecha, unas veces bien y otras mal
function prueba(nivel){const[a,b]=numeros("resta",nivel),r=a-b,ok=Math.random()<.5;let d=r;if(!ok)do d=r+[10,-10,1,-1,100,-100][azar(0,5)];while(d<1);const s=d+b;
 return{op:"resta",n:[d,b],l:nivel,s:"+",r:s,mal:[],pila:true,prueba:{a,b,d,ok},pista:"Empieza por las unidades y no te olvides de la que te llevas.",explica:`${d} + ${b} = ${s}. ${ok?`Da ${a}: la resta estaba bien.`:`No da ${a}: la resta estaba mal.`}`}}
// problemas cortos; la operación la tiene que elegir quien juega
const PROB={suma:[([a,b,c])=>`El autobús de Artie hizo ${a} km en marzo${c?`, ${b} km en abril y ${c} km en mayo`:` y ${b} km en abril`}. ¿Cuántos kilómetros hizo en total?`,([a,b,c])=>`Artie usó ${a} gotas rojas${c?`, ${b} azules y ${c} amarillas`:` y ${b} azules`}. ¿Cuántas gotas usó en total?`,([a,b,c])=>`Un museo tuvo ${a} visitas el viernes${c?`, ${b} el sábado y ${c} el domingo`:` y ${b} el sábado`}. ¿Cuántas visitas tuvo en total?`],
 resta:[([a,b])=>`Artie tenía ${a} gotas de pintura y gastó ${b}. ¿Cuántas gotas le quedan?`,([a,b])=>`Un viaje tiene ${a} km. Artie ya hizo ${b} km. ¿Cuántos kilómetros le faltan?`,([a,b])=>`Chispín tiene ${a} estrellas y Pixelín tiene ${b}. ¿Cuántas estrellas más tiene Chispín?`],
 mult:[([a,b])=>`Artie compra ${b} cajas. En cada caja hay ${a} pinceles. ¿Cuántos pinceles compra?`,([a,b])=>`Artie hace ${a} km cada día. ¿Cuántos kilómetros hace en ${b} días?`,([a,b])=>`Hay ${b} autobuses. Cada autobús tiene ${a} asientos. ¿Cuántos asientos hay?`]};
function problema(op,nivel,foco){let n;do n=numeros(op,nivel,foco);while(op==="mult"&&n[1]<2);const q=monta(op,n,nivel);return{...q,texto:PROB[op][azar(0,2)](n),pista:{suma:"Hay que juntar todo: suma.",resta:"Hay que quitar o comparar: resta.",mult:"La misma cantidad se repite: multiplica."}[op]}}
const opciones=q=>mezcla([q.r,...mezcla([...new Set(q.mal.filter(x=>x>0&&x!==q.r))]).slice(0,2)]);
// Lee novedades.json aunque al pegarlo haya quedado un resto del texto anterior detrás.
function leeNov(t){try{return JSON.parse(t)}catch{}let n=0,s=false,e=false;const i=t.indexOf("{");if(i<0)return null;for(let k=i;k<t.length;k++){const c=t[k];if(s){if(e)e=false;else if(c==="\\")e=true;else if(c==='"')s=false;continue}if(c==='"')s=true;else if(c==="{")n++;else if(c==="}"&&!--n){try{return JSON.parse(t.slice(i,k+1))}catch{return null}}}return null}
// Clave de clase: se guarda solo su huella. Frena a curiosos; no es una cerradura de verdad.
const llano=t=>String(t||"").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ");
function huella(t){let a=0xdeadbeef,b=0x41c6ce57;for(const c of "artie:"+llano(t)){const k=c.codePointAt(0);a=Math.imul(a^k,2654435761);b=Math.imul(b^k,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)}
