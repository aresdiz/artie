// Armario, palabras de repuesto y análisis de sílabas
const ROPA=[{"id":"vaquero","n":"Sombrero vaquero","slot":"cabeza","img":"ropa/s-vaquero_sheriff.webp","say":"¡Yija! ¡Soy el sheriff de la casa!","r":0.464,"f":1.45,"mu":0.149},
{"id":"santa","n":"Gorro de Santa Claus","slot":"cabeza","img":"ropa/s-santa_claus.webp","say":"¡Jo, jo, jo! ¡Feliz Navidad!","r":0.457,"f":1.35,"mu":0.156},
{"id":"vikingo","n":"Casco vikingo","slot":"cabeza","img":"ropa/s-vikingo.webp","say":"¡Soy Artie el Vikingo, explorador de mares!","r":0.46,"f":1.5,"mu":0.306},
{"id":"gorra","n":"Gorra deportiva","slot":"cabeza","img":"ropa/s-gorra_deportiva.webp","say":"¡Listo para el partido del recreo!","r":0.502,"f":1.35},
{"id":"boina","n":"Boina de pintor","slot":"cabeza","img":"ropa/s-boina_pintor.webp","say":"¡Oh là là! ¡Hoy pinto una obra maestra!","r":0.476,"f":1.35,"mu":0.205},
{"id":"corona","n":"Corona de rey","slot":"cabeza","img":"ropa/s-corona_rey.webp","say":"¡Soy el rey de los pinceles!","r":0.521,"f":1.1},
{"id":"chistera","n":"Chistera","slot":"cabeza","img":"ropa/s-chistera.webp","say":"¡Damas y caballeros… el gran Artie!","r":0.531,"f":1.3,"mu":0.148},
{"id":"mago","n":"Sombrero de brujo","slot":"cabeza","img":"ropa/s-brujo.webp","say":"¡Abracadabra, pata de cabra!","r":0.471,"f":1.45,"mu":0.157},
{"id":"pirata","n":"Sombrero pirata","slot":"cabeza","img":"ropa/s-pirata.webp","say":"¡Arrr! ¡Rumbo a la isla del tesoro!","r":0.469,"f":1.5,"mu":0.152},
{"id":"chef","n":"Gorro de cocinero","slot":"cabeza","img":"ropa/s-cocinero.webp","say":"¡Hoy cocino yo: tortilla de estrellas!","r":0.75,"f":1.15,"mu":0.092},
{"id":"flores","n":"Corona de flores","slot":"cabeza","img":"ropa/s-corona_flores.webp","say":"¡Huelo a primavera!","r":0.543,"f":1.25,"mu":0.127},
{"id":"reno","n":"Cuernos de reno","slot":"cabeza","img":"ropa/s-reno.webp","say":"¡Soy el reno número diez de Santa Claus!","r":0.852,"f":1.45},
{"id":"libertad","n":"Corona de la Libertad","slot":"cabeza","img":"ropa/s-estatua_libertad.webp","say":"¡Como la estatua que pinté en Nueva York!","r":0.8,"f":1.35},
{"id":"birrete","n":"Birrete de graduado","slot":"cabeza","img":"ropa/s-birrete.webp","say":"¡Ya soy doctor en palabras esdrújulas!","r":0.645,"f":1.35,"mu":0.111},
{"id":"bombero","n":"Casco de bombero","slot":"cabeza","img":"ropa/s-bombero.webp","say":"¡Bomberos al rescate de las tablas!","r":0.679,"f":1.35,"mu":0.105,"sink":0.25,"corte":[0.055,0.9,0.5,0.72,0.945,0.9]},
{"id":"cumple","n":"Gorro de cumpleaños","slot":"cabeza","img":"ropa/s-cumpleanos.webp","say":"¡Cumplo 300 años marcianos!","r":1.082,"f":0.95,"alto":true},
{"id":"explorador","n":"Salacot de explorador","slot":"cabeza","img":"ropa/s-salacot.webp","say":"¡A explorar el Gran Cañón!","r":0.657,"f":1.4,"mu":0.101,"sink":0.25,"corte":[0.05,0.915,0.497,0.765,0.95,0.92]},
{"id":"lana","n":"Gorro de lana","slot":"cabeza","img":"ropa/s-gorro_lana.webp","say":"¡Qué calentito para el invierno de Galicia!","r":0.962,"f":1.15,"sink":0.3,"alto":true},
{"id":"laurel","n":"Corona de laurel","slot":"cabeza","img":"ropa/s-laurel.webp","say":"¡Campeones de los retos!","r":0.498,"f":1.2,"mu":0.201},
{"id":"aviador","n":"Gorro de aviador","slot":"cabeza","img":"ropa/s-aviador.webp","say":"¡Despegamos hacia la siguiente parada!","r":0.476,"f":1.25,"sink":0.3,"mu":0.18},
{"id":"obra","n":"Casco de obra","slot":"cabeza","img":"ropa/s-casco_obra.webp","say":"¡Construyo sumas de tres pisos!","r":0.474,"f":1.35,"mu":0.191},
{"id":"paja","n":"Sombrero de paja","slot":"cabeza","img":"ropa/s-paja.webp","say":"¡Vamos al campo a pintar girasoles!","r":0.4,"f":1.55,"mu":0.185},
{"id":"gato","n":"Orejas de gato","slot":"cabeza","img":"ropa/s-orejas_gato.webp","say":"¡Miau! ¡Soy un gatito marciano!","r":0.524,"f":1.2},
{"id":"marinero","n":"Gorro de marinero","slot":"cabeza","img":"ropa/s-marinero.webp","say":"¡Todos a bordo del barco de Artie!","r":0.486,"f":1.3,"mu":0.186},
{"id":"caballero","n":"Casco de caballero","slot":"cabeza","img":"ropa/s-caballero.webp","say":"¡Caballero Artie, a su servicio!","r":0.479,"f":1.25,"sink":0.3,"mu":0.209},
{"id":"orejeras","n":"Orejeras de invierno","slot":"cabeza","img":"ropa/s-orejeras.webp","say":"¡Así no se me congela la antena!","r":0.426,"f":1.4},
{"id":"detective","n":"Gorro de detective","slot":"cabeza","img":"ropa/s-detective.webp","say":"¡Elemental, mi querido amigo!","r":0.469,"f":1.45,"mu":0.117},
{"id":"gafas","n":"Gafas de sol","slot":"ojos","img":"ropa/a-gafas_sol.webp","say":"¡Qué estilo tengo! ¡Soy una estrella del pop!","r":0.538,"lx":0.5,"ly":0.5,"lr":0.262},
{"id":"buceo","n":"Gafas de buceo","slot":"ojos","img":"ropa/a-buceo_tubo.webp","say":"¡Glu, glu! ¡Me voy a bucear al océano!","r":0.688,"lx":0.49,"ly":0.474,"lr":0.294},
{"id":"antifaz","n":"Antifaz de superhéroe","slot":"ojos","img":"ropa/a-antifaz.webp","say":"¡Súper Artie, defensor de las sumas!","r":0.481,"lx":0.502,"ly":0.495,"lr":0.232},
{"id":"monoculo","n":"Monóculo","slot":"ojos","img":"ropa/a-monoculo.webp","say":"Mmm… interesantísimo.","r":0.731,"lx":0.338,"ly":0.456,"lr":0.325},
{"id":"redondas","n":"Gafas redondas","slot":"ojos","img":"ropa/a-gafas_redondas.webp","say":"¡Con estas gafas leo el doble de rápido!","r":0.55,"lx":0.502,"ly":0.498,"lr":0.267},
{"id":"esqui","n":"Gafas de esquí","slot":"ojos","img":"ropa/a-gafas_esqui.webp","say":"¡A deslizarse por la nieve!","r":0.512,"lx":0.5,"ly":0.498,"lr":0.222},
{"id":"lupa","n":"Lupa de detective","slot":"ojos","img":"ropa/a-lupa.webp","say":"¡Busco pistas de la palabra del día!","r":0.693,"lx":0.324,"ly":0.474,"lr":0.312},
{"id":"corazon","n":"Gafas de corazón","slot":"ojos","img":"ropa/a-gafas_corazon.webp","say":"¡Te quiero un montón!","r":0.574,"lx":0.498,"ly":0.535,"lr":0.234},
{"id":"estrella","n":"Gafas de estrella","slot":"ojos","img":"ropa/a-gafas_estrella.webp","say":"¡Soy una superestrella!","r":0.629,"lx":0.505,"ly":0.519,"lr":0.224},
{"id":"bufanda","n":"Bufanda","slot":"cuello","img":"ropa/b-bufanda.webp","say":"¡Bien abrigadito!","r":0.581,"f":1,"ax":0.5,"ay":0.32},
{"id":"pajarita","n":"Pajarita","slot":"cuello","img":"ropa/b-pajarita.webp","say":"¡Elegantísimo para la fiesta!","r":0.493,"f":0.4,"ax":0.5,"ay":0.3},
{"id":"medalla","n":"Medalla de oro","slot":"cuello","img":"ropa/b-medalla.webp","say":"¡Campeón de las respuestas a la primera!","r":0.748,"f":0.42,"ax":0.5,"ay":0.2},
{"id":"collar","n":"Collar de flores","slot":"cuello","img":"ropa/b-collar_flores.webp","say":"¡Aloha desde Hawái!","r":0.46,"f":1,"ax":0.5,"ay":0.5},
{"id":"capa","n":"Capa de superhéroe","slot":"espalda","img":"ropa/b-capa.webp","say":"¡Súper Artie vuela al rescate!","r":0.49,"f":1.75,"ax":0.5,"ay":0.36},
{"id":"mariposa","n":"Alas de mariposa","slot":"espalda","img":"ropa/b-alas_mariposa.webp","say":"¡Revoloteo entre las flores!","r":0.54,"f":2,"ax":0.5,"ay":0.5},
{"id":"mochila","n":"Mochila de viaje","slot":"espalda","img":"ropa/b-asas_mochila.webp","say":"¡Listo para la siguiente aventura!","r":0.619,"f":1.42,"ax":0.5,"ay":0.5},
{"id":"cohete","n":"Mochila cohete","slot":"espalda","img":"ropa/b-mochila_cohete.webp","say":"¡Despegue en tres, dos, uno!","r":0.562,"f":1.75,"ax":0.5,"ay":0.55},
{"id":"angel","n":"Alas de ángel","slot":"espalda","img":"ropa/b-alas_angel.webp","say":"¡Qué paz! ¡Soy un angelito… casi siempre!","r":0.474,"f":2,"ax":0.5,"ay":0.45},
{"id":"skate","n":"Monopatín","slot":"debajo","img":"ropa/c-monopatin.webp","say":"¡Mira qué truco: un ollie marciano!","r":0.352,"f":1.05,"st":0.38},
{"id":"surf","n":"Tabla de surf","slot":"debajo","img":"ropa/c-tabla_surf.webp","say":"¡Cogiendo la ola más grande de Miami!","r":0.462,"f":1.3,"st":0.42},
{"id":"nube","n":"Nube","slot":"debajo","img":"ropa/c-nube.webp","say":"¡Qué blandita! ¡Floto en el cielo!","r":0.371,"f":1.3,"st":0.4},
{"id":"alfombra","n":"Alfombra voladora","slot":"debajo","img":"ropa/c-alfombra.webp","say":"¡Agarraos, que despegamos!","r":0.36,"f":1.35,"st":0.45},
{"id":"trineo","n":"Trineo","slot":"debajo","img":"ropa/c-trineo.webp","say":"¡Cuesta abajo por la nieve!","r":0.36,"f":1.2,"st":0.32},
{"id":"patin","n":"Patín","slot":"debajo","img":"ropa/c-patin.webp","say":"¡Sobre ruedas!","r":0.562,"f":1,"st":0.3},
{"id":"donut","n":"Flotador de donut","slot":"debajo","img":"ropa/c-flotador_donut.webp","say":"¡Ñam… digo, a nadar!","r":0.66,"f":1.1,"st":0.45},
{"id":"podio","n":"Podio de campeón","slot":"debajo","img":"ropa/c-podio.webp","say":"¡Número uno!","r":0.557,"f":1,"st":0.14},
{"id":"nenufar","n":"Hoja de nenúfar","slot":"debajo","img":"ropa/c-nenufar.webp","say":"¡Como en el cuadro de Monet!","r":0.55,"f":1.35,"st":0.45},
{"id":"f-nueva_york","n":"Fondo de Nueva York","slot":"fondo","img":"fondos/nueva_york.webp","say":"¡Qué bonito está Nueva York!"},
{"id":"f-filadelfia","n":"Fondo de Filadelfia","slot":"fondo","img":"fondos/filadelfia.webp","say":"¡Qué bonito está Filadelfia!"},
{"id":"f-washington","n":"Fondo de Washington","slot":"fondo","img":"fondos/washington.webp","say":"¡Qué bonito está Washington!"},
{"id":"f-fort_knox","n":"Fondo de Fort Knox","slot":"fondo","img":"fondos/fort_knox.webp","say":"¡Qué bonito está Fort Knox!"},
{"id":"f-chicago","n":"Fondo de Chicago","slot":"fondo","img":"fondos/chicago.webp","say":"¡Qué bonito está Chicago!"},
{"id":"f-gran_canon","n":"Fondo de Gran Cañón","slot":"fondo","img":"fondos/gran_canon.webp","say":"¡Qué bonito está el Gran Cañón!"},
{"id":"f-ruta_66","n":"Fondo de Ruta 66","slot":"fondo","img":"fondos/ruta_66.webp","say":"¡Qué bonito está la Ruta 66!"},
{"id":"f-san_francisco","n":"Fondo de San Francisco","slot":"fondo","img":"fondos/san_francisco.webp","say":"¡Qué bonito está San Francisco!"},
{"id":"f-miami","n":"Fondo de Miami","slot":"fondo","img":"fondos/miami.webp","say":"¡Qué bonito está Miami!"},
{"id":"f-bosque_navideno","n":"Bosque de Navidad","slot":"fondo","img":"fondos/bosque_navideno.webp","say":"¡Qué bonito está el bosque de Navidad!"},
{"id":"balon","n":"Balón","slot":"debajo","img":"ropa/c-balon.webp","say":"¡Mira qué equilibrio! ¡Y sin manos!","r":1,"f":0.5,"st":0.4}];
const PALABRAS=[{"w": "pingüino", "cat": "s", "pista": "Va siempre vestido de etiqueta y no sabe volar, pero nada de maravilla."},
{"w": "volcán", "cat": "s", "pista": "Montaña con muy mal genio que a veces escupe fuego."},
{"w": "paraguas", "cat": "s", "pista": "Se abre cuando el cielo llora."},
{"w": "tortuga", "cat": "s", "pista": "Camina despacio porque lleva la casa a cuestas."},
{"w": "telescopio", "cat": "s", "pista": "Ojo larguísimo que acerca las estrellas."},
{"w": "calabaza", "cat": "s", "pista": "Naranja y redonda, en otoño se disfraza de lámpara."},
{"w": "bufanda", "cat": "s", "pista": "Abrazo de lana que se da al cuello en invierno."},
{"w": "murciélago", "cat": "s", "pista": "Duerme cabeza abajo y sale de paseo cuando se va el sol."},
{"w": "pincel", "cat": "s", "pista": "Varita mágica de los artistas: tiene pelo y no se peina."},
{"w": "cojín", "cat": "s", "pista": "Vive en el sofá y siempre es blandito."},
{"w": "canguro", "cat": "s", "pista": "Da saltos enormes y lleva a su bebé en el bolsillo."},
{"w": "almohada", "cat": "s", "pista": "Guarda tus sueños todas las noches."},
{"w": "ratón", "cat": "s", "pista": "Es pequeñito, le encanta el queso y teme al gato."},
{"w": "helado", "cat": "s", "pista": "Si no te das prisa, se derrite en tu mano."},
{"w": "fantasma", "cat": "s", "pista": "Dicen que lleva una sábana y atraviesa paredes."},
{"w": "escalera", "cat": "s", "pista": "Tiene muchos peldaños y sirve para subir sin volar."},
{"w": "veloz", "cat": "a", "pista": "Así es el guepardo cuando corre."},
{"w": "valiente", "cat": "a", "pista": "Así es quien tiene miedo y aun así lo intenta."},
{"w": "bostezar", "cat": "v", "pista": "Lo haces con la boca muy abierta cuando tienes sueño."},
{"w": "susurrar", "cat": "v", "pista": "Hablar tan bajito que casi no se oye."},
{"w": "nadar", "cat": "v", "pista": "Moverse por el agua como los peces."},
{"w": "lápiz", "cat": "s", "pista": "Cuanto más escribe, más pequeño se hace."},
{"w": "ventana", "cat": "s", "pista": "Agujero de la pared con cristal por el que entra la luz."}];
const AMIGOS=[["chispin","Chispín"],["doncuac","Don Cuac"],["pinzitas","Pinzitas"],["peluson","Pelusón"],["misi","Misi Misión"],["pixelin","Pixelín"],["aletin","Aletín"],["lumbrin","Lumbrín"],["tosti","Tosti Power"],["blandibu","Blandibú"]];
// Paradas del viaje: [nombre, curiosidad]
const VIAJES={"f-nueva_york":["Nueva York","La Estatua de la Libertad fue un regalo de Francia. Se inauguró en 1886."],"f-filadelfia":["Filadelfia","Aquí se aprobó la Declaración de Independencia de Estados Unidos, en 1776."],"f-washington":["Washington","Es la capital de Estados Unidos y lleva el nombre de su primer presidente, George Washington."],"f-fort_knox":["Fort Knox","Está en Kentucky y guarda buena parte del oro de Estados Unidos."],"f-chicago":["Chicago","Está a orillas del lago Míchigan, uno de los Grandes Lagos."],"f-gran_canon":["el Gran Cañón","Lo fue excavando el río Colorado durante millones de años."],"f-ruta_66":["la Ruta 66","Esta carretera unía Chicago con la costa de California."],"f-san_francisco":["San Francisco","Su puente más famoso, el Golden Gate, se abrió en 1937."],"f-miami":["Miami","Está en Florida, cerca de un humedal enorme donde viven caimanes y cocodrilos."]};
// Obras de Artie: cada número da siempre el mismo cuadro
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const PAL=[["#ff5a5f","#ffd23f","#2f8cff","#7ad64b","#10232b"],["#ff8fd6","#7fb8ff","#ffd23f","#0e3d4c","#ffffff"],["#ffb547","#c0392b","#2a9d8f","#264653","#f4e9d8"],["#7ad64b","#2f8cff","#ff5a5f","#ffd23f","#1b1b3a"]];
function art(seed){const r=rng(seed),p=PAL[Math.floor(r()*PAL.length)],pick=()=>p[Math.floor(r()*p.length)];
 let s=`<svg viewBox="0 0 200 150" role="img" aria-label="Obra de Artie"><rect width="200" height="150" fill="${pick()}"/>`;
 const style=Math.floor(r()*3);
 for(let i=0;i<9;i++){const x=r()*200,y=r()*150,c=pick();
  if(style===0)s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(8+r()*34).toFixed(1)}" fill="${c}" opacity=".85"/>`;
  else if(style===1)s+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(10+r()*60).toFixed(1)}" height="${(10+r()*50).toFixed(1)}" fill="${c}" transform="rotate(${(r()*40-20).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
  else s+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${(r()*80-40).toFixed(0)} ${(r()*80-40).toFixed(0)} ${(r()*120-60).toFixed(0)} ${(r()*60-30).toFixed(0)}" stroke="${c}" stroke-width="${(4+r()*12).toFixed(0)}" fill="none" stroke-linecap="round"/>`}
 for(let i=0;i<5;i++)s+=`<circle cx="${(r()*200).toFixed(0)}" cy="${(r()*150).toFixed(0)}" r="${(2+r()*4).toFixed(1)}" fill="${pick()}"/>`;
 s+=`<text x="194" y="144" text-anchor="end" font-family="Baloo,sans-serif" font-weight="800" font-size="13" fill="#10232b" stroke="#fff" stroke-width="3" paint-order="stroke">Artie</text></svg>`;return s}
// --- análisis de palabras: sílabas, tónica, clasificación ---
const PD={V:"aeiouáéíóúüy",STR:"aeoáéó",ACCW:"íú",ACC:"áéíóú",INS:["pr","br","tr","dr","cr","kr","gr","fr","pl","bl","cl","kl","gl","fl"]};
function units(w,lang){const s=w.toLowerCase(),u=[];let i=0;
 while(i<s.length){const c=s[i],n=s[i+1]||"",nn=s[i+2]||"";let t=c,v=false;
  if((c==="c"&&n==="h")||(c==="l"&&n==="l")||(c==="r"&&n==="r")||(lang==="gl"&&c==="n"&&n==="h"))t=c+n;
  else if((c==="q"||c==="g")&&n==="u"&&"eiéí".includes(nn))t=c+n;
  else if(c==="y")v=!n||!"aeiouáéíóú".includes(n);
  else v="aeiouáéíóúü".includes(c);
  u.push({t,v,i});i+=t.length}
 return u}
function hiato(a,b){const A=a.t,B=b.t;if(PD.ACCW.includes(A)||PD.ACCW.includes(B))return true;return PD.STR.includes(A)&&PD.STR.includes(B)}
function syllabify(w,lang){
 const u=units(w,lang),nuc=[];let cur=null;
 u.forEach((x,k)=>{if(x.v){if(cur&&cur.end===k-1&&!hiato(u[k-1],x)){cur.end=k}else{cur={start:k,end:k};nuc.push(cur)}}});
 if(!nuc.length)return[w];
 const cuts=[];
 for(let j=0;j<nuc.length-1;j++){const a=nuc[j].end,b=nuc[j+1].start,n=b-a-1;let cut;
  if(n<=1)cut=a+1;
  else if(n===2)cut=PD.INS.includes(u[a+1].t+u[a+2].t)?a+1:a+2;
  else if(n===3)cut=PD.INS.includes(u[a+2].t+u[a+3].t)?a+2:a+3;
  else cut=a+3;
  cuts.push(cut)}
 const pos=cuts.map(k=>u[k].i),out=[];let p=0;for(const q of pos){out.push(w.slice(p,q));p=q}out.push(w.slice(p));return out}
function tonic(syl,lang){
 const k=syl.findIndex(s=>/[áéíóú]/i.test(s));if(k>=0)return k;
 if(syl.length===1)return 0;
 const last=syl[syl.length-1].toLowerCase(),w=syl.join("").toLowerCase();
 if(lang==="gl"&&/[aeo][iu][ns]?$/.test(last))return syl.length-1;
 return /[aeiouns]$/.test(w)?syl.length-2:syl.length-1}
function analyze(entry,lang){
 let syl,t;
 if(entry.div&&entry.div.includes("-")){syl=entry.div.split("-").map(x=>x.trim()).filter(Boolean);const up=syl.findIndex(x=>x!==x.toLowerCase()&&x===x.toUpperCase());syl=syl.map(x=>x.toLowerCase());t=up>=0?up:tonic(syl,lang)}
 else{syl=syllabify(entry.w.trim(),lang);t=tonic(syl,lang)}
 const n=syl.length,from=n-1-t,gl=lang==="gl";
 const porN=n===1?"monosílaba":n===2?"bisílaba":n===3?"trisílaba":"polisílaba";
 const porA=n===1?(gl?"monosílaba (só ten unha sílaba)":"monosílaba (solo tiene una sílaba)"):from===0?"aguda":from===1?(gl?"grave (chá)":"llana"):from===2?(gl?"esdrúxula":"esdrújula"):(gl?"sobreesdrúxula":"sobresdrújula");
 let tilde="";
 if(!gl){const w=syl.join(""),acc=/[áéíóú]/i.test(w),fin=/[aeiouáéíóúns]$/i.test(w);
  if(n===1)tilde=acc?"Lleva tilde diacrítica, para no confundirla con otra palabra igual.":"Los monosílabos normalmente no llevan tilde.";
  else if(acc&&/[aeoáéó]h?[íú]|[íú]h?[aeoáéó]/i.test(w))tilde="Lleva tilde para marcar el hiato: la i o la u tónica va junto a otra vocal.";
  else if(from===0)tilde=acc?"Es aguda y termina en vocal, n o s: por eso lleva tilde.":"Es aguda y no termina en vocal, n o s: no lleva tilde.";
  else if(from===1)tilde=acc?"Es llana y no termina en vocal, n o s: por eso lleva tilde.":"Es llana y termina en vocal, n o s: no lleva tilde.";
  else tilde="Las esdrújulas y sobresdrújulas siempre llevan tilde."}
 return{syl,t,n,porN,porA,tilde}}

