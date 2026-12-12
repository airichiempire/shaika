'use strict';
/* НЫЧКА: 9 мест, обыск стоит H / (0,96 × закрытых мест), прячущему идут взносы минус 2% */
const PLACES=['За печкой','В сундуке','Под матрасом','На чердаке','В шкафу','В подполе','За часами','В бочке','В сапоге'];
let nH=100,nMode=0;
SCR.nychka=()=>{
 let T=null,sel=-1,mine=null,log=[],res='',tid=0,bg=0;
 const price=(H,m)=>r2(H/(.96*m));
 const mk=()=>{const pos=ri(9),o=[],n=ri(5);while(o.length<n){const c=ri(9);if(c!=pos&&!o.includes(c))o.push(c)}return{n:pick(BOTS),H:pick([50,100,250,500]),pos,o}};
 let list=[mk(),mk(),mk()];
 const grid=(x,act)=>`<div class='hide'>${PLACES.map((p,c)=>{const no=x.o.includes(c),hit=x.done&&c==x.pos;return`<button ${act&&!no&&!x.done?`data-a='cell' data-v='${c}'`:'disabled'} class='${no?'no':hit?'hit':c==sel&&act?'on':''}'><b>${no?'×':hit?'★':'?'}</b>${no?'пусто':p}</button>`}).join('')}</div>`;
 function draw(){
  let h=hdr('Нычка',nMode?'Спрячь звёзды: остальные платят за обыск':T?`Прячет ${T.n} · внутри ${st(T.H)} · обысков уже ${T.o.length}`:'Девять мест, тап, ответ')
   +say('laska','Спрячу так, что сама не найду.','Место выбрал жребий. Где нычка, не знает даже Ласка.')+seg('mode',[0,1],nMode,o=>o?'Прятать':'Искать');
  if(!nMode){
   if(!T)h+=`<div class='lab'>Чужие нычки<span class='mut'>выигрыш к цене обыска: от ×1,92 до ×8,64</span></div>`+list.map((x,j)=>`<button class='card row mt' data-a='pickn' data-v='${j}'><i class='av'>${x.n[0]}</i><div class='grow'><b>Прячет ${x.n}</b><div class='mut'>закрытых мест ${9-x.o.length} · обыск ${st(price(x.H,9-x.o.length))}</div></div><b class='pr gold'>${st(x.H)}</b></button>`).join('');
   else{const m=9-T.o.length;h+=grid(T,1);
    if(T.done)h+=res+`<button class='btn' data-a='backl'>К другим нычкам</button>`;
    else h+=`<div class='g2'><div class='cell'><span>Шанс найти</span><b>${pc(1/m)}</b></div><div class='cell'><span>Найдёшь</span><b class='gold'>${st(T.H)}</b></div></div><button class='btn' data-a='search' ${sel<0?'disabled':''}>${sel<0?'Выбери место':'Обыскать «'+PLACES[sel]+'» за '+st(price(T.H,m))}<small>выигрыш к цене ${mx(.96*m)} · возврат 96%</small></button><button class='btn dk' data-a='backl'>К другим нычкам</button>`}
  }else if(!mine)h+=`<div class='lab'>Сколько прячем<span class='mut'>в среднем прячущий в плюсе на 1,85% суммы</span></div>`+seg('stake',[50,100,250,500],nH)
    +`<div class='card tb'><div class='tr'><span>Цена первого обыска</span><b>${st(price(nH,9))}</b></div><div class='tr'><span>Цена последнего, восьмого</span><b>${st(price(nH,2))}</b></div><div class='tr'><span>Тебе с каждого взноса</span><b>98%</b></div><div class='tr'><span>Нашли нычку</span><b>сумма уходит нашедшему</b></div><div class='tr'><span>Не нашли за 8 обысков</span><b>сумма и взносы твои</b></div></div><button class='btn' data-a='hideit'>Спрятать ${st(nH)}</button>`;
  else h+=grid(mine,0)+`<div class='g2'><div class='cell'><span>Спрятано</span><b>${st(mine.H)}</b></div><div class='cell'><span>Взносы тебе</span><b class='gold'>+${st(mine.fee)}</b></div></div>`+(mine.done?res+`<button class='btn' data-a='newh'>Спрятать ещё</button>`:`<div class='wind'>Нычка лежит. В демо шайка обыскивает её раз в пару секунд.</div>`)
    +`<div class='card mt'>${log.map(l=>`<div class='logl'>${l}</div>`).join('')||`<div class='mut'>Пока никто не искал</div>`}</div>`;
  view(h+(nMode&&mine?fairEl():''));
 }
 function stepH(){
  const m=9-mine.o.length,c=pick([0,1,2,3,4,5,6,7,8].filter(x=>!mine.o.includes(x))),n=pick(BOTS),fee=r2(price(mine.H,m)*.98);mine.fee=r2(mine.fee+fee);
  if(c==mine.pos){log.unshift(`${n}: нычка нашлась ${PLACES[c].toLowerCase()}. Сумма ${st(mine.H)} уходит туда, взнос +${st(fee)} тебе.`);endH(0)}
  else{mine.o.push(c);log.unshift(`${n}: ${PLACES[c].toLowerCase()} пусто. Взнос +${st(fee)} тебе.`);if(m==2)endH(1)}
  if(!bg)draw();
 }
 function endH(surv){
  mine.done=1;fairDone();const p=r2(mine.fee+(surv?mine.H:0)),d=r2(p-mine.H);pay(p,surv?'Нычка':'',p/mine.H);if(surv&&!bg)fx('win');
  res=`<div class='res ${d>=0?'win':'bad'}'><div class='hd'>${surv?'Нычка выжила':'Нычку нашли'}</div><div class='big'>${d>=0?'+':'−'}${st(Math.abs(d))}</div><p>${surv?'Сумма вернулась, все взносы твои.':'Сумма ушла нашедшему, взносы остались тебе.'} Итог против спрятанного.</p></div>`;
  if(bg)toast(`Нычка доиграна без тебя: ${d>=0?'+':'−'}${st(Math.abs(d))}`,d>=0?'win':'bad');
 }
 const loop=()=>{tid=setTimeout(()=>{stepH();if(!mine.done)loop()},1900)};
 A.mode=v=>{nMode=+v;draw()};
 A.stake=v=>{nH=+v;draw()};
 A.pickn=v=>{T=list[v];sel=-1;res='';draw()};
 A.backl=()=>{if(T&&T.done)list[list.indexOf(T)]=mk();T=null;draw()};
 A.cell=v=>{sel=+v;draw()};
 A.search=()=>{if(sel<0||T.done)return;const m=9-T.o.length,pr=price(T.H,m);if(!charge(pr))return;
  if(sel==T.pos){T.done=1;pay(T.H,'Нычка',.96*m);fx('win');res=`<div class='res win'><div class='hd'>Нашёл нычку</div><div class='big'>+${st(T.H)}</div><p>Обыск стоил ${st(pr)}. Взносы всех искавших получил ${T.n}.</p></div>`}
  else{T.o.push(sel);if(m==2){T.done=1;res=`<div class='res bad'><div class='hd'>Нычка выжила</div><div class='big'>−${st(pr)}</div><p>Восемь обысков мимо: ${T.n} забирает сумму и взносы. Нычка была ${PLACES[T.pos].toLowerCase()}.</p></div>`}else toast('Пусто. Это место теперь открыто для всех.')}
  sel=-1;draw()};
 A.hideit=()=>{if(!charge(nH))return;const R=newRound();mine={H:nH,pos:Math.floor(R.next()*9),o:[],fee:0};log=[];res='';draw();loop()};
 A.newh=()=>{mine=null;draw()};
 TM.push(()=>{clearTimeout(tid);bg=1;while(mine&&!mine.done)stepH()});
 draw();
};

/* ТИХИЙ ЧАС: шанс дожить до ×m равен 1/m, выплата ставка × m × 0,97 */
const TQ=[[10000,'Быстрый','15 минут'],[45000,'Дневной','6 часов']];
let tS=25,tMode=0,tAuto=0;
SCR.tihiy=()=>{
 const capOf=s=>Math.min(100,r2((W/s+1)/.97));
 function upd(){const now=Date.now();S.bags.forEach(b=>{const e=$('#bm'+b.id);if(!e)return;const m=Math.min(bagM(b,now),b.cap);e.textContent=mx(m);$('#bp'+b.id).textContent=st(b.s*m*.97);$('#bb'+b.id).style.width=(Math.log2(m)%1*100)+'%'})}
 function draw(){
  let h=hdr('Тихий час','Мешок растёт сам, пока Ворон не уснул')+say('voron','Мешок растёт, пока я не сплю.','Шанс дожить до ×m равен 1/m. Забрать можно в любой момент: ставка × множитель × 0,97. В демо время сжато: удвоение за 10 или 45 секунд.');
  h+=S.bags.map((b,j)=>`<div class='card bagc mt'><div class='row sp'><span class='chip or'>Мешок ${j+1} · ${TQ[b.q][1]}</span><span class='mut'>ставка ${st(b.s)} · потолок ${mx(b.cap)}${b.auto?' · автосбор '+mx(Math.min(b.auto,b.cap)):''}</span></div><div class='big' id='bm${b.id}'></div><div class='bar'><i id='bb${b.id}'></i></div><div class='mut'>до следующего удвоения · в игре оно раз в ${TQ[b.q][2]}</div><button class='btn' data-a='take' data-v='${b.id}'>Забрать <span id='bp${b.id}'></span></button></div>`).join('');
  if(S.bags.length<3)h+=`<div class='card mt'><div class='hd t2'>Оставить мешок ${S.bags.length+1} из 3</div><div class='lab'>Ставка<span class='mut'>потолок мешка ${mx(capOf(tS))}</span></div>${seg('stake',[10,25,50,100],tS)}<div class='lab'>Режим</div>${seg('mode',[0,1],tMode,o=>TQ[o][1]+`<small>в игре удвоение раз в ${TQ[o][2]}</small>`)}<div class='lab'>Автосбор<span class='mut'>заберёт сам на цели</span></div>${seg('auto',[0,2,3,5,10],tAuto,o=>o?'×'+o:'нет')}<button class='btn' data-a='put'>Оставить мешок · ${st(tS)}</button></div>`;
  view(h+`<p class='mut foot'>Мешки растут, пока ты в других играх. Бот пишет на каждом удвоении и когда Ворон уснул.</p>`+fairEl());upd();
 }
 A.rd=draw;
 A.stake=v=>{tS=+v;draw()};A.mode=v=>{tMode=+v;draw()};A.auto=v=>{tAuto=+v;draw()};
 A.put=()=>{if(S.bags.length>2||!charge(tS))return;const R=newRound();S.bags.push({id:S.id++,s:tS,q:tMode,T:TQ[tMode][0],t0:Date.now(),bust:1/(1-R.next()),auto:tAuto,cap:capOf(tS),d:0});save();draw()};
 A.take=v=>{const b=S.bags.find(x=>x.id==v);if(!b)return;const m=Math.min(bagM(b),b.cap);if(m>=b.bust)return tick();S.bags=S.bags.filter(x=>x!=b);const p=r2(b.s*m*.97);pay(p,'Тихий час',m*.97);fx('win');toast(`Забрал мешок на ${mx(m)}: +${st(p)}`,'win');draw()};
 every(upd,100);
 draw();
};

/* ТОРГ: потолок Жука задан до раунда, две попытки назвать цену */
const TV=[0,1.2,1.5,2,3,5,10,25,50],TG=[['Хлам',.5,[.5797,.1253,.0756,.0851,.0908,.0285,.0094,.003,.0026]],['Товар',.3,[.4509,.1366,.1013,.1128,.1549,.0285,.0094,.003,.0026]],['Горячее',0,[.3381,.1319,.1155,.136,.235,.0285,.0094,.003,.0026]]];
let gS=25,gL=1,gHist=[];
SCR.torg=arg=>{
 const item=arg&&arg.item;let s=item?item.v:gS,ph=0,C=0,ref=1e9,sel=0,res='',q='Назови цену. У меня в голове потолок.';
 const tx=t=>'×'+f(t),pr=t=>{const p=TG[gL][2];let a=0,b=0;TV.forEach((v,j)=>{if(v<ref){b+=p[j];if(v>=t)a+=p[j]}});return a/b};
 const tags=(arr,act)=>`<div class='g4'>${arr.map(t=>{const lock=s*(t-1)>W,no=t>=ref;return`<button class='tag${t==sel&&act?' on':''}${no?' no':''}${lock?' lock':''}' data-a='tag' data-v='${t}' ${act&&!lock&&!no?'':'disabled'}><b>${tx(t)}</b><span>${st(s*t)}</span><small>${no?'отказ':lock?'выше потолка':'шанс '+pc(pr(t),2)}</small></button>`}).join('')}</div>`;
 function draw(){
  let h=hdr('Торг',`Ставка ${item?'подарком на ':''}${st(s)} · две попытки назвать цену`)+say('zhuk',q,'Потолок цены Жук задумал до раунда. После раунда он его покажет.');
  if(!ph){
   if(!item)h+=`<div class='lab'>Ставка<span class='mut'>ценник выше потолка ${f(W)} ★ закрыт</span></div>`+seg('stake',[10,25,40,100],s);
   h+=`<div class='lab'>Лот<span class='mut'>выкуп, если оба раза отказ</span></div>`+seg('lot',[0,1,2],gL,o=>TG[o][0]+`<small>выкуп ${tx(TG[o][1])}</small>`);
  }
  h+=`<div class='lab'>Мечта<span class='mut'>${ph>1?'сыграна':'первая попытка'}</span></div>`+tags([5,10,25,50],ph==1)+`<div class='lab'>Цена<span class='mut'>${ph==2?'шансы пересчитаны':'вторая попытка'}</span></div>`+tags([1.2,1.5,2,3],ph==2);
  if(!ph)h+=`<button class='btn' data-a='start'>Начать торг · ${st(s)}</button>`;
  else if(ph<3)h+=`<div class='cell mt'><span>Откажет ${ph==1?'оба раза':'снова'}: Жук выкупит лот за ${tx(TG[gL][1])}</span><b>${st(s*TG[gL][1])}</b></div><button class='btn' data-a='ask' ${sel?'':'disabled'}>${sel?'Назвать '+tx(sel)+' · '+st(s*sel):'Выбери ценник'}<small>Жук согласится, если его потолок не ниже ценника</small></button>`;
  else h+=res;
  if(gHist.length)h+=`<div class='lab'>Потолки Жука в прошлых раундах</div><div class='row tags'>${gHist.map(c=>`<span class='chip${c>=5?' or':''}'>${c?tx(c):'ниже ×1,2'}</span>`).join('')}</div>`;
  view(h+fairEl());
 }
 function fin(t){
  ph=3;fairDone();const m=t||TG[gL][1],p=r2(s*m);if(p)pay(p,t?'Торг':'',m);if(t)fx('win');gHist.unshift(C);if(gHist.length>6)gHist.length=6;
  q=t?'По рукам.':'Беру по своей цене. Без обид.';
  res=`<div class='res ${p>=s?'win':'bad'}'><div class='hd'>${t?'Сделка на '+tx(t):'Жук выкупил лот за '+tx(m)}</div><div class='big'>${p>=s?'+':''}${st(p)}</div><p>Потолок Жука был ${C?tx(C):'ниже ×1,2'}. Ставка ${st(s)}, выплата ${st(p)}.</p></div><button class='btn' data-a='again'>Ещё раз</button>`;draw();
 }
 A.stake=v=>{gS=s=+v;draw()};
 A.lot=v=>{gL=+v;draw()};
 A.start=()=>{if(item){if(!S.inv.some(x=>x.id==item.id&&!x.st))return go('inv');S.inv=S.inv.filter(x=>x.id!=item.id);save();nav()}else if(!charge(s))return;
  const R=newRound(),p=TG[gL][2];let u=R.next(),j=0;while(j<8&&u>=p[j]){u-=p[j];j++}C=TV[j];ph=1;sel=0;ref=1e9;draw()};
 A.tag=v=>{sel=+v;draw()};
 A.ask=()=>{if(!sel||ph>2)return;if(C>=sel)return fin(sel);if(ph==1){ref=sel;q=sel==5?'Пятикратно не дам. Называй по делу.':'Столько не дам. Называй по делу.';sel=0;ph=2;draw()}else fin(0)};
 A.again=()=>go('torg');
 draw();
};

/* НЕ БУДИ ВЕПРЯ: общий множитель двигают игроки, порог сна задан до раунда */
let pS=25,pAuto=0;
SCR.vepr=()=>{
 let s=pS,ph=0,M=1,Ms=1,cap=100,P=[],ti=0,passes=0,act=null,res='',log='',tid=0,left=0,woke='';
 const stopT=()=>{clearTimeout(tid);clearInterval(tid)},nx=()=>{ti=(ti+1)%P.length};
 function draw(){
  let h=hdr('Не буди Вепря',ph?`Комната на четверых · потолок раунда ${mx(cap)}`:'Вепрь спит на сейфе. Тащит один, растёт у всех');
  if(!ph)h+=say('vepr','Хр-р-р…','Общий множитель двигают сами игроки. Слиток: ×1,25, удаётся в 80%. Мешок: ×2, удаётся в 50%. Разбудили: теряют все, кто остался. Уйти можно в любой момент за ставку × множитель × 0,96.')
   +`<div class='lab'>Ставка<span class='mut'>чем крупнее стол, тем ниже потолок раунда</span></div>`+seg('stake',[10,25,50],s)+`<div class='lab'>Автовыход<span class='mut'>уйдёшь сам, если дорастёт</span></div>`+seg('auto',[0,1.5,2,3,5],pAuto,o=>o?'×'+f(o):'нет')+`<button class='btn' data-a='start'>Сесть за стол · ${st(s)}</button>`;
  else{
   const me=P[0],w=act&&act.w;
   h+=`<div class='big${ph==2&&woke?' red':''}'>${mx(M)}</div><div class='c mut'>общий множитель: растёт у всех, кто остался</div><div class='den${ph==2&&woke?' wake':''}'>${face('vepr',150)}${ph==1?`<span class='zz'>Z z z</span>`:''}</div>`
    +`<div class='pls'>${P.map(p=>`<div class='${act&&act.p==p?'act':''}${p.in?'':' out'}'><b>${p.n}</b>${st(p.s)}<small>${p.in?(act&&act.p==p?(w?'замах: '+(act.k==1?'слиток':'мешок'):'ходит'):'внутри'):p.m?'вышел '+mx(p.m):'попал'}</small></div>`).join('')}</div>`;
   if(ph==2)h+=res;
   else{
    h+=`<div class='wind'>${w?`${act.p.me?'Ты тянешься':act.p.n+' тянется'} за ${act.k==1?'слитком: ×1,25, удаётся в 80%':'мешком: ×2, удаётся в 50%'}<div class='timer'><i style='animation-duration:${me.in?2:.8}s'></i></div>`:act&&act.p.me?`Твой ход: <b id='tl'>${left} с</b> <span class='mut'>в игре на ход 3 секунды</span>`:log||'Раунд начался'}</div>`;
    if(me.in){
     if(act&&act.p.me&&!w)h+=`<div class='g3'><button class='btn dk' data-a='mv' data-v='1'>Слиток<small>×1,25 · 80%</small></button><button class='btn dk' data-a='mv' data-v='2'>Мешок<small>×2 · 50%</small></button><button class='btn dk' data-a='mv' data-v='0'>Пас</button></div>`;
     h+=`<button class='btn' data-a='leave'>Уйти · ${st(me.s*M*.96)}<small>${f(me.s)} × ${f(M,2)} × 0,96</small></button>`;
    }else h+=`<div class='c mut mt'>Ты вышел на ${mx(me.m)}. Раунд доигрывается без тебя.</div><button class='btn dk' data-a='again'>Новый раунд</button>`;
   }
  }
  view(h+fairEl());
 }
 function leave(b){
  if(!b.in||ph!=1)return;b.in=0;b.m=M;
  if(b.me){const p=r2(b.s*M*.96);pay(p,'Не буди Вепря',M*.96);toast(`Ушёл на ${mx(M)}: +${st(p)}`,'win');if(act&&act.p==b&&!act.w){stopT();nx();tid=setTimeout(next,300)}}
  else log=`${b.n} уходит на ${mx(M)}`;
  draw();
 }
 function next(){
  if(ph!=1)return;const alive=P.filter(p=>p.in);
  if(!alive.length)return over(1);
  if(passes>=alive.length)return over(1);
  while(!P[ti].in)nx();
  const p=P[ti];act={p,k:0,w:0};
  if(p.me){left=5;draw();tid=setInterval(()=>{left--;const e=$('#tl');if(e)e.textContent=left+' с';if(left<=0)move(0)},1000)}
  else{const k=p.tg>20?2:rnd()<.12?0:rnd()<.55?1:2;draw();tid=setTimeout(()=>move(k),P[0].in?800:350)}
 }
 function move(k){
  stopT();if(ph!=1||!act)return;const p=act.p;act.k=k;
  if(!k){passes++;log=`${p.n}: пас`;act=null;nx();draw();tid=setTimeout(next,P[0].in?600:300);return}
  passes=0;act.w=1;draw();
  if(k==2)P.forEach(b=>{if(!b.me&&b.in&&b!=p&&rnd()<.18)later(()=>{if(act&&act.w)leave(b)},300+ri(1200))});
  tid=setTimeout(hit,P[0].in?2000:800);
 }
 function hit(){
  const p=act.p,nm=Math.min(M*(act.k==1?1.25:2),cap);act.w=0;
  if(!p.in){act=null;nx();return next()}
  if(nm>Ms){woke=p.n;return over(0)}
  M=nm;log=`${p.me?'Ты берёшь':p.n+' берёт'} ${act.k==1?'слиток':'мешок'}: общий множитель ${mx(M)}`;act=null;
  P.forEach(b=>{if(b.in&&!b.me&&M>=b.tg)leave(b)});
  if(P[0].in&&pAuto&&M>=pAuto)leave(P[0]);
  if(M>=cap)return over(1);
  nx();draw();tid=setTimeout(next,P[0].in?700:300);
 }
 function over(ok){
  stopT();const me=P[0],was=me.in;ph=2;act=null;fairDone();let h;
  if(was&&ok){const p=r2(me.s*M*.96);pay(p,'Не буди Вепря',M*.96);fx('win');h=`<div class='res win'><div class='hd'>${M>=cap?'Потолок раунда':'Все спасовали'}</div><div class='big'>+${st(p)}</div><p>Раунд закрыт на ${mx(M)}: ${f(me.s)} × ${f(M,2)} × 0,96</p></div>`}
  else if(was){fx('siren');h=`<div class='res bad'><div class='hd'>Вепря будит: ${woke}</div><div class='big'>−${st(me.s)}</div><p>Порог сна был ${mx(Ms)}. Попали все, кто остался внутри.</p></div>`}
  else h=`<div class='res win'><div class='hd'>Ты вышел на ${mx(me.m)}</div><div class='big'>+${st(me.s*me.m*.96)}</div><p>${ok?'Раунд закрыт на '+mx(M)+'.':'Потом Вепря будит: '+woke+'. Порог сна был '+mx(Ms)+'.'}</p></div>`;
  P.forEach(p=>{if(p.in){p.in=0;p.m=ok?M:0}});
  res=h+`<button class='btn' data-a='again'>Новый раунд</button>`;draw();
 }
 A.stake=v=>{pS=s=+v;draw()};
 A.auto=v=>{pAuto=+v;draw()};
 A.start=()=>{if(!charge(s))return;const R=newRound(),nm=BOTS.slice().sort(()=>rnd()-.5);
  P=[{n:'Ты',me:1,s,in:1,m:0}].concat([0,1,2].map(j=>({n:nm[j],s:pick([10,20,30,50]),in:1,m:0,tg:pick([1.5,2,2.5,4,6,25])})));
  Ms=1/(1-R.next());cap=Math.min(100,r2((W/P.reduce((a,p)=>a+p.s,0)+1)/.96));M=1;ti=ri(4);passes=0;woke='';log='';ph=1;next()};
 A.mv=v=>{if(ph==1&&act&&act.p.me&&!act.w)move(+v)};
 A.leave=()=>leave(P[0]);
 A.again=()=>go('vepr');
 TM.push(stopT);
 draw();
};
