// Artie, dibujado y animado por código. Uso:
//   const a = crearArtie(svg);  a.pose("happy"); a.salto(); a.hablar(1500); a.ropa({...});
//   crearArtie.foto("happy", ropa) devuelve un SVG fijo (para miniaturas).
{
const circ=(x,y,a,b=a)=>{const k=.5523;return`M${x-a},${y} C${x-a},${y-b*k} ${x-a*k},${y-b} ${x},${y-b} C${x+a*k},${y-b} ${x+a},${y-b*k} ${x+a},${y} C${x+a},${y+b*k} ${x+a*k},${y+b} ${x},${y+b} C${x-a*k},${y+b} ${x-a},${y+b*k} ${x-a},${y} Z`};
const star=(x,y,r)=>`M${x},${y-r} Q${x+r*.18},${y-r*.18} ${x+r},${y} Q${x+r*.18},${y+r*.18} ${x},${y+r} Q${x-r*.18},${y+r*.18} ${x-r},${y} Q${x-r*.18},${y-r*.18} ${x},${y-r} Z`;
const star5=(x,y,r,g=0)=>"M"+Array.from({length:10},(_,i)=>{const a=(g+i*36-90)*Math.PI/180,q=i%2?r*.52:r;return`${(x+q*Math.cos(a)).toFixed(1)},${(y+q*Math.sin(a)).toFixed(1)}`}).join(" L")+" Z";
const BODY="M418,278 C530,280 610,370 632,470 C645,530 648,560 655,610 C665,690 700,750 735,810 C765,860 748,900 705,905 C660,912 640,885 600,900 C555,918 535,935 490,918 C455,903 420,900 385,915 C345,930 300,925 265,905 C225,885 190,912 160,908 C105,900 100,855 125,815 C165,750 185,710 190,650 C195,590 188,520 205,455 C230,360 300,276 418,278 Z";
const DECO=[
["M90,820 C130,860 150,885 190,882 C230,878 250,858 290,878 C340,900 380,895 430,868 C470,865 480,895 520,890 C560,885 580,862 620,875 C680,890 710,865 760,820 L790,960 L60,960 Z",'fill="#2fce10"'],
["M560,352 C605,400 625,470 640,590 C618,500 600,430 560,352 Z M672,705 C690,755 715,790 738,825 C738,860 725,865 716,850 C708,800 680,760 672,705 Z",'fill="#b6fb66"'],
["M330,312 C348,330 338,350 325,365 C332,392 310,406 295,408 C288,432 276,436 262,434 C262,462 240,476 205,466 L170,440 L250,310 Z",'fill="#ff1a1a" stroke="#d90d0d" stroke-width="5"'],
["M286,358 C296,344 308,336 322,332",'stroke="#fff" stroke-width="9" fill="none"'],
[circ(418,310,26,10),'fill="#fff"'],
["M468,318 C478,305 520,318 540,340 C560,362 552,378 532,370 C505,358 460,338 468,318 Z",'fill="#fff"'],
["M578,392 C588,390 598,412 592,418 C584,418 574,402 578,392 Z",'fill="#fff"'],
["M240,735 C245,705 285,712 288,745 C310,730 345,755 328,785 C350,810 335,860 300,850 C285,862 265,855 258,845 C235,862 215,848 210,850 C165,862 160,815 200,795 C220,785 232,765 240,735 Z",'fill="#ffe402" stroke="#ffab08" stroke-width="9"'],
["M570,760 C570,720 630,722 628,762 C660,755 680,785 664,805 C700,825 690,865 650,855 C635,880 595,880 590,850 C560,862 515,850 522,815 C528,790 555,795 570,760 Z",'fill="#0092fe" stroke="#0a5fe0" stroke-width="9"']];
// muelles: [reposo, rigidez, freno]
const R={sy:[1,190,9],lean:[0,70,7],yo:[0,45,8],fy:[0,120,14],hx:[725,150,13],hy:[598,150,13],gd:[0,200,28],bx:[140,150,14],by:[635,150,14],br:[0,120,10],grip:[1,200,28],lx:[0,130,18],ly:[0,130,18],pr:[82,160,14],mw:[84,200,17],mt:[34,200,18],md:[136,200,17],my:[662,160,16],mx:[436,160,16],lid:[0,420,34],sag:[24,160,18],tilt:[0,160,18],star:[0,170,12],happy:[0,300,30],rays:[0,220,13],rub:[0,120,20],tg:[0,150,12],cor:[0,170,11],mareo:[0,170,20],gorro:[0,220,20],ax:[95,60,5],ay:[-170,60,5],ond:[0,95,3.2],pan:[0,150,4],col:[0,160,20]};
// modo gelatina: muelles más blandos y con menos freno, y dos ondas que recorren el cuerpo (ond, de lado; pan, de barriga)
const GEL={sy:[1,125,4.4],lean:[0,46,3.3],ax:[95,45,4],ay:[-170,45,4],hx:[725,95,7],hy:[598,95,7],by:[635,110,9]};
const s=Math.sin,BRAZOS={grip:0,bx:85,by:480,hx:800,hy:440},MANOD={gd:1};
// Poses: valores fijos y, si hace falta, t = función del tiempo (segundos desde que empezó)
const POSES={
happy:{},ok:{md:92,mt:30,mw:70},
party:{...BRAZOS,fy:-34,ly:-6,pr:101,star:1,rays:1,mw:112,md:250,mt:36,my:640,sy:1.04,t:p=>({hy:440+45*s(p*13),by:480+45*s(p*13+1),lean:.09*s(p*6.5),br:12*s(p*6.5)})},
sad:{sy:.94,lean:.05,ax:175,ay:-15,lid:.33,sag:40,ly:26,lx:8,mt:-34,md:-25.5,mw:44,my:722,hx:748,hy:752,by:660,br:5,fx:"lagrima"},
sleepy:{sy:.93,lid:.5,sag:18,ly:12,ax:-85,ay:-120,gorro:1,gd:1,hx:575,hy:735,by:665,fx:"z",t:p=>{const b=Math.max(0,s(p*1.3));return{mw:26+26*b,mt:-30-34*b,md:34+58*b,my:705,sy:.92+.07*b}}},
sleep:{sy:.88,happy:1,gorro:1,ax:-95,ay:-95,mw:22,mt:-26,md:40,my:706,gd:1,hx:610,hy:770,by:690,br:-8,t:p=>({sy:.88+.05*s(p*2)})},
wake:{...BRAZOS,by:470,hy:420,mw:44,mt:-50,md:104,my:690,t:p=>({sy:1.1+.04*s(p*9),happy:p<.9?1:0})},
angry:{sy:.92,lid:.36,sag:52,mw:44,mt:-26,md:-19.5,my:712,hx:712,hy:680,ax:75,ay:-175,ant:"zig",fx:"humo",br:-6,t:p=>({lean:.03*s(p*34)})},
surprised:{sy:1.07,ax:25,ay:-205,mw:27,mt:-42,md:62,my:712,pr:74,rays:1,hy:560},
scared:{sy:.95,pr:46,mw:64,mt:-46,md:62,my:712,gd:1,hx:600,hy:715,bx:238,by:715,br:-14,ant:"espiral",fx:"temblor",t:p=>({lean:.045*s(p*46),mw:62+6*s(p*40)})},
shy:{sy:.95,lx:46,ly:38,rub:1,mw:28,mt:18,md:14,my:700,gd:1,hx:545,hy:748,ax:120,ay:-120,lean:-.06},
think:{lx:36,ly:-42,mw:24,mt:-14,md:-10,mx:400,my:712,gd:1,hx:500,hy:758,ant:"duda",fx:"duda",lean:.05},
proud:{happy:1,sy:1.05,grip:0,bx:92,by:545,br:8,gd:0,hx:705,hy:668,rays:1,md:160},
squash:{sy:.7,md:40,mw:60,by:700,hy:690,ly:20},
stretch:{sy:1.2,pr:70,mw:30,mt:-40,md:66,my:706,...BRAZOS},
splat:{sy:.66,mw:70,mt:-20,md:50,my:706,happy:1,hy:690,by:700},
rebound:{sy:1.16,hy:500,by:560},
colgado:{sy:1.13,ax:0,ay:-235,...BRAZOS,by:560,hy:560,pr:60,mw:46,mt:-44,md:92,my:704,t:p=>({hx:800+18*s(p*13),bx:85+18*s(p*13+2)})},
cuerda:{lean:.0,pr:92,lx:0,ly:10,mw:64,mt:-14,md:-10,my:704,lid:.2,by:600,hy:620,t:p=>({sy:.9+.02*s(p*40)})},
veloz:{...BRAZOS,md:230,mw:104,pr:98,by:520,hy:500,t:p=>({sy:1.02+.03*s(p*30)})},
plano:{pr:64,mw:74,mt:-12,md:44,my:706,by:690,hy:690},
held:{sy:1.17,...BRAZOS,by:430,hy:390,pr:56,mw:50,mt:-48,md:100,my:702,t:p=>({hx:800+22*s(p*15),bx:85+22*s(p*15+2)})},
shake:{t:p=>({lean:.08*s(p*40)}),mw:62,mt:-20,md:50,my:706},
melt:{sy:.66,lid:.46,sag:14,ax:200,ay:0,tg:1,mw:46,mt:-24,md:-18,my:706,hx:770,hy:800,by:720,br:12,lx:20},
laugh:{happy:1,md:230,mw:104,t:p=>({sy:1+.07*s(p*22),lean:.05*s(p*11),hy:560+30*s(p*22)})},
wink:{happy:1},ouch:{lid:.97,sag:0,sy:.88,mw:58,mt:-40,md:62,my:712,gd:1,hx:555,hy:560,lean:-.1},
antenna:{pr:96,ly:-44,sy:1.05,md:190,rays:.8},
dizzy:{mareo:1,tg:1,mw:78,mt:20,md:80,my:680,fx:"estrellas",t:p=>({lean:.17*s(p*5),sy:.96+.04*s(p*10)})},
love:{cor:1,rub:1,md:160,fx:"corazones",t:p=>({lean:.08*s(p*3.4)})},
eat:{gd:1,hx:622,hy:700,lx:36,ly:34,prop:"galleta",fx:"migas",t:p=>({md:60+100*Math.abs(s(p*9)),mt:16,mw:80,sy:1+.03*s(p*18),hx:622-22*Math.max(0,s(p*4.5))})},
full:{happy:1,sy:.9,mw:60,md:80,gd:1,hx:560,hy:790,rub:1},
paint:{grip:0,md:175,pr:96,t:(p,a)=>{if(a&&(p*8|0)!==a._pt){a._pt=p*8|0;a.salpica(2,150,150,.8)}return{bx:70+70*s(p*7),by:520+70*s(p*7+1.4),br:-10+28*s(p*7),lean:.08*s(p*7),lx:-40,ly:-12}}},
nopaint:{seco:1,sy:.95,lx:-46,ly:-22,lid:.18,mw:40,mt:-28,md:-21,my:712,ax:150,ay:-70,t:p=>({br:9*s(p*4)})},
play:{...BRAZOS,md:200,fx:"pelotas",t:p=>({hy:600+50*s(p*8),by:600+50*s(p*8+3.1),lx:38*s(p*4),ly:-40})},
calm:{happy:1,md:60,mt:28,mw:60,gd:1,hx:560,hy:770,t:p=>({sy:1+.06*s(p*.785)})},
wave:{hx:775,hy:450,md:180,t:p=>({hx:768+66*s(p*13.5),hy:455+24*Math.abs(s(p*13.5)),lean:-.1-.05*s(p*13.5),sy:1.04+.02*s(p*27)})},
point:{hx:850,hy:560,lx:46,md:160,lean:.1,rays:.7,t:p=>({hx:850+16*s(p*9)})},
hint:{hx:770,hy:420,lx:24,ly:-26,md:120,rays:.8,t:p=>({hy:420+14*s(p*6)})},
read:{prop:"carta",gd:1,hx:640,hy:762,ly:46,lx:14,my:640,mw:46,md:90,t:p=>({lx:26*s(p*3)})},
write:{prop:"papel",gd:1,hx:600,hy:800,lx:-34,ly:44,mw:36,md:60,t:p=>({bx:285+22*s(p*8),by:742+9*s(p*17),br:14+5*s(p*8)})},
clap:{gd:1,happy:1,md:200,t:p=>{const c=26+58*Math.abs(s(p*11));return{bx:425-c,hx:435+c,by:775,hy:775,br:-24,sy:1+.03*s(p*22)}}},
drive:{prop:"volante",gd:1,rays:.8,md:190,t:p=>{const g=.4*s(p*3),X=425,Y=800;return{hx:X+122*Math.cos(g-.5),hy:Y+122*s(g-.5),bx:X-122*Math.cos(g+.5),by:Y-122*s(g+.5),br:-22,lean:.1*s(p*3),sy:1+.022*s(p*26),lx:40*s(p*3)}}},
travel:{espalda:{href:"ropa/b-asas_mochila.webp",f:1.42,ax:.5,ay:.5,r:.619},hx:775,hy:450,md:180,t:p=>({hx:768+60*s(p*12),sy:1+.04*s(p*9)})},
hide:{sy:.7,pr:56,mw:24,mt:-10,md:-8,gd:1,hx:545,hy:640,bx:300,by:640,br:-22,t:p=>({lx:44*s(p*3),lean:.02*s(p*40)})},
fly:{espalda:{href:"ropa/b-mochila_cohete.webp",f:1.75,ax:.5,ay:.55,r:.562},yo:-150,...BRAZOS,md:200,fx:"fuego",t:p=>({yo:-150+22*s(p*5),lean:.09*s(p*2.6)})},
beret:{cabeza:{href:"ropa/s-boina_pintor.webp",f:1.35,r:.476,sink:.18},happy:1,md:170,grip:0,bx:92,by:545,rays:1,t:p=>({br:10*s(p*6)})}
};
const FIJA={party:{hy:430,by:470}};
let N=0;
function crearArtie(svg,op={}){
 const u="ar"+(++N)+"-";svg.setAttribute("viewBox","0 0 1000 1000");svg.style.overflow="visible";
 svg.innerHTML=`<defs><clipPath id="${u}b"><path data-e="cbp"/></clipPath><clipPath id="${u}e"><path data-e="cep"/></clipPath><clipPath id="${u}m"><path data-e="cmp"/></clipPath></defs>
<g transform="translate(120 155) scale(.9)" stroke-linecap="round" stroke-linejoin="round"><ellipse data-e="som" cx="425" cy="922" fill="#000"/><g data-e="todo">
<g data-e="fx0"></g><g data-e="esp"></g><g data-e="rayos" fill="#ffd21a" stroke="#000" stroke-width="7"></g>
<path data-e="ant" fill="none" stroke="#000" stroke-width="22"/><g data-e="bola"><circle data-e="bolac" r="54" stroke="#000" stroke-width="8"/><ellipse cx="9" cy="-24" rx="19" ry="17" fill="#fff"/></g><g data-e="cab0"></g>
<path data-e="b1k" stroke="#000" stroke-width="134" fill="none"/><path data-e="b2k" stroke="#000" stroke-width="130" fill="none"/>
<path data-e="cu" fill="#69e808" stroke="#000" stroke-width="21"/><g clip-path="url(#${u}b)" data-e="deco">${DECO.map(p=>`<path ${p[1]}/>`).join("")}</g><path data-e="cu2" fill="none" stroke="#000" stroke-width="21"/>
<g data-e="cue"></g><g data-e="mej"></g>
<path data-e="boca" fill="#3a0508"/><g clip-path="url(#${u}m)"><path data-e="len" fill="#ff636f" stroke="#000" stroke-width="7"/><path data-e="len2" fill="none" stroke="#c9313f" stroke-width="7"/></g><path data-e="boca2" fill="none" stroke="#000" stroke-width="13"/><path data-e="lenf" fill="#ff7a86" stroke="#000" stroke-width="11"/>
<path data-e="ojo" fill="#fff"/><g clip-path="url(#${u}e)"><path data-e="pup"/><path data-e="g1" fill="#fff"/><path data-e="g2" fill="#fff"/><path data-e="s1" fill="#ffe402"/><path data-e="s2" fill="#ffe402"/><path data-e="cor" fill="#ff2f55" stroke="#000" stroke-width="10"/><path data-e="esp2" fill="none" stroke="#000" stroke-width="19"/><path data-e="feliz" fill="none" stroke="#000" stroke-width="21"/><path data-e="par" fill="#69e808" stroke="#000" stroke-width="14"/></g><path data-e="ojo2" fill="none" stroke="#000" stroke-width="18"/>
<g data-e="gaf"></g><g data-e="gorro"></g><g data-e="cab"></g><g data-e="prop"></g>
<g data-e="pincel" stroke="#000" stroke-width="16"><path d="M125,470 L163,466 L180,695 Q166,735 150,700 Z" fill="#b8690f"/><path d="M121,452 L161,448 L163,474 L125,478 Z" fill="#fff" stroke-width="12"/><path d="M70,385 C78,465 184,460 190,378 Z" fill="#ddd7d1"/><path data-e="punta" d="M200,255 C150,250 60,310 62,390 C75,402 88,390 98,378 C105,400 125,405 135,390 C150,405 165,395 170,382 C180,392 194,385 195,370 C208,335 165,320 200,255 Z" fill="#ff1a1a"/><path d="M100,332 C112,312 130,296 154,286" stroke="#fff" stroke-width="10" fill="none"/></g>
<g data-e="gota"><path d="M0,-40 C6,-18 21,-5 21,14 C21,46 -21,46 -21,14 C-21,-5 -6,-18 0,-40 Z" fill="#ff1a1a" stroke="#000" stroke-width="10"/><path d="M-8,10 L-6,18" stroke="#fff" stroke-width="7"/></g>
<path data-e="b1" stroke="#69e808" stroke-width="93" fill="none"/><path data-e="b2" stroke="#69e808" stroke-width="90" fill="none"/>
<ellipse data-e="mano2" fill="#69e808" stroke="#000"/><ellipse data-e="br1" rx="29" ry="13" fill="#fff"/><ellipse data-e="mano" fill="#69e808" stroke="#000"/><ellipse data-e="br2" rx="24" ry="13" fill="#fff"/>
<g data-e="fx1"></g></g><g data-e="part"></g></g>`;
 const E={};svg.querySelectorAll("[data-e]").forEach(e=>E[e.dataset.e]=e);const D=[...E.deco.children];
 let K=op.gel?{...R,...GEL}:R;const S={},V={},T={};for(const k in R){S[k]=R[k][0];V[k]=0}
 let Y=0,vy=0,t=0,t0=0,P=POSES.happy,nom="happy",ball={x:513,y:112,vx:0,vy:0},parts=[],gota=.4,mira=null,miraT=0,parp=2,habla=0,ropa={},extra=0,color=null,aplasta=0,cuelga=0,tirado=false,ropaK="";
 const quieto=matchMedia("(prefers-reduced-motion:reduce)").matches;
 const A=(e,o)=>{for(const k in o)E[e].setAttribute(k,typeof o[k]==="number"?o[k].toFixed(2):o[k])};
 function meta(){for(const k in R)T[k]=k in P?P[k]:R[k][0];if(P.t)Object.assign(T,P.t(t-t0,api));if(ropa.cabeza)T.gorro=0;
  if(mira&&t<miraT){if(!("lx"in P)&&!P.t){T.lx=mira[0]*46;T.ly=mira[1]*40}T.lean+=mira[0]*.1}
  if(t<habla){const q=Math.abs(s(t*17)*s(t*7.3+1));T.md=44+130*q;T.mt=20;T.mw=64+20*q;T.sy+=.02*s(t*17);if("my"in P)T.my=680}
  if(!quieto&&!P.t){T.sy+=.018*s(t*2.4);T.lean+=.02*s(t*1.3);T.br+=2.5*s(t*1.7);T.hy+=8*s(t*2.4+1)}
  if(parp<.11&&!T.happy&&!T.mareo)T.lid=1.05;T.sy-=aplasta}
 function paso(d){t+=d;parp-=d;if(parp<0)parp=1.8+Math.random()*3.4;meta();
  if(op.gel){V.pan+=-V.sy*d*7;V.ond+=V.lean*d*5}T.col=cuelga;
  for(const k in R){V[k]+=((T[k]-S[k])*K[k][1]-V[k]*K[k][2])*d;S[k]+=V[k]*d}
  S.sy=Math.max(op.gel?.46:.56,Math.min(op.gel?1.5:1.3,S.sy));S.lean=Math.max(-.75,Math.min(.75,S.lean));S.ond=Math.max(-1,Math.min(1,S.ond));S.pan=Math.max(-.6,Math.min(.6,S.pan));
  if(Y<0||vy<0){vy+=4300*d;Y+=vy*d;if(Y>=0){Y=0;V.sy-=Math.min(7,vy*.0045);vy=0;op.alAterrizar&&op.alAterrizar()}}
  const[bx,by]=W(418,282),gx=bx+S.ax,gy=by+Y+S.yo+S.ay-extra;
  ball.vx+=((gx-ball.x)*150-ball.vx*7)*d;ball.vy+=((gy-ball.y)*150-ball.vy*7)*d;ball.x+=ball.vx*d;ball.y+=ball.vy*d;if(tirado){ball.x=bx;ball.y=by-235;ball.vx=ball.vy=0}
  gota=(gota+d/(quieto?1e9:2.6))%1;
  for(const p of parts){p.vy+=1700*d;p.x+=p.vx*d;p.y+=p.vy*d;if(p.y>930){p.y=930;p.vx=p.vy=0;p.q+=d}}parts=parts.filter(p=>p.q<1.1)}
 function W(x,y){const h=(912-y)/634,hh=Math.max(0,h),q=S.sy,w=1/Math.sqrt(q),b=1+(w-1)*(1.5-.8*hh),on=V.sy*2.2*s(hh*4+.6)-V.lean*16*hh*(1-hh);
  const m=Math.min(1,hh);return[425+(x-425)*(b+V.sy*.012*s(hh*5)+S.pan*.3*s(m*3.14))+S.lean*330*(Math.pow(hh,1.5)-S.col)+S.ond*62*s(m*3.14)+on*.6,912-(912-y)*q+(y>860?4*s(x*.021+(quieto||op.fijo?0:t*2.6))*Math.min(1,(y-860)/40):0)+S.lean*(x-425)*.35*hh]}
 const w=d=>d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(_,x,y)=>{const p=W(+x,+y);return p[0].toFixed(1)+","+p[1].toFixed(1)});
 // marco local alrededor de un punto del cuerpo: la ropa se estira y se inclina con él
 const marco=(x,y,a=90,b=50)=>{const o=W(x,y),l=W(x-a,y),r=W(x+a,y),u=W(x,y-b),v=W(x,y+b);return`matrix(${((r[0]-l[0])/2/a).toFixed(4)} ${((r[1]-l[1])/2/a).toFixed(4)} ${((v[0]-u[0])/2/b).toFixed(4)} ${((v[1]-u[1])/2/b).toFixed(4)} ${o[0].toFixed(1)} ${o[1].toFixed(1)})`};
 // sombreros que enseñan el interior: por delante va recortado y la cabeza se mete dentro
 const corte=(r,an)=>{const h=an*r.r,x0=-an/2,y0=-h*(1-(r.sink??.18)),c=r.corte,X=v=>(x0+v*an).toFixed(1),Yy=v=>(y0+v*h).toFixed(1),q=`${X(c[2])},${Yy(c[3])} ${X(c[4])},${Yy(c[5])}`;return`<clipPath id="${u}h"><path d="M${X(0)},${Yy(0)} H${X(1)} V${Yy(1)} H${X(c[4])} V${Yy(c[5])} Q${X(c[2])},${Yy(c[3])} ${X(c[0])},${Yy(c[1])} V${Yy(1)} H${X(0)} Z"/></clipPath><g clip-path="url(#${u}h)">${pieza(r,an,.5,1-(r.sink??.18))}</g><path d="M${X(c[0])},${Yy(c[1])} Q${q}" fill="none" stroke="#000" stroke-width="10"/>`};
 let pico=null;
 const pieza=(r,an,ax,ay)=>{const h=an*r.r;return`<image href="${r.href}" x="${(-an*ax).toFixed(1)}" y="${(-h*ay).toFixed(1)}" width="${an.toFixed(1)}" height="${h.toFixed(1)}"/>`};
 function viste(){const cab=P.cabeza||ropa.cabeza,es=P.espalda||ropa.espalda,k=JSON.stringify([cab,es,ropa.ojos,ropa.cuello]);if(k===ropaK)return;ropaK=k;extra=0;
  const f0=cab?pieza(cab,cab.f*350,.5,1-(cab.sink??.18)):"";E.cab0.innerHTML=cab?.corte?f0:"";E.cab.innerHTML=cab?.corte?corte(cab,cab.f*350):f0;pico=cab?.mu?[.01*cab.f*350,(cab.mu+.03-1+(cab.sink??.18))*cab.f*350*cab.r]:null;if(cab){const top=(1-(cab.sink??.18))*cab.f*350*cab.r;extra=Math.max(0,top-(cab.alto?-40:145))*.95;if(cab.alto)extra=0}
  E.gaf.innerHTML=ropa.ojos?pieza(ropa.ojos,156/ropa.ojos.lr,ropa.ojos.lx,ropa.ojos.ly):"";
  E.cue.innerHTML=ropa.cuello?pieza(ropa.cuello,ropa.cuello.f*470,ropa.cuello.ax,ropa.cuello.ay):"";
  E.esp.innerHTML=es?pieza(es,es.f*560,es.ax,es.ay):""}
 const PROP={galleta:h=>`<g transform="translate(${h[0]-62} ${h[1]-30})"><path d="${star5(0,0,92,8)}" fill="#f0b429" stroke="#000" stroke-width="16"/><g fill="#8a5a12"><circle cx="-22" cy="-14" r="6"/><circle cx="16" cy="-24" r="6"/><circle cx="6" cy="14" r="6"/><circle cx="-26" cy="24" r="6"/><circle cx="32" cy="10" r="6"/></g></g>`,
  carta:h=>`<g transform="translate(${h[0]-150} ${h[1]-14}) rotate(-6)" stroke="#000" stroke-width="14"><path d="M-112,-104 L128,-120 L128,0 L-112,0 Z" fill="#fff"/><path d="M-80,-76 L92,-86 M-80,-48 L92,-58" stroke="#b9c4cc" stroke-width="8"/><rect x="-150" y="-52" width="300" height="172" rx="8" fill="#fff"/><path d="M-132,103 H132 M-133,-20 V104 M133,-20 V104" stroke="#ff3b3b" stroke-width="13" stroke-dasharray="24 44" stroke-linecap="butt"/><path d="M-98,103 H132 M-133,14 V104 M133,14 V104" stroke="#0a7cff" stroke-width="13" stroke-dasharray="24 44" stroke-linecap="butt"/><path d="M-150,-50 L0,46 L150,-50" fill="none"/></g>`,
  papel:h=>`<g transform="translate(${h[0]-190} ${h[1]+8}) rotate(-4)" stroke="#000" stroke-width="13"><rect x="-150" y="-52" width="310" height="142" rx="8" fill="#fff"/><path d="M-118,-16 H118 M-118,18 H90 M-118,52 H40" stroke="#2f8cff" stroke-width="8"/></g>`,
  volante:()=>`<g transform="translate(425 800) rotate(${(.4*s((t-t0)*3)*57.3).toFixed(1)})" fill="none"><circle r="122" stroke="#000" stroke-width="58"/><circle r="122" stroke="#5b5b60" stroke-width="32"/><path d="M-100,0 H100 M0,0 V100" stroke="#000" stroke-width="46"/><path d="M-108,0 H108 M0,0 V108" stroke="#5b5b60" stroke-width="24"/><circle r="34" fill="#77777d" stroke="#000" stroke-width="12"/></g>`};
 const nube=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M-34,20 C-62,20 -60,-16 -34,-16 C-32,-48 14,-50 20,-22 C52,-28 58,20 26,22 Z" fill="#fff" stroke="#000" stroke-width="10"/>`;
 const FX={lagrima:p=>{const q=(p*.55)%1,a=W(505,628+q*150);return[ "",`<path transform="translate(${a[0]} ${a[1]}) scale(${Math.min(1,q*5)})" d="M0,-36 C6,-16 20,-4 20,13 C20,42 -20,42 -20,13 C-20,-4 -6,-16 0,-36 Z" fill="#8fdcff" stroke="#1b78c9" stroke-width="8" opacity="${q>.8?(1-q)*5:1}"/>`]},
  z:p=>["",[0,.33,.66].map(o=>{const q=(p*.4+o)%1;return`<text x="${600+q*120}" y="${250-q*170}" font-family="Baloo 2,sans-serif" font-weight="800" font-size="${40+q*50}" fill="#fff" stroke="#000" stroke-width="12" paint-order="stroke" opacity="${s(q*3.14)}">Z</text>`}).join("")],
  humo:p=>[[0,.5].map(o=>{const q=(p*1.3+o)%1,k=.5+q*.8;return`<g opacity="${1-q*q}">${nube(190-q*110,330-q*60,k)}${nube(650+q*110,330-q*60,k)}</g>`}).join(""),""],
  temblor:p=>[[[-1,60,520],[-1,40,760],[1,790,520],[1,810,760]].map(([z,x,y],i)=>`<path transform="translate(${x+6*s(p*30+i)} ${y})" d="M0,-44 q16,11 0,22 q-16,11 0,22 q16,11 0,22 q-16,11 0,22" stroke="#000" stroke-width="11" fill="none"/>`).join(""),""],
  duda:p=>["",`<text x="650" y="${235+10*s(p*3)}" font-family="Baloo 2,sans-serif" font-weight="800" font-size="150" fill="#ffd21a" stroke="#000" stroke-width="18" paint-order="stroke" transform="rotate(${10*s(p*2)} 670 200)">?</text>`],
  estrellas:p=>{const f=z=>[0,1,2].map(i=>{const a=p*4+i*2.094,c=W(425,250);return(s(a)>0)===z?`<path d="${star5(c[0]+250*Math.cos(a),c[1]-20+60*s(a),38,p*90)}" fill="#ffd21a" stroke="#000" stroke-width="9"/>`:""}).join("");return[f(false),f(true)]},
  corazones:p=>["",[0,.33,.66].map((o,i)=>{const q=(p*.6+o)%1;return`<path transform="translate(${[150,690,610][i]+18*s(q*9)} ${400-q*330}) scale(${.4+q*.5})" d="M0,40 C-70,-10 -50,-60 0,-26 C50,-60 70,-10 0,40 Z" fill="#ff2f55" stroke="#000" stroke-width="12" opacity="${1-q*q}"/>`}).join("")],
  migas:p=>["",[0,.25,.5,.75].map((o,i)=>{const q=(p*1.6+o)%1;return`<circle cx="${520+(i-1.5)*70*q}" cy="${700+190*q*q-60*q}" r="9" fill="#f0b429" stroke="#000" stroke-width="5" opacity="${q>.8?(1-q)*5:1}"/>`}).join("")],
  pelotas:p=>["",[0,1,2].map(i=>{const q=(p*.85+i/3)%1,z=(Math.floor(p*.85+i/3)+i)%2?1:-1,x=440+z*(330-660*q),y=470-1450*q*(1-q);return`<g transform="translate(${x} ${y}) rotate(${p*300})"><circle r="44" fill="${["#ff3b3b","#ffd21a","#2f8cff"][i]}" stroke="#000" stroke-width="11"/><path d="M-40,0 Q0,-22 40,0" stroke="#fff" stroke-width="10" fill="none"/></g>`}).join("")],
  fuego:p=>[[330,530].map((x,i)=>{const b=W(x,800),k=1+.3*s(p*40+i*2);return`<g transform="translate(${b[0]} 925) scale(1 ${k})"><path d="M-46,-30 Q0,170 46,-30 Z" fill="#ff7a1a" stroke="#000" stroke-width="10"/><path d="M-22,-30 Q0,90 22,-30 Z" fill="#ffe402"/></g>`}).join(""),""]};
 function dibuja(){viste();const Yt=Y+S.yo;A("todo",{transform:`translate(0 ${Yt.toFixed(1)})`});const al=Math.max(.35,1+Yt/900);A("som",{rx:330*al/Math.sqrt(S.sy),ry:26*al,opacity:.22*al});
  const c=w(BODY);for(const i of["cu","cu2","cbp"])E[i].setAttribute("d",c);DECO.forEach((p,i)=>D[i].setAttribute("d",w(p[0])));
  // antena
  let[ax,ay]=W(418,284);if(pico){const m=marco(420,322).slice(7,-1).split(" ").map(Number);ax=m[0]*pico[0]+m[2]*pico[1]+m[4];ay=m[1]*pico[0]+m[3]*pico[1]+m[5]}const X=ball.x,B=ball.y-Yt,dx=X-ax-95;let an,ver=1;
  if(P.ant==="zig"){const n=5;an=`M${ax},${ay}`;for(let i=1;i<=n;i++){const q=i/n;an+=` L${ax+(X-ax)*q+(i<n?(i%2?-26:26):0)},${ay+(B-ay)*q}`}}
  else if(P.ant==="espiral"){ver=0;an=`M${ax},${ay} c-24,-110 26,-190 100,-180 c80,12 76,122 6,122 c-52,0 -58,-72 -10,-74 c26,0 30,30 12,36`}
  else if(P.ant==="duda"){ver=0;an=`M${ax},${ay-24} v1 M${ax+6},${ay-74} c2,-60 78,-62 78,-126 c0,-70 -112,-76 -118,-4`}
  else an=`M${ax},${ay} C${ax+S.lean*60},${ay-95} ${ax+(X-ax)*.35},${Math.min(ay-60,B+(ay-B)*.25-(Math.abs(S.ax)>140?60:0))} ${X},${B}`;
  E.ant.setAttribute("d",an);A("ant",{"stroke-width":P.ant==="duda"?30:22});A("bola",{transform:`translate(${X.toFixed(1)} ${B.toFixed(1)})`,opacity:ver});E.bolac.setAttribute("fill",color||"#000");
  // ropa
  if(E.cab.firstChild){const m=marco(420,322);A("cab",{transform:m});A("cab0",{transform:m})}if(E.gaf.firstChild)A("gaf",{transform:marco(428,506+S.fy)});if(E.cue.firstChild)A("cue",{transform:marco(425,768)});if(E.esp.firstChild)A("esp",{transform:marco(423,566)});
  const go=Math.max(0,S.gorro);E.gorro.innerHTML=go<.05?"":`<g opacity="${Math.min(1,go*1.5)}" stroke="#000"><path d="${w("M262,352 C300,252 400,205 505,250 C610,300 668,410 676,520 C640,505 600,440 560,380 C480,330 360,330 262,352 Z")}" fill="#1f7ae0" stroke-width="16"/>${[[400,270,26],[500,300,22],[590,382,20]].map(([a,b,r])=>{const q=W(a,b);return`<path d="${star5(q[0],q[1],r)}" fill="#fff" stroke="none"/>`}).join("")}<path d="${w("M262,352 C360,322 490,326 578,392")}" fill="none" stroke-width="58"/><path d="${w("M262,352 C360,322 490,326 578,392")}" fill="none" stroke="#fff" stroke-width="36"/><circle cx="${W(676,535)[0]}" cy="${W(676,535)[1]}" r="42" fill="#fff" stroke-width="15"/></g>`;
  // brazos
  const brazo=(k,sx,sy2,hx,hy,g,cur)=>{g=Math.max(0,Math.min(1,g));const m=W(hx,hy),a=W(hx+(sx-hx)*(1-g),hy+(sy2-hy)*(1-g)),d=`M${a} Q${(a[0]+m[0])/2+cur*(1-g)},${(a[1]+m[1])/2+25*(1-g)} ${m}`;E["b"+k].setAttribute("d",d);E["b"+k+"k"].setAttribute("d",d);return[m,g]};
  const[h,gd]=brazo(1,618,668,S.hx,S.hy,S.gd,22),[m,g]=brazo(2,240,650,S.bx,S.by,S.grip,-14);
  A("mano2",{cx:h[0],cy:h[1],rx:46+12*gd,ry:46+12*gd,"stroke-width":Math.max(0,(gd-.25)/.75)*20});A("br1",{transform:`translate(${h[0].toFixed(1)} ${(h[1]-25-7*gd).toFixed(1)}) rotate(-16)`});
  A("mano",{cx:m[0],cy:m[1],rx:46+10*g,ry:46+18*g,"stroke-width":Math.max(0,(g-.25)/.75)*20});A("br2",{cx:m[0]-2,cy:m[1]-36+8*(1-g)});
  A("pincel",{transform:`translate(${(m[0]-140).toFixed(1)} ${(m[1]-635).toFixed(1)}) rotate(${S.br.toFixed(1)} 140 635)`});E.punta.setAttribute("fill",P.seco?"#cfc7bf":"#ff1a1a");
  const a=S.br*Math.PI/180,q=gota<.45?gota/.45:1,ca=gota>.6?(gota-.6)/.4:0;A("gota",{transform:`translate(${(m[0]-70*Math.cos(a)+215*s(a)-8).toFixed(1)} ${(m[1]-70*s(a)-215*Math.cos(a)+q*62+ca*ca*420).toFixed(1)}) scale(${(q*(1-.1*ca)).toFixed(3)} ${(q*(1+.35*ca)).toFixed(3)})`,opacity:P.seco?0:ca>.85?(1-ca)/.15:1});
  E.prop.innerHTML=P.prop?PROP[P.prop](h,m):"";
  // ojo
  const ex=428,ey=506+S.fy,o=w(circ(ex,ey,142));for(const i of["ojo","ojo2","cep"])E[i].setAttribute("d",o);
  const M=Math.max(0,Math.min(1,S.mareo)),Co=Math.max(0,S.cor),px=ex+12+S.lx,py=ey-6+S.ly,r=S.pr*Math.max(0,1-M*1.6)*Math.max(0,1-Co*1.4),f=Math.max(0,1-2*Math.max(0,S.happy)),k=r/82*(1-Math.max(0,Math.min(1,S.star)));
  E.pup.setAttribute("d",w(circ(px,py,r,r*f)));E.g1.setAttribute("d",w(circ(px-28*k,py-34*f*k,30*k,30*k*f)));E.g2.setAttribute("d",w(circ(px+32*k,py+17*f*k,17*k,17*k*f)));
  const st=Math.max(0,S.star)*(1+.12*s(t*14))*f;E.s1.setAttribute("d",w(star(px-36,py-10,54*st)));E.s2.setAttribute("d",w(star(px+50,py+6,36*st)));
  const ck=Co*(1.5+.14*s(t*9))*f;E.cor.setAttribute("d",Co<.05?"":w(`M${px-8},${py+58*ck} C${px-8-96*ck},${py-6*ck} ${px-8-66*ck},${py-76*ck} ${px-8},${py-30*ck} C${px-8+66*ck},${py-76*ck} ${px-8+96*ck},${py-6*ck} ${px-8},${py+58*ck} Z`));
  if(M<.05)E.esp2.setAttribute("d","");else{let d="M";for(let i=0;i<=44;i++){const n=i/44,g2=n*15-t*7,rr=n*104*M;d+=`${i?" L":""}${(ex+rr*Math.cos(g2)).toFixed(1)},${(ey+rr*s(g2)).toFixed(1)}`}E.esp2.setAttribute("d",w(d))}
  const F=Math.max(0,S.happy*2-1);E.feliz.setAttribute("d",w(`M${ex-72*F},${ey-14} C${ex-40*F},${ey+34*F} ${ex+40*F},${ey+34*F} ${ex+72*F},${ey-14}`));A("feliz",{opacity:F>.02?1:0});
  const L=ey-165+Math.max(0,S.lid)*325,ti=S.tilt*160,sg=S.sag;E.par.setAttribute("d",w(`M${ex-170},${ey-200} L${ex+170},${ey-200} L${ex+170},${L-ti} C${ex+60},${L+sg-ti*.4} ${ex-60},${L+sg+ti*.4} ${ex-170},${L+ti} Z`));
  const ru=Math.max(0,Math.min(1,S.rub));E.mej.innerHTML=ru<.03?"":[[266,664],[598,664]].map(([x,y])=>{const p=W(x,y);return`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})" opacity="${ru.toFixed(2)}"><ellipse rx="46" ry="29" fill="#ff7fae" opacity=".85"/><path d="M-22,10 l10,-20 M-4,10 l10,-20 M14,10 l10,-20" stroke="#ff2f7d" stroke-width="7"/></g>`}).join("");
  // boca
  const l=S.mx-S.mw,R2=S.mx+S.mw,y=S.my,arr=`C${l+S.mw*.6},${y+S.mt*.75} ${R2-S.mw*.6},${y+S.mt*.75} ${R2},${y}`,abre=S.md*.75>S.mt*.75+14,lin=w(`M${l},${y} ${arr}`),bd=lin+w(` C${R2-S.mw*.1},${y+Math.max(S.md,S.mt*.75)} ${l+S.mw*.1},${y+Math.max(S.md,S.mt*.75)} ${l},${y}`)+"Z";
  E.boca.setAttribute("d",bd);E.cmp.setAttribute("d",bd);E.boca2.setAttribute("d",abre?bd:lin);A("boca",{opacity:abre?1:0});
  const fo=y+S.md*.75;E.len.setAttribute("d",abre?w(circ(S.mx,fo+4,S.mw*.72,S.md*.36)):"");E.len2.setAttribute("d",abre&&S.mw>50?w(`M${S.mx+4},${fo-S.md*.3} C${S.mx+8},${fo-S.md*.24} ${S.mx+10},${fo-S.md*.2} ${S.mx+9},${fo-S.md*.17}`):"");
  const g3=Math.max(0,S.tg),lx=S.mx+18,ly=y+4;E.lenf.setAttribute("d",g3<.05?"":w(`M${lx-34},${ly} C${lx-40},${ly+96*g3} ${lx+44},${ly+112*g3} ${lx+40},${ly} Z`));A("lenf",{opacity:g3<.05?0:1});
  const ra=Math.max(0,S.rays),[cx,cy]=W(425,470),hl=extra>0||E.cab.firstChild?70:0;E.rayos.innerHTML=ra<.03?"":[-36,-15,37].map((g,i)=>`<path transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${g}) translate(0 ${(-300-hl-14*s(t*12+i)).toFixed(1)}) scale(${ra.toFixed(3)})" d="M-12,0 L-22,-88 Q0,-104 22,-88 L12,0 Q0,8 -12,0Z"/>`).join("");
  const fx=P.fx?FX[P.fx](op.fijo?.6:t-t0):["",""];E.fx0.innerHTML=fx[0];E.fx1.innerHTML=fx[1];
  E.part.innerHTML=parts.map(p=>{const v=Math.hypot(p.vx,p.vy)/1800,n=Math.atan2(p.vy,p.vx)*57.3;return p.q?`<ellipse cx="${p.x.toFixed(0)}" cy="930" rx="${p.r*1.7}" ry="${p.r*.45}" fill="${p.c}" opacity="${Math.max(0,1-p.q)}"/>`:`<ellipse transform="translate(${p.x.toFixed(0)} ${p.y.toFixed(0)}) rotate(${n.toFixed(0)})" rx="${p.r*(1+v)}" ry="${p.r/(1+v*.6)}" fill="${p.c}" stroke="#000" stroke-width="6"/>`}).join("")}
 const ca2=(v,m)=>Math.max(-m,Math.min(m,v)),dentro=(x,y)=>{const m=E.todo.getScreenCTM().inverse();return[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]};
 const api={tira(v){tirado=v},punta(){return[(ball.x*.9+120)/1000,(ball.y*.9+155)/1000]},get nombre(){return nom},
  pose(n){if(n===nom||!POSES[n])return;nom=n;P=POSES[n];t0=t;if(["surprised","scared","ouch","antenna","laugh"].includes(n))V.sy+=n==="ouch"?-4:4},
  salto(v=1000){vy=-v;V.sy+=5},golpe(v){V.sy-=v},gira(){V.lean+=6;V.sy-=5},hablar(ms){habla=t+ms/1e3},callar(){habla=0},parpadea(){parp=.1},
  aplasta(v){aplasta=v},ropa(o){ropa=o||{}},color(c){color=c},
  mirar(x,y,ms){const p=dentro(x,y),dx=(p[0]-428)/420,dy=(p[1]-506)/420,n=Math.max(1,Math.hypot(dx,dy));mira=[dx/n,dy/n];miraT=t+ms/1e3},
  arrastra(dx,dy){const mk=E.todo.getScreenCTM(),k=Math.hypot(mk.a,mk.b)||.4;ball.x-=dx/k;ball.y-=dy/k;const l=op.gel?ca2(dx/k*.022,.9):dx/k*.03;V.lean+=cuelga?l:-l;V.ond-=op.gel?l*1.4:0;V.sy+=Math.max(-1.5,Math.min(1.5,dy/k*(cuelga?-.022:.02)))},
  cuelga(v){cuelga=v?1:0},gel(v){op.gel=v;K=v?{...R,...GEL}:R;if(!v){S.ond=S.pan=V.ond=V.pan=0}},choca(v){V.sy+=Math.abs(v)*1.1;V.ond+=v*1.5;V.lean+=v*.5;V.pan-=Math.abs(v)},
  toca(x,y){const p=dentro(x,y);if(Math.hypot(p[0]-ball.x,p[1]-(ball.y-Y-S.yo))<100)return"antena";const e=W(428,506);return Math.hypot(p[0]-e[0],p[1]-e[1])<142?"ojo":"cuerpo"},
  salpica(n=14,x=425,y=300,f=1){for(let i=0;i<n;i++){const a=-Math.PI*(.08+.84*Math.random()),v=(500+700*Math.random())*f;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:12+18*Math.random(),c:["#ff1a1a","#ffe402","#0092fe","#ff7ad1"][i%4],q:0})}if(parts.length>70)parts=parts.slice(-70)},
  avanza(sg){for(let i=0,n=Math.round(sg*240);i<n;i++)paso(1/240);dibuja()},
  fija(n,r){op.fijo=true;nom=n;P=POSES[n]||POSES.happy;ropa=r||{};viste();t0=-.35;meta();Object.assign(T,FIJA[n]);for(const k in R)S[k]=T[k];const b=W(418,282);ball.x=b[0]+S.ax;ball.y=b[1]+S.ay-extra;gota=.45;dibuja()},pausa:false};
 if(!op.fijo){let u=0,co=4,par=false;const b=n=>{par=!par;if(co>9&&par){requestAnimationFrame(b);return}if(!api.pausa&&svg.isConnected&&!document.hidden){const c=performance.now();api.avanza(Math.min(.05,(n-u)/1e3||0));co+=(performance.now()-c-co)*.05}u=n;requestAnimationFrame(b)};dibuja();requestAnimationFrame(b)}
 return api}
crearArtie.foto=(n,r,attr="")=>{const e=document.createElementNS("http://www.w3.org/2000/svg","svg");crearArtie(e,{fijo:true}).fija(n,r);return`<svg viewBox="0 0 1000 1000" style="overflow:visible" ${attr}>${e.innerHTML}</svg>`};
crearArtie.poses=Object.keys(POSES);window.crearArtie=crearArtie;
}
