'use strict';
/* СКАМЕЙКА: игры придуманы и посчитаны, но в первый релиз не идут. Движки те же, что у столов: боты на устройстве или живые люди по ссылке */

/* ОТРЫВ: множитель растёт сам, Лис догоняет в точке 0,97/(1−u). Выплата: ставка × множитель. Шанс доехать до ×X равен 0,97/X */
const OG=[[50,'k'],[100,'k'],[300,'m'],[600,'m'],[1000,'p']];
const oMul=(g,now)=>now<g.t0?1:Math.min(1000,Math.floor(Math.exp((now-g.t0)*11e-5)*100)/100);
const oRest=p=>p.hf?p.s/2:p.s;
/* потолок раунда: все, кто в машине, вместе не увозят больше W сверх ставок. На нём Клык тормозит */
function oCap(g){let s=0,pd=0,inn=0;g.pl.forEach(p=>{s+=p.s;pd+=p.pd;if(p.in)inn+=oRest(p)});return inn?Math.min(1000,Math.floor((W+s-pd)/inn*100)/100):1000}
function oEnd(g,ok,m){g.ph=2;g.over=1;g.ok=ok;g.M=m;g.cp=g.sec.cp;g.seed=g.sec.seed}
function oOut(g,k,m,c,auto){const p=g.pl[k],x=r2(oRest(p)*m),gf=auto&&p.gf&&!p.hf?OG.find(o=>o[0]==p.gf):null;p.in=0;p.m=m;p.pd=r2(p.pd+x);p.gt=gf?1:0;
 if(!p.b)c.owe(p.i,x,gf?{gf:gf[1],g:'Отрыв',m}:{g:'Отрыв',m});g.log=p.n+(gf?' доехал до подарка на ':' выпрыгнул на ')+mx(m);g.cap=oCap(g)}
function oHalf(g,k,m,c){const p=g.pl[k],x=r2(p.s/2*m);p.hf=m;p.gf=0;p.pd=r2(p.pd+x);if(!p.b)c.owe(p.i,x,{g:'Отрыв',m});g.log=p.n+' скинул половину мешка на '+mx(m);g.cap=oCap(g)}
function oQuit(g,k,c){const p=g.pl[k];p.in=0;p.x=2;p.pd=p.s;if(!p.b)c.owe(p.i,p.s,{rf:1});g.log=p.n+' вышел до старта';g.cap=oCap(g);if(!g.pl.some(q=>q.in&&!q.b))g.t0=Math.min(g.t0,c.now)}
ENG.otryv={name:'Отрыв',min:1,max:6,bots:4,own:1,noau:1,stakes:[10,25,50,100],
 start(P,o,c){const g=eBase(P,{t0:c.now+8000,q:'b',M:1,ok:0,brk:0});
  g.pl.forEach((p,k)=>{p.s=[10,25,50,100].includes(P[k].s)?P[k].s:25;p.in=1;p.m=0;p.hf=0;p.pd=0;p.au=0;p.gf=0;p.gt=0;p.x=0;if(!p.b)c.owe(p.i,-p.s)});
  g.sec.cp=Math.max(1,Math.min(1000,Math.floor(97/(1-eRnd(g)))/100));
  g.sec.tg=g.pl.map(p=>p.b?pick([1.2,1.35,1.5,1.5,1.8,2,2,2.5,3,4,6,10,25]):0);
  g.sec.hb=g.pl.map((p,k)=>p.b&&g.sec.tg[k]>=2.5&&rnd()<.4?r2(1.2+rnd()*.5):0);
  g.cap=oCap(g);return g},
 act(g,pid,a,c){const k=ePl(g,pid),p=g.pl[k];if(!p||g.ph!=1||!p.in)return;const m=oMul(g,c.now),run=c.now>=g.t0;
  if(a.t=='gl'){const v=+a.v,gf=OG.find(o=>o[0]==+a.g);
   if(gf&&!p.hf&&gf[0]/p.s>=1.2&&gf[0]-p.s<=W){p.gf=gf[0];p.au=gf[0]/p.s}else{p.gf=0;p.au=v>=1.01&&v<=1000?Math.floor(v*100)/100:0}
   if(p.au&&p.au<=m){p.au=0;p.gf=0}}
  else if(!run){if(a.t=='lv')oQuit(g,k,c)}
  else if(m<g.sec.cp&&m<g.cap){if(a.t=='lv')oOut(g,k,m,c,0);else if(a.t=='hf'&&!p.hf)oHalf(g,k,m,c)}},
 tick(g,c){if(g.ph!=1||c.now<g.t0)return 0;let ch=0;if(g.q=='b'){g.q='r';ch=1}
  if(!g.pl.some(p=>p.in)){oEnd(g,1,1);return 1}
  /* когда людей в машине не осталось, боты доезжают мгновенно */
  const mn=g.pl.some(p=>p.in&&!p.b)?oMul(g,c.now):1e9;
  for(;;){let ev=-1,em=1e9,hf=0;
   g.pl.forEach((p,k)=>{if(!p.in)return;const t=p.b?g.sec.tg[k]:p.au,h=p.b&&!p.hf?g.sec.hb[k]:0;if(h&&h<em){em=h;ev=k;hf=1}if(t&&t<em){em=t;ev=k;hf=0}});
   const end=Math.min(g.sec.cp,g.cap);
   if(ev>=0&&em<=end&&em<=mn){if(hf)oHalf(g,ev,em,c);else oOut(g,ev,em,c,1);ch=1;if(!g.pl.some(p=>p.in)){oEnd(g,1,em);return 1}continue}
   if(mn>=end){if(g.cap<=g.sec.cp){const m=g.cap;g.brk=1;g.pl.forEach((p,k)=>{if(p.in)oOut(g,k,m,c,0)});g.log='Клык тормозит: потолок раунда '+mx(m);oEnd(g,1,m)}
    else{g.pl.forEach(p=>{if(p.in){p.in=0;p.x=1}});oEnd(g,0,g.sec.cp)}return 1}
   break}
  return ch},
 gone(g,pid,c){const k=ePl(g,pid),p=g.pl[k];if(!p||!p.in||g.ph!=1)return;if(c.now<g.t0)return oQuit(g,k,c);const m=oMul(g,c.now);if(m<g.sec.cp&&m<g.cap)oOut(g,k,m,c,0)},
 has(g,pid){const p=g.pl[ePl(g,pid)];return!!(p&&p.in)}};

/* СЛАБО?: видишь кость соперника, свою нет. Ставка S, «Слабо?» поднимает до 2S, ответное удвоение до 4S. Сервису 5% с чистого выигрыша.
   Бот играет по равновесию (посчитано перебором с сожалениями): по индексу «какую кость вижу». A, B: шанс сказать «Слабо?»; C, E: [сдаться, принять], остальное удвоить; D, F: шанс принять */
const SB={A:[.87,.44,0,0,0,.45],B:[1,1,.35,0,0,.81],C:[[0,0],[0,1],[0,1],[.66,.34],[.46,.54],[.92,0]],D:[1,.55,0,.89,0,0],E:[[0,0],[0,1],[.2,.8],[.47,.53],[.61,.39],[.82,0]],F:[1,0,0,0,0,0]};
const SOK={A:['r','p'],B:['r','c'],C:['f','a','rr'],E:['f','a','rr'],D:['f','a'],F:['f','a']};
function sEnd(g,w,K,fold,c){g.ph=2;g.over=1;g.win=w;g.K=K;g.fold=fold;g.d=g.sec.d;g.seed=g.sec.seed;
 g.pl.forEach((p,k)=>{if(p.b)return;if(w<0)c.owe(p.i,g.s,{rf:1});else if(k==w)c.owe(p.i,r2(g.s+.95*K*g.s),{g:'Слабо?',m:1+.95*K});else if(K>1)c.owe(p.i,-r2((K-1)*g.s))})}
function sShow(g,K,c){const d=g.sec.d;sEnd(g,d[0]>d[1]?0:d[1]>d[0]?1:-1,K,0,c)}
function sMove(g,v,c){const t=g.tn,o=1-t,q=g.q,n=g.pl[t].n,nx=nq=>{g.q=nq;g.tn=o;g.dl=c.now+(g.pl[o].b?1300+ri(1500):15000)};
 if(q=='A'||q=='B'){if(v=='r'){g.lv=2;g.hist.push(n+': «Слабо?» На кону по '+st(2*g.s));nx(q=='A'?'E':'C')}else if(q=='A'){g.hist.push(n+': пас');nx('B')}else{g.hist.push(n+': вскрываемся');sShow(g,1,c)}}
 else if(q=='C'||q=='E'){if(v=='rr'){g.lv=4;g.hist.push(n+': «А тебе слабо?» На кону по '+st(4*g.s));nx(q=='C'?'D':'F')}else if(v=='a'){g.hist.push(n+': принимаю');sShow(g,2,c)}else{g.hist.push(n+': сдаюсь');sEnd(g,o,1,1,c)}}
 else if(v=='a'){g.hist.push(n+': принимаю');sShow(g,4,c)}else{g.hist.push(n+': сдаюсь');sEnd(g,o,2,1,c)}}
function sBot(g){const s=g.sh[g.tn]-1,q=g.q,u=rnd(),T=SB[q][s];if(q=='A')return u<T?'r':'p';if(q=='B')return u<T?'r':'c';if(q=='D'||q=='F')return u<T?'a':'f';return u<T[0]?'f':u<T[0]+T[1]?'a':'rr'}
ENG.slabo={name:'Слабо?',min:2,max:2,bots:1,stakes:[5,10,25,50],need:sn=>4*(+sn.opt.s||0),
 start(P,o,c){const g=eBase(P,{s:o.s,lv:1,q:'A',hist:[]}),a=1+Math.floor(eRnd(g)*6),b=1+Math.floor(eRnd(g)*6);g.sec.d=[a,b];g.sh=[b,a];g.f=g.tn=eRnd(g)<.5?0:1;
  g.pl.forEach(p=>{if(!p.b)c.owe(p.i,-o.s)});g.dl=c.now+(g.pl[g.tn].b?1600+ri(1200):15000);return g},
 act(g,pid,a,c){if(g.ph!=1||ePl(g,pid)!=g.tn||a.t!='sb'||!SOK[g.q].includes(a.v))return;sMove(g,a.v,c)},
 tick(g,c){if(g.ph!=1)return 0;const p=g.pl[g.tn];if(c.now<g.dl&&!p.off)return 0;sMove(g,p.b?sBot(g):g.q=='A'?'p':g.q=='B'?'c':'f',c);return 1},
 gone(g,pid){const p=g.pl[ePl(g,pid)];if(p)p.off=1},
 has(g,pid){return g.ph==1&&ePl(g,pid)>=0}};
