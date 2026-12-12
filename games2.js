'use strict';
/* НЫЧКА: 9 мест, обыск стоит H / (0,96 × закрытых мест), прячущему идут взносы минус 2% */
const PLACES=['За печкой','В сундуке','Под матрасом','На чердаке','В шкафу','В подполе','За часами','В бочке','В сапоге'];
const nyPrice=(H,m)=>r2(H/(.96*m));
/* своя нычка живёт сама: шайка ищет, даже если ты ушёл на другой экран или закрыл вкладку */
function nyStep(){const y=S.ny,m=9-y.o.length,c=pick([0,1,2,3,4,5,6,7,8].filter(x=>!y.o.includes(x))),n=pick(BOTS),fee=r2(nyPrice(y.H,m)*.98);y.fee=r2(y.fee+fee);y.nt=Date.now()+1900;
 if(c==y.pos){y.lg.unshift(`${n}: нычка нашлась ${PLACES[c].toLowerCase()}. Сумма ${st(y.H)} уходит туда, взнос +${st(fee)} тебе.`);nyEnd(0)}
 else{y.o.push(c);y.lg.unshift(`${n}: ${PLACES[c].toLowerCase()} пусто. Взнос +${st(fee)} тебе.`);if(m==2)nyEnd(1)}
 save();return c}
function nyEnd(surv){const y=S.ny,p=r2(y.fee+(surv?y.H:0)),d=r2(p-y.H);y.done=1;y.surv=surv;pay(p,surv?'Нычка':'',p/y.H);
 if(CUR!='nychka'||BOOT)note(`Твоя нычка доиграна: ${surv?'выжила':'её нашли'}, итог ${d>=0?'+':'−'}${st(Math.abs(d))}`,d>=0?'win':'bad')}
function nyTick(){if(S.ny&&!S.ny.done&&Date.now()>=S.ny.nt){const c=nyStep();if(CUR=='nychka'&&A.nyr)A.nyr(c)}}
function nyBoot(){while(S.ny&&!S.ny.done)nyStep()}
let nH=100,nMode=0;
SCR.nychka=()=>{
 let T=null,sel=-1,res='',fl=-1;
 const mk=()=>{const pos=ri(9),o=[],n=ri(5);while(o.length<n){const c=ri(9);if(c!=pos&&!o.includes(c))o.push(c)}return{n:pick(BOTS),H:pick([50,100,250,500]),pos,o}};
 let list=[mk(),mk(),mk()];
 const grid=(x,act)=>`<div class='hide'>${PLACES.map((p,c)=>{const no=x.o.includes(c),hit=x.done&&c==x.pos;return`<button ${act&&!no&&!x.done?`data-a='cell' data-v='${c}'`:'disabled'} class='${no?'no':hit?'hit':c==sel&&act?'on':''}${c==fl?' flip':''}'><b>${no?'×':hit?'★':'?'}</b>${no?'пусто':p}</button>`}).join('')}</div>`;
 function draw(){
  const y=S.ny;
  let h=hdr('Нычка',nMode?'Спрячь звёзды: остальные платят за обыск':T?`Прячет ${T.n} · внутри ${st(T.H)} · обысков уже ${T.o.length}`:'Девять мест, тап, ответ')
   +say('laska','Спрячу так, что сама не найду.','Место выбрал жребий. Где нычка, не знает даже Ласка.')+seg('mode',[0,1],nMode,o=>o?'Прятать':'Искать');
  if(!nMode){
   if(!T)h+=lab('Чужие нычки','выигрыш к цене обыска: от ×1,92 до ×8,64')+list.map((x,j)=>`<button class='card row mt st' style='--i:${j}' data-a='pickn' data-v='${j}'><i class='av'>${x.n[0]}</i><div class='grow'><b>Прячет ${x.n}</b><div class='mut'>закрытых мест ${9-x.o.length} · обыск ${st(nyPrice(x.H,9-x.o.length))}</div></div><b class='pr gold'>${st(x.H)}</b></button>`).join('')
    +`<button class='btn gh' data-a='friends'>Нычка для друзей<small>живой стол по ссылке: один прячет, остальные ищут</small></button>`;
   else{const m=9-T.o.length;h+=grid(T,1);
    if(T.done)h+=res+`<button class='btn' data-a='backl'>К другим нычкам</button>`;
    else h+=`<div class='g2'><div class='cell'><span>Шанс найти</span><b>${pc(1/m)}</b></div><div class='cell'><span>Найдёшь</span><b class='gold'>${st(T.H)}</b></div></div><button class='btn' data-a='search' ${sel<0?'disabled':''}>${sel<0?'Выбери место':'Обыскать «'+PLACES[sel]+'» за '+st(nyPrice(T.H,m))}<small>выигрыш к цене ${mx(.96*m)} · возврат 96%</small></button><button class='btn dk' data-a='backl'>К другим нычкам</button>`}
  }else if(!y)h+=lab('Сколько прячем','в среднем прячущий в плюсе на 1,85% суммы')+seg('stake',[50,100,250,500],nH)
    +`<div class='card tb'><div class='tr'><span>Цена первого обыска</span><b>${st(nyPrice(nH,9))}</b></div><div class='tr'><span>Цена последнего, восьмого</span><b>${st(nyPrice(nH,2))}</b></div><div class='tr'><span>Тебе с каждого взноса</span><b>98%</b></div><div class='tr'><span>Нашли нычку</span><b>сумма уходит нашедшему</b></div><div class='tr'><span>Не нашли за 8 обысков</span><b>сумма и взносы твои</b></div></div><button class='btn' data-a='hideit'>Спрятать ${st(nH)}</button>`;
  else{const d=r2(y.fee+(y.surv?y.H:0)-y.H);
   h+=grid(y,0)+`<div class='g2'><div class='cell'><span>Спрятано</span><b>${st(y.H)}</b></div><div class='cell'><span>Взносы тебе</span><b class='gold'>+${st(y.fee)}</b></div></div>`
    +(y.done?resB('laska',d>=0?'win':'bad',y.surv?'Нычка выжила':'Нычку нашли',(d>=0?'+':'−')+st(Math.abs(d)),(y.surv?'Сумма вернулась, все взносы твои.':'Сумма ушла нашедшему, взносы остались тебе.')+' Итог против спрятанного.')+`<button class='btn' data-a='newh'>Спрятать ещё</button>`
     :`<div class='wind'>Нычка лежит. В демо шайка обыскивает её раз в пару секунд, даже если ты уйдёшь в другую игру.</div>`)
    +`<div class='card mt'>${y.lg.map(l=>`<div class='logl'>${l}</div>`).join('')||`<div class='mut'>Пока никто не искал</div>`}</div>`}
  if(nMode&&y)fairSet(y.hash,y.done?y.seed:'',y.c,y.n);
  view(h+(nMode&&y?fairEl():''));fl=-1;
 }
 A.nyr=c=>{if(!nMode)return;fl=c;snd('flip');draw();if(S.ny&&S.ny.done)fx(S.ny.surv?'win':'siren')};
 A.mode=v=>{nMode=+v;draw()};
 A.stake=v=>{nH=+v;draw()};
 A.pickn=v=>{T=list[v];sel=-1;res='';draw()};
 A.backl=()=>{if(T&&T.done)list[list.indexOf(T)]=mk();T=null;draw()};
 A.cell=v=>{sel=+v;draw()};
 A.friends=()=>go('table',{game:'nychka'});
 A.search=()=>{if(sel<0||T.done)return;const m=9-T.o.length,pr=nyPrice(T.H,m);if(!charge(pr))return;fl=sel;snd('flip');
  if(sel==T.pos){T.done=1;pay(T.H,'Нычка',.96*m);fx(m>4?'big':'win');res=resB('laska','win','Нашёл нычку','+'+st(T.H),`Обыск стоил ${st(pr)}. Взносы всех искавших получил ${T.n}.`)}
  else{T.o.push(sel);if(m==2){T.done=1;res=resB('laska','bad','Нычка выжила','−'+st(pr),`Восемь обысков мимо: ${T.n} забирает сумму и взносы. Нычка была ${PLACES[T.pos].toLowerCase()}.`)}else toast('Пусто. Это место теперь открыто для всех.')}
  sel=-1;draw()};
 A.hideit=()=>{if(S.ny&&!S.ny.done||!charge(nH))return;const R=newRound(),y=S.ny={H:nH,pos:Math.floor(R.next()*9),o:[],fee:0,lg:[],nt:Date.now()+1900,seed:R.seed,hash:R.hash||'',done:0,c:R.cs,n:R.n};save();sha(R.seed).then(x=>{y.hash=x;save();if(CUR=='nychka'&&S.ny==y)fairSet(x,'');fairUp()});draw()};
 A.newh=()=>{S.ny=null;save();draw()};
 draw();
};

/* ТИХИЙ ЧАС: шанс дожить до ×m равен 1/m, выплата ставка × m × 0,97. Быстрый и дневной режимы идут в настоящем времени */
const TQ=[[10000,'Демо','10 секунд'],[900000,'Быстрый','15 минут'],[21600000,'Дневной','6 часов']];
let tS=25,tMode=0,tAuto=0;
SCR.tihiy=()=>{
 const capOf=s=>Math.min(100,r2((W/s+1)/.97)),seen={};
 const left=ms=>{const s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),z=x=>(x<10?'0':'')+x;return h?h+':'+z(m)+':'+z(s%60):m+':'+z(s%60)};
 function chart(b,m){const c=$('#bc'+b.id);if(!c)return;const x=c.getContext('2d'),w=c.width,h=c.height,L=Math.log2(m),pt=k=>[k*(w-14)+4,h-6-(Math.pow(2,L*k)-1)/(m-1+1e-6)*(h-22)];
  x.clearRect(0,0,w,h);x.beginPath();x.moveTo(4,h);for(let i=0;i<=40;i++){const p=pt(i/40);x.lineTo(p[0],p[1])}x.lineTo(w-10,h);x.closePath();x.fillStyle='rgba(246,130,31,.15)';x.fill();
  x.beginPath();for(let i=0;i<=40;i++){const p=pt(i/40);i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}x.strokeStyle='#f6821f';x.lineWidth=4;x.lineJoin='round';x.stroke();
  const e=pt(1),r=7+Math.sin(Date.now()/160)*2.5;x.beginPath();x.arc(e[0],e[1],r+6,0,7);x.fillStyle='rgba(240,194,75,.25)';x.fill();x.beginPath();x.arc(e[0],e[1],r,0,7);x.fillStyle='#f0c24b';x.fill()}
 function upd(){const now=Date.now();S.bags.forEach(b=>{const e=$('#bm'+b.id);if(!e)return;const m=Math.min(bagM(b,now),b.cap),d=Math.floor(Math.log2(m)),k=Math.log2(m)%1;
  e.textContent=mx(m);$('#bp'+b.id).textContent=st(b.s*m*.97);$('#bb'+b.id).style.width=(k*100)+'%';$('#bt'+b.id).textContent=m>=b.cap?'потолок мешка':'до удвоения '+left((1-k)*b.T);chart(b,m);
  if(seen[b.id]!=null&&d>seen[b.id]){snd('up');kick(e.closest('.bagc'),'dbl')}seen[b.id]=d})}
 function draw(){
  let h=hdr('Тихий час','Мешок растёт сам, пока Ворон не уснул')+say('voron','Мешок растёт, пока я не сплю.','Шанс дожить до ×m равен 1/m. Забрать можно в любой момент: ставка × множитель × 0,97. Быстрый и дневной мешки растут в настоящем времени: закрой вкладку, вернись позже.');
  h+=S.bags.map((b,j)=>`<div class='card bagc mt'><div class='row sp'><span class='chip or'>Мешок ${j+1} · ${TQ[b.q][1]}</span><span class='mut'>ставка ${st(b.s)} · потолок ${mx(b.cap)}${b.auto?' · автосбор '+mx(Math.min(b.auto,b.cap)):''}</span></div><div class='row'>${c3('sack',74,'tb'+b.id)}<div class='grow'><div class='big' id='bm${b.id}'></div><div class='mut' id='bt${b.id}'></div></div></div><canvas class='chart' id='bc${b.id}' width='640' height='130'></canvas><div class='bar'><i id='bb${b.id}'></i></div><div class='mut'>удвоение раз в ${TQ[b.q][2]}</div><button class='btn' data-a='take' data-v='${b.id}'>Забрать <span id='bp${b.id}'></span></button></div>`).join('');
  if(S.bags.length<3)h+=`<div class='card mt'><div class='hd t2'>Оставить мешок ${S.bags.length+1} из 3</div>${lab('Ставка','потолок мешка '+mx(capOf(tS)))}${seg('stake',[10,25,50,100],tS)}${lab('Режим','удвоение раз в…')}${seg('mode',[0,1,2],tMode,o=>TQ[o][1]+`<small>${TQ[o][2]}</small>`)}${lab('Автосбор','заберёт сам на цели')}${seg('auto',[0,2,3,5,10],tAuto,o=>o?'×'+o:'нет')}<button class='btn' data-a='put'>Оставить мешок · ${st(tS)}</button></div>`;
  view(h+`<p class='mut foot'>В игре бот пишет в чат на каждом удвоении и когда Ворон уснул. В демо без бота: итог покажем, когда вернёшься.</p>`+fairEl());upd();
 }
 A.bags=draw;
 A.stake=v=>{tS=+v;draw()};A.mode=v=>{tMode=+v;draw()};A.auto=v=>{tAuto=+v;draw()};
 A.put=()=>{if(S.bags.length>2||!charge(tS))return;const R=newRound();S.bags.push({id:S.id++,s:tS,q:tMode,T:TQ[tMode][0],t0:Date.now(),bust:1/(1-R.next()),auto:tAuto,cap:capOf(tS),d:0,sd:R.seed,c:R.cs,n:R.n});R.bg=1;save();snd('stamp');draw()};
 A.take=(v,el)=>{const b=S.bags.find(x=>x.id==v);if(!b)return;const m=Math.min(bagM(b),b.cap);if(m>=b.bust)return tick();S.bags=S.bags.filter(x=>x!=b);fairBag(b);const p=r2(b.s*m*.97);pay(p,'Тихий час',m*.97);fx(m>=4?'big':'win',el);toast(`Забрал мешок на ${mx(m)}: +${st(p)}`,p>b.s?'win':'');draw()};
 every(upd,120);
 draw();
};

/* ТОРГ: потолок Жука задан до раунда, две попытки назвать цену */
const TV=[0,1.2,1.5,2,3,5,10,25,50],TG=[['Хлам',.5,[.5797,.1253,.0756,.0851,.0908,.0285,.0094,.003,.0026]],['Товар',.3,[.4509,.1366,.1013,.1128,.1549,.0285,.0094,.003,.0026]],['Горячее',0,[.3381,.1319,.1155,.136,.235,.0285,.0094,.003,.0026]]];
let gS=25,gL=1,gHist=[];
SCR.torg=arg=>{
 const item=arg&&arg.item;let s=item?item.v:gS,ph=0,C=0,ref=1e9,sel=0,res='',busy=0,mood='',stamp='',q='Назови цену. У меня в голове потолок.';
 const tx=t=>'×'+f(t),pr=t=>{const p=TG[gL][2];let a=0,b=0;TV.forEach((v,j)=>{if(v<ref){b+=p[j];if(v>=t)a+=p[j]}});return a/b};
 const tags=(arr,act)=>`<div class='g4'>${arr.map(t=>{const lock=s*(t-1)>W,no=t>=ref;return`<button class='tag${t==sel&&act?' on':''}${no?' no':''}${lock?' lock':''}' data-a='tag' data-v='${t}' ${act&&!busy&&!lock&&!no?'':'disabled'}><b>${tx(t)}</b><span>${st(s*t)}</span><small>${no?'отказ':lock?'выше потолка':'шанс '+pc(pr(t),2)}</small></button>`}).join('')}</div>`;
 function draw(){
  let h=hdr('Торг',`Ставка ${item?'подарком на ':''}${st(s)} · две попытки назвать цену`)+say('zhuk',q,busy?`Жук считает в уме<span class='dots'><i>.</i><i>.</i><i>.</i></span>`:'Потолок цены Жук задумал до раунда. После раунда он его покажет.',mood)+stamp;
  if(!ph){
   if(!item)h+=lab('Ставка',`ценник выше потолка ${f(W)} ★ закрыт`)+seg('stake',[10,25,40,100],s);
   h+=lab('Лот','выкуп, если оба раза отказ')+seg('lot',[0,1,2],gL,o=>TG[o][0]+`<small>выкуп ${tx(TG[o][1])}</small>`);
  }
  h+=lab('Мечта',ph>1?'сыграна':'первая попытка')+tags([5,10,25,50],ph==1)+lab('Цена',ph==2?'шансы пересчитаны':'вторая попытка')+tags([1.2,1.5,2,3],ph==2);
  if(!ph)h+=`<button class='btn' data-a='start'>Начать торг · ${st(s)}</button><p class='mut foot'>Вышел посреди торга: Жук выкупает лот по цене выкупа.</p>`;
  else if(ph<3)h+=`<div class='cell mt'><span>Откажет ${ph==1?'оба раза':'снова'}: Жук выкупит лот за ${tx(TG[gL][1])}</span><b>${st(s*TG[gL][1])}</b></div><button class='btn' data-a='ask' ${sel&&!busy?'':'disabled'}>${busy?'Жук думает…':sel?'Назвать '+tx(sel)+' · '+st(s*sel):'Выбери ценник'}<small>Жук согласится, если его потолок не ниже ценника</small></button>`;
  else h+=res;
  if(gHist.length)h+=lab('Потолки Жука в прошлых раундах')+`<div class='row tags'>${gHist.map(c=>`<span class='chip${c>=5?' or':''}'>${c?tx(c):'ниже ×1,2'}</span>`).join('')}</div>`;
  view(h+fairEl());stamp='';
 }
 function fin(t){
  ph=3;busy=0;fairDone();liveSet(null);const m=t||TG[gL][1],p=r2(s*m);if(p)pay(p,t?'Торг':'',m);if(t)fx(t>=5?'big':'win');else snd('lose');gHist.unshift(C);if(gHist.length>6)gHist.length=6;
  q=t?'По рукам.':'Беру по своей цене. Без обид.';mood=t?'win':'bad';snd('stamp');stamp=`<div class='c'><div class='stamp${t?'':' rd'}'>${t?'По рукам':'Выкуп'}</div></div>`;
  res=resB('zhuk',p>=s?'win':'bad',t?'Сделка на '+tx(t):'Жук выкупил лот за '+tx(m),(p>=s?'+':'')+st(p),`Потолок Жука был ${C?tx(C):'ниже ×1,2'}. Ставка ${st(s)}, выплата ${st(p)}.`)+`<button class='btn' data-a='again'>Ещё раз</button>`;draw();
 }
 A.stake=v=>{gS=s=+v;draw()};
 A.lot=v=>{gL=+v;draw()};
 A.start=()=>{if(item){if(!S.inv.some(x=>x.id==item.id&&!x.st))return go('inv');S.inv=S.inv.filter(x=>x.id!=item.id);save();nav()}else if(!charge(s))return;
  const R=newRound(),p=TG[gL][2];let u=R.next(),j=0;while(j<8&&u>=p[j]){u-=p[j];j++}C=TV[j];ph=1;sel=0;ref=1e9;mood='';liveSet('Торг',s*TG[gL][1]);draw()};
 A.tag=v=>{if(!busy){sel=+v;draw()}};
 A.ask=()=>{if(!sel||ph>2||busy)return;busy=1;mood='think';q='Хм…';draw();
  later(()=>{if(C>=sel)return fin(sel);if(ph==1){busy=0;ref=sel;q=sel==5?'Пятикратно не дам. Называй по делу.':'Столько не дам. Называй по делу.';mood='bad';sel=0;ph=2;snd('stamp');stamp=`<div class='c'><div class='stamp rd'>Отказ</div></div>`;draw()}else fin(0)},950)};
 A.again=()=>go('torg');
 A.exit=()=>{if(ph!=1&&ph!=2)return;const t=busy&&C>=sel?sel:0,m=t||TG[gL][1],p=r2(s*m);liveSet(null);if(p)pay(p,t?'Торг':'',m);toast(t?`Жук согласился на ${tx(t)}: +${st(p)}`:`Ты ушёл с торга: Жук выкупил лот за ${st(p)}`,p>=s?'win':'')};
 draw();
};
