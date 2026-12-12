'use strict';
const $=(s,r)=>(r||document).querySelector(s);
const QS=new URLSearchParams(location.search);
const W=2404,KEY='shaika-demo-1'+(QS.get('p')||'');
const DEF=()=>({bal:1000,inv:[],bags:[],album:[],free:'',n:0,bet:0,won:0,id:1,name:'',mute:0,pid:'',led:{r:'',a:[]},live:null,ny:null});
let S=DEF();
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const r2=x=>Math.round(x*100)/100;
const f=(x,d)=>{x=r2(x);if(d==null)d=Number.isInteger(x)?0:2;return x.toLocaleString('ru-RU',{minimumFractionDigits:d,maximumFractionDigits:d})};
const st=x=>f(x)+' ★',mx=m=>'×'+f(m,m>=100?0:2),pc=(p,d)=>f(p*100,d==null?1:d)+'%';
const today=()=>new Date().toISOString().slice(0,10);
const ESC=new RegExp('[<>&'+String.fromCharCode(34,39,96)+']','g');
const esc=s=>String(s==null?'':s).replace(ESC,c=>c=='<'?'‹':c=='>'?'›':c=='&'?'+':'’').slice(0,140);

/* случайность: сид раунда задаёт исход, хеш сида виден до ставки */
const rnd=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
const ri=n=>Math.floor(rnd()*n),pick=a=>a[ri(a.length)];
const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
const newSeed=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
const sha=s=>crypto.subtle?crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(h=>hex(new Uint8Array(h))).catch(()=>''):Promise.resolve('');
function rngOf(seed){let a=parseInt(seed.slice(0,8),16)|0,c=parseInt(seed.slice(8,16),16)|0,d=parseInt(seed.slice(16,24),16)|0,e=parseInt(seed.slice(24,32),16)|0;
 const nx=()=>{a|=0;c|=0;d|=0;e|=0;const t=(a+c|0)+e|0;e=e+1|0;a=c^c>>>9;c=d+(d<<3)|0;d=d<<21|d>>>11;d=d+t|0;return(t>>>0)/4294967296};
 for(let i=0;i<15;i++)nx();return nx}
if(!S.pid){S.pid=hex(crypto.getRandomValues(new Uint8Array(5)));save()}
const myName=()=>S.name||'Игрок '+(parseInt(S.pid.slice(0,4),16)%90+10);
let FR=null;
function newRound(){const R=FR={seed:newSeed(),hash:'',done:0};R.next=rngOf(R.seed);sha(R.seed).then(h=>{R.hash=h;fairUp()});return R}
const fairSet=(hash,seed)=>{FR={hash:esc(hash||''),seed:esc(seed||''),done:seed?1:0}};
const fairTxt=()=>!FR||!FR.hash&&!FR.seed?'хеш появится перед раундом':FR.done?'сид раунда '+FR.seed.slice(0,10)+'…':'хеш раунда '+(FR.hash?FR.hash.slice(0,6)+'…'+FR.hash.slice(-4):'…');
const fairUp=()=>{const e=$('#fair');if(e)e.textContent=fairTxt()};
const fairEl=()=>`<button class='fair' data-a='fair'>Честная игра · <span id='fair'>${fairTxt()}</span> ›</button>`;
const fairDone=()=>{if(FR)FR.done=1;fairUp()};

/* картинки */
const P={games:`<path d='M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' fill='currentColor' stroke='none'/>`,
 gang:`<circle cx='9' cy='8' r='3.2'/><circle cx='17.5' cy='9.5' r='2.3'/><path d='M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6M16 14.3c2.8 0 5 2 5 5.7'/>`,
 inv:`<path d='M4 10h16v10H4zM3 6h18v4H3zM12 6v14'/>`,
 shop:`<path d='M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2'/>`,
 me:`<circle cx='12' cy='8' r='4'/><path d='M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7'/>`,
 gift:`<path d='M3 11h18v10H3zM2 7h20v4H2zM12 7v14M12 7C9.5 2.5 5 4 7.5 7M12 7c2.5-4.5 7-3 4.5 0'/>`,
 star:`<path d='M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8z' fill='currentColor' stroke='none'/>`,
 ok:`<path d='M5 12.5l4.5 4.5L19 7.5'/>`};
const ic=n=>`<svg class='ic' viewBox='0 0 24 24'>${P[n]}</svg>`;
const face=(id,s)=>{const p=ART[id];return `<svg class='face' viewBox='0 0 200 200' width='${s}' height='${s}'><path d='${p[0]}' fill='#f0e4ca'/><path d='${p[1]}' fill='url(#ht)' fill-rule='evenodd'/><path d='${p[2]}' fill='#12100e' fill-rule='evenodd'/><path d='${p[3]}' fill='#f6821f' fill-rule='evenodd'/></svg>`};
const FACES=['kepka','sova','seryi','laska','voron','zhuk','lis','vepr'];
const c3=(k,size,q)=>`<canvas class='m3' data-m3='${k}' data-q='${q||k}' width='${size*2}' height='${size*2}' style='width:${size}px;height:${size}px'></canvas>`;

/* всплывашки */
const post=()=>{if(typeof m3scan=='function')m3scan()};
function toast(t,c){const e=document.createElement('div');e.className='toast '+(c||'');e.innerHTML=t;$('#toasts').append(e);setTimeout(()=>e.remove(),3000)}
function modal(h){const m=$('#modal');m.innerHTML=`<div class='shade' data-a='close'></div><div class='sheet'><i class='grab'></i>${h}</div>`;m.className='on';post()}
function closeM(){const m=$('#modal');m.className='';m.innerHTML=''}
const copy=t=>{try{navigator.clipboard.writeText(t).then(()=>toast('Скопировано. Вставь в чат.'),()=>toast('Не вышло скопировать'))}catch(e){toast('Не вышло скопировать')}};

/* деньги */
let BAL=S.bal,balRaf=0;
function hud(){$('#hud').innerHTML=`<div class='logo hd' data-a='go' data-v='lobby'>Шайка</div><span class='chip'>демо</span><button class='balc' data-a='go' data-v='me'><b id='bal'>${f(S.bal)}</b> ★<i>+</i></button>`;BAL=S.bal}
function balTo(){const e=$('#bal'),a=BAL,b=S.bal,t0=performance.now();cancelAnimationFrame(balRaf);if(!e)return;
 if(Math.abs(a-b)<.005){BAL=b;e.textContent=f(b);return}
 const c=e.parentNode;c.classList.remove('up','dn');void c.offsetWidth;c.classList.add(b>a?'up':'dn');
 const step=()=>{const k=Math.min(1,(performance.now()-t0)/600);BAL=k<1?a+(b-a)*(1-Math.pow(1-k,3)):b;e.textContent=f(k<1?Math.round(BAL):b);if(k<1)balRaf=requestAnimationFrame(step)};step()}
function charge(x,shop){x=r2(x);if(x>S.bal+1e-9){toast('Не хватает звёзд. Демо-баланс пополняется во вкладке «Я».','bad');return false}S.bal=r2(S.bal-x);if(!shop){S.bet=r2(S.bet+x);S.n++}save();balTo();return true}
function credit(x){S.bal=r2(S.bal+x);save();balTo()}
function refund(x){S.bet=r2(Math.max(0,S.bet-x));S.n=Math.max(0,S.n-1);credit(x)}
function pay(x,game,m){x=r2(x);if(x<=0)return;S.won=r2(S.won+x);credit(x);gain(x);if(game)feed('Ты',game,x,m)}
const liveSet=(g,x)=>{S.live=g?{g,x:r2(x)}:null;save()};

/* лента */
const BOTS=['Марат','Лена','Дима','Оля','Рома','Аня','Ильдар','Катя','Тимур','Вика'];
let FEED=[];
const feedH=()=>FEED.slice(0,6).map(e=>`<div class='fd${e.n=='Ты'?' me':''}'><span>${e.n} · ${e.g}</span><b>+${f(e.x)}</b><i>${e.m?mx(e.m):''}</i></div>`).join('')||`<div class='mut'>Лента оживёт через пару секунд</div>`;
function feed(n,g,x,m){FEED.unshift({n,g,x,m});if(FEED.length>12)FEED.length=12;const e=$('#feed');if(e)e.innerHTML=feedH()}
function botFeed(){const g=pick([['Вылазка',[1.43,2.59,3.32,4.13,5.67]],['Взлом',[1.1,3,3,10]],['Тихий час',[1.4,2,2.8,4]],['Торг',[1.2,1.5,2,3,5]],['Улики',[1,1.5,3,6]],['Не буди Вепря',[1.25,1.56,2.44,3.9]],['Нычка',[2.88,4.8,8.64]],['Замес',[1.9]]]),m=pick(g[1]);feed(pick(BOTS),g[0],r2(pick([5,10,20,25,35])*m),m)}

/* экраны */
let A={},TM=[],CUR='lobby',RM=null;
const SCR={};
const hnow=()=>Date.now()+(RM?RM.off:0);
const later=(fn,ms)=>{const id=setTimeout(fn,ms);TM.push(()=>clearTimeout(id));return id};
const every=(fn,ms)=>{const id=setInterval(fn,ms);TM.push(()=>clearInterval(id))};
const view=h=>{$('#app').innerHTML=h;post()};
function go(n,arg){const ex=A.exit;A={};if(ex)try{ex()}catch(e){}const t=TM;TM=[];t.forEach(x=>x());CUR=n;closeM();SCR[n](arg);nav();scrollTo(0,0);const a=$('#app');a.classList.remove('in');void a.offsetWidth;a.classList.add('in')}
const TABS=[['lobby','Игры','games'],['gang','Шайка','gang'],['inv','Вещдоки','inv'],['shop','Лавка','shop'],['me','Я','me']];
function nav(){const t=TABS.some(x=>x[0]==CUR)?CUR:'lobby',n=S.inv.filter(i=>!i.st).length;$('#nav').innerHTML='<div>'+TABS.map(x=>`<button data-a='go' data-v='${x[0]}' class='${x[0]==t?'on':''}'>${ic(x[2])}<span>${x[1]}${x[0]=='inv'&&n?' · '+n:''}</span></button>`).join('')+'</div>'}
const GA={go:v=>go(v),close:closeM,
 fair(){modal(`<div class='hd t2'>Честная игра</div><p class='mt'>Перед раундом выбирается сид, и ты видишь его хеш SHA-256. Исход раунда считается только из сида. После раунда сид открывается: посчитай хеш сам и сверь с тем, что видел до ставки. Подменить исход после ставки нельзя.</p><p class='mt mut'>Хеш: ${FR&&FR.hash||'появится перед раундом'}</p><p class='mut'>Сид: ${FR&&FR.done?FR.seed:'откроется после раунда'}</p><p class='mt mut'>В демо роль сервера играет браузер: твой или хозяина стола.</p><button class='btn dk' data-a='close'>Понятно</button>`)},
 name(){modal(`<div class='hd t2'>Как тебя звать за столом</div><input id='nmi' class='inp' maxlength='14' value='${esc(myName())}'><button class='btn' data-a='nameok'>Сохранить</button>`)},
 nameok(){const v=esc($('#nmi').value||'').trim().slice(0,14);if(v){S.name=v;save();if(typeof tName=='function')tName()}closeM();if(A.rd2)A.rd2()}};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const fn=A[el.dataset.a]||GA[el.dataset.a];if(fn){snd('tap');fn(el.dataset.v,el,e)}});

/* общие куски экранов */
const hdr=(t,sub,b)=>`<div class='top'><button class='back' data-a='go' data-v='${b||'lobby'}'>‹</button><div><div class='hd t1'>${t}</div><div class='mut'>${sub||''}</div></div></div>`;
const say=(id,q,sub,mood)=>`<div class='say ${mood||''}'>${face(id,78)}<div class='bub'><b>«${q}»</b><span class='mut'>${sub||''}</span></div></div>`;
const seg=(a,opts,cur,lb)=>`<div class='seg'>${opts.map(o=>`<button data-a='${a}' data-v='${o}' class='${o==cur?'on':''}'>${lb?lb(o):o}</button>`).join('')}</div>`;
const lab=(t,n,c)=>`<div class='lab'>${t}<span class='${c||'mut'}'>${n||''}</span></div>`;
const tbar=(dl,tot)=>`<div class='timer'><i style='animation-duration:${tot}s;animation-delay:${r2(Math.max(0,(dl-hnow())/1000)-tot)}s'></i></div>`;

/* мешки «Тихого часа» живут в настоящем времени, пока ты в других играх или вообще не здесь */
const bagM=(b,t)=>Math.pow(2,((t||Date.now())-b.t0)/b.T);
let BOOT=1;const AWAY=[];
const note=(t,c)=>{if(BOOT)AWAY.push(t);else toast(t,c)};
function tick(){let ch=0;const now=Date.now();
 S.bags=S.bags.filter(b=>{const m=bagM(b,now),lim=Math.min(b.auto||1e9,b.cap);
  if(b.bust<=lim){if(m>=b.bust){note(`Ворон уснул на ${mx(b.bust)}: мешок ${st(b.s)} пропал`,'bad');if(CUR=='tihiy'&&!BOOT)fx('siren');ch=1;return false}}
  else if(m>=lim){const p=r2(b.s*lim*.97);note(`Автосбор на ${mx(lim)}: +${st(p)}`,'win');pay(p,'Тихий час',lim*.97);ch=1;return false}
  const d=Math.floor(Math.log2(m));if(d>b.d){b.d=d;ch=ch||2;if(!BOOT)toast(`Мешок удвоился: уже ${mx(Math.pow(2,d))}. Ворон молчит.`)}
  return true});
 if(BOOT){BOOT=0;if(AWAY.length)modal(`<div class='hd t2'>Пока тебя не было</div>${AWAY.map(t=>`<p class='mt'>${t}</p>`).join('')}<button class='btn' data-a='close'>Понятно</button>`)}
 if(ch){save();if(ch==1&&A.bags)A.bags()}}
