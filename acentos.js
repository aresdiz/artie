// Palabras para practicar la acentuación. El asterisco marca la sílaba tónica.
// En gallego se dice «acento» y «grave»; en castellano, «tilde» y «llana».
const AC={
es:{n:"Castellano",
 com:`ca-*mión a-*vión *ár-bol *lá-piz ra-*tón ja-*món ba-*lón co-ra-*zón so-*fá be-*bé co-li-*brí ja-ba-*lí del-*fín in-*glés sar-*tén a-*diós cham-pi-*ñón ti-bu-*rón
 re-*loj pa-*red a-*zul fe-*liz ca-*lor pin-*cel ca-ra-*col ciu-*dad co-li-*flor na-*riz al-ta-*voz gi-ra-*sol hos-pi-*tal or-de-na-*dor
 *fút-bol *dé-bil a-*zú-car *fá-cil di-*fí-cil *cés-ped *tú-nel *cár-cel *már-mol *mó-vil *ál-bum
 *me-sa ven-*ta-na za-*pa-to *jo-ven e-*xa-men *lu-nes ca-*mi-sa es-*cue-la mo-*chi-la tor-*tu-ga pe-*lo-ta ma-ri-*po-sa som-*bre-ro na-*ran-ja
 *mú-si-ca *pá-ja-ro *plá-ta-no te-*lé-fo-no *brú-ju-la pe-*lí-cu-la *lám-pa-ra *pá-gi-na *sá-ba-do ma-te-*má-ti-cas bo-*lí-gra-fo *cá-ma-ra *rá-pi-do pi-*rá-mi-de mi-*cró-fo-no *tí-te-re`,
 dif:`*rí-o *tí-o *dí-a pa-*ís ma-*íz ba-*úl ra-*íz *bú-ho a-le-*grí-a po-e-*sí-a o-*ír fan-ta-*sí-a pa-na-de-*rí-a ca-*í-da san-*dí-a *grú-a son-re-*ír
 mur-*cié-la-go lu-*ciér-na-ga o-*cé-a-no *lá-pi-ces *ár-bo-les i-*ma-gen vo-*lu-men *cri-sis ca-ma-le-*ón *hués-ped i-*má-ge-nes co-ra-*zo-nes ca-*mio-nes`},
gl:{n:"Galego",
 com:`ca-*mión a-*vión me-*lón xa-*món co-ra-*zón ir-*mán cur-*mán ma-*zá ca-*fé so-*fá be-*bé a-*vó tam-*bén de-*trás pan-ta-*lón li-*món al-ma-*cén
 ca-*mións me-*lóns ir-*máns co-ra-*zóns
 pa-*pel a-*zul fe-*liz ca-*lor ca-ra-*col na-*riz a-*rroz mu-*ller hos-pi-*tal a-*nel ra-*paz pin-*cel pro-fe-*sor
 *mó-bil *tú-nel *fá-cil di-*fí-cil *dé-bil *ál-bum *rép-til *án-xel ca-*rác-ter *frá-xil *dó-lar
 *la-pis *me-sa xa-*ne-la za-*pa-to ca-*mi-sa es-*co-la *mar-tes bol-bo-*re-ta ga-*li-ña es-*tre-la la-*ran-xa ou-*to-no in-*ver-no ma-ri-*ñei-ro bi-ci-*cle-ta
 *mú-si-ca *pá-xa-ro *plá-ta-no te-*lé-fo-no *lám-pa-da *pá-xi-na *sá-ba-do ma-te-*má-ti-cas bo-*lí-gra-fo *cá-ma-ra pe-*lí-cu-la *lós-tre-go *xíl-ga-ro *mér-co-res *ár-bo-re *rá-pi-do *có-xe-gas *brú-xu-la`,
 dif:`*tí-o *lú-a *rú-a *rí-o ra-*í-ña mu-*í-ño sa-*ír ca-*ír pa-*ís ra-*íz ba-*úl sa-*ú-de ru-*í-do a-*ín-da xu-*íz sa-*í-da a-le-*grí-a mi-*ú-do
 a-ni-*mais pa-*peis ca-ra-*cois ba-ca-*llau a-de-*mais xa-*mais can-*tou co-*meu par-*tiu es-pa-*ñois
 *né-bo-a *má-go-a *tá-bo-a e-*xa-me i-*ma-xe vo-*lu-me *már-mo-re`}};
const sinAc=t=>t.replace(/[áéíóú]/g,c=>"aeiou"["áéíóú".indexOf(c)]);
function fichaAc(c,l){const y=c.split("-"),t=y.findIndex(s=>s[0]==="*"),s=y.map(x=>x.replace("*","")),w=s.join(""),d=s.length-1-t,gl=l==="gl",ac=/[áéíóú]/.test(w),q=sinAc(w),f=q.match(/[^aeiou]*$/)[0]||"";
 const tipos=gl?["aguda","grave","esdrúxula"]:["aguda","llana","esdrújula"],tp=tipos[d],u=sinAc(s[s.length-1]);
 // í, ú tónica pegada a otra vocal: siempre lleva
 const on=/^h?[íú]/.test(s[t])&&t&&/[aeiou]$/.test(s[t-1])||/[íú]$/.test(s[t])&&/^h?[aeiou]/.test(s[t+1]||"");
 const dt=gl&&u.match(/([aeo][iu]|iu|ui)(n|s|ns)?$/),v=!f,ns=f==="n"||f==="s"||gl&&f==="ns";let debe,por;const L=gl?"leva acento":"lleva tilde",X=gl?"non leva acento":"no lleva tilde",fin=v?(gl?"remata en vogal":"termina en vocal"):`${gl?"remata":"termina"} en «${f}»`;
 if(on){debe=true;const i=/í/.test(s[t])?"í":"ú";por=gl?`O «${i}» soa forte e vai separado da vogal do lado: leva acento sempre.`:`La «${i}» suena fuerte y va separada de la vocal de al lado: lleva tilde siempre.`}
 else if(d===2){debe=true;por=gl?"As esdrúxulas levan acento sempre.":"Las esdrújulas llevan tilde siempre."}
 else if(d===0&&dt){debe=false;por=`É aguda, pero remata no ditongo «${dt[1]}»: non leva acento.`}
 else if(d===0){debe=v||ns;por=`${gl?"É":"Es"} aguda y ${fin}: ${debe?L:X}.`}
 else{debe=!(v||ns);por=`${gl?"É":"Es"} ${tp} y ${fin}: ${debe?L:X}.`}
 if(gl)por=por.replace(" y "," e ");return{c,l,w,s,t,ac,tipos,tp,debe,por}}
const listaAc=(l,k)=>AC[l][k].split(/\s+/).filter(Boolean);
// nivel 1: palabra bien escrita. 2: sin la tilde. 3: además, las difíciles. Las falladas vuelven a salir.
function eligeAc(l,niv,falladas=[],ya=[]){const libre=a=>a.filter(c=>!ya.includes(c)),f=libre(falladas);if(f.length&&Math.random()<.45)return fichaAc(f[azar(0,f.length-1)],l);
 if(niv===3&&Math.random()<.6){const d=libre(listaAc(l,"dif"));return fichaAc(d[azar(0,d.length-1)],l)}
 const t=azar(0,2),a=libre(listaAc(l,"com")).map(c=>fichaAc(c,l)).filter(x=>x.s.length-1-x.t===t);return a[azar(0,a.length-1)]}
