'use strict';
/* СТОЛЫ. Состояние раунда держит браузер хозяина: он принимает действия и рассылает снимки.
   Пока за столом боты, сети нет вовсе. «Позвать друзей» включает общий канал (MQTT поверх WebSocket), ссылка ведёт на тот же стол.
   Канал открытый, поэтому всё, что по нему идёт, зашифровано ключом из ссылки (AES-GCM). Снимки подписывает ключ хозяина, ходы подписывает ключ игрока (ECDSA P-256).
   Отпечаток ключа хозяина стоит в самой ссылке, поэтому подменить хозяина не может даже тот, кто сидит за столом */
const TK=()=>KEY+'-tbl',IK=()=>KEY+'-idk',RA='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const rcode=()=>Array.from({length:5},()=>RA[ri(RA.length)]).join('');
const tpc=(id,x)=>'shaika2/'+id+'/'+x;
const tcode=()=>RM&&RM.k?RM.bi+RM.id+RM.k:'';
const rlink=()=>tcode()?location.origin+location.pathname+'#r='+tcode():'';
const tblKill=()=>{if(mine())try{localStorage.removeItem(TK())}catch(e){}};
/* шифр и подпись: встроенные в браузер (WebCrypto) */
const SUBT=()=>S256OK&&typeof crypto!='undefined'&&crypto.subtle?crypto.subtle:null;
const ECP={name:'ECDSA',namedCurve:'P-256'},ECS={name:'ECDSA',hash:'SHA-256'},UTF=new TextEncoder(),UTD=new TextDecoder();
const b64=b=>{const u=new Uint8Array(b);let s='';for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s)};
const ub64=s=>{const t=atob(s),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return u};
/* отпечаток ключа хозяина для ссылки: 16 знаков по 5 бит, всего 80 бит. Короткий отпечаток ключа игрока: 64 бита */
const kFp=pub=>{const h=h256(pub);let s='';for(let i=0;i<16;i++)s+=RA[parseInt(h.substr(i*2,2),16)&31];return s};
const fpk=pub=>h256(pub).slice(0,16);
const kAes=(id,k)=>{const h=h256('shaika-tbl:'+id+':'+k),u=new Uint8Array(32);for(let i=0;i<32;i++)u[i]=parseInt(h.substr(i*2,2),16);return SUBT().importKey('raw',u,'AES-GCM',false,['encrypt','decrypt'])};
const newKeys=async()=>{const C=SUBT(),kp=await C.generateKey(ECP,true,['sign','verify']);return{sk:kp.privateKey,pub:b64(await C.exportKey('raw',kp.publicKey)),jwk:await C.exportKey('jwk',kp.privateKey)}};
/* ключи хозяина: новая пара на каждый стол. Закрытая часть лежит в записи стола, чтобы стол пережил перезагрузку */
async function hKeys(R,jwk){const C=SUBT();if(!C)throw 0;const o=jwk?{sk:await C.importKey('jwk',jwk,ECP,false,['sign']),pub:R.pub,jwk}:await newKeys(),k=kFp(o.pub);
 if(R.k&&R.k!=k)throw 0;R.ak=await kAes(R.id,k);R.sk=o.sk;R.pub=o.pub;R.jwk=o.jwk;R.k=k}
/* ключ игрока: один на профиль, им подписаны ходы за чужими столами */
let IDP=null;
function idKey(){if(IDP)return IDP;const C=SUBT();if(!C)return Promise.reject(0);
 return IDP=(async()=>{let o=null;try{o=JSON.parse(localStorage.getItem(IK())||'null')}catch(e){}
  if(o&&typeof o=='object'&&o.jwk&&typeof o.pub=='string'&&o.pub.length==88)try{return{sk:await C.importKey('jwk',o.jwk,ECP,false,['sign']),pub:o.pub,f:fpk(o.pub)}}catch(e){}
  const n=await newKeys();if(mine())try{localStorage.setItem(IK(),JSON.stringify({jwk:n.jwk,pub:n.pub}))}catch(e){}
  return{sk:n.sk,pub:n.pub,f:fpk(n.pub)}})().catch(e=>{IDP=null;throw e})}
/* конверт: подпись, открытый ключ и сам текст. Всё вместе шифруется ключом стола */
async function seal(ak,sk,pub,obj){const C=SUBT(),d=JSON.stringify(obj),g=b64(await C.sign(ECS,sk,UTF.encode(d))),iv=crypto.getRandomValues(new Uint8Array(12)),
 ct=new Uint8Array(await C.encrypt({name:'AES-GCM',iv},ak,UTF.encode(g+'|'+(pub||'')+'|'+d))),u=new Uint8Array(12+ct.length);u.set(iv);u.set(ct,12);return b64(u)}
async function unseal(ak,e){if(typeof e!='string'||e.length<40||e.length>400000)return null;let t;
 try{const u=ub64(e);t=UTD.decode(await SUBT().decrypt({name:'AES-GCM',iv:u.subarray(0,12)},ak,u.subarray(12)))}catch(x){return null}
 const i=t.indexOf('|'),j=t.indexOf('|',i+1);return i<0||j<0?null:{g:t.slice(0,i),k:t.slice(i+1,j),d:t.slice(j+1)}}
const vkey=(R,pub)=>{const c=R.vk||(R.vk=new Map());let p=c.get(pub);if(!p){if(c.size>80)c.clear();p=SUBT().importKey('raw',ub64(pub),ECP,false,['verify']);c.set(pub,p)}return p};
const sigOk=async(R,pub,o)=>{try{return await SUBT().verify(ECS,await vkey(R,pub),ub64(o.g),UTF.encode(o.d))}catch(e){return false}};
const pmap=(o,fn)=>{const r={};if(o&&typeof o=='object'&&!Array.isArray(o))Object.keys(o).slice(0,80).forEach(k=>{if(/^[0-9a-f]{10}$/.test(k)){const v=fn(o[k]);if(v)r[k]=v}});return r};
/* всё, что пришло из сети, считается чужим: строки экранируются, числа проверяются на конечность, глубина и размер ограничены */
function clean(v,d){d=d||0;if(typeof v=='string')return esc(v);if(typeof v=='number')return Number.isFinite(v)?v:0;if(typeof v=='boolean'||v==null)return v;if(d>8||typeof v!='object')return null;
 if(Array.isArray(v))return v.slice(0,160).map(x=>clean(x,d+1));const o={};Object.keys(v).slice(0,80).forEach(k=>{o[esc(k).slice(0,40)]=clean(v[k],d+1)});return o}
const snapOk=m=>m.t=='s'&&typeof m.id=='string'&&!!ENG[m.game]&&Number.isFinite(m.v)&&Array.isArray(m.P)&&m.P.length<9&&m.P.every(p=>p&&typeof p=='object'&&typeof p.i=='string'&&typeof p.n=='string')&&Array.isArray(m.owe)&&m.owe.every(e=>e&&typeof e=='object')&&(m.g==null||typeof m.g=='object'&&!Array.isArray(m.g)&&Array.isArray(m.g.pl)&&m.g.pl.every(p=>p&&typeof p=='object'&&typeof p.i=='string'&&typeof p.n=='string'))&&!!m.opt&&typeof m.opt=='object';
/* сколько звёзд нужно на счёте, чтобы сесть в раунд */
const tNeed=(game,opt,P)=>{const E=ENG[game];if(!E)return 0;opt=opt||{};return E.need?E.need({opt}):game=='duel'?(FD[opt.j]||[0,0])[1]:E.own?num(((P||[]).find(p=>p.i==S.pid)||{}).s,25,0,1e6):num(opt.s,0,0,1e6)};

/* расчётная книга: хозяин пишет строки «кому сколько», каждый клиент применяет свои строки ровно один раз.
   Строка гостя привязана к отпечатку его ключа: чужой игрок под тем же номером не спишет и не начислит.
   Раунд, ставку которого гость вернул себе сам (хозяин пропал), закрыт для этого гостя навсегда */
function ledger(sn){const L=S.lg||(S.lg={}),V=S.lv||(S.lv={}),m=L[sn.id]||0,vr=V[sn.id]||0,gn=ENG[sn.game]?ENG[sn.game].name:'',gst=RM&&!RM.host;let top=m;
 (sn.owe||[]).forEach(e=>{if(!e||e.p!=S.pid||gst&&e.f!==RM.f)return;const i=int(e.i,0,0,999999999),x=r2(num(e.x,0,-1e6,1e6));if(!(i>m))return;top=Math.max(top,i);if(vr&&int(e.rd,0,0,1e9)<=vr)return;
  if(Array.isArray(e.it)&&FD[e.j]){JG='Улики';const G=grant(e.j,e.it.slice(0,12).filter(k=>Number.isInteger(k)&&FD[e.j][2][k]!=null),1);setTimeout(G.show,Math.max(0,Math.min(9000,num(e.q,0,0,1e14)-hnow())))}
  else if(e.gf&&x>0){JG=gn;S.inv.unshift({id:S.id++,v:x,k:e.gf=='m'||e.gf=='p'?e.gf:'k',fr:'Цель в «Отрыве»',st:0});S.won=r2(S.won+x);save();nav();feed('Ты',esc(e.g||'')||gn,x,num(e.m,0,0,1e6));toast(`Подарок на ${st(x)} лежит в вещдоках`,'win')}
  else if(x<0)debit(-x,gn);
  else if(x>0){if(e.rf){JG=gn;refund(x)}else pay(x,esc(e.g||''),num(e.m,0,0,1e6),gn);if(CUR!='table'&&gn)toast(`Стол «${gn}»: ${e.rf?'ставка вернулась':'+'+st(x)}`,'win')}});
 if(top>m){L[sn.id]=top;const ks=Object.keys(L);if(ks.length>40)delete L[ks[0]];save()}}

/* хозяин */
/* книга хранит строки, пока игрок не подтвердил, что применил их: кто отошёл на несколько раундов, расчёт не теряет */
function hTrim(R){const L=R.owe;if(L.length<=60)return;const got=p=>p==S.pid?(S.lg&&S.lg[R.id])||0:R.ack[p]||0;
 for(let j=0;j<L.length&&L.length>60;)if(L[j].rd<R.rn&&L[j].i<=got(L[j].p))L.splice(j,1);else j++;
 while(L.length>160)L.shift()}
const hCtx=()=>({now:Date.now(),owe(pid,x,meta){if(String(pid)[0]=='~')return;const R=RM,e=Object.assign({i:++R.sq,p:pid,x:r2(x),rd:R.rn},meta||{});if(pid!=S.pid&&R.pk[pid])e.f=fpk(R.pk[pid]);R.owe.push(e);hTrim(R)}});
const hRun=()=>!!(RM.g&&!RM.g.over);
function hSnap(){const E=ENG[RM.game],run=hRun();
 return{t:'s',id:RM.id,v:RM.v,now:Date.now(),game:RM.game,opt:RM.opt,hp:S.pid,live:RM.live?1:0,x:RM.x?1:0,
  P:RM.P.map(p=>({i:p.i,n:p.n,b:p.b?1:0,on:p.b||p.on?1:0,s:p.s,au:p.au,ok:p.ok===0?0:1,lv:p.lv?1:0,r:run&&!p.b&&E.has(RM.g,p.i)?1:0,f:!p.b&&p.i!=S.pid&&RM.pk[p.i]?fpk(RM.pk[p.i]):''})),
  g:RM.g?JSON.parse(JSON.stringify(RM.g,(k,v)=>k=='sec'?undefined:v)):null,owe:RM.owe.slice()}}
function hSave(){const R=RM;if(mine())try{localStorage.setItem(TK(),JSON.stringify({id:R.id,bi:R.bi,host:1,live:R.live,game:R.game,opt:R.opt,P:R.P,g:R.g,owe:R.owe,v:R.v,sq:R.sq,rn:R.rn,k:R.k,pub:R.pub,jwk:R.jwk,pk:R.pk,cn:R.cn,ack:R.ack}))}catch(e){}}
/* отправка хозяина: подписать, зашифровать, отправить. Очередь держит порядок снимков */
function hPub(o,ret){const R=RM;if(!R||!R.ak||!R.mq)return;R.oq=(R.oq||Promise.resolve()).then(()=>seal(R.ak,R.sk,R.pub,o)).then(e=>{if(R.mq)R.mq.pub(tpc(R.id,'s'),{e},ret)}).catch(()=>{})}
const hRe=()=>{if(RM.snap)hPub(Object.assign({},RM.snap,{now:Date.now()}),1)};
function hEmit(){const R=RM;if(!R)return;const E=ENG[R.game],run=hRun();
 R.P=R.P.filter(p=>!(p.lv&&!(run&&E.has(R.g,p.i))));
 const me=R.P.find(p=>p.i==S.pid);if(me)me.n=myName();
 R.v++;const pv=R.snap,sn=R.snap=hSnap();if(R.live)hPub(sn,1);hSave();ledger(sn);if(RM==R&&R.on)R.on(pv)}
function addBot(){const used=RM.P.map(p=>p.n),n=BOTS.filter(b=>!used.includes(b));RM.P.push({i:'~'+ri(1e9),n:pick(n.length?n:BOTS),b:1,on:1,s:pick([10,25,25,50]),au:0})}
function hStart(){const R=RM,E=ENG[R.game],P=R.P.filter(p=>p.b||p.i==S.pid||p.on&&!p.lv&&p.ok!==0);if(P.length<E.min||P.length>E.max||E.even&&P.length%2)return 0;
 R.rn++;R.g=E.start(P,Object.assign({rn:R.rn-1},R.opt),hCtx());R.g.id=R.rn;R.g.hash='';const g=R.g;sha(g.sec.seed).then(h=>{g.hash=h;if(RM==R&&R.g==g)hEmit()});return 1}
function hAct(pid,a){const R=RM;if(!R||!R.host||!a||typeof a!='object')return;const E=ENG[R.game],c=hCtx(),run=hRun(),me=pid==S.pid;let p=R.P.find(q=>q.i==pid),ch=1;
 try{
  if(a.t=='p'){const n=esc(a.n||'').trim().slice(0,14)||'Игрок',ok=a.ok===0?0:1;
   if(!p){const b=R.P.findIndex(q=>q.b);if(b>=0)R.P.splice(b,1);else if(R.P.filter(q=>!q.lv).length>=E.max){hPub({t:'f',to:pid,now:Date.now()});return}
    R.P.push({i:pid,n,b:0,on:1,t:c.now,s:25,au:0,ok})}
   else{ch=!p.on||p.n!=n||p.ok!=ok||p.lv?1:0;p.on=1;p.t=c.now;p.n=n;p.ok=ok;p.lv=0}}
  else if(a.t=='sync'){if(c.now-(R.sy||0)>300){R.sy=c.now;hRe()}return}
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
 if(RM==R&&R.live&&R.mq&&R.mq.ok&&now-(R.hb||0)>3000){R.hb=now;hPub({t:'h',v:R.v,now});if(R.cd){R.cd=0;hSave()}}}
/* раунд без людей доигрывается сразу; если доиграть нельзя, ставки раунда возвращаются */
function hVoid(){const R=RM,c=hCtx(),d={};R.owe.forEach(e=>{if(e.rd==R.rn)d[e.p]=(d[e.p]||0)+e.x});for(const p in d)if(d[p]<-.001)c.owe(p,-d[p],{rf:1});R.g.over=1;R.g.ph=2;R.g.void=1}
function hFF(){const R=RM,E=ENG[R.game],c=hCtx();let t=Date.now(),n=0;if(!hRun())return 0;
 try{R.P.forEach(p=>{if(!p.b&&E.has(R.g,p.i))E.gone(R.g,p.i,c)});while(!R.g.over&&n++<4000){t+=400;c.now=t;E.tick(R.g,c)}}catch(e){}
 if(!R.g.over)hVoid();return 1}
/* входящее хозяину: расшифровать, проверить подпись игрока, отбросить повтор. Ключ игрока запоминается при первом входе: дальше под этим номером ходит только он */
async function hIn(R,m){if(!m||typeof m.e!='string'||!R.ak)return;let now=Date.now();const q=R.rg||(R.rg=[now,0]);if(now-q[0]>1000){q[0]=now;q[1]=0}if(++q[1]>150)return;
 const o=await unseal(R.ak,m.e);if(!o||RM!=R)return;let a;try{a=JSON.parse(o.d)}catch(e){return}
 if(!a||typeof a!='object'||typeof a.p!='string'||!/^[0-9a-f]{10}$/.test(a.p)||a.p==S.pid||a.z!==R.id)return;
 const pin=R.pk[a.p],pub=pin||(a.t=='p'&&typeof o.k=='string'&&o.k.length==88?o.k:'');if(!pub||!await sigOk(R,pub,o)||RM!=R)return;
 const c=num(a.c,0,0,1e15);if(!(c>(R.cn[a.p]||0)))return;
 now=Date.now();const r=R.rl[a.p]||(R.rl[a.p]=[now,0]);if(now-r[0]>1000){r[0]=now;r[1]=0}if(++r[1]>25)return;if(Object.keys(R.rl).length>200)R.rl={};
 if(!pin){const ks=Object.keys(R.pk);if(ks.length>=60){const z=ks.find(p=>!R.P.some(x=>x.i==p)&&!R.owe.some(e=>e.p==p));if(!z)return;delete R.pk[z];delete R.cn[z];delete R.ack[z]}R.pk[a.p]=pub}
 R.cn[a.p]=c;R.cd=1;if(a.t=='p')R.ack[a.p]=Math.max(R.ack[a.p]||0,int(a.a,0,0,1e9));
 hAct(a.p,clean(a))}
function hConn(tr){const R=RM;R.mq=MQ(BRK[R.bi],(ev,tp,m)=>{if(RM!=R)return;
  if(ev=='msg'){R.iq=(R.iq||Promise.resolve()).then(()=>hIn(R,m)).catch(()=>{});return}
  if(ev=='open'){R.st='';R.up=1;R.mq.sub(tpc(R.id,'a'));hRe()}
  else{R.st='нет связи, пробуем ещё раз';if(ev=='fail'&&!R.up)R.bi=(R.bi+1)%BRK.length;setTimeout(()=>{if(RM==R)hConn(tr+1)},1500+Math.min(tr,5)*800)}
  if(R.on)R.on()})}
function goLive(){const R=RM;if(!R||!R.host||R.live||R.kg)return;R.kg=1;R.st='открываем стол…';if(R.on)R.on();
 hKeys(R).then(()=>{if(RM!=R)return;R.live=1;hConn(0);hEmit()},()=>{R.kg=0;R.st='';if(RM!=R)return;toast('Этот браузер не умеет шифровать: живой стол открыть нельзя','bad');if(R.on)R.on()})}
function openTable(game,opt){if(RM)closeTable(1);const E=ENG[game];
 RM={id:rcode(),bi:0,host:1,live:0,game,opt:Object.assign({s:E.stakes?E.stakes[1]:0},opt||{}),P:[{i:S.pid,n:myName(),b:0,on:1,t:Date.now(),s:25,au:0}],g:null,owe:[],v:0,sq:0,rn:0,snap:null,off:0,st:'',on:null,rl:{},pk:{},cn:{},ack:{}};
 for(let k=0;k<E.bots;k++)addBot();RM.snap=hSnap();hSave()}

/* гость */
const gNeed=()=>{const sn=RM.snap;return sn?tNeed(sn.game,sn.opt,sn.P):0};
/* отправка гостя: номер стола и растущий счётчик стоят под подписью, поэтому перехваченный ход нельзя прислать второй раз или за другим столом */
function gPub(a,key){const R=RM;if(!R||R.host||!R.ak||!R.me||!R.mq)return;a.p=S.pid;a.z=R.id;a.c=R.c=Math.max((R.c||0)+1,tnow());
 R.oq=(R.oq||Promise.resolve()).then(()=>seal(R.ak,R.me.sk,key?R.me.pub:'',a)).then(e=>{if(R.mq)R.mq.pub(tpc(R.id,'a'),{e})}).catch(()=>{})}
function gPing(){const R=RM;if(R&&!R.host&&!R.bye)gPub({t:'p',n:myName(),ok:S.bal>=gNeed()&&!betStop(gNeed())?1:0,a:(S.lg&&S.lg[R.id])||0},1)}
function gDead(msg){const R=RM,sn=R.snap;if(sn&&sn.g&&!sn.g.over){let d=0;sn.owe.forEach(e=>{if(e.p==S.pid&&e.f===R.f&&e.rd==sn.g.id)d+=+e.x||0});if(d<-.001){refund(-d);msg+=' Ставка этого раунда вернулась.'}
  const V=S.lv||(S.lv={});V[R.id]=int(sn.g.id,0,0,1e9);const ks=Object.keys(V);if(ks.length>40)delete V[ks[0]]}
 save();closeTable(1);toast(msg,'bad');if(CUR=='table')go('lobby')}
function gMsg(m,ret){const R=RM;if(!m||typeof m!='object')return;m=clean(m);
 /* время хозяина только растёт: старое сообщение, присланное повторно, не продлевает жизнь столу и не сбивает часы */
 const hn=num(m.now,0,0,1e14),fresh=!ret&&hn>(R.ht||0);if(fresh){R.ht=hn;R.seen=Date.now();R.off=hn-Date.now()}
 if(m.t=='f'){if(m.to==S.pid&&!R.snap){closeTable(1);toast('За этим столом нет свободных мест','bad');if(CUR=='table')go('lobby')}return}
 if(m.t=='h'){if(fresh&&(!R.snap||m.v!=R.snap.v))tSend({t:'sync'});return}
 if(!snapOk(m)||m.id!=R.id||R.snap&&m.v<R.snap.v)return;
 const pv=R.snap,me=m.P.find(p=>p.i==S.pid);
 /* место под моим номером занял чужой ключ: за такой стол не садимся и его строки не применяем */
 if(me&&me.f!==R.f){R.bye=1;closeTable(1);toast('Под твоим номером за этим столом сидит другой игрок. Сесть не получится.','bad');if(CUR=='table')go('lobby');return}
 R.game=m.game;R.snap=m;R.st='';
 try{ledger(m)}catch(e){oops(e)}
 if(m.x){closeTable(1);toast('Хозяин закрыл стол','');if(CUR=='table')go('lobby');return}
 if(R.bye){if(!me||!me.r)closeTable(1);return}
 if(!me&&pv)gPing();
 /* снимок, который не удалось показать, отбрасывается: мусор от хозяина не должен ронять экран стола */
 if(R.on)try{R.on(pv)}catch(e){oops(e);R.snap=pv;try{if(RM==R&&R.on)R.on(pv)}catch(x){}}}
/* входящее гостю: расшифровать, сверить отпечаток ключа хозяина со ссылкой, проверить подпись */
async function gIn(R,m,ret){if(!m||typeof m.e!='string'||!R.ak)return;const now=Date.now(),q=R.rg||(R.rg=[now,0]);if(now-q[0]>1000){q[0]=now;q[1]=0}if(++q[1]>150)return;
 const o=await unseal(R.ak,m.e);if(!o||RM!=R)return;
 if(o.k!==R.hp&&(R.hp||typeof o.k!='string'||o.k.length!=88||kFp(o.k)!=R.k))return;
 if(!await sigOk(R,o.k,o)||RM!=R)return;R.hp=o.k;let v;try{v=JSON.parse(o.d)}catch(e){return}gMsg(v,ret)}
function gConn(tr){const R=RM;R.mq=MQ(BRK[R.bi],(ev,tp,m,ret)=>{if(RM!=R)return;
  if(ev=='msg'){R.iq=(R.iq||Promise.resolve()).then(()=>gIn(R,m,ret)).catch(()=>{});return}
  if(ev=='open'){R.st=R.snap?'':'ждём хозяина…';R.seen=Date.now();R.mq.sub(tpc(R.id,'s'));gPing();if(R.bye)tSend({t:'sync'})}
  else{R.st='нет связи, пробуем ещё раз';setTimeout(()=>{if(RM==R)gConn(tr+1)},1500+Math.min(tr,5)*800)}
  if(R.on)R.on()})}
function gStart(R){Promise.all([kAes(R.id,R.k),idKey()]).then(v=>{if(RM!=R)return;R.ak=v[0];R.me=v[1];R.f=v[1].f;gConn(0)},()=>{if(RM!=R)return;closeTable(1);toast('Не удалось подготовить ключи стола','bad');if(CUR=='table')go('lobby')})}
const gNew=(id,bi,k)=>({id,bi,k,host:0,live:1,game:'',snap:null,off:0,seen:Date.now(),st:'подключаемся…',on:null,bye:0});
/* в ссылке стола 22 знака: канал, номер стола и отпечаток ключа хозяина */
function joinTable(code){let c=String(code||'');const q=/[#&?]r=([A-Za-z0-9]+)/.exec(c);if(q)c=q[1];c=c.toUpperCase().replace(/[^A-Z0-9]/g,'');
 if(/^[0-9][A-Z0-9]{5}$/.test(c)){toast('Короткого кода мало: нужна ссылка целиком, в ней ключ стола.','bad');return 0}
 const bi=+c[0],id=c.slice(1,6),k=c.slice(6);
 if(!(bi>=0&&bi<BRK.length)||!/^[A-Z2-9]{5}$/.test(id)||!/^[A-Z2-9]{16}$/.test(k)){toast('Ссылка на стол не распознана','bad');return 0}
 if(!SUBT()){toast('Этот браузер не умеет шифровать: за живой стол не сесть','bad');return 0}
 if(RM&&RM.id==id)return 1;if(RM)closeTable(1);
 RM=gNew(id,bi,k);if(mine())try{localStorage.setItem(TK(),JSON.stringify({id,bi,k,host:0}))}catch(e){}
 gStart(RM);return 1}

/* общее */
function tSend(a){const R=RM;if(!R)return;if(R.host)hAct(S.pid,a);else gPub(a)}
function tName(){if(!RM)return;if(RM.host)hEmit();else gPing()}
function closeTable(){const R=RM;if(!R)return 0;let ff=0;
 if(R.host){if(hRun()){ff=1;if(R.live)hVoid();else hFF()}R.x=1;R.on=null;hEmit()}
 else if(!R.bye)gPub({t:'q'});
 const mq=R.mq;if(mq)setTimeout(()=>mq.close(),600);RM=null;tblKill();return ff}
function leaveTable(){const R=RM;if(!R)return;if(R.host)return closeTable();const me=R.snap&&R.snap.P.find(p=>p.i==S.pid);
 if(me&&me.r&&R.mq&&R.mq.ok){gPub({t:'q'});R.bye=1;R.on=null;toast('Ты вышел из-за стола. Расчёт по раунду придёт, как только он закончится.')}else closeTable()}
function tblTick(){const R=RM;if(!R)return;if(R.host)return hTick();const now=Date.now(),idle=now-R.seen;
 if(now-(R.pg||0)>4000){R.pg=now;gPing()}
 if(idle>10000&&R.snap&&R.st!='хозяин не отвечает'&&R.mq&&R.mq.ok){R.st='хозяин не отвечает';if(R.on)R.on()}
 if(idle>(R.snap?45000:15000))gDead(R.snap?'Хозяин стола пропал.':'Стол не отвечает: возможно, хозяин его закрыл.')}
function bootTable(){let o=null;try{o=JSON.parse(localStorage.getItem(TK())||'null')}catch(e){}if(!o||typeof o!='object'||!/^[A-Z0-9]{5}$/.test(o.id)){if(o)tblKill();return 0}
 const bi=int(o.bi,0,0,BRK.length-1),kOk=typeof o.k=='string'&&/^[A-Z2-9]{16}$/.test(o.k)&&!!SUBT();
 if(!o.host){if(!kOk){tblKill();return 0}RM=gNew(o.id,bi,o.k);gStart(RM);return 1}
 /* стол хозяина поднимается из хранилища. Если запись испорчена, стол закрывается, а не роняет загрузку */
 try{if(!ENG[o.game]||!Array.isArray(o.P)||!o.P.every(p=>p&&typeof p=='object'&&typeof p.i=='string')||!Array.isArray(o.owe)||!o.owe.every(e=>e&&typeof e=='object')||!o.opt||typeof o.opt!='object')throw 0;
  RM=Object.assign(o,{bi,snap:null,off:0,st:'',on:null,mq:null,rl:{},v:int(o.v,0,0,1e9),sq:int(o.sq,0,0,1e9),rn:int(o.rn,0,0,1e9),pk:pmap(o.pk,v=>typeof v=='string'&&v.length==88?v:''),cn:pmap(o.cn,v=>num(v,0,0,1e15)),ack:pmap(o.ack,v=>int(v,0,0,1e9))});RM.P.forEach(p=>{p.t=Date.now()});
  const R=RM,nm=ENG[R.game].name,lv=R.live;
  /* живой стол без ключей (запись старой версии) открыть заново нельзя: раунд отменяется, ставки возвращаются */
  if(!lv||!kOk||!o.jwk||typeof o.pub!='string'||kFp(o.pub)!=o.k){if(closeTable())note(lv?`Стол «${nm}» закрыт: ставки раунда вернулись`:`Стол «${nm}» доигран без тебя: расчёт уже на балансе`,'win');return 0}
  R.snap=hSnap();R.st='открываем стол…';
  hKeys(R,o.jwk).then(()=>{if(RM==R)hConn(0)},()=>{if(RM!=R)return;closeTable();toast(`Стол «${nm}» закрыт: ключи стола не прочитались`,'bad');if(CUR=='table')go('lobby')});return 1}
 catch(e){if(e)oops(e);RM=null;tblKill();return 0}}
document.addEventListener('visibilitychange',()=>{if(document.hidden||!RM)return;RM.seen=Date.now();if(RM.host)hTick();else{RM.pg=0;tSend({t:'sync'})}});
