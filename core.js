'use strict';
const $=(s,r)=>(r||document).querySelector(s);
const QS=new URLSearchParams(location.search);
const W=BR.cap,MAXB=1e6,KEY='shaika-demo-1'+(QS.get('p')||'')+(BR.id=='shaika'?'':'-'+BR.id);
const r2=x=>Math.round(x*100)/100;
const NF={};
const f=(x,d)=>{x=r2(x)+0;if(d==null)d=Number.isInteger(x)?0:2;return(NF[d]||(NF[d]=new Intl.NumberFormat('ru-RU',{minimumFractionDigits:d,maximumFractionDigits:d}))).format(x)};
const st=x=>f(x)+' '+BR.sign,mx=m=>'×'+f(m,m>=100?0:2),pc=(p,d)=>f(p*100,d==null?1:d)+'%';
const p2=n=>String(n).padStart(2,'0');
/* время для лимитов, паузы и всего, что бывает раз в сутки, сверяется с сервером сайта, а между сверками идёт по счётчику браузера, который не зависит от часов устройства: перевод часов на телефоне их не обходит */
let TOFF=0,TB=Date.now(),PB=performance.now(),TS=0;const tnow=()=>Math.round(TB+TOFF+performance.now()-PB);
const today=t=>{const d=new Date(t||tnow());return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
const hm=t=>{const d=new Date(t),n=new Date();return(d.toDateString()==n.toDateString()?'':d.getDate()+'.'+p2(d.getMonth()+1)+' ')+p2(d.getHours())+':'+p2(d.getMinutes())};
const ESC=new RegExp('[<>&'+String.fromCharCode(34,39,96)+']','g');
const esc=s=>String(s==null?'':s).replace(ESC,c=>c=='<'?'‹':c=='>'?'›':c=='&'?'+':'’').slice(0,140);
let A={},TM=[],CUR='lobby',RM=null,ASLEEP=0;
const ERRS=[];
const oops=e=>{ERRS.push(String(e&&e.stack||e).slice(0,300));if(ERRS.length>20)ERRS.shift()};

/* состояние. Всё, что лежит в хранилище, проходит через norm(): любой мусор превращается в рабочее состояние, а не в сломанный экран */
const DEF=()=>({bal:1000,inv:[],bags:[],album:[],free:'',n:0,bet:0,won:0,id:1,name:'',mute:0,pid:'',live:null,ny:null,lg:{},lv:{},shh:0,shs:0,shd:'',jr:[],fr:[],gs:{},lim:{d:0,r:30,p:0,nd:-1,nt:0},ld:'',lb:0,ob:0,cs:'',nn:0,ns:'',to:0,kn:knorm()});
const num=(v,d,lo,hi)=>{v=typeof v=='number'||typeof v=='string'&&v.trim()?+v:NaN;return Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):d};
const int=(v,d,lo,hi)=>Math.floor(num(v,d,lo,hi));
const str=(v,n)=>typeof v=='string'?esc(v).slice(0,n):'';
const H32=/^[0-9a-f]{32}$/,H64=/^[0-9a-f]{64}$/;
const csOk=v=>typeof v=='string'&&/^[0-9a-zA-Z]{1,32}$/.test(v);
/* состояние ядра: коллекция карточек, счётчики должка, сверка шансов, альбом, меткость, выдержка */
const knorm=o=>{const k={cd:[],py:{},op:{},al:[],fl:1,as:1,gn:0,gh:0,ge:0,dc:0};if(!o||typeof o!='object'||Array.isArray(o))return k;
 const ids=new Set(),A1=v=>Array.isArray(v)?v:[],O1=v=>v&&typeof v=='object'&&!Array.isArray(v)?v:{},KK=/^[a-z]{1,12}[0-2]$/;
 A1(o.cd).slice(0,120).forEach(c=>{if(!c||typeof c!='object'||typeof c.c!='string'||!/^[a-z]{1,12}$/.test(c.c))return;const id=int(c.id,0,0,1e9),v=r2(num(c.v,0,0,1e5));if(id<1||ids.has(id)||!(v>0))return;ids.add(id);k.cd.push({id,c:c.c,r:int(c.r,0,0,4),v,h:typeof c.h=='string'&&/^[0-9a-f]{6}$/.test(c.h)?c.h:''})});
 const py=O1(o.py);Object.keys(py).slice(0,24).forEach(x=>{if(KK.test(x))k.py[x]=int(py[x],0,0,99)});
 const op=O1(o.op);Object.keys(op).slice(0,24).forEach(x=>{const a=A1(op[x]);if(KK.test(x)&&a.length==6)k.op[x]=a.map(v=>int(v,0,0,1e9))});
 k.al=Array.from(new Set(A1(o.al).filter(x=>typeof x=='string'&&/^[a-z]{1,12}[0-4]$/.test(x)))).slice(0,80);
 k.fl=int(o.fl,1,0,2);k.as=o.as===0?0:1;k.gn=int(o.gn,0,0,1e9);k.gh=Math.min(int(o.gh,0,0,1e9),k.gn);k.ge=r2(num(o.ge,0,0,1e9));k.dc=int(o.dc,0,0,1e6);return k};
function norm(o){const s=DEF();if(!o||typeof o!='object'||Array.isArray(o))return s;
 const AR=v=>Array.isArray(v)?v:[],OB=v=>v&&typeof v=='object'&&!Array.isArray(v)?v:null;
 s.bal=r2(num(o.bal,1000,0,MAXB));s.bet=r2(num(o.bet,0,0,1e12));s.won=r2(num(o.won,0,0,1e12));s.n=int(o.n,0,0,1e9);
 s.name=str(o.name,14).trim();s.mute=o.mute?1:0;s.free=str(o.free,10);s.pid=/^[0-9a-f]{10}$/.test(o.pid)?o.pid:'';
 const inv=AR(o.inv).map(OB).filter(i=>i&&num(i.v,0,0,1e7)>0&&['k','m','p'].includes(i.k)).slice(0,300);
 const bags=AR(o.bags).map(OB).filter(b=>b&&num(b.s,0,0,1e6)>0&&num(b.T,0,0,1e11)>=1000&&num(b.bust,0,0,1e12)>=1&&num(b.cap,0,0,1e6)>=1&&Number.isFinite(+b.t0)).slice(0,3);
 let top=int(o.id,1,1,1e9);inv.concat(bags).forEach(x=>{const v=int(x.id,0,0,1e9);if(v>=top)top=v+1});
 const ids=new Set(),nid=v=>{v=int(v,0,0,1e9);if(v<1||ids.has(v))v=top++;ids.add(v);return v};
 s.inv=inv.map(i=>({id:nid(i.id),v:r2(num(i.v,0,0,1e7)),k:i.k,fr:str(i.fr,40),st:i.st?1:0,shop:i.shop?1:0}));
 s.bags=bags.map(b=>({id:nid(b.id),s:r2(num(b.s,0,0,1e6)),q:int(b.q,0,0,2),T:num(b.T,1e4,1000,1e11),t0:Math.min(+b.t0,Date.now()),bust:num(b.bust,1,1,1e12),auto:num(b.auto,0,0,1e6),cap:num(b.cap,1,1,1e6),d:int(b.d,0,0,60),sd:H32.test(b.sd)?b.sd:'',c:csOk(b.c)?b.c:'',n:int(b.n,0,0,1e9)}));
 s.id=top;
 s.album=Array.from(new Set(AR(o.album).filter(p=>Number.isInteger(p)&&p>=0&&p<24)));
 const l=OB(o.live);if(l&&typeof l.g=='string'&&num(l.x,-1,0,1e6)>=0)s.live={g:str(l.g,30),x:r2(num(l.x,0,0,1e6))};
 const y=OB(o.ny);if(y){const oo=AR(y.o),pos=int(y.pos,-1,-1,8),H=num(y.H,0,0,1e6);
  if(H>0&&pos>=0&&oo.length<9&&oo.every(c=>Number.isInteger(c)&&c>=0&&c<9)&&new Set(oo).size==oo.length&&(y.done||!oo.includes(pos)&&oo.length<8)&&H32.test(y.seed))
   s.ny={H:r2(H),pos,o:oo,fee:r2(num(y.fee,0,0,1e7)),lg:AR(y.lg).slice(0,12).map(t=>str(t,140)),nt:num(y.nt,0,0,1e14),seed:y.seed,hash:str(y.hash,64),done:y.done?1:0,surv:y.surv?1:0,c:csOk(y.c)?y.c:'',n:int(y.n,0,0,1e9)}}
 const lg=OB(o.lg);if(lg)Object.keys(lg).slice(-40).forEach(k=>{if(/^[A-Z0-9]{5}$/.test(k))s.lg[k]=int(lg[k],0,0,1e9)});
 const lv=OB(o.lv);if(lv)Object.keys(lv).slice(-40).forEach(k=>{if(/^[A-Z0-9]{5}$/.test(k))s.lv[k]=int(lv[k],0,0,1e9)});
 s.shh=r2(num(o.shh,0,0,1e12));s.shs=Math.min(int(o.shs,0,0,1e9),Math.floor(s.shh/25));s.shd=str(o.shd,10);
 s.jr=AR(o.jr).filter(e=>Array.isArray(e)&&e.length==5&&Number.isFinite(e[0])&&typeof e[1]=='string'&&Number.isFinite(e[3])&&Number.isFinite(e[4])).slice(0,60).map(e=>[e[0],str(e[1],1),str(e[2],30),r2(e[3]),r2(e[4])]);
 s.fr=AR(o.fr).map(OB).filter(e=>e&&H32.test(e.s)&&H64.test(e.h)).slice(0,12).map(e=>({t:num(e.t,0,0,1e14),g:str(e.g,30),h:e.h,s:e.s,c:csOk(e.c)?e.c:'',n:int(e.n,0,0,1e9)}));
 const gs=OB(o.gs);if(gs)Object.keys(gs).slice(0,24).forEach(k=>{const v=OB(gs[k]);if(v)s.gs[str(k,30)]={n:int(v.n,0,0,1e9),b:r2(num(v.b,0,0,1e12)),w:r2(num(v.w,0,0,1e12)),t:r2(num(v.t,0,0,1e9))}});
 const lm=OB(o.lim);if(lm)s.lim={d:int(lm.d,0,0,1e6),r:[0,15,30,60].includes(lm.r)?lm.r:30,p:num(lm.p,0,0,1e14),nd:int(lm.nd,-1,-1,1e6),nt:num(lm.nt,0,0,1e14)};
 s.ld=str(o.ld,10);s.lb=r2(num(o.lb,0,-1e12,1e12));s.ob=o.ob?1:0;
 s.cs=csOk(o.cs)?o.cs:'';s.nn=int(o.nn,0,0,1e9);s.ns=H32.test(o.ns)?o.ns:'';s.to=num(o.to,0,-3e11,3e11);s.kn=knorm(o.kn);
 return s}

/* случайность: сид раунда задаёт исход, хеш сида виден до ставки */
const rnd=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
const ri=n=>Math.floor(rnd()*n),pick=a=>a[ri(a.length)];
const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
const newSeed=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
const sha=s=>crypto.subtle?crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(h=>hex(new Uint8Array(h))).catch(()=>''):Promise.resolve('');
function rngOf(seed){let a=parseInt(seed.slice(0,8),16)|0,c=parseInt(seed.slice(8,16),16)|0,d=parseInt(seed.slice(16,24),16)|0,e=parseInt(seed.slice(24,32),16)|0;
 const nx=()=>{a|=0;c|=0;d|=0;e|=0;const t=(a+c|0)+e|0;e=e+1|0;a=c^c>>>9;c=d+(d<<3)|0;d=d<<21|d>>>11;d=d+t|0;return(t>>>0)/4294967296};
 for(let i=0;i<15;i++)nx();return nx}
/* SHA-256 и HMAC-SHA256 без ожидания: сид игрока смешивается с сидом раунда в момент ставки. Проверка в журнале пересчитывает то же самое встроенным WebCrypto, то есть чужим кодом */
const TE=new TextEncoder();
const S256=(()=>{const K=[],H0=[];let n=2,c=0;while(c<64){let p=1;for(let d=2;d*d<=n;d++)if(n%d==0){p=0;break}if(p){if(c<8)H0[c]=Math.sqrt(n)%1*4294967296|0;K[c++]=Math.cbrt(n)%1*4294967296|0}n++}
 const rr=(v,a)=>v>>>a|v<<32-a;
 return b=>{const l=b.length,N=l+72>>6<<6,m=new Uint8Array(N),dv=new DataView(m.buffer),h=H0.slice(),w=new Int32Array(64);m.set(b);m[l]=128;dv.setUint32(N-4,l*8>>>0);dv.setUint32(N-8,l/536870912|0);
  for(let o=0;o<N;o+=64){for(let i=0;i<16;i++)w[i]=dv.getInt32(o+i*4);
   for(let i=16;i<64;i++){const x=w[i-15],y=w[i-2];w[i]=w[i-16]+(rr(x,7)^rr(x,18)^x>>>3)+w[i-7]+(rr(y,17)^rr(y,19)^y>>>10)|0}
   let a=h[0],b1=h[1],c1=h[2],d=h[3],e=h[4],f1=h[5],g=h[6],q=h[7];
   for(let i=0;i<64;i++){const t1=q+(rr(e,6)^rr(e,11)^rr(e,25))+(e&f1^~e&g)+K[i]+w[i]|0,t2=(rr(a,2)^rr(a,13)^rr(a,22))+(a&b1^a&c1^b1&c1)|0;q=g;g=f1;f1=e;e=d+t1|0;d=c1;c1=b1;b1=a;a=t1+t2|0}
   h[0]=h[0]+a|0;h[1]=h[1]+b1|0;h[2]=h[2]+c1|0;h[3]=h[3]+d|0;h[4]=h[4]+e|0;h[5]=h[5]+f1|0;h[6]=h[6]+g|0;h[7]=h[7]+q|0}
  const out=new Uint8Array(32),ov=new DataView(out.buffer);h.forEach((v,i)=>ov.setInt32(i*4,v));return out}})();
const h256=s=>hex(S256(TE.encode(s)));
const hmac=(key,msg)=>{let k=TE.encode(key);if(k.length>64)k=S256(k);const m=TE.encode(msg),a=new Uint8Array(64+m.length),b=new Uint8Array(96);a.fill(54,0,64);b.fill(92,0,64);k.forEach((v,i)=>{a[i]^=v;b[i]^=v});a.set(m,64);b.set(S256(a),64);return hex(S256(b))};
const S256OK=h256('abc')=='ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';

/* одна активная вкладка на профиль. Новая вкладка забирает игру себе, старая засыпает и больше ничего не пишет: звёзды и раунды нельзя задвоить двумя окнами */
const TABK=KEY+'-tab',TAB=newSeed();
try{localStorage.setItem(TABK,TAB)}catch(e){}
function sleep(){if(ASLEEP)return;ASLEEP=1;const t=TM;TM=[];t.forEach(x=>x());A={};const R=RM;RM=null;if(R&&R.mq)try{R.mq.close()}catch(e){}
 const m=$('#modal');if(m){m.innerHTML=`<div class='shade'></div><div class='sheet' role='dialog' aria-modal='true'><div class='hd t2'>Шайка открыта в другой вкладке</div><p class='mt mut'>Игра идёт там, чтобы звёзды и раунды не задвоились. Эта вкладка уснула.</p><button class='btn' data-a='wake'>Играть здесь</button></div>`;m.className='on'}}
const mine=()=>{if(ASLEEP)return false;let v=TAB;try{v=localStorage.getItem(TABK)}catch(e){}if(v&&v!=TAB){sleep();return false}return true};
addEventListener('storage',e=>{if(e.key==TABK&&e.newValue&&e.newValue!=TAB)sleep()});

let S=DEF();
try{S=norm(JSON.parse(localStorage.getItem(KEY)||'null'))}catch(e){}
TOFF=S.to;

/* журнал операций пишется в одном месте: перед каждым сохранением, по разнице баланса, ставок и выигрышей. Мимо него не проходит ни одна операция */
const SG={vylazka:'Вылазка',tihiy:'Тихий час',torg:'Торг',nychka:'Нычка',uliki:'Улики',papka:'Улики',oblava:'Облава',exam:'Экзамен',shop:'Лавка',inv:'Вещдоки',me:'Демо-счёт',gang:'Шайка'};
const gameOf=()=>CUR=='table'&&RM&&typeof ENG!='undefined'&&ENG[RM.game]?ENG[RM.game].name:SG[CUR]||'';
let SV={bal:S.bal,bet:S.bet,won:S.won,n:S.n},JG='',SAVEBAD=0;
function audit(){const dB=r2(S.bal-SV.bal),dT=r2(S.bet-SV.bet),dW=r2(S.won-SV.won),dN=S.n-SV.n;if(!dB&&!dT&&!dW){JG='';return}
 const g=JG||gameOf();JG='';SV={bal:S.bal,bet:S.bet,won:S.won,n:S.n};
 const add=(k,x)=>{S.jr.unshift([Date.now(),k,g,r2(x),S.bal]);if(S.jr.length>60)S.jr.length=60};
 let rest=r2(dB+dT-dW);
 if(dT>0)add('b',-dT);else if(dT<0)add('r',-dT);
 if(dW>0){if(rest<0&&rest>=-dW-.005){add(r2(dW+rest)>0?'w':'g',dW);rest=0}else add('w',dW)}
 if(Math.abs(rest)>.005)add(rest>0?'c':'s',rest);
 if(g&&(dT||dW)){const z=S.gs[g]||(S.gs[g]={n:0,b:0,w:0,t:0});z.n=Math.max(0,z.n+dN);z.b=r2(Math.max(0,z.b+dT));z.w=r2(z.w+Math.max(0,dW));if(dW>z.t)z.t=dW}}
function save(){if(!mine())return;audit();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!SAVEBAD){SAVEBAD=1;setTimeout(()=>toast('Браузер не даёт сохранять: прогресс доживёт только до закрытия вкладки','bad'),0)}}}
/* сброс демо: счёт и журнал начинаются заново, а пауза, лимиты и сегодняшний проигрыш остаются. Сбросом их не обойти */
function wipe(){const keep={pid:S.pid,name:S.name,mute:S.mute,lim:S.lim,ob:S.ob,cs:S.cs,nn:S.nn,to:S.to},lost=lossToday();S=DEF();Object.assign(S,keep);seedNext();S.ld=today();S.lb=-lost;SV={bal:S.bal,bet:S.bet,won:S.won,n:S.n};JG='';save()}

if(!S.pid){S.pid=hex(crypto.getRandomValues(new Uint8Array(5)));save()}
if(!csOk(S.cs))S.cs=hex(crypto.getRandomValues(new Uint8Array(5)));
let NH='';const seedNext=()=>{S.ns=newSeed();NH=S256OK?h256(S.ns):''};
if(H32.test(S.ns))NH=S256OK?h256(S.ns):'';else seedNext();
/* сверка часов: при загрузке, при возвращении на вкладку и раз в десять минут */
const tsync=()=>{try{fetch('icon.svg?t='+Date.now(),{method:'HEAD',cache:'no-store'}).then(r=>{const d=Date.parse(r.headers.get('date')||'');if(!d){TS=TS||2;return}const n=Date.now(),o=d-n,v=Math.abs(o)>90000?o:0;TB=n;PB=performance.now();TS=1;if(v!=TOFF){TOFF=v;S.to=v;save()}}).catch(()=>{TS=TS||2})}catch(e){TS=TS||2}};
/* пока первая сверка не закончилась, день не меняется и ставки с лимитом или паузой ждут: иначе перевод часов успел бы сбросить счёт дня */
tsync();setTimeout(()=>{TS=TS||2},8000);setInterval(tsync,6e5);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tsync()});
const myName=()=>S.name||'Игрок '+(parseInt(S.pid.slice(0,4),16)%90+10);
let FR=null;
/* честная игра как у больших: хеш сида следующего раунда виден до ставки, исход считается из сида раунда, сида игрока и счётчика. Число № k раунда: первые 8 знаков HMAC-SHA256(сид раунда, «сид игрока:счётчик:k»), делённые на 2 в 32-й степени */
const rNum=(seed,cs,n,k)=>parseInt(hmac(seed,cs+':'+n+':'+k).slice(0,8),16)/4294967296;
function newRound(){if(!H32.test(S.ns))seedNext();const R=FR={seed:S.ns,hash:NH,cs:S256OK?S.cs:'',n:++S.nn,k:0,done:0};
 R.next=R.cs?()=>rNum(R.seed,R.cs,R.n,R.k++):rngOf(R.seed);if(!R.hash)sha(R.seed).then(h=>{R.hash=h;fairUp()});
 seedNext();save();fairUp();return R}
/* закрытый раунд попадает в список «Честная игра»: хеш, показанный до ставки, сид, открытый после, сид игрока и счётчик */
function fairRec(){const R=FR;if(!R||!R.done||R.rec||!H32.test(R.seed||''))return;R.rec=1;const g=gameOf(),s=R.seed;
 Promise.resolve(R.hash||sha(s)).then(h=>{if(!H64.test(h||'')||S.fr.some(e=>e.s==s))return;S.fr.unshift({t:Date.now(),g,h,s,c:R.cs||'',n:R.n||0});if(S.fr.length>12)S.fr.length=12;save()})}
const fairSet=(hash,seed,cs,n)=>{FR={hash:esc(hash||''),seed:esc(seed||''),done:seed?1:0,cs:csOk(cs)?cs:'',n:n|0,tb:CUR=='table'?1:0};fairRec()};
const fairTxt=()=>!FR||!FR.hash&&!FR.seed?(NH&&!(FR&&FR.tb)?'хеш следующего раунда '+NH.slice(0,6)+'…'+NH.slice(-4):'хеш появится перед раундом'):FR.done?'сид раунда '+FR.seed.slice(0,10)+'…':'хеш раунда '+(FR.hash?FR.hash.slice(0,6)+'…'+FR.hash.slice(-4):'…');
const fairUp=()=>{const e=$('#fair');if(e)e.textContent=fairTxt()};
const fairEl=()=>`<button class='fair' data-a='fair'>Честная игра · <span id='fair'>${fairTxt()}</span> ›</button>`;
const fairDone=()=>{if(FR)FR.done=1;fairUp();fairRec()};

/* картинки */
const P={games:`<path d='M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' fill='currentColor' stroke='none'/>`,
 gang:`<circle cx='9' cy='8' r='3.2'/><circle cx='17.5' cy='9.5' r='2.3'/><path d='M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6M16 14.3c2.8 0 5 2 5 5.7'/>`,
 inv:`<path d='M4 10h16v10H4zM3 6h18v4H3zM12 6v14'/>`,
 shop:`<path d='M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2'/>`,
 me:`<circle cx='12' cy='8' r='4'/><path d='M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7'/>`,
 gift:`<path d='M3 11h18v10H3zM2 7h20v4H2zM12 7v14M12 7C9.5 2.5 5 4 7.5 7M12 7c2.5-4.5 7-3 4.5 0'/>`,
 star:`<path d='M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8z' fill='currentColor' stroke='none'/>`,
 ok:`<path d='M5 12.5l4.5 4.5L19 7.5'/>`};
const ic=n=>`<svg class='ic' viewBox='0 0 24 24' aria-hidden='true'>${P[n]}</svg>`;
const face=(id,s)=>{const p=ART[id];return `<svg class='face' viewBox='0 0 200 200' width='${s}' height='${s}' aria-hidden='true'><path d='${p[0]}' fill='#f0e4ca'/><path d='${p[1]}' fill='url(#ht)' fill-rule='evenodd'/><path d='${p[2]}' fill='#12100e' fill-rule='evenodd'/><path d='${p[3]}' fill='#f6821f' fill-rule='evenodd'/></svg>`};
const FACES=['kepka','sova','seryi','laska','voron','zhuk','lis','vepr'];
const c3=(k,size,q)=>`<canvas class='m3' data-m3='${k}' data-q='${q||k}' width='${size*2}' height='${size*2}' style='width:${size}px;height:${size}px' aria-hidden='true'></canvas>`;

/* всплывашки */
const post=()=>{if(typeof m3scan=='function')m3scan()};
function toast(t,c){const T=$('#toasts'),e=document.createElement('div');e.className='toast '+(c||'');e.innerHTML=TR(t);while(T.children&&T.children.length>2)T.firstChild.remove();T.append(e);setTimeout(()=>e.remove(),3000)}
function modal(h){if(ASLEEP)return;const m=$('#modal');m.innerHTML=`<div class='shade' data-a='close'></div><div class='sheet' role='dialog' aria-modal='true'><i class='grab'></i>${TR(h)}</div>`;m.className='on';post()}
function closeM(){if(ASLEEP)return;const m=$('#modal');m.className='';m.innerHTML=''}
const copy=t=>{const ok=()=>toast('Скопировано. Вставь в чат.'),no=()=>{try{const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;document.body.append(a);a.select();const r=document.execCommand('copy');a.remove();if(r)ok();else toast('Не вышло скопировать')}catch(e){toast('Не вышло скопировать')}};
 try{navigator.clipboard.writeText(t).then(ok,no)}catch(e){no()}};

/* спокойная игра: дневной лимит проигрыша, пауза и напоминание о времени. Проверяются перед каждой ставкой */
const lossToday=()=>{const d=today();if(TS&&d>S.ld){S.ld=d;S.lb=r2(S.bet-S.won)}return Math.max(0,r2(S.bet-S.won-S.lb))};
const limNow=()=>{const L=S.lim;if(L.nd>=0&&tnow()>=L.nt){L.d=L.nd;L.nd=-1;L.nt=0}return L};
function betStop(x){const L=limNow(),now=tnow();
 if(!TS&&(L.p||L.d))return'Сверяем часы с сервером. Секунду.';
 if(L.p>now)return`Пауза до ${hm(L.p-TOFF)}: ставки закрыты, как ты и просил`;
 if(L.d){const left=r2(L.d-lossToday());if(x>left+.005)return left>0?`Дневной лимит проигрыша ${st(L.d)}: на сегодня осталось ${st(left)}`:`Дневной лимит проигрыша ${st(L.d)} выбран. Ставки откроются завтра`}
 return''}
const SES={t0:Date.now(),at:Date.now(),bet:S.bet,won:S.won,n:S.n};
function rcShow(){const r=S.lim.r,now=Date.now();if(!r||now-SES.at<r*6e4)return;const n=S.n-SES.n;SES.at=now;if(n<1)return;const d=r2(S.won-SES.won-(S.bet-SES.bet));
 modal(`<div class='hd t2'>Ты в игре ${f(Math.round((now-SES.t0)/6e4))} мин</div><p class='mt'>За это время: ставок ${f(n)}, поставлено ${st(S.bet-SES.bet)}, вернулось ${st(S.won-SES.won)}.</p><div class='big ${d<0?'red':''}' style='font-size:44px'>${d<0?'−':'+'}${st(Math.abs(d))}</div><button class='btn' data-a='close'>Играю дальше</button><button class='btn dk' data-a='go' data-v='calm'>Пауза и лимиты</button><p class='mut c mt'>Напоминание приходит раз в ${r} минут. Меняется в разделе «Спокойная игра».</p>`)}

/* деньги */
let BAL=S.bal,balRaf=0;
function hud(){$('#hud').innerHTML=`<div class='logo hd' data-a='go' data-v='lobby'>${BR.name}</div><span class='chip'>демо</span><button class='balc' data-a='go' data-v='me' aria-label='Баланс и профиль'><b id='bal'>${f(S.bal)}</b> ${BR.sign}<i>+</i></button>`;BAL=S.bal}
function balTo(){const e=$('#bal'),a=BAL,b=S.bal,t0=performance.now();cancelAnimationFrame(balRaf);if(!e)return;
 if(Math.abs(a-b)<.005){BAL=b;e.textContent=f(b);return}
 const c=e.parentNode;c.classList.remove('up','dn');void c.offsetWidth;c.classList.add(b>a?'up':'dn');
 const step=()=>{const k=Math.min(1,(performance.now()-t0)/600);BAL=k<1?a+(b-a)*(1-Math.pow(1-k,3)):b;e.textContent=f(k<1?Math.round(BAL):b);if(k<1)balRaf=requestAnimationFrame(step)};step()}
function charge(x,shop){x=r2(x);if(!Number.isFinite(x)||x<0||!mine())return false;
 if(!shop){const why=betStop(x);if(why){toast(why,'bad');return false}}
 if(x>S.bal+1e-9){toast('Не хватает звёзд. Демо-баланс пополняется во вкладке «Я».','bad');return false}S.bal=r2(S.bal-x);if(!shop){S.bet=r2(S.bet+x);S.n++}save();balTo();return true}
function credit(x){x=r2(x);if(!(x>0)||!Number.isFinite(x))return;S.bal=Math.min(MAXB,r2(S.bal+x));save();balTo()}
function refund(x){x=r2(x);if(!(x>0)||!Number.isFinite(x))return;S.bet=r2(Math.max(0,S.bet-x));S.n=Math.max(0,S.n-1);credit(x)}
/* возврат меньше ставки не празднуется: ни вспышки, ни звука победы */
let LW=0;const ldw=()=>LW>0&&Date.now()-LW<1500;
function pay(x,game,m,lbl){x=r2(x);if(!(x>0)||!Number.isFinite(x))return;x=Math.min(x,1e6);LW=m>0&&m<1?Date.now():0;JG=lbl||game||'';S.won=r2(S.won+x);credit(x);gain(x);if(game)feed('Ты',game,x,m)}
/* списание по счёту стола: не больше, чем есть на балансе. В минус счёт не уходит никогда */
function debit(x,game){x=Math.min(r2(x),S.bal);if(!(x>0))return 0;JG=game||'';S.bal=r2(S.bal-x);S.bet=r2(S.bet+x);S.n++;save();balTo();return x}
const liveSet=(g,x)=>{S.live=g?{g,x:r2(x)}:null;save()};

/* лента */
const BOTS=['Марат','Лена','Дима','Оля','Рома','Аня','Ильдар','Катя','Тимур','Вика'];
let FEED=[];
const feedH=()=>FEED.slice(0,6).map(e=>`<div class='fd${e.n=='Ты'?' me':''}'><span>${e.n} · ${e.g}</span><b>+${f(e.x)}</b><i>${e.m?mx(e.m):''}</i></div>`).join('')||`<div class='mut'>Лента оживёт через пару секунд</div>`;
function feed(n,g,x,m){FEED.unshift({n,g,x,m});if(FEED.length>12)FEED.length=12;const e=$('#feed');if(e)e.innerHTML=feedH()}
function botFeed(){const g=pick([['Вылазка',[1.43,2.59,3.32,4.13,5.67],'vylazka'],['Взлом',[1.1,3,3,10],'vzlom'],['Тихий час',[1.4,2,2.8,4],'tihiy'],['Торг',[1.2,1.5,2,3,5],'torg'],['Улики',[1,1.5,3,6],'uliki'],['Не буди Вепря',[1.25,1.56,2.44,3.9],'vepr'],['Нычка',[2.88,4.8,8.64],'nychka'],['Замес',[1.9],'zames']].filter(x=>!BR.games||BR.games.includes(x[2]))),m=pick(g[1]);feed(pick(BOTS),g[0],r2(pick([5,10,20,25,35])*m),m)}

/* экраны */
const SCR={};
const hnow=()=>Date.now()+(RM?RM.off:0);
const later=(fn,ms)=>{const id=setTimeout(fn,ms);TM.push(()=>clearTimeout(id));return id};
const every=(fn,ms)=>{const id=setInterval(fn,ms);TM.push(()=>clearInterval(id))};
/* крючки ядра: на смену экрана и на текст экрана перед показом */
const HK={go:[],view:[]};
const view=h=>{HK.view.forEach(x=>{h=x(h)});$('#app').innerHTML=TR(h);post()};
/* экран, который не смог открыться, не роняет демо: игрок возвращается в лобби, ошибка остаётся в списке на вкладке «Я» */
function go(n,arg){if(ASLEEP)return;if(!SCR[n])n='lobby';const ex=A.exit;A={};if(ex)try{ex()}catch(e){oops(e)}if(FR&&FR.next&&!FR.bg&&!FR.done){FR.done=1;fairRec()}FR=null;const t=TM;TM=[];t.forEach(x=>x());CUR=n;closeM();
 try{SCR[n](arg)}catch(e){oops(e);if(n!='lobby'){toast('Экран не открылся. Вернули тебя в лобби.','bad');return go('lobby')}throw e}
 nav();scrollTo(0,0);const a=$('#app');a.classList.remove('in');void a.offsetWidth;a.classList.add('in');rcShow();HK.go.forEach(x=>{try{x(n)}catch(e){oops(e)}})}
const TABS=[['lobby','Игры','games'],['gang','Шайка','gang'],['inv','Вещдоки','inv'],['shop','Лавка','shop'],['me','Я','me']];
function nav(){const t=TABS.some(x=>x[0]==CUR)?CUR:CUR=='calm'||CUR=='log'?'me':'lobby',n=S.inv.filter(i=>!i.st).length;$('#nav').innerHTML='<div>'+TABS.map(x=>`<button data-a='go' data-v='${x[0]}' class='${x[0]==t?'on':''}'${x[0]==t?` aria-current='page'`:''}>${ic(x[2])}<span>${TR(x[1])}${x[0]=='inv'&&n?' · '+n:''}</span></button>`).join('')+'</div>'}
const FHOW={};
const fairBox=(h,s,k,c,n)=>`<p class='mt mut'>Хеш сида раунда, виден до ставки:</p><p class='mono'>${h||'появится перед раундом'}</p><p class='mut'>Сид раунда, открыт после:</p><p class='mono'>${s||'откроется после раунда'}</p>${c?`<p class='mut'>Сид игрока и счётчик раунда:</p><p class='mono'>${c} : ${n}</p>`:''}${h&&s?`<div id='fchk' class='mt'><button class='btn dk' data-a='fairchk' data-v='${k}'>Проверить раунд<small>хеш и числа раунда пересчитает сам браузер</small></button></div>`:''}`;
const GA={go:v=>go(v),close:closeM,wake(){location.reload()},
 fair(){const R=FR||{},tb=CUR=='table';modal(`<div class='hd t2'>Честная игра</div><p class='mt'>До ставки виден хеш SHA-256 от сида раунда: поменять сид дом уже не может. Исход считается из сида раунда${tb?'':', твоего сида и счётчика'}. После раунда сид открывается, и всё можно пересчитать самому.</p>${fairBox(R.hash,R.done?R.seed:'',-1,R.cs,R.n)}${tb?`<p class='mt mut'>За живым столом сид общий на раунд, его держит хозяин стола.</p>`:`<div class='card mt'><div class='row sp'><div class='grow'><b>Твой сид</b><div class='mono'>${S.cs}</div></div><button class='chip on' data-a='cseed'>сменить</button></div><div class='mut'>Хеш следующего раунда уже выбран:</div><div class='mono'>${NH||'появится перед раундом'}</div><div class='mut'>Смени свой сид сейчас, и подогнать под тебя следующий раунд нельзя: дом свой сид уже зафиксировал.</div></div>`}<p class='mt mut'>В демо роль сервера играет браузер. Прошлые раунды лежат во вкладке «Я».</p><a class='lnk' href='verify.html' target='_blank' rel='noopener'>Открытый верификатор: пересчитать раунд на отдельной странице ›</a><button class='btn dk' data-a='close'>Понятно</button>`)},
 cseed(){modal(`<div class='hd t2'>Твой сид</div><p class='mt mut'>Латинские буквы и цифры, до 32 знаков. Новый сид работает со следующего раунда.</p><input id='csi' class='inp' maxlength='32' value='${S.cs}' autocapitalize='off' autocomplete='off' spellcheck='false' aria-label='Сид игрока'><button class='btn' data-a='cseedok'>Сохранить</button><button class='btn dk' data-a='cseedrnd'>Случайный</button>`)},
 cseedok(){const v=String($('#csi').value||'').replace(/[^0-9a-zA-Z]/g,'').slice(0,32);if(!v)return toast('Нужны латинские буквы или цифры','bad');S.cs=v;save();closeM();toast('Сид игрока сменён: работает со следующего раунда')},
 cseedrnd(){S.cs=hex(crypto.getRandomValues(new Uint8Array(8)));save();closeM();toast('Сид игрока сменён: работает со следующего раунда')},
 fairchk(v){const e=+v<0?FR&&{h:FR.hash,s:FR.seed,c:FR.cs,n:FR.n,g:gameOf()}:S.fr[+v],box=$('#fchk');if(!e||!box)return;
  const nat=e.c&&crypto.subtle?crypto.subtle.importKey('raw',TE.encode(e.s),{name:'HMAC',hash:'SHA-256'},false,['sign']).then(k=>crypto.subtle.sign('HMAC',k,TE.encode(e.c+':'+e.n+':0'))).then(b=>hex(new Uint8Array(b))).catch(()=>''):Promise.resolve('');
  Promise.all([sha(e.s),nat]).then(([h,m])=>{const ok=!!h&&h==e.h&&(!e.c||!m||m==hmac(e.s,e.c+':'+e.n+':0')),nums=e.c?[0,1,2].map(k=>rNum(e.s,e.c,e.n,k).toFixed(6).replace('.',',')):[];
   box.innerHTML=TR(`<div class='res ${ok?'win':'bad'}' style='margin:0'><div class='hd'>${ok?'Совпало':'Не совпало'}</div><p class='mono'>${h||'браузер не умеет считать SHA-256 на этой странице'}</p><p>${ok?'Хеш от открытого сида равен тому, что показали до ставки. Исход не подменяли.':'Хеш от сида другой. Такого быть не должно: напиши нам.'}</p>${nums.length?`<p class='mt'>Первые числа раунда: <b>${nums.join(' · ')}</b></p><p class='mut'>Число № k: первые 8 знаков HMAC-SHA256(сид раунда, «сид игрока:счётчик:k»), делённые на 2 в 32-й степени. Счёт k идёт с нуля. ${FHOW[e.g]||''}</p>`:''}<a class='lnk' href='verify.html#${e.s}.${e.c||''}.${e.n||0}.${e.h}' target='_blank' rel='noopener'>Пересчитать на отдельной странице ›</a></div>`);snd(ok?'coin':'lose')})},
 name(){modal(`<div class='hd t2'>Как тебя звать за столом</div><input id='nmi' class='inp' maxlength='14' value='${esc(myName())}' aria-label='Имя за столом'><button class='btn' data-a='nameok'>Сохранить</button>`)},
 nameok(){const v=esc($('#nmi').value||'').trim().slice(0,14);if(v){S.name=v;save();if(typeof tName=='function')tName()}closeM();if(A.rd2)A.rd2()}};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;if(ASLEEP&&el.dataset.a!='wake')return;const fn=A[el.dataset.a]||GA[el.dataset.a];if(fn){snd('tap');fn(el.dataset.v,el,e)}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!ASLEEP&&$('#modal').className=='on')closeM()});

/* общие куски экранов */
const hdr=(t,sub,b)=>`<div class='top'><button class='back' data-a='go' data-v='${b||'lobby'}' aria-label='Назад'>‹</button><div><h1 class='hd t1'>${t}</h1><div class='mut'>${sub||''}</div></div></div>`;
const say=(id,q,sub,mood)=>`<div class='say ${mood||''}'>${face(id,78)}<div class='bub'><b>«${q}»</b><span class='mut'>${sub||''}</span></div></div>`;
const seg=(a,opts,cur,lb)=>`<div class='seg'>${opts.map(o=>`<button data-a='${a}' data-v='${o}' class='${o==cur?'on':''}'${o==cur?` aria-pressed='true'`:''}>${lb?lb(o):o}</button>`).join('')}</div>`;
const lab=(t,n,c)=>`<div class='lab'>${t}<span class='${c||'mut'}'>${n||''}</span></div>`;
const tbar=(dl,tot)=>`<div class='timer'><i style='animation-duration:${tot}s;animation-delay:${r2(Math.max(0,(dl-hnow())/1000)-tot)}s'></i></div>`;

/* мешки «Тихого часа» живут в настоящем времени, пока ты в других играх или вообще не здесь */
const bagM=(b,t)=>Math.pow(2,((t||Date.now())-b.t0)/b.T);
/* мешок «Тихого часа» открывает свой сид, когда закрыт: забран, сгорел или ушёл в автосбор */
function fairBag(b){if(!S256OK||!H32.test(b.sd||'')||S.fr.some(e=>e.s==b.sd))return;S.fr.unshift({t:Date.now(),g:'Тихий час',h:h256(b.sd),s:b.sd,c:b.c||'',n:b.n||0});if(S.fr.length>12)S.fr.length=12}
let BOOT=1;const AWAY=[];
const note=(t,c)=>{if(BOOT)AWAY.push(t);else toast(t,c)};
function tick(){let ch=0;const now=Date.now();
 S.bags=S.bags.filter(b=>{const m=bagM(b,now),lim=Math.min(b.auto||1e9,b.cap);
  if(b.bust<=lim){if(m>=b.bust){note(`Ворон уснул на ${mx(b.bust)}: мешок ${st(b.s)} пропал`,'bad');if(CUR=='tihiy'&&!BOOT)fx('siren');fairBag(b);ch=1;return false}}
  else if(m>=lim){const p=r2(b.s*lim*.97);note(`Автосбор на ${mx(lim)}: +${st(p)}`,'win');fairBag(b);pay(p,'Тихий час',lim*.97);ch=1;return false}
  const d=Math.floor(Math.log2(m));if(d>b.d){b.d=d;ch=ch||2;if(!BOOT)toast(`Мешок удвоился: уже ${mx(Math.pow(2,d))}. Ворон молчит.`)}
  return true});
 if(BOOT){BOOT=0;if(AWAY.length)modal(`<div class='hd t2'>Пока тебя не было</div>${AWAY.map(t=>`<p class='mt'>${t}</p>`).join('')}<button class='btn' data-a='close'>Понятно</button>`)}
 if(ch){save();if(ch==1&&A.bags)A.bags()}}
