'use strict';
/* СКАМЕЙКА: «Отрыв», «Слабо?», «Облава», «Экзамен» и вход в апгрейд. Экраны столов дописываются через XVW, XVR, XFX */

/* машина шайки: собрана кодом из коробок и многоугольников, колёса отдельной деталью, чтобы крутились */
const m3x=(n,vs,fs)=>{M3[n]={v:vs.split(';').map(s=>s.split(',').map(x=>x/100)),f:fs.split(';').map(s=>s.split(',').map(Number))}};
m3x('car','-130,25,52;130,25,52;130,52,52;120,62,52;-125,62,52;-130,55,52;-130,25,-52;130,25,-52;130,52,-52;120,62,-52;-125,62,-52;-130,55,-52;-75,62,46;55,62,46;30,102,46;-55,102,46;-75,62,-46;55,62,-46;30,102,-46;-55,102,-46;130,26,56;139,26,56;139,38,56;130,38,56;130,26,-56;139,26,-56;139,38,-56;130,38,-56;-139,26,56;-130,26,56;-130,38,56;-139,38,56;-139,26,-56;-130,26,-56;-130,38,-56;-139,38,-56;-62,68,47;42,68,47;25,96,47;-48,96,47;-48,96,-47;25,96,-47;42,68,-47;-62,68,-47;-10,68,47;-4,68,47;-4,96,47;-10,96,47;-4,68,-47;-10,68,-47;-10,96,-47;-4,96,-47;53,68,38;53,68,-38;35,97,-38;35,97,38;-73,68,-38;-73,68,38;-59,97,38;-59,97,-38;131,41,44;131,41,26;131,50,26;131,50,44;-131,42,26;-131,42,44;-131,52,44;-131,52,26;131,41,-26;131,41,-44;131,50,-44;131,50,-26;-131,42,-44;-131,42,-26;-131,52,-26;-131,52,-44;-120,40,52;120,40,52;120,45,52;-120,45,52;120,40,-52;-120,40,-52;-120,45,-52;120,45,-52','3,0,1,2,3,4,5;3,11,10,9,8,7,6;3,1,0,6,7;3,2,1,7,8;3,3,2,8,9;3,4,3,9,10;3,5,4,10,11;3,0,5,11,6;1,12,13,14,15;1,19,18,17,16;1,13,12,16,17;1,14,13,17,18;1,15,14,18,19;1,12,15,19,16;4,20,21,22,23;4,27,26,25,24;4,21,20,24,25;4,22,21,25,26;4,23,22,26,27;4,20,23,27,24;4,28,29,30,31;4,35,34,33,32;4,29,28,32,33;4,30,29,33,34;4,31,30,34,35;4,28,31,35,32;5,36,37,38,39;5,40,41,42,43;1,44,45,46,47;1,48,49,50,51;5,52,53,54,55;5,56,57,58,59;2,60,61,62,63;1,64,65,66,67;2,68,69,70,71;1,72,73,74,75;1,76,77,78,79;1,80,81,82,83');
m3x('cwh','27,0,8;22,16,8;8,26,8;-8,26,8;-22,16,8;-27,0,8;-22,-16,8;-8,-26,8;8,-26,8;22,-16,8;27,0,-8;22,16,-8;8,26,-8;-8,26,-8;-22,16,-8;-27,0,-8;-22,-16,-8;-8,-26,-8;8,-26,-8;22,-16,-8;15,0,9;8,13,9;-7,13,9;-15,0,9;-8,-13,9;8,-13,9;8,-13,-9;-8,-13,-9;-15,0,-9;-7,13,-9;8,13,-9;15,0,-9;2,0,9;12,-5,9;12,5,9;12,5,-9;12,-5,-9;2,0,-9','5,0,1,2,3,4,5,6,7,8,9;5,19,18,17,16,15,14,13,12,11,10;5,1,0,10,11;5,2,1,11,12;5,3,2,12,13;5,4,3,13,14;5,5,4,14,15;5,6,5,15,16;5,7,6,16,17;5,8,7,17,18;5,9,8,18,19;5,0,9,19,10;1,20,21,22,23,24,25;1,26,27,28,29,30,31;3,32,33,34;3,35,36,37');
/* рисует несколько деталей со сдвигом и поворотом, дальние раньше ближних */
function m3s(x,cx,cy,sc,o){const cy0=Math.cos(o.ry||0),sy=Math.sin(o.ry||0),cx0=Math.cos(o.rx||0),sx=Math.sin(o.rx||0),L=[];
 if(!HT){const c=document.createElement('canvas');c.width=c.height=8;const g=c.getContext('2d');g.fillStyle=M3C[0];g.beginPath();g.arc(4,4,2.1,0,7);g.fill();HT=x.createPattern(c,'repeat')}
 o.parts.forEach((pt,pi)=>{const m=M3[pt.m],k=pt.k||1,of=pt.o||[0,0,0],cz=Math.cos(pt.rz||0),sz=Math.sin(pt.rz||0),F=[];let zs=0;
  const P=m.v.map(v=>{const a=(v[0]*cz-v[1]*sz)*k+of[0],b=(v[0]*sz+v[1]*cz)*k+of[1],c=v[2]*k+of[2],X=a*cy0+c*sy,Z=c*cy0-a*sy,Y=b*cx0-Z*sx,Z2=b*sx+Z*cx0,q=6/(6-Z2);zs+=Z2;return[cx+X*sc*q,cy-Y*sc*q,X,Y,Z2]});
  m.f.forEach((f,fi)=>{let ar=0,nx=0,ny=0,nz=0,zm=0;const n=f.length-1;
   for(let i=1;i<=n;i++){const a=P[f[i]],b=P[f[i%n+1]];ar+=a[0]*b[1]-b[0]*a[1];nx+=(a[3]-b[3])*(a[4]+b[4]);ny+=(a[4]-b[4])*(a[2]+b[2]);nz+=(a[2]-b[2])*(a[3]+b[3]);zm+=a[4]}
   if(ar>=0)return;const l=Math.hypot(nx,ny,nz)||1;F.push([f,(nx*M3L[0]+ny*M3L[1]+nz*M3L[2])/l,zm/n+fi*2e-4])});
  F.sort((a,b)=>a[2]-b[2]);L.push([zs/m.v.length+pi*1e-3,P,F])});
 L.sort((a,b)=>a[0]-b[0]);x.lineJoin='round';
 const path=(f,P)=>{x.beginPath();for(let i=1;i<f.length;i++){const p=P[f[i]];if(i>1)x.lineTo(p[0],p[1]);else x.moveTo(p[0],p[1])}x.closePath()};
 L.forEach(a=>{const P=a[1],F=a[2];x.strokeStyle=M3C[0];x.lineWidth=sc*.085;F.forEach(q=>{path(q[0],P);x.stroke()});
  F.forEach(q=>{const d=q[1],k=d>.3?1:d>-.12?.8:.58,c=M3R[q[0][0]],col='rgb('+c.map(v=>Math.round(v*k)).join(',')+')';path(q[0],P);x.fillStyle=col;x.fill();x.strokeStyle=col;x.lineWidth=1.2;x.stroke();
   if(k<.6&&q[0][0]){x.fillStyle=HT;x.globalAlpha=.42;x.fill();x.globalAlpha=1}})})}
const carP=(sp,sack)=>{const P=[{m:'car'}];[[.82,.5],[-.82,.5],[.82,-.5],[-.82,-.5]].forEach(o=>P.push({m:'cwh',o:[o[0],.27,o[1]],rz:sp}));if(sack)P.push({m:'sack',k:.4,o:[-.14,1.38,0]});return P};
const car3=s=>`<canvas class='cx3' width='${s*2}' height='${s*2}' style='width:${s}px;height:${s}px'></canvas>`;
let x3raf=0;
function x3loop(ts){x3raf=0;const L=document.querySelectorAll('canvas.cx3');if(!L.length)return;const t=RED?0:ts/1000;
 L.forEach(c=>{const x=c.getContext('2d'),w=c.width;x.clearRect(0,0,w,w);m3s(x,w/2,w*.76,w*.25,{ry:-.55+Math.sin(t*.8)*.45,rx:.26,parts:carP(-t*5,1)})});
 if(!RED)x3raf=requestAnimationFrame(x3loop)}
const m3scan0=m3scan;
m3scan=function(){m3scan0();if(!x3raf&&document.querySelector('canvas.cx3'))x3raf=requestAnimationFrame(x3loop)};

/* кость: девять клеток, точки по номеру. Ноль: кость закрыта */
const DP=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
const die=(n,s,c)=>n?`<span class='die ${c||''}' style='--s:${s}px'>${[0,1,2,3,4,5,6,7,8].map(i=>`<i class='${DP[n].includes(i)?'on':''}'></i>`).join('')}</span>`:`<span class='die q ${c||''}' style='--s:${s}px'>?</span>`;

const BENCH=[['otryv','Отрыв','','Клык','Общий раунд: прыгай из машины, пока Лис не догнал.','Краш','дому 3%',1],['slabo','Слабо?','','Клык','Его кость видишь, свою нет. Удвоим?','Дуэль 1×1','комиссия 5%',1],['oblava','Облава','lis','Лис','Прячься там, где меньше народу.','Шоу на 300','комиссия 5%'],['exam','Экзамен','kepka','Кепка','Пять испытаний подряд. Приз без денег.','Обучение','бесплатно']];
const TART={otryv:()=>car3(58),slabo:()=>die(5,50)};
TXT.otryv=['Прыгай, пока Лис не догнал.','Множитель растёт сам. Выпрыгнул: ставка × множитель. Лис догнал: теряют все, кто в машине. Шанс доехать до ×X равен 97% / X. Раз за раунд можно скинуть половину мешка. Вышел до старта: ставка вернулась.'];
TXT.slabo=['Его кость видишь, свою нет. Удвоим?','Каждому выпадает кость от 1 до 6, ты видишь только кость соперника. «Слабо?» поднимает ставку до двух, ответное удвоение до четырёх. Старшая кость забирает ставку соперника, равные: никто не платит. Сервису 5% с чистого выигрыша.'];
BTN.otryv='Сесть в машину';BTN.slabo='Бросить вызов';STK.slabo='базовая: удвоения поднимают её до четырёх';
XSAY.otryv=()=>`<div class='say'>${car3(84)}<div class='bub'><b>«${TXT.otryv[0]}»</b><span class='mut'>${TXT.otryv[1]}</span></div></div>`;
XSAY.slabo=()=>`<div class='say'>${die(5,62)}<div class='bub'><b>«${TXT.slabo[0]}»</b><span class='mut'>${TXT.slabo[1]}</span></div></div>`;

/* ОТРЫВ: сцена погони на канвасе. Множитель каждый считает сам от времени старта, точку Лиса знает только хозяин стола */
let OGL={m:0,g:0},oRaf=0,oX=0,oT=0,OJ=[],OEND=null;
const oCh=x=>pc(Math.min(1,.97/x));
function oScene(x,w,h,t,s){const u=h/100,gy=h*.78,cx=w*.58,H=n=>{const v=Math.sin(n*127.1+3.3)*43758.5453;return v-Math.floor(v)};
 x.fillStyle='#12100e';x.fillRect(0,0,w,h);
 x.fillStyle='#f0e4ca';x.beginPath();x.arc(w*.88,h*.2,7*u,0,7);x.fill();x.fillStyle='#12100e';x.beginPath();x.arc(w*.88+3*u,h*.2-2*u,6*u,0,7);x.fill();
 const bw=46*u,o1=oX*.12,i0=Math.floor(o1/bw);
 for(let i=-1;i<w/bw+1;i++){const n=i0+i,bh=(14+H(n)*30)*u,bx=i*bw-o1%bw;x.fillStyle='#1c1916';x.fillRect(bx,gy-bh,bw-4*u,bh);x.fillStyle='#6f5a2a';for(let k=0;k<3;k++)if(H(n*7.3+k)>.5)x.fillRect(bx+(7+k*12)*u,gy-bh+(6+H(n+k*3.1)*10)*u,4*u,5*u)}
 x.fillStyle='#1f1c18';x.fillRect(0,gy,w,h-gy);x.fillStyle='#3b362e';x.fillRect(0,gy,w,u);
 const dw=64*u,o2=oX%dw;x.fillStyle='#6f685b';for(let i=-1;i<w/dw+1;i++)x.fillRect(i*dw-o2,gy+13*u,30*u,2*u);
 const lw=210*u,o3=oX*.7%lw;for(let i=-1;i<w/lw+2;i++){const lx=i*lw-o3;x.fillStyle='#2a2620';x.fillRect(lx,gy-46*u,3*u,46*u);x.fillRect(lx-12*u,gy-46*u,15*u,3*u);x.fillStyle='#f0c24b';x.beginPath();x.arc(lx-11*u,gy-41*u,3.2*u,0,7);x.fill()}
 const bad=s.over&&!s.ok,be=bad?cx+70*u:cx-(62+Math.sin(t*1.9)*7-(s.brd?0:Math.min(22,Math.log(s.m)*9)))*u;
 x.fillStyle=bad?'rgba(226,58,43,.3)':'rgba(240,194,75,.16)';x.beginPath();x.moveTo(0,gy-9*u);x.lineTo(be,gy-36*u);x.lineTo(be,gy+8*u);x.lineTo(0,gy-3*u);x.closePath();x.fill();
 x.fillStyle=bad&&Math.floor(t*6)%2?'#e23a2b':'#f0c24b';x.beginPath();x.arc(3*u,gy-6*u,4*u,0,7);x.fill();
 if(s.v>1.3&&!RED){x.fillStyle='rgba(240,228,202,.2)';for(let i=0;i<6;i++)x.fillRect(w-(oX*1.6+H(i+9)*w*2)%(w*1.4),gy-(8+H(i)*52)*u,(14+s.v*9)*u,u*.8)}
 const sc=w*.118,sk=bad?Math.min(1,s.te*3):0;
 m3s(x,cx,gy+4*u+(s.v>0&&!RED?Math.sin(t*26)*.5*u:0),sc,{ry:-.5+sk*.8+Math.sin(t*.9)*.04,rx:.2,parts:carP(-oX/(sc*.27),s.sack)});
 const now=performance.now();OJ=OJ.filter(j=>now-j.t<1700);
 OJ.forEach(j=>{const a=(now-j.t)/1000,k=Math.min(1,a/1.1),jx=cx-10*u-a*w*.3,jy=gy-30*u-Math.sin(k*3.14)*24*u+k*28*u;
  x.globalAlpha=Math.max(0,1-Math.max(0,a-1.1)*1.7);x.fillStyle='#12100e';x.beginPath();x.arc(jx,jy,6*u,0,7);x.fill();x.fillStyle=j.gf?'#f6821f':j.hf?'#f0c24b':'#f0e4ca';x.beginPath();x.arc(jx,jy,4.6*u,0,7);x.fill();
  x.font='700 '+Math.round(8.5*u)+'px Oswald,sans-serif';x.textAlign='center';x.fillStyle='#f0e4ca';x.fillText(j.n.slice(0,8)+' '+mx(j.m),Math.max(40*u,jx),jy-10*u);x.globalAlpha=1});
 if(bad&&!RED){x.fillStyle='rgba(226,58,43,'+(.12+.1*Math.sin(t*14))+')';x.fillRect(0,0,w,h)}}
function oFrame(ts){oRaf=0;let g=RM&&RM.snap&&RM.snap.g;if(!g||RM.snap.game!='otryv')return;
 if(RM.host&&!g.over){tblTick();g=RM&&RM.snap&&RM.snap.g;if(!g)return}
 const cv=$('#ocv');if(!cv)return;const w=cv.clientWidth*2,h=cv.clientHeight*2;if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
 const now=hnow(),brd=now<g.t0,m=g.over?g.M:Math.min(oMul(g,now),g.cap),dt=Math.min(.05,(ts-oT)/1000||0),te=g.over?(OEND&&OEND.id==g.id?(ts-OEND.t)/1000:9):0,mp=g.pl.find(p=>p.i==S.pid);oT=ts;
 const v=RED||brd?0:g.over?Math.max(0,1-te*1.6)*(1+Math.log(m)*.8):1+Math.log(m)*.8;oX+=v*dt*h*2.6;
 if(w>40&&h>40)oScene(cv.getContext('2d'),w,h,ts/1000,{m,brd,v,over:g.over,ok:g.ok,te,sack:!mp||mp.in&&!mp.hf});
 if(!g.over){const e=$('#om'),j=$('#oj'),cd=$('#ocd');if(e)e.textContent=mx(m);if(j&&mp)j.textContent=st(oRest(mp)*m);if(cd)cd.textContent=Math.max(0,Math.ceil((g.t0-now)/1000))}
 if(!oRaf)oRaf=requestAnimationFrame(oFrame)}
const oKick=()=>{if(!oRaf)oRaf=requestAnimationFrame(oFrame)};
const oPl=g=>`<div class='pls mt'>${g.pl.map(p=>`<div class='${p.in?'':'out'}${p.i==S.pid?' me':''}'><b>${esc(p.n)}</b>${st(p.s)}<small>${p.in?(p.hf?'пол-мешка на '+mx(p.hf):p.gf?'цель: подарок':p.au?'цель '+mx(p.au):'в машине'):p.x==1?'пойман':p.x==2?'вышел до старта':(p.gt?'подарок ':'выпрыгнул ')+mx(p.m)}</small></div>`).join('')}</div>`;
const oStage=(big,sub)=>`<div class='ost'><canvas id='ocv'></canvas><div class='big' id='om'>${big}</div><div class='osub'>${sub}</div></div>`;
XLB.otryv=(sn,me)=>{const s=me.s||25,gs=OG.filter(o=>o[0]/s>=1.2&&o[0]-s<=W);if(OGL.g&&!gs.some(o=>o[0]==OGL.g))OGL.g=0;
 return lab('Цель','доедешь: выпрыгнешь сам')+seg('ogl',[0,1.5,2,3,5,10],OGL.g?-1:OGL.m,o=>o?'×'+f(o)+`<small>${oCh(o)}</small>`:'нет<small>руками</small>')
  +lab('Или подарок из лавки','доехал: подарок, а не цифра')+`<div class='g3'>${gs.map(o=>`<button class='tag${OGL.g==o[0]?' on':''}' data-a='ogf' data-v='${o[0]}'><b>${f(o[0])} ★</b><span>${o[1]=='p'?'Premium':o[1]=='m'?'с рынка':'каталог'}</span><small>${mx(o[0]/s)} · ${oCh(o[0]/s)}</small></button>`).join('')}</div>`
  +`<div class='mut note'>ⓘ В 3,96% раундов Лис догоняет прямо на старте: это цена отдачи 97%. Потолок раунда виден до посадки: на нём Клык тормозит, и все выходят с добычей.</div>`};
XVW.otryv=(sn,g)=>{oKick();const mp=g.pl.find(p=>p.i==S.pid),brd=hnow()<g.t0;
 let h=oStage('×1,00',brd?`посадка: трогаемся через <b id='ocd'>8</b> с`:`потолок раунда ${mx(g.cap)}: на нём Клык тормозит сам`)+(brd?tbar(g.t0,8):'')+oPl(g)+`<div class='wind'>${esc(g.log)||(brd?'Шайка садится в машину. Лис уже заводит свою.':'Погнали!')}</div>`;
 if(mp&&mp.in)h+=(brd?`<button class='btn dk' data-a='olv'>Выйти из машины<small>до старта ставка возвращается целиком</small></button>`
   :`<div class='g2'><button class='btn' data-a='olv'>Выпрыгнуть · <span id='oj'>${st(oRest(mp))}</span><small>${mp.hf?'едет половина ставки':'ставка × множитель'}</small></button><button class='btn dk' data-a='ohf' ${mp.hf?'disabled':''}>Скинуть половину<small>${mp.hf?'сброшена на '+mx(mp.hf):'половина выходит, половина едет'}</small></button></div>`)
  +lab('Цель',mp.gf?'подарок на '+st(mp.gf)+': выйдешь сам на '+mx(mp.au):mp.au?'выпрыгнешь сам на '+mx(mp.au):'прыгаешь руками')+seg('ogr',[0,1.5,2,3,5,10],mp.gf?-1:mp.au,o=>o?'×'+f(o):'нет');
 else h+=`<div class='c mut mt'>${mp?(mp.x==2?'Ты вышел до старта: ставка вернулась.':'Ты выпрыгнул на '+mx(mp.m)+'. Раунд идёт дальше.'):'Ты зритель: сядешь в следующем раунде.'}</div>`;
 return h};
XVR.otryv=(sn,g)=>{oKick();const p=g.pl.find(q=>q.i==S.pid),net=p?r2(p.pd-p.s):0,
  tail=g.ok?(g.brk?'Клык затормозил на '+mx(g.M)+': потолок раунда.':'Все выпрыгнули. Лис догнал бы машину на '+mx(g.cp)+'.'):'Лис догнал машину на '+mx(g.cp)+'.';
 if(g.void)return resB('lis','lo','Раунд отменён','0 ★','Стол закрыли посреди раунда: ставки вернулись.');
 return oStage(mx(g.ok?g.M:g.cp),g.ok?(g.brk?'Клык затормозил':'все выпрыгнули'):'Лис догнал')
  +(!p?resB('lis','lo','Раунд окончен',mx(g.ok?g.M:g.cp),tail)
   :p.x==2?resB('lis','lo','Ты вышел до старта','0 ★','Ставка вернулась целиком. '+tail)
   :p.x==1?resB('lis',net<0?'bad':'win','Лис догнал на '+mx(g.cp),(net<0?'−':'+')+st(Math.abs(net)),(p.hf?'Половина мешка успела выйти на '+mx(p.hf)+': '+st(p.pd)+'. Вторая осталась в машине.':'Ты был в машине: ставка '+st(p.s)+' сгорела.')+(g.cp<1.005?' Лис догнал на старте: так бывает в 3,96% раундов.':''))
   :`<div class='res win'><div class='pzr'>${c3(p.gt?'gift':'sack',96,'ow')}</div><div class='hd'>${p.gt?'Доехал до подарка':'Ты выпрыгнул на '+mx(p.m)}</div><div class='big'>${p.gt?'Подарок '+st(p.pd):'+'+st(p.pd)}</div><p>${p.gt?'Подарок лежит в вещдоках. ':p.hf?'Половина на '+mx(p.hf)+', половина на '+mx(p.m)+'. ':f(p.s)+' × '+f(p.m,2)+'. '}${tail}</p></div>`)
  +oPl(g)};
XFX.otryv=(pv,sn)=>{const g=sn.g,o=pv&&pv.g,me=g.pl.find(p=>p.i==S.pid);
 if(!o||o.id!=g.id){if(pv){snd('stamp');OJ=[];if(me&&me.in&&!g.over&&(OGL.m||OGL.g))setTimeout(()=>tSend({t:'gl',v:OGL.m,g:OGL.g}),0)}return}
 g.pl.forEach((p,k)=>{const q=o.pl[k];if(!q)return;
  if(q.in&&!p.in&&p.m){OJ.push({t:performance.now(),n:p.n,m:p.m,gf:p.gt});if(p==me)fx(p.gt?'big':'win',$('#ocv'));else snd('flip')}
  if(p.hf&&!q.hf){OJ.push({t:performance.now(),n:p.n,m:p.hf,hf:1});snd('coin')}});
 if(o.q=='b'&&g.q=='r')snd('up');
 if(!g.over||o.over||g.void)return;OEND={id:g.id,t:performance.now()};
 if(!g.ok){if(me&&me.x!=1)snd('flip');else fx('siren')}else if(g.brk)snd('stamp');
 if(g.ok&&me&&me.m&&g.pl.length>1&&!g.pl.some(p=>p.x==1)){const pg=ri(24);if(!S.album.includes(pg)){S.album.push(pg);save()}toast('Чистый отход: марка в альбом. Денег за неё нет.','win')}};
XA.ogl=v=>{OGL={m:+v,g:0};if(A.rd2)A.rd2()};
XA.ogf=v=>{OGL=OGL.g==+v?{m:0,g:0}:{m:0,g:+v};if(A.rd2)A.rd2()};
XA.ogr=v=>tSend({t:'gl',v:+v,g:0});
XA.olv=()=>tSend({t:'lv'});
XA.ohf=()=>tSend({t:'hf'});

/* СЛАБО?: свою кость игрок не видит до вскрытия */
const sbTop=(g,mi,open)=>{const op=1-mi,d=open?g.d:null;return`<div class='sbt'><div><div class='mut'>${esc(g.pl[op].n)}${g.pl[op].b?' · бот':''}</div>${die(d?d[op]:g.sh[mi],78,open?'roll':'')}</div><div class='c'><div class='mut'>на кону по</div><div class='hd t1 gold'>${st((open?g.K:g.lv)*g.s)}</div></div><div><div class='mut'>${g.pl[mi].i==S.pid?'твоя кость':esc(g.pl[mi].n)}</div>${die(d?d[mi]:0,78,open?'roll r2':'')}</div></div>`};
const sbLog=g=>`<div class='card mt'>${g.hist.map(l=>`<div class='logl'>${esc(l)}</div>`).join('')||`<div class='mut'>Кости брошены. Первым ходит ${esc(g.pl[g.f].n)}: так решил жребий.</div>`}</div>`;
XVW.slabo=(sn,g)=>{const mi=Math.max(0,g.pl.findIndex(p=>p.i==S.pid)),part=g.pl[mi].i==S.pid,my=part&&g.tn==mi,b=g.sh[mi],s=g.s,q=g.q,
  bt=(v,c,t,sm)=>`<button class='btn ${c}' data-a='sb' data-v='${v}'>${t}<small>${sm}</small></button>`;
 let h=sbTop(g,mi,0)+`<div class='wind'>${my?'Твой ход':'Ходит '+esc(g.pl[g.tn].n)}${tbar(g.dl,g.pl[g.tn].b?2.8:15)}<span class='mut'>${my?'Не успеешь за 15 секунд: '+(q=='A'?'пас':q=='B'?'вскрытие':'это сдача'):'Соперник видит твою кость и решает'}</span></div>`;
 if(my)h+=q=='A'?`<div class='g2'>${bt('r','','Слабо?','поднять до '+st(2*s))}${bt('p','dk','Пас','слово сопернику')}</div>`
  :q=='B'?`<div class='g2'>${bt('r','','Слабо?','поднять до '+st(2*s))}${bt('c','dk','Вскрыться','на кону по '+st(s))}</div>`
  :q=='C'||q=='E'?`<div class='g3'>${bt('f','dk','Сдаться','теряешь '+st(s))}${bt('a','','Принять','вскрытие на '+st(2*s))}${bt('rr','gh','А тебе?','поднять до '+st(4*s))}</div>`
  :`<div class='g2'>${bt('f','dk','Сдаться','теряешь '+st(2*s))}${bt('a','','Принять','вскрытие на '+st(4*s))}</div>`;
 else if(!part)h+=`<div class='c mut mt'>Ты зритель: сядешь в следующей дуэли.</div>`;
 return h+`<div class='cell mt'><span>До торга твоя кость старше в ${pc((6-b)/6)}, ничья ${pc(1/6)}</span><b>он видит твою</b></div>`+sbLog(g)};
XVR.slabo=(sn,g)=>{const mi=Math.max(0,g.pl.findIndex(p=>p.i==S.pid)),op=1-mi,part=g.pl[mi].i==S.pid,w=g.win<0?0:g.win==mi?1:-1,K=g.K,s=g.s,on=esc(g.pl[op].n);
 if(g.void)return resB('lis','lo','Дуэль отменена','0 ★','Стол закрыли посреди дуэли: ставки вернулись.');
 return sbTop(g,mi,1)+`<div class='res ${w<0?'bad':w>0?'win':'lo'}'><div class='hd'>${g.fold?(w>0?on+' сдаётся':part?'Ты сдался':esc(g.pl[mi].n)+' сдаётся'):w>0?'Твоя кость старше':w<0?'Кость соперника старше':'Кости равны'}</div><div class='big'>${!part?g.d[mi]+' : '+g.d[op]:w>0?'+'+st(.95*K*s):w<0?'−'+st(K*s):'0 ★'}</div><p>${g.fold?'Кости открыты уже после сдачи: ':'Вскрытие: '}${+g.d[mi]} против ${+g.d[op]}. ${w?'На кону было по '+st(K*s)+'. Сервису 5% с чистого выигрыша: '+st(.05*K*s)+'.':'Никто не платит, сервис ничего не берёт.'}</p></div>`+sbLog(g)};
XFX.slabo=(pv,sn)=>{const g=sn.g,o=pv&&pv.g,mi=g.pl.findIndex(p=>p.i==S.pid);
 if(!o||o.id!=g.id){if(pv)snd('stamp');return}
 if(g.hist.length>o.hist.length)snd(g.lv>o.lv?'up':'flip');
 if(g.over&&!o.over&&!g.void){if(mi>=0&&g.win==mi)fx(g.K>2?'big':'win');else snd(mi>=0&&g.win>=0?'lose':'flip')}};
XA.sb=v=>tSend({t:'sb',v});

/* ОБЛАВА: эфир на 300 человек. В демо зал добирают боты, поэтому эфир начинается сразу */
let bE=10;
SCR.oblava=()=>{
 const HID=['Чердак','Подвал','Гараж'],N=300;let ph=0,E=bE,fund=0,al=N,rn=0,sel=-1,cnt=null,hit=-1,dl=0,skip=0,msg='',R=null,bias=[],res='',tm=0,wait=0;
 const share=()=>fund/al,
  top=()=>`<div class='g3 mt'><div class='cell'><span>Живых</span><b>${al}</b></div><div class='cell'><span>Твоя доля</span><b class='gold'>${st(share())}</b></div><div class='cell'><span>К входу</span><b>${mx(share()/E)}</b></div></div><div class='bar'><i style='width:${al/N*100}%'></i></div>`,
  hids=act=>`<div class='g3 mt'>${HID.map((n,i)=>`<button class='hid${i==sel?' on':''}${i==hit?' hit':''}' ${act?`data-a='hd' data-v='${i}'`:'disabled'}><b>${n}</b>${cnt?`<span>${cnt[i]} чел.</span><small>${i==hit?'накрыто':pc(cnt[i]/(cnt[0]+cnt[1]+cnt[2]),0)}</small>`:`<span>${i==sel?'ты здесь':'?'}</span>`}</button>`).join('')}</div>`;
 function draw(){let h=hdr('Облава','Эфир на 300 человек · комиссия 5% со входа');
  if(!ph)h+=say('lis','Где людно, туда и свет.','Три укрытия. Лис накрывает одно: шанс укрытия равен доле людей в нём, все внутри выбывают. Между раундами можно уйти со своей долей фонда. Когда живых не больше ста, выбора нет: жребий убирает треть.')
   +lab('Вход','95% входов идут в фонд')+seg('ent',[5,10,25],E)+`<button class='btn' data-a='start'>Войти в эфир · ${st(E)}</button><p class='mut foot'>В игре эфир идёт раз в день в 21:00 и ждёт 300 человек. В демо зал добирают 299 ботов, старт сразу. Вышел посреди эфира: забираешь долю на этот момент.</p>`;
  else if(ph==1)h+=top()+`<div class='wind'>Раунд ${rn}: выбери укрытие втайне${tbar(dl,10)}<span class='mut'>${sel<0?'Не выберешь за 10 секунд: попадёшь в случайное. Два пропуска подряд: выход с долей.':'Выбор принят. Ждём остальных.'}</span></div>`+hids(sel<0);
  else if(ph==2)h+=top()+`<div class='wind'>${msg}${tbar(dl,7)}<span class='mut'>${al>100?'Дальше снова выбор укрытия.':al>3?'Живых не больше ста: дальше жребий убирает треть.':'Финал: жребий убирает по одному.'}</span></div>`+(cnt?hids(0):'')
   +`<div class='g2'><button class='btn dk' data-a='lv'>Уйти с долей<small>${st(share())} сразу на баланс</small></button><button class='btn' data-a='stay'>Остаться<small>выжившим достанется больше</small></button></div>`;
  else h+=top()+(cnt?hids(0):'')+res+`<button class='btn' data-a='again'>Ещё эфир</button>`;
  view(h+fairEl())}
 function fin(x,ttl,txt){clearTimeout(tm);ph=3;liveSet(null);fairDone();if(x>0){pay(x,'Облава',x/E);fx(x>=5*E?'big':'win')}else fx('siren');
  res=resB('lis',x>0?'win':'bad',ttl,x>0?'+'+st(x):'−'+st(E),txt);draw()}
 function between(){const L=Math.min(al-1,Math.round((al-1)*Math.min(.2,.015+.004*share()/E)*(.5+rnd())));fund-=L*share();al-=L;if(L)msg+=` Ещё ${L} ушли с долей.`;
  if(al<2)return fin(fund,'Последний в укрытии','Все остальные выбыли или ушли с долей. Остаток фонда твой.');
  ph=2;liveSet('Облава',share());dl=Date.now()+7000;tm=later(next,7000);draw()}
 function next(){clearTimeout(tm);rn++;cnt=null;hit=-1;sel=-1;wait=0;
  if(al>100){ph=1;dl=Date.now()+10000;tm=later(resolve,10000);return draw()}
  const k=al<=3?1:Math.round(al/3),out=R.next()<k/al;al-=k;msg=`Жребий убрал ${k} из ${al+k}.`;snd('flip');
  if(out)return fin(0,'Жребий выбрал тебя','Когда живых не больше ста, укрытий нет: выбывает случайная треть. Можно было уйти с долей до жребия.');
  between()}
 function resolve(){clearTimeout(tm);if(ph!=1)return;if(sel<0){if(++skip>1)return fin(share(),'Автовыход с долей','Два пропуска подряд: эфир сам вывел тебя с твоей долей фонда.');sel=ri(3)}else skip=0;
  const p=bias.map(b=>b*(.75+.5*rnd())),ps=p[0]+p[1]+p[2],c0=Math.round((al-1)*p[0]/ps),c1=Math.round((al-1)*p[1]/ps);cnt=[c0,c1,al-1-c0-c1];cnt[sel]++;
  const u=R.next()*al;hit=u<cnt[0]?0:u<cnt[0]+cnt[1]?1:2;const was=al;al-=cnt[hit];msg=`Лис накрыл «${HID[hit]}»: выбыло ${cnt[hit]} из ${was}.`;
  if(hit==sel)return fin(0,'Лис накрыл «'+HID[hit]+'»','Там сидело '+cnt[hit]+' из '+was+': '+pc(cnt[hit]/was,0)+' зала. Шанс укрытия равен доле людей в нём.');
  snd('up');between()}
 A.ent=v=>{bE=E=+v;draw()};
 A.start=()=>{if(!charge(E))return;R=newRound();fund=N*E*.95;al=N;rn=0;skip=0;bias=[.42,.33,.25].sort(()=>rnd()-.5);liveSet('Облава',share());snd('stamp');next()};
 A.hd=v=>{if(ph!=1||sel>=0)return;sel=+v;clearTimeout(tm);tm=later(resolve,900);draw()};
 A.lv=()=>{if(ph==2)fin(share(),'Ты ушёл с долей','Фонд делится на число живых. Те, кто остался, играют дальше без тебя.')};
 A.stay=()=>{if(ph==2)next()};
 A.again=()=>go('oblava');
 A.exit=()=>{if(ph==1||ph==2){const x=share();liveSet(null);pay(x,'Облава',x/E);toast(`Ты вышел из эфира с долей: +${st(x)}`,'win')}};
 draw();
};

/* ЭКЗАМЕН: бесплатное обучение у Кепки. Денег нет ни на входе, ни на выходе */
SCR.exam=()=>{
 const T=[['Твоя кость не младше кости соперника','Слабо?',7/12],['Пройти комнату с жадностью ×2','Вылазка',.5],['Найти нычку за четыре обыска из девяти','Нычка',4/9],['Мешок дожил до ×3','Тихий час',1/3],['Потолок Жука не ниже ×3, лот «Товар»','Торг',.198]];
 let rs=[],busy=0,end='';
 function draw(){view(hdr('Экзамен','Бесплатное обучение у Кепки')+say('kepka','Пять испытаний подряд. До первой осечки.','По одному из игр шайки, шанс каждого написан заранее. Тройка и выше: страница в альбом. Денег тут нет ни на входе, ни на выходе.',end?(rs.filter(x=>x).length>2?'win':'bad'):'')
  +`<div class='card mt'>${T.map((t,k)=>`<div class='exr${rs[k]==null?'':rs[k]?' ok':' no'}${k==rs.length&&busy?' cur':''}'><i>${k+1}</i><div class='grow'>${t[0]}<small>${t[1]} · шанс ${pc(t[2])}</small></div><span class='chip${rs[k]?' or':''}'>${rs[k]==null?'ждёт':rs[k]?'сдал':'осечка'}</span></div>`).join('')}</div>`
  +end+`<button class='btn' data-a='run' ${busy?'disabled':''}>${busy?'Идёт экзамен…':rs.length?'Пересдать':'Сдавать'}<small>бесплатно · в игре раз в день, в демо без лимита</small></button>`+fairEl())}
 function step(R){const k=rs.length,ok=R.next()<T[k][2];rs.push(ok);snd(ok?'up':'lose');
  if(ok&&k<4){draw();return later(()=>step(R),850)}
  const n=rs.filter(x=>x).length;busy=0;fairDone();
  if(n>2){const pg=ri(24);if(!S.album.includes(pg))S.album.push(pg);save();fx(n>4?'big':'win')}
  end=resB('kepka',n>2?'win':'lo',n>4?'Пятёрка':n>3?'Четвёрка':n>2?'Тройка':'Не сдал',n>2?'страница в альбом':n+' из 5',n>2?'Страница альбома уже в шайке. Шанс сдать на тройку и выше: 12,9%.':'Нужно три испытания подряд. Шанс тройки и выше: 12,9%, поэтому в игре экзамен бесплатный.');draw()}
 A.run=()=>{if(busy)return;rs=[];end='';busy=1;const R=newRound();draw();later(()=>step(R),700)};
 draw();
};

/* АПГРЕЙД: отдельной стрелки нет, её место занял торг подарком у Жука и связка папок у Лиса */
SCR.upg=()=>{const its=S.inv.filter(x=>!x.st&&!x.shop);
 view(hdr('Апгрейд','Множитель называешь сам')+say('zhuk','Хочешь больше? Назови цену.','У конкурентов апгрейд крутит стрелку. Здесь ты сам называешь множитель, а шанс написан на каждом ценнике до нажатия.')
  +lab('Апгрейд подарка','подарок идёт ставкой в «Торг»')+(its.length?`<div class='g2'>${its.map(x=>`<button class='card iv' data-a='up' data-v='${x.id}'><div class='row sp'>${ki(x.k)}<span class='pr'>${st(x.v)}</span></div><b>${kn(x.k,x.v)}</b><div class='mut'>${x.fr}</div><span class='chip or'>поднять у Жука</span></button>`).join('')}</div>`
   :`<div class='card c mut'>Подарков из папок пока нет. Открой папку Лиса: приз можно будет поднять здесь.<button class='btn' data-a='go' data-v='uliki'>К папкам</button></div>`)
  +lab('Лестница Жука','шанс на первой попытке')+`<div class='g4'>${[[5,'4,35%'],[10,'1,5%'],[25,'0,56%'],[50,'0,26%']].map(a=>`<div class='tag'><b>×${a[0]}</b><small>${a[1]}</small></div>`).join('')}</div>`
  +`<div class='mut note'>Отказал на «мечте»: вторая попытка от ×1,2 до ×3 с пересчитанным шансом. Два отказа: Жук выкупает лот по цене выкупа. Возврат от 92% до 96% на любой линии.</div>`
  +`<button class='btn dk' data-a='go' data-v='torg'>Апгрейд звёздами<small>тот же торг, ставка с баланса</small></button>`
  +lab('Апгрейд кейса','«Связка» из трёх папок')+`<div class='card row'><div class='grow mut'>Три одинаковые папки одной покупкой. Все три приза дешевле папки: с шансом 20% Лис открывает доследование, и призы в нём дороже самой папки. Возврат те же 96%.</div><button class='chip on' data-a='go' data-v='uliki'>к папкам</button></div>`
  +`<p class='mut foot'>Купленные в лавке подарки в торг не идут: только призы.</p>`);
 A.up=v=>{const x=S.inv.find(i=>i.id==v&&!i.st);if(x)go('torg',{item:x})};
};
