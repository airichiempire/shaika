'use strict';
/* ДВИЖКИ СТОЛОВ. Состояние раунда g: простые данные, секреты лежат в g.sec и наружу не уходят.
   Одним и тем же движком играют боты на этом устройстве и живые люди по ссылке. c.now: время хозяина, c.owe: запись в расчётную книгу */
const ENG={};
const eRnd=g=>{const r=rngOf(g.sec.seed);let x=0;for(let i=0;i<=g.sec.n;i++)x=r();g.sec.n++;return x};
const ePl=(g,pid)=>g.pl.findIndex(p=>p.i==pid);
const eBase=(P,x)=>Object.assign({ph:1,over:0,log:'',pl:P.map(p=>({i:p.i,n:p.n,b:p.b?1:0})),sec:{seed:newSeed(),n:0}},x);

/* НЕ БУДИ ВЕПРЯ: общий множитель, слиток ×1,25 (80%), мешок ×2 (50%), уйти можно всегда за ставку × множитель × 0,96 */
const vFast=g=>!g.pl.some(p=>p.in&&!p.b);
function vLeave(g,k,c){const p=g.pl[k];if(!p||!p.in||g.ph!=1)return;p.in=0;p.m=g.M;if(!p.b)c.owe(p.i,r2(p.s*g.M*.96),{g:'Не буди Вепря',m:g.M*.96});g.log=p.n+' уходит на '+mx(g.M);
 if(g.act&&g.act.p==k&&!g.act.w){g.act=null;g.q='g';g.dl=c.now+300}}
function vOver(g,ok,c){g.pl.forEach(p=>{if(!p.in)return;p.in=0;p.m=ok?g.M:0;p.x=ok?0:1;if(ok&&!p.b)c.owe(p.i,r2(p.s*g.M*.96),{g:'Не буди Вепря',m:g.M*.96})});g.ph=2;g.over=1;g.ok=ok;g.act=null;g.Ms=g.sec.Ms;g.seed=g.sec.seed}
function vNext(g,c){const al=g.pl.filter(p=>p.in).length;if(!al||g.ps>=al)return vOver(g,1,c);do{g.ti=(g.ti+1)%g.pl.length}while(!g.pl[g.ti].in);
 g.act={p:g.ti,k:0,w:0};g.q='t';g.dl=c.now+(g.pl[g.ti].b?(vFast(g)?300:900):5000)}
function vMove(g,k,c){const a=g.act,p=g.pl[a.p];a.k=k;
 if(!k){g.ps++;g.log=p.n+': пас';g.act=null;g.q='g';g.dl=c.now+(vFast(g)?250:600);return}
 g.ps=0;a.w=1;g.q='w';g.dl=c.now+(vFast(g)?500:2000);
 if(k==2)g.pl.forEach((b,j)=>{if(b.b&&b.in&&j!=a.p&&rnd()<.18)g.sec.ch.push([j,c.now+300+ri(1200)])})}
function vHit(g,c){const a=g.act,p=g.pl[a.p],nm=Math.min(g.M*(a.k==1?1.25:2),g.cap);
 if(!p.in){g.act=null;g.q='g';g.dl=c.now+200;return}
 if(nm>g.sec.Ms){g.woke=p.n;return vOver(g,0,c)}
 g.M=nm;g.log=p.n+' берёт '+(a.k==1?'слиток':'мешок')+': общий множитель '+mx(nm);g.act=null;
 g.pl.forEach((b,j)=>{if(b.in&&(b.b?nm>=g.sec.tg[j]:b.au&&nm>=b.au))vLeave(g,j,c)});
 if(nm>=g.cap)return vOver(g,1,c);g.q='g';g.dl=c.now+(vFast(g)?250:700)}
ENG.vepr={name:'Не буди Вепря',fc:'vepr',min:1,max:6,bots:3,own:1,stakes:[10,25,50],
 start(P,o,c){const g=eBase(P,{M:1,ti:ri(P.length),ps:0,act:null,q:'g',dl:c.now+900,woke:''});let tot=0;
  g.pl.forEach((p,k)=>{p.s=[10,25,50].includes(P[k].s)?P[k].s:25;p.in=1;p.m=0;p.au=P[k].au||0;tot+=p.s;if(!p.b)c.owe(p.i,-p.s)});
  g.sec.tg=g.pl.map(p=>p.b?pick([1.5,2,2.5,4,6,25]):0);g.sec.ch=[];g.sec.Ms=1/(1-eRnd(g));g.cap=Math.min(100,r2((W/tot+1)/.96));return g},
 act(g,pid,a,c){const k=ePl(g,pid);if(k<0||g.ph!=1)return;const p=g.pl[k];
  if(a.t=='lv')vLeave(g,k,c);
  else if(a.t=='au')p.au=[0,1.5,2,3,5].includes(+a.v)?+a.v:0;
  else if(a.t=='mv'&&g.act&&g.act.p==k&&!g.act.w&&p.in&&[0,1,2].includes(+a.k))vMove(g,+a.k,c)},
 tick(g,c){if(g.ph!=1)return 0;let ch=0;
  g.sec.ch=g.sec.ch.filter(x=>{if(x[1]>c.now)return true;if(g.q=='w'){vLeave(g,x[0],c);ch=1}return false});
  if(c.now<g.dl)return ch;
  if(g.q=='t'){const k=g.act.p;vMove(g,g.pl[k].b?(g.sec.tg[k]>20?2:rnd()<.12?0:rnd()<.55?1:2):0,c)}
  else if(g.q=='w')vHit(g,c);else vNext(g,c);return 1},
 gone(g,pid,c){vLeave(g,ePl(g,pid),c)},
 has(g,pid){const p=g.pl[ePl(g,pid)];return!!(p&&p.in)}};

/* ВЗЛОМ: код из 4 разных цифр от 1 до 7, голосует большинство, при равенстве решает дежурный взломщик */
function zBots(g,lead){const rem=remOf(g.hist),best=bestMove(rem),ok=lead&&rem.some(x=>''+x==''+lead);g.pl.forEach(p=>{if(p.b&&!g.vt[p.i])g.vt[p.i]=rnd()<.78?(ok?lead:best):pick(rem)})}
function zChk(g,c){if(!g.lock&&g.pl.every(p=>g.vt[p.i]||p.off)){g.lock=1;g.dl=c.now+1100}}
function zFin(g,w,c){g.ph=2;g.over=1;g.win=w;g.code=g.sec.code;g.seed=g.sec.seed;if(w)g.pl.forEach(p=>{if(!p.b)c.owe(p.i,r2(g.s*VM[g.k]),{g:'Взлом',m:VM[g.k]})})}
function zRes(g,c){const cnt={};let top='',tv=0;
 g.pl.forEach(p=>{const v=g.vt[p.i];if(v){const k=v.join('');cnt[k]=(cnt[k]||0)+1;if(cnt[k]>tv){tv=cnt[k];top=k}}});
 const dv=g.vt[g.pl[g.duty].i];if(dv&&cnt[dv.join('')]==tv)top=dv.join('');
 const code=top?top.split('').map(Number):bestMove(remOf(g.hist)),v=fbk(g.sec.code,code),e=Math.floor(v/5);
 g.hist.push({g:code,e,n:v%5,by:tv});g.vt={};g.lock=0;g.sec.bt=0;g.sec.ld=null;
 if(e==4)return zFin(g,1,c);g.k++;if(g.k==4)return zFin(g,0,c);g.dl=c.now+30000}
ENG.vzlom={name:'Взлом',fc:'sova',min:1,max:5,bots:3,stakes:[3,5,10,12],
 start(P,o,c){const g=eBase(P,{k:0,hist:[],vt:{},s:o.s,lock:0,dl:c.now+30000,duty:ri(P.length)});g.pl.forEach(p=>{if(!p.b)c.owe(p.i,-o.s)});g.sec.code=CODES[Math.floor(eRnd(g)*840)];g.sec.bt=0;g.sec.ld=null;return g},
 act(g,pid,a,c){const k=ePl(g,pid),v=a.c;if(k<0||g.ph!=1||a.t!='v'||g.lock)return;
  if(!Array.isArray(v)||v.length!=4||v.some(d=>!(d>=1&&d<=7&&d==Math.floor(d)))||new Set(v).size!=4)return;
  g.vt[pid]=v.map(Number);if(!g.sec.bt){g.sec.bt=c.now+500+ri(700);g.sec.ld=g.vt[pid]}zChk(g,c)},
 tick(g,c){if(g.ph!=1)return 0;let ch=0;
  if(!g.pl.some(p=>!p.b&&!p.off)){while(g.ph==1){g.vt={};zRes(g,c)}return 1}
  if(!g.lock&&g.pl.some(p=>p.b&&!g.vt[p.i])&&(g.sec.bt&&c.now>=g.sec.bt||c.now>=g.dl-2500)){zBots(g,g.sec.ld);zChk(g,c);ch=1}
  if(c.now>=g.dl){zRes(g,c);return 1}return ch},
 gone(g,pid,c){const p=g.pl[ePl(g,pid)];if(p){p.off=1;zChk(g,c)}},
 has(g,pid){return g.ph==1&&ePl(g,pid)>=0}};

/* ЗАМЕС: команды через одного, сирена общая, побеждает сумма унесённого, победителям по 1,9 ставки */
/* планы ботов: смесь, против которой нет выигрышной стратегии (равновесие, посчитано перебором). Индекс: после какой комнаты бот уходит */
const ZB=[15,131,25,324,107,208,190];
function mAuto(g,c){let all=1;g.pl.forEach(p=>{if(p.st!='in'||p.b)return;if(p.off)p.d=0;else if(p.pn)p.d=g.k>=p.pn?0:1;if(p.d<0)all=0});if(all)g.dl=Math.min(g.dl,c.now+900)}
function mFin(g,c){const sm=t=>g.pl.reduce((a,p)=>a+(p.t==t?p.m:0),0),a=sm(0),b=sm(1),w=a>b+1e-9?0:b>a+1e-9?1:-1;g.ph=2;g.over=1;g.win=w;g.sum=[r2(a),r2(b)];g.sr=g.sec.sr;g.seed=g.sec.seed;
 g.pl.forEach(p=>{if(p.b)return;if(w<0)c.owe(p.i,g.s,{rf:1});else if(p.t==w)c.owe(p.i,r2(g.s*1.9),{g:'Замес',m:1.9})})}
function mStep(g,c){g.pl.forEach((p,k)=>{if(p.st=='in'&&(p.b?g.sec.bp[k]<=g.k:p.d!=1)){p.st='out';p.m=ZM[g.k]}});
 if(!g.pl.some(p=>p.st=='in'))return mFin(g,c);
 if(g.sec.sr==g.k+1){g.pl.forEach(p=>{if(p.st=='in')p.st='caught'});return mFin(g,c)}
 g.k++;if(g.k==8){g.pl.forEach(p=>{if(p.st=='in'){p.st='out';p.m=ZM[8]}});return mFin(g,c)}
 g.pl.forEach(p=>{p.d=-1});g.dl=c.now+(g.pl.some(p=>p.st=='in'&&!p.b)?7000:900);mAuto(g,c)}
ENG.zames={name:'Замес',fc:'seryi',min:2,max:6,even:1,bots:3,stakes:[10,25,50,100],
 start(P,o,c){const g=eBase(P,{k:0,s:o.s,dl:c.now+7000});let sr=9;for(let j=0;j<8;j++)if(eRnd(g)<ZP[j]&&sr==9)sr=j+1;g.sec.sr=sr;
  g.sec.bp=g.pl.map(p=>p.b?tix(rnd(),ZB,1000):0);
  g.pl.forEach((p,k)=>{p.t=k%2;p.st='in';p.m=0;p.d=-1;p.pn=0;if(!p.b)c.owe(p.i,-o.s)});return g},
 act(g,pid,a,c){const p=g.pl[ePl(g,pid)];if(!p||g.ph!=1||p.st!='in')return;
  if(a.t=='d'){p.d=a.v?1:0;p.pn=0}else if(a.t=='pl')p.pn=[0,2,3,4,5,6].includes(+a.v)?+a.v:0;else return;mAuto(g,c)},
 tick(g,c){if(g.ph==1&&c.now>=g.dl){mStep(g,c);return 1}return 0},
 gone(g,pid,c){const p=g.pl[ePl(g,pid)];if(p){p.off=1;mAuto(g,c)}},
 has(g,pid){return g.ph==1&&ePl(g,pid)>=0}};

/* ОЧНАЯ СТАВКА: два приза из одной папки, дороже забирает оба. Исход известен в момент старта, барабан только показывает */
ENG.duel={name:'Очная ставка',fc:'lis',min:2,max:2,bots:1,still:1,
 start(P,o,c){const F=FD[o.j],g=eBase(P,{j:o.j,s:F[1],dl:c.now+5400});g.pr=[tix(eRnd(g),F[4],1e6),tix(eRnd(g),F[4],1e6)];
  const a=F[2][g.pr[0]],b=F[2][g.pr[1]];g.win=a>b?0:b>a?1:-1;
  g.pl.forEach((p,k)=>{if(p.b)return;c.owe(p.i,-F[1]);const it=g.win<0?[g.pr[k]]:g.win==k?g.pr.slice():[];if(it.length)c.owe(p.i,0,{it,j:o.j,q:g.dl})});return g},
 act(){},
 tick(g,c){if(g.ph==1&&c.now>=g.dl){g.ph=2;g.over=1;g.seed=g.sec.seed;return 1}return 0},
 gone(){},has(){return false}};

/* НЫЧКА ДЛЯ ДРУЗЕЙ: один прячет, остальные платят за обыск. Прячущему 98% взносов, нашедшему вся сумма */
function nEnd(g,surv,c){g.ph=2;g.over=1;g.surv=surv;g.pos=g.sec.pos;g.seed=g.sec.seed;const p=r2(g.fee+(surv?g.H:0));if(p)c.owe(g.hi,p,{g:surv?'Нычка':'',m:p/g.H})}
function nSearch(g,k,cell,c){const p=g.pl[k];if(!p||!(cell>=0&&cell<9&&cell==Math.floor(cell))||g.o.includes(cell))return;const m=9-g.o.length,pr=nyPrice(g.H,m);
 if(!p.b)c.owe(p.i,-pr);g.fee=r2(g.fee+r2(pr*.98));g.last=c.now;g.fl=cell;
 if(cell==g.sec.pos){g.fnd=p.i;g.lg.unshift(p.n+': нашёл нычку. '+PLACES[cell]+'!');if(!p.b)c.owe(p.i,g.H,{g:'Нычка',m:.96*m});return nEnd(g,0,c)}
 g.o.push(cell);g.lg.unshift(p.n+': '+PLACES[cell].toLowerCase()+' пусто, взнос '+st(pr));if(g.lg.length>8)g.lg.length=8;if(m==2)nEnd(g,1,c)}
ENG.nychka={name:'Нычка для друзей',fc:'laska',min:2,max:6,bots:0,stakes:[50,100,250,500],
 start(P,o,c){const hs=P.filter(p=>!p.b),h=hs[(o.rn||0)%hs.length],g=eBase(P,{H:o.s,hi:h.i,hn:h.n,o:[],fee:0,lg:[],last:c.now,fl:-1});c.owe(h.i,-o.s);g.sec.pos=Math.floor(eRnd(g)*9);g.sec.bt=c.now+2500;return g},
 act(g,pid,a,c){if(g.ph!=1)return;
  if(a.t=='tk'){if(pid==g.hi&&c.now-g.last>=15000){g.lg.unshift(g.hn+' забирает нычку: искать перестали');nEnd(g,1,c)}return}
  if(a.t=='s'&&pid!=g.hi)nSearch(g,ePl(g,pid),+a.c,c)},
 tick(g,c){if(g.ph!=1||c.now<g.sec.bt)return 0;g.sec.bt=c.now+2200+ri(900);const bs=g.pl.map((p,k)=>p.b?k:-1).filter(k=>k>=0);if(!bs.length)return 0;
  nSearch(g,pick(bs),pick([0,1,2,3,4,5,6,7,8].filter(x=>!g.o.includes(x))),c);return 1},
 gone(){},
 has(g,pid){return g.ph==1&&pid==g.hi}};
