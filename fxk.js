'use strict';
/* ЭФФЕКТЫ: всё кодом. Звук синтезируется, частицы и 3D рисуются на канвасе */
const RED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const kick=(el,c)=>{if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c)};

/* звук: маленький синтезатор, без файлов */
let AC=null;
const SN={tap:[['square',700,420,.05,.04]],tick:[['square',1500,1100,.025,.035]],flip:[['triangle',380,820,.09,.11]],up:[['sine',520,1040,.16,.13]],
 coin:[['triangle',1250,1250,.07,.1],['triangle',1880,1880,.16,.1,.07]],
 win:[['triangle',523,523,.12,.14],['triangle',659,659,.12,.14,.1],['triangle',784,784,.12,.14,.2],['triangle',1047,1047,.34,.16,.3]],
 lose:[['sawtooth',240,70,.5,.1]],stamp:[['square',110,40,.16,.2],['sawtooth',70,35,.2,.16,.02]],
 siren:[['sawtooth',520,900,.28,.11],['sawtooth',900,520,.28,.11,.28],['sawtooth',520,900,.28,.11,.56],['sawtooth',900,520,.3,.11,.84]]};
function snd(n){if(S.mute||!SN[n])return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=='suspended')AC.resume();const t=AC.currentTime+.01;
 SN[n].forEach(([ty,a,b,d,v,dl])=>{const o=AC.createOscillator(),g=AC.createGain(),s=t+(dl||0);o.type=ty;o.frequency.setValueAtTime(a,s);if(b!=a)o.frequency.exponentialRampToValueAtTime(b,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+d+.03)})}catch(e){}}

/* частицы: звёзды разлетаются и летят в баланс */
let PC=null,PX=null,PT=[],praf=0,LX=200,LY=300;
function pInit(){PC=document.createElement('canvas');PC.id='pc';document.body.append(PC);PX=PC.getContext('2d');const rs=()=>{PC.width=innerWidth*2;PC.height=innerHeight*2};rs();addEventListener('resize',rs);
 addEventListener('pointerdown',e=>{LX=e.clientX;LY=e.clientY},true)}
function pStar(x,y,r,rot,col,al){PX.save();PX.translate(x*2,y*2);PX.rotate(rot);PX.globalAlpha=al;PX.fillStyle=col;PX.beginPath();for(let i=0;i<10;i++){const q=i*Math.PI/5,d=(i%2?r*.45:r)*2;PX.lineTo(Math.sin(q)*d,-Math.cos(q)*d)}PX.fill();PX.restore()}
function pLoop(){praf=0;PX.clearRect(0,0,PC.width,PC.height);const now=performance.now();
 PT=PT.filter(p=>{const k=(now-p.t0)/p.life;if(k<0)return true;if(k>=1){if(p.end)p.end();return false}
  if(p.fly){const u=1-k,e=k*k*(3-2*k),v=1-e;pStar(v*v*p.x+2*v*e*p.cx+e*e*p.tx,v*v*p.y+2*v*e*p.cy+e*e*p.ty,p.r*(.6+u*.6),k*7,p.c,1)}
  else{const t=(now-p.t0)/1000;pStar(p.x+p.vx*t,p.y+p.vy*t+430*t*t,p.r,p.w*t,p.c,1-k*k)}
  return true});
 if(PT.length)praf=requestAnimationFrame(pLoop)}
const pGo=()=>{if(!praf&&PX)praf=requestAnimationFrame(pLoop)};
function burst(x,y,n,col){if(RED||!PX)return;const t0=performance.now();for(let i=0;i<n;i++){const a=rnd()*6.283,v=110+rnd()*290;PT.push({t0,life:650+rnd()*600,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-150,r:3.5+rnd()*6,w:rnd()*9-4.5,c:col||pick(['#f0c24b','#f6821f','#f0e4ca','#f0c24b'])})}pGo()}
function flyTo(x,y,n){const e=$('#bal');if(RED||!PX||!e)return;const b=e.getBoundingClientRect(),tx=b.left+b.width/2,ty=b.top+b.height/2,t0=performance.now();
 for(let i=0;i<n;i++)PT.push({fly:1,t0:t0+i*50,life:560+rnd()*240,x,y,tx,ty,cx:x+(rnd()-.5)*240,cy:Math.min(y,ty)+40-rnd()*160,r:7,c:'#f0c24b',end:i%3?null:()=>snd('coin')});pGo()}
function gain(x){flyTo(LX,LY,Math.min(14,3+Math.round(Math.log2(1+x))))}
function fx(c,el){if(!c||(c=='win'||c=='big')&&ldw())return;const e=$('#fx');if(!S.mute&&navigator.vibrate)try{navigator.vibrate(c=='siren'?[70,50,70]:c=='big'?[25,35,25,35,90]:18)}catch(x){}e.className='';void e.offsetWidth;e.className=c=='big'?'win':c;snd(c=='big'?'win':c);
 if(c=='siren'){kick($('#wrap'),'shk');return}
 const b=el&&el.getBoundingClientRect?el.getBoundingClientRect():null;burst(b?b.left+b.width/2:innerWidth/2,b?b.top+b.height/2:innerHeight*.38,c=='big'?54:26)}

/* 3D: плоские грани, тень точками, обводка тушью. Модели лежат в m3d.js */
const M3C=['#12100e','#f0e4ca','#f0c24b','#f6821f','#8a7a60','#3b362e'],M3R=M3C.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
const M3L=[-.46,.66,.6];let HT=null;
function m3draw(x,w,h,o){
 const cy=Math.cos(o.ry||0),sy=Math.sin(o.ry||0),cx=Math.cos(o.rx||0),sx=Math.sin(o.rx||0),sc=(o.s||1)*w*.3,qx=o.qx||1,qy=o.qy||1,my=h*(o.cy||.52),F=[];
 x.clearRect(0,0,w,h);
 if(!HT){const c=document.createElement('canvas');c.width=c.height=8;const g=c.getContext('2d');g.fillStyle=M3C[0];g.beginPath();g.arc(4,4,2.1,0,7);g.fill();HT=x.createPattern(c,'repeat')}
 x.fillStyle='rgba(0,0,0,.34)';x.beginPath();x.ellipse(w/2,h*.9,w*.27*(o.s||1)*qx,h*.04,0,0,7);x.fill();
 o.parts.forEach(pt=>{const m=M3[pt.m],cz=Math.cos(pt.rz||0),sz=Math.sin(pt.rz||0),
  P=m.v.map(v=>{const a=(v[0]*cz-v[1]*sz)*qx,b=(v[0]*sz+v[1]*cz)*qy,c=v[2]*qx,X=a*cy+c*sy,Z=c*cy-a*sy,Y=b*cx-Z*sx,Z2=b*sx+Z*cx,k=5/(5-Z2);return[w/2+X*sc*k,my-Y*sc*k,X,Y,Z2]});
  m.f.forEach(f=>{let ar=0,nx=0,ny=0,nz=0;const n=f.length-1;
   for(let i=1;i<=n;i++){const a=P[f[i]],b=P[f[i%n+1]];ar+=a[0]*b[1]-b[0]*a[1];nx+=(a[3]-b[3])*(a[4]+b[4]);ny+=(a[4]-b[4])*(a[2]+b[2]);nz+=(a[2]-b[2])*(a[3]+b[3])}
   if(ar>=0)return;const l=Math.hypot(nx,ny,nz)||1;F.push([f,P,(nx*M3L[0]+ny*M3L[1]+nz*M3L[2])/l])})});
 const path=(f,P)=>{x.beginPath();for(let i=1;i<f.length;i++){const p=P[f[i]];i>1?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}x.closePath()};
 x.lineJoin='round';x.strokeStyle=M3C[0];x.lineWidth=w*.034;F.forEach(a=>{path(a[0],a[1]);x.stroke()});
 F.forEach(a=>{const d=a[2],k=d>.3?1:d>-.12?.8:.58,c=M3R[a[0][0]],col='rgb('+c.map(v=>Math.round(v*k)).join(',')+')';path(a[0],a[1]);x.fillStyle=col;x.fill();x.strokeStyle=col;x.lineWidth=1.2;x.stroke();
  if(k<.6&&a[0][0]){x.fillStyle=HT;x.globalAlpha=.42;x.fill();x.globalAlpha=1}});
}
const M3K={
 sack:(t,p)=>({parts:[{m:'sack'}],ry:Math.sin(t*1.3)*.4,rx:.34,s:1.02*(p.s||1),qx:1+(p.p||0)*.3,qy:1+(p.p||0)*.1+Math.sin(t*2.6)*.02,cy:.55}),
 ingot:t=>({parts:[{m:'ingot'}],ry:t*.9,rx:.52,s:.98,cy:.56}),
 coin:t=>({parts:[{m:'coin'}],ry:t*2.4,rx:.08,s:.92,cy:.5}),
 gift:(t,p)=>({parts:[{m:'gift'}],ry:t*.8,rx:.4,s:1.22*(p.s||1),cy:.5}),
 vault:(t,p)=>({parts:[{m:'door'},{m:'wheel',rz:p.a}],ry:Math.sin(t*.7)*.22+p.open,rx:.1,s:.96,cy:.5})};
let M3Q=[],m3raf=0;const M3P={};
const m3p=q=>M3P[q]||(M3P[q]={a:0,ta:0,open:0,to:0,p:0,s:1});
const m3set=(q,o)=>Object.assign(m3p(q),o);
function m3loop(ts){m3raf=0;M3Q=M3Q.filter(c=>c.isConnected);const t=RED?0:ts/1000;
 M3Q.forEach(c=>{const p=m3p(c.dataset.q);p.a+=(p.ta-p.a)*.1;p.open+=(p.to-p.open)*.07;const k=M3K[c.dataset.m3];if(k)m3draw(c.getContext('2d'),c.width,c.height,k(t,p))});
 if(M3Q.length&&!RED)m3raf=requestAnimationFrame(m3loop)}
function m3scan(){document.querySelectorAll('canvas.m3').forEach(c=>{if(!c._m){c._m=1;M3Q.push(c)}});if(M3Q.length&&!m3raf)m3raf=requestAnimationFrame(m3loop)}
