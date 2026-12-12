'use strict';
/* СТОЛЫ. Состояние раунда держит браузер хозяина: он принимает действия и рассылает снимки.
   Пока за столом боты, сети нет вовсе. «Позвать друзей» включает общий канал (MQTT поверх WebSocket), ссылка ведёт на тот же стол */
const TK=()=>KEY+'-tbl',RA='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const rcode=()=>Array.from({length:5},()=>RA[ri(RA.length)]).join('');
const tpc=(id,x)=>'shaika1/'+id+'/'+x;
const rlink=()=>location.origin+location.pathname+'?r='+RM.bi+RM.id;
const tblKill=()=>{if(mine())try{localStorage.removeItem(TK())}catch(e){}};
/* всё, что пришло из сети, считается чужим: строки экранируются, числа проверяются на конечность, глубина и размер ограничены */
function clean(v,d){d=d||0;if(typeof v=='string')return esc(v);if(typeof v=='number')return Number.isFinite(v)?v:0;if(typeof v=='boolean'||v==null)return v;if(d>8||typeof v!='object')return null;
 if(Array.isArray(v))return v.slice(0,120).map(x=>clean(x,d+1));const o={};Object.keys(v).slice(0,80).forEach(k=>{o[esc(k).slice(0,40)]=clean(v[k],d+1)});return o}
const snapOk=m=>m.t=='s'&&typeof m.id=='string'&&!!ENG[m.game]&&Number.isFinite(m.v)&&Array.isArray(m.P)&&m.P.length<9&&m.P.every(p=>p&&typeof p=='object'&&typeof p.i=='string'&&typeof p.n=='string')&&Array.isArray(m.owe)&&m.owe.every(e=>e&&typeof e=='object')&&(m.g==null||typeof m.g=='object'&&!Array.isArray(m.g)&&Array.isArray(m.g.pl)&&m.g.pl.every(p=>p&&typeof p=='object'&&typeof p.i=='string'&&typeof p.n=='string'))&&!!m.opt&&typeof m.opt=='object';
/* сколько звёзд нужно на счёте, чтобы сесть в раунд */
const tNeed=(game,opt,P)=>{const E=ENG[game];if(!E)return 0;opt=opt||{};return E.need?E.need({opt}):game=='duel'?(FD[opt.j]||[0,0])[1]:E.own?num(((P||[]).find(p=>p.i==S.pid)||{}).s,25,0,1e6):num(opt.s,0,0,1e6)};

/* расчётная книга: хозяин пишет строки «кому сколько», каждый клиент применяет свои строки ровно один раз */
function ledger(sn){const L=S.lg||(S.lg={}),m=L[sn.id]||0,gn=ENG[sn.game]?ENG[sn.game].name:'';let top=m;
 (sn.owe||[]).forEach(e=>{if(!e||e.p!=S.pid)return;const i=int(e.i,0,0,999999999),x=r2(num(e.x,0,-1e6,1e6));if(!(i>m))return;top=Math.max(top,i);
  if(Array.isArray(e.it)&&FD[e.j]){JG='Улики';const G=grant(e.j,e.it.slice(0,12).filter(k=>Number.isInteger(k)&&FD[e.j][2][k]!=null),1);setTimeout(G.show,Math.max(0,Math.min(9000,num(e.q,0,0,1e14)-hnow())))}
  else if(e.gf&&x>0){JG=gn;S.inv.unshift({id:S.id++,v:x,k:e.gf=='m'||e.gf=='p'?e.gf:'k',fr:'Цель в «Отрыве»',st:0});S.won=r2(S.won+x);save();nav();feed('Ты',esc(e.g||'')||gn,x,num(e.m,0,0,1e6));toast(`Подарок на ${st(x)} лежит в вещдоках`,'win')}
  else if(x<0)debit(-x,gn);
  else if(x>0){if(e.rf){JG=gn;refund(x)}else pay(x,esc(e.g||''),num(e.m,0,0,1e6),gn);if(CUR!='table'&&gn)toast(`Стол «${gn}»: ${e.rf?'ставка вернулась':'+'+st(x)}`,'win')}});
 if(top>m){L[sn.id]=top;const ks=Object.keys(L);if(ks.length>8)delete L[ks[0]];save()}}

/* хозяин */
const hCtx=()=>({now:Date.now(),owe(pid,x,meta){if(String(pid)[0]=='~')return;RM.owe.push(Object.assign({i:++RM.sq,p:pid,x:r2(x),rd:RM.rn},meta||{}));if(RM.owe.length>60)RM.owe.shift()}});
const hRun=()=>!!(RM.g&&!RM.g.over);
function hSnap(){const E=ENG[RM.game],run=hRun();
 return{t:'s',id:RM.id,v:RM.v,now:Date.now(),game:RM.game,opt:RM.opt,hp:S.pid,live:RM.live?1:0,x:RM.x?1:0,
  P:RM.P.map(p=>({i:p.i,n:p.n,b:p.b?1:0,on:p.b||p.on?1:0,s:p.s,au:p.au,ok:p.ok===0?0:1,lv:p.lv?1:0,r:run&&!p.b&&E.has(RM.g,p.i)?1:0})),
  g:RM.g?JSON.parse(JSON.stringify(RM.g,(k,v)=>k=='sec'?undefined:v)):null,owe:RM.owe.slice()}}
function hSave(){if(mine())try{localStorage.setItem(TK(),JSON.stringify({id:RM.id,bi:RM.bi,host:1,live:RM.live,game:RM.game,opt:RM.opt,P:RM.P,g:RM.g,owe:RM.owe,v:RM.v,sq:RM.sq,rn:RM.rn}))}catch(e){}}
function hEmit(){const R=RM;if(!R)return;const E=ENG[R.game],run=hRun();
 R.P=R.P.filter(p=>!(p.lv&&!(run&&E.has(R.g,p.i))));
 const me=R.P.find(p=>p.i==S.pid);if(me)me.n=myName();
 R.v++;const pv=R.snap,sn=R.snap=hSnap();if(R.live&&R.mq)R.mq.pub(tpc(R.id,'s'),sn,1);hSave();ledger(sn);if(RM==R&&R.on)R.on(pv)}
function addBot(){const used=RM.P.map(p=>p.n),n=BOTS.filter(b=>!used.includes(b));RM.P.push({i:'~'+ri(1e9),n:pick(n.length?n:BOTS),b:1,on:1,s:pick([10,25,25,50]),au:0})}
function hStart(){const R=RM,E=ENG[R.game],P=R.P.filter(p=>p.b||p.i==S.pid||p.on&&!p.lv&&p.ok!==0);if(P.length<E.min||P.length>E.max||E.even&&P.length%2)return 0;
 R.rn++;R.g=E.start(P,Object.assign({rn:R.rn-1},R.opt),hCtx());R.g.id=R.rn;R.g.hash='';const g=R.g;sha(g.sec.seed).then(h=>{g.hash=h;if(RM==R&&R.g==g)hEmit()});return 1}
function hAct(pid,a){const R=RM;if(!R||!R.host||!a||typeof a!='object')return;const E=ENG[R.game],c=hCtx(),run=hRun(),me=pid==S.pid;let p=R.P.find(q=>q.i==pid),ch=1;
 try{
  if(a.t=='p'){const n=esc(a.n||'').trim().slice(0,14)||'Игрок',ok=a.ok===0?0:1;
   if(!p){const b=R.P.findIndex(q=>q.b);if(b>=0)R.P.splice(b,1);else if(R.P.filter(q=>!q.lv).length>=E.max){if(R.mq)R.mq.pub(tpc(R.id,'s'),{t:'f',to:pid});return}
    R.P.push({i:pid,n,b:0,on:1,t:c.now,s:25,au:0,ok})}
   else{ch=!p.on||p.n!=n||p.ok!=ok||p.lv?1:0;p.on=1;p.t=c.now;p.n=n;p.ok=ok;p.lv=0}}
  else if(a.t=='sync'){if(R.mq&&R.snap)R.mq.pub(tpc(R.id,'s'),R.snap,1);return}
  else if(!p)return;
  else if(a.t=='q'){if(me)return;if(run&&E.has(R.g,pid)){E.gone(R.g,pid,c);p.lv=1;p.on=0}else R.P=R.P.filter(q=>q!=p)}
  else if(a.t=='st'&&E.own&&!run){if(!E.stakes.includes(+a.v))return;p.s=+a.v}
  else if(a.t=='au'&&E.own){p.au=[0,1.5,2,3,5].includes(+a.v)?+a.v:0;if(run)E.act(R.g,pid,a,c)}
  else if(me&&a.t=='opt'&&!run){if(!E.stakes||!E.stakes.includes(+a.s))return;R.opt.s=+a.s}
  else if(me&&a.t=='bot'&&!run){if(a.v>0){if(R.P.length>=E.max)return;addBot()}else{const b=R.P.map(q=>q.b?1:0).lastIndexOf(1);if(b<0)return;R.P.splice(b,1)}}
  else if(me&&a.t=='go'&&!run){const nd=tNeed(R.game,R.opt,R.P),why=betStop(nd)||(S.bal<nd-1e-9?`Не хватает звёзд: на счёте нужно ${st(nd)}. Демо-баланс пополняется во вкладке «Я».`:'');if(why){toast(why,'bad');return}if(!hStart())return}
  else if(run)E.act(R.g,pid,a,c);else return;
 }catch(e){return}
 if(ch)hEmit()}
function hTick(){const R=RM,now=Date.now(),E=ENG[R.game],c=hCtx();let ch=0;
 if(R.live)R.P=R.P.filter(p=>{if(p.b||p.i==S.pid||p.lv)return true;const has=hRun()&&E.has(R.g,p.i);
  if(p.on&&now-p.t>12000){p.on=0;ch=1;if(has)try{E.gone(R.g,p.i,c)}catch(e){}}
  if(!p.on&&now-p.t>90000&&!has){ch=1;return false}return true});
 if(hRun())try{if(E.tick(R.g,c))ch=1}catch(e){}
 if(ch)hEmit();
 if(RM==R&&R.live&&R.mq&&R.mq.ok&&now-(R.hb||0)>3000){R.hb=now;R.mq.pub(tpc(R.id,'s'),{t:'h',v:R.v,now})}}
/* раунд без людей доигрывается сразу; если доиграть нельзя, ставки раунда возвращаются */
function hVoid(){const R=RM,c=hCtx(),d={};R.owe.forEach(e=>{if(e.rd==R.rn)d[e.p]=(d[e.p]||0)+e.x});for(const p in d)if(d[p]<-.001)c.owe(p,-d[p],{rf:1});R.g.over=1;R.g.ph=2;R.g.void=1}
function hFF(){const R=RM,E=ENG[R.game],c=hCtx();let t=Date.now(),n=0;if(!hRun())return 0;
 try{R.P.forEach(p=>{if(!p.b&&E.has(R.g,p.i))E.gone(R.g,p.i,c)});while(!R.g.over&&n++<4000){t+=400;c.now=t;E.tick(R.g,c)}}catch(e){}
 if(!R.g.over)hVoid();return 1}
function hConn(tr){const R=RM;R.mq=MQ(BRK[R.bi],(ev,tp,m)=>{if(RM!=R)return;
  if(ev=='msg'){if(!m||typeof m.p!='string'||!/^[0-9a-f]{10}$/.test(m.p)||m.p==S.pid)return;
   const now=Date.now(),q=R.rl[m.p]||(R.rl[m.p]=[now,0]);if(now-q[0]>1000){q[0]=now;q[1]=0}if(++q[1]>25)return;if(Object.keys(R.rl).length>200)R.rl={};
   hAct(m.p,clean(m));return}
  if(ev=='open'){R.st='';R.up=1;R.mq.sub(tpc(R.id,'a'));R.mq.pub(tpc(R.id,'s'),R.snap,1)}
  else{R.st='нет связи, пробуем ещё раз';if(ev=='fail'&&!R.up)R.bi=(R.bi+1)%BRK.length;setTimeout(()=>{if(RM==R)hConn(tr+1)},1500+Math.min(tr,5)*800)}
  if(R.on)R.on()})}
function goLive(){const R=RM;if(!R||!R.host||R.live)return;R.live=1;R.st='открываем стол…';hConn(0);hEmit()}
function openTable(game,opt){if(RM)closeTable(1);const E=ENG[game];
 RM={id:rcode(),bi:0,host:1,live:0,game,opt:Object.assign({s:E.stakes?E.stakes[1]:0},opt||{}),P:[{i:S.pid,n:myName(),b:0,on:1,t:Date.now(),s:25,au:0}],g:null,owe:[],v:0,sq:0,rn:0,snap:null,off:0,st:'',on:null,rl:{}};
 for(let k=0;k<E.bots;k++)addBot();RM.snap=hSnap();hSave()}

/* гость */
const gNeed=()=>{const sn=RM.snap;return sn?tNeed(sn.game,sn.opt,sn.P):0};
function gPing(){if(RM&&!RM.host&&RM.mq&&!RM.bye)RM.mq.pub(tpc(RM.id,'a'),{t:'p',p:S.pid,n:myName(),ok:S.bal>=gNeed()&&!betStop(gNeed())?1:0})}
function gDead(msg){const R=RM,sn=R.snap;if(sn&&sn.g&&!sn.g.over){let d=0;sn.owe.forEach(e=>{if(e.p==S.pid&&e.rd==sn.g.id)d+=+e.x||0});if(d<-.001){refund(-d);msg+=' Ставка этого раунда вернулась.'}}
 (S.lg||(S.lg={}))[R.id]=1e9;save();closeTable(1);toast(msg,'bad');if(CUR=='table')go('lobby')}
function gMsg(m){const R=RM;if(!m||typeof m!='object')return;m=clean(m);R.seen=Date.now();
 if(m.t=='f'){if(m.to==S.pid&&!R.snap){closeTable(1);toast('За этим столом нет свободных мест','bad');if(CUR=='table')go('lobby')}return}
 if(m.t=='h'){R.off=num(m.now,Date.now(),0,1e14)-Date.now();if(!R.snap||m.v!=R.snap.v)tSend({t:'sync'});return}
 if(!snapOk(m)||m.id!=R.id||R.snap&&m.v<R.snap.v)return;
 R.off=num(m.now,Date.now(),0,1e14)-Date.now();R.game=m.game;const pv=R.snap,me=m.P.find(p=>p.i==S.pid);R.snap=m;R.st='';
 try{ledger(m)}catch(e){oops(e)}
 if(m.x){closeTable(1);toast('Хозяин закрыл стол','');if(CUR=='table')go('lobby');return}
 if(R.bye){if(!me||!me.r)closeTable(1);return}
 if(!me&&pv)gPing();
 /* снимок, который не удалось показать, отбрасывается: чужой мусор не должен ронять экран стола */
 if(R.on)try{R.on(pv)}catch(e){oops(e);R.snap=pv;try{if(RM==R&&R.on)R.on(pv)}catch(x){}}}
function gConn(tr){const R=RM;R.mq=MQ(BRK[R.bi],(ev,tp,m)=>{if(RM!=R)return;
  if(ev=='msg')return gMsg(m);
  if(ev=='open'){R.st=R.snap?'':'ждём хозяина…';R.seen=Date.now();R.mq.sub(tpc(R.id,'s'));gPing();if(R.bye)tSend({t:'sync'})}
  else{R.st='нет связи, пробуем ещё раз';setTimeout(()=>{if(RM==R)gConn(tr+1)},1500+Math.min(tr,5)*800)}
  if(R.on)R.on()})}
function joinTable(code){code=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');const bi=+code[0],id=code.slice(1);
 if(!(bi>=0&&bi<BRK.length)||id.length!=5){toast('Код стола не распознан','bad');return 0}
 if(RM&&RM.id==id)return 1;if(RM)closeTable(1);
 RM={id,bi,host:0,live:1,game:'',snap:null,off:0,seen:Date.now(),st:'подключаемся…',on:null,bye:0};if(mine())try{localStorage.setItem(TK(),JSON.stringify({id,bi,host:0}))}catch(e){}
 gConn(0);return 1}

/* общее */
function tSend(a){const R=RM;if(!R)return;if(R.host)hAct(S.pid,a);else if(R.mq){a.p=S.pid;R.mq.pub(tpc(R.id,'a'),a)}}
function tName(){if(!RM)return;if(RM.host)hEmit();else gPing()}
function closeTable(){const R=RM;if(!R)return 0;let ff=0;
 if(R.host){if(hRun()){ff=1;if(R.live)hVoid();else hFF()}R.x=1;R.on=null;hEmit()}
 else if(R.mq&&!R.bye)R.mq.pub(tpc(R.id,'a'),{t:'q',p:S.pid});
 const mq=R.mq;if(mq)setTimeout(()=>mq.close(),600);RM=null;tblKill();return ff}
function leaveTable(){const R=RM;if(!R)return;if(R.host)return closeTable();const me=R.snap&&R.snap.P.find(p=>p.i==S.pid);
 if(me&&me.r&&R.mq&&R.mq.ok){R.mq.pub(tpc(R.id,'a'),{t:'q',p:S.pid});R.bye=1;R.on=null;toast('Ты вышел из-за стола. Расчёт по раунду придёт, как только он закончится.')}else closeTable()}
function tblTick(){const R=RM;if(!R)return;if(R.host)return hTick();const now=Date.now(),idle=now-R.seen;
 if(now-(R.pg||0)>4000){R.pg=now;gPing()}
 if(idle>10000&&R.snap&&R.st!='хозяин не отвечает'&&R.mq&&R.mq.ok){R.st='хозяин не отвечает';if(R.on)R.on()}
 if(idle>(R.snap?45000:15000))gDead(R.snap?'Хозяин стола пропал.':'Стол не отвечает: возможно, хозяин его закрыл.')}
function bootTable(){let o=null;try{o=JSON.parse(localStorage.getItem(TK())||'null')}catch(e){}if(!o||typeof o!='object'||!/^[A-Z0-9]{5}$/.test(o.id)){if(o)tblKill();return 0}
 const bi=int(o.bi,0,0,BRK.length-1);
 if(!o.host){RM={id:o.id,bi,host:0,live:1,game:'',snap:null,off:0,seen:Date.now(),st:'подключаемся…',on:null,bye:0};gConn(0);return 1}
 /* стол хозяина поднимается из хранилища. Если запись испорчена, стол закрывается, а не роняет загрузку */
 try{if(!ENG[o.game]||!Array.isArray(o.P)||!o.P.every(p=>p&&typeof p=='object'&&typeof p.i=='string')||!Array.isArray(o.owe)||!o.opt||typeof o.opt!='object')throw 0;
  RM=Object.assign(o,{bi,snap:null,off:0,st:'',on:null,mq:null,rl:{},v:int(o.v,0,0,1e9),sq:int(o.sq,0,0,1e9),rn:int(o.rn,0,0,1e9)});RM.P.forEach(p=>{p.t=Date.now()});
  if(!RM.live){const nm=ENG[RM.game].name;if(closeTable())note(`Стол «${nm}» доигран без тебя: расчёт уже на балансе`,'win');return 0}
  RM.snap=hSnap();RM.st='открываем стол…';hConn(0);return 1}
 catch(e){if(e)oops(e);RM=null;tblKill();return 0}}
document.addEventListener('visibilitychange',()=>{if(document.hidden||!RM)return;RM.seen=Date.now();if(RM.host)hTick();else{RM.pg=0;tSend({t:'sync'})}});
