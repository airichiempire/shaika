'use strict';
/* УЛИКИ: в каждой папке 1 000 000 билетов, возврат 96%. Поля: имя, цена, призы, виды, билеты одиночной папки, билеты связки, цвет */
const FD=[
 ['Карманная',25,[5,10,15,25,50,100,300,1000,2400],'zzkkkkmpm',[428582,226416,155482,97002,51139,26960,9773,3214,1432],[467735,226606,147961,86618,41886,20255,6403,1812,724],'#d9cfb4'],
 ['Протокол',50,[10,25,50,100,250,600,1000,1500,2400],'zkkkmmppm',[571259,223932,110114,54183,21220,8664,5137,3393,2098],[615276,215786,97470,44073,15435,5664,3155,1983,1158],'#e3bd7c'],
 ['Дело',100,[25,50,100,150,300,600,1000,1500,2500],'kkkzmmppp',[501164,239141,113995,73921,35252,16811,9740,6316,3660],[522773,238452,108681,68646,31297,14269,7998,5052,2832],'#f0a23c'],
 ['Том',250,[50,100,250,400,600,1000,1500,2500],'kkzmmppp',[448147,245232,110469,73388,51570,33064,23234,14896],[465522,246902,106688,69382,47868,29988,20689,12961],'#f6821f'],
 ['Сейф',500,[100,250,500,750,1000,1500,2500,2900],'kzzmpppm',[447219,203449,112085,79093,61760,43581,28089,24724],[461125,203612,109685,76388,59094,41154,26089,22853],'#8a8273']];
const ALB=['Кепка','Сова','Серый','Ласка','Ворон','Жук','Лис','Вепрь','Боня','Клык','Тихий','Шкет'];
const kn=(k,v)=>k=='z'?'Звёзды на баланс':k=='k'?'Подарок из каталога':k=='m'?'Подарок с рынка':'Premium на '+(v==1000?'3 месяца':v==1500?'6 месяцев':'год');
const ki=k=>ic(k=='z'||k=='p'?'star':'gift');
const tix=(u,t,n)=>{let x=Math.floor(u*n),j=0;while(x>=t[j]){x-=t[j];j++}return j};

SCR.uliki=arg=>{
 const used=S.free==today();
 view(hdr('Улики','Папки Лиса: состав и шансы видны до открытия')+say('lis','Улики не врут. Шансы тоже.',`Возврат 96%, дому 4%. Главный приз не дороже папки плюс потолок ${f(W)} ★.`)
  +`<div class='card row'><div class='fold' style='--c:#f0e4ca'>день</div><div class='grow'><b class='hd t2'>Папка дня</b><div class='mut'>Бесплатно раз в сутки, вместо бесплатной вылазки. Внутри страница альбома, без звёзд.</div></div><button class='chip ${used?'':'on'}' data-a='free' ${used?'disabled':''}>${used?'завтра':'открыть'}</button></div>`
  +FD.map((F,j)=>{const n=F[2].length-1,ge=F[2].reduce((a,v,i)=>a+(v>=F[1]?F[4][i]:0),0)/1e6;return`<button class='card fc row mt' data-a='fold' data-v='${j}'><div class='fold' style='--c:${F[6]}'>${F[1]}</div><div class='grow'><div class='row sp'><span class='hd'>${F[0]}</span><span class='pr'>${st(F[1])}</span></div><div class='mut'>Главный приз ${st(F[2][n])} · шанс 1 из ${f(Math.round(1e6/F[4][n]))}</div><div class='mut'>Приз не дешевле папки: ${pc(ge)}</div><div class='bar'><i style='width:${ge*100}%'></i></div></div></button>`}).join('')
  +`<p class='mut foot'>В игре батлы «Очная ставка» идут только между живыми игроками, соперника подбирает жребий. Альбом без денежных призов.</p>`);
 A.fold=v=>go('papka',+v);
 A.free=()=>{if(S.free==today())return toast('Бесплатная игра сегодня уже сыграна');S.free=today();const p=ri(24);S.album.push(p);save();go('uliki');
  modal(`<div class='hd t2'>Папка дня</div><p class='mt'>Внутри страница альбома: <b>${ALB[p>>1]}, страница ${p%2+1}</b>. Альбом собирается без денежных призов.</p><button class='btn' data-a='go' data-v='gang'>Открыть альбом</button>`)};
 if(arg&&arg.free&&!used)A.free();
};

SCR.papka=j=>{
 const [nm,P0,V,K,T1,T3,col]=FD[j],up=V.map((v,i)=>i).filter(i=>V[i]>P0),NU=up.reduce((a,i)=>a+T1[i],0),TU=up.map(i=>T1[i]);
 let res='',busy=0;
 const cell=(i,c)=>`<div class='pz${V[i]>=P0?V[i]>=3*P0?i==V.length-1?' t3':' t2':' t1':''} ${c||''}'>${ki(K[i])}<b>${st(V[i])}</b>${K[i]=='z'?'звёзды':K[i]=='k'?'каталог':K[i]=='m'?'рынок':'Premium'}</div>`;
 const base=()=>hdr(nm,`Папка Лиса · ${st(P0)} · 1 000 000 билетов`,'uliki')+`<div class='card row'><div class='fold xl' style='--c:${col}'>${nm}</div><div><div class='big' style='font-size:44px;text-align:left'>${st(P0)}</div><div class='row tags'><span class='chip or'>возврат 96%</span><span class='chip'>дому 4%</span></div></div></div>`;
 const reel=(id,win,pool,d)=>`<div class='reel'><div class='strip' id='${id}' style='--d:${d}s'>${Array.from({length:34},(x,n)=>cell(n==29?win:pool())).join('')}</div></div>`;
 const spin=id=>{const e=$('#'+id),w=e.parentNode.clientWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transform=`translateX(${-(29*90+42-w/2+ri(50)-25)}px)`}))};
 const p1=()=>tix(rnd(),T1,1e6),p3=()=>tix(rnd(),T3,1e6),pu=()=>up[tix(rnd(),TU,NU)];
 function give(i){const v=V[i];if(K[i]=='z'){pay(v,'Улики',v/P0);return null}const it={id:S.id++,v,k:K[i],fr:'Папка «'+nm+'»',st:0};S.inv.unshift(it);S.won=r2(S.won+v);save();nav();feed('Ты','Улики',v,v/P0);return it}
 function prize(list,ttl,note,paid){
  const its=list.map(give).filter(Boolean),sum=its.reduce((a,x)=>a+x.v,0),tot=list.reduce((a,i)=>a+V[i],0);if(tot>=paid*3)fx('win');
  return `<div class='res${tot>=paid?' win':' lo'}'><div class='hd'>${ttl}</div><div class='row' style='justify-content:center;gap:6px;margin:8px 0'>${list.map(i=>cell(i)).join('')}</div><p>${note||''} ${its.length?'Подарки лежат в вещдоках: забери без доплаты, оставь звёздами или поставь в «Торг».':'Звёзды уже на балансе.'}</p>${its.length?`<button class='btn dk' data-a='cash' data-v='${its.map(x=>x.id).join()}'>Оставить звёздами · +${st(sum)}</button>`:''}</div>`;
 }
 function idle(){
  view(base()+res+`<div class='lab'>Что внутри и с каким шансом</div><div class='card'>${V.map((v,i)=>`<div class='it${v>P0?' hi':''}'>${ki(K[i])}<b>${st(v)}</b><span>${kn(K[i],v)}</span><i>${pc(T1[i]/1e6,2)}</i></div>`).join('')}</div>`
   +`<button class='btn' data-a='open'>Открыть за ${st(P0)}</button><button class='btn gh' data-a='tri'>Связка ×3 за ${st(P0*3)}<small>три мелких приза могут уйти на доследование</small></button><button class='btn dk' data-a='duel'>Очная ставка 1 на 1 · ${st(P0)}<small>чей приз дороже, тот забирает оба</small></button>`
   +`<p class='mut foot'>Связка: три папки одной покупкой. Если все три приза дешевле папки, каждая пятая такая связка уходит на доследование: мелочь сгорает, открывается особая папка только с призами дороже папки. Возврат те же 96%.</p>`+fairEl());
 }
 A.open=()=>{if(busy||!charge(P0))return;busy=1;const R=newRound(),i=tix(R.next(),T1,1e6);
  view(base()+reel('r0',i,p1,4)+`<div class='c mut'>Лис листает папку…</div>`+fairEl());spin('r0');
  later(()=>{busy=0;fairDone();res=prize([i],'Выпало','',P0);idle()},4400)};
 A.tri=()=>{if(busy||!charge(P0*3))return;busy=1;const R=newRound(),a=[0,1,2].map(()=>tix(R.next(),T3,1e6)),small=a.every(i=>V[i]<P0),hit=small&&R.next()<.2,sp=hit?up[tix(R.next(),TU,NU)]:-1;
  view(base()+a.map((i,n)=>reel('r'+n,i,p3,3+n*.6)).join('')+`<div class='c mut'>Три папки одной покупкой…</div>`+fairEl());a.forEach((i,n)=>spin('r'+n));
  later(()=>{
   if(!small){busy=0;fairDone();res=prize(a,'Связка','',P0*3);return idle()}
   const three=c=>`<div class='lab' style='justify-content:center'>Выпало три мелких приза</div><div class='row' style='justify-content:center;gap:6px'>${a.map(i=>cell(i,c)).join('')}</div>`;
   view(base()+`<div class='c'>${three('')}<p class='mut mt'>Лис решает, назначать ли доследование: шанс 1 из 5…</p></div>`+fairEl());
   later(()=>{
    if(!hit){busy=0;fairDone();res=prize(a,'Связка: без доследования','Доследование получает каждая пятая связка из трёх мелких призов.',P0*3);return idle()}
    view(base()+`<div class='c'>${three('burn')}<div class='stamp'>Доследование</div><div class='mut'>Мелочь сгорела. Открывается особая папка: только призы дороже папки.</div></div>`+reel('rs',sp,pu,4)+fairEl());spin('rs');
    later(()=>{busy=0;fairDone();res=prize([sp],'Особая папка','Три мелких приза сгорели, вместо них приз из особой папки.',P0*3);idle()},4400);
   },1500);
  },4500)};
 A.duel=()=>{if(busy||!charge(P0))return;busy=1;const R=newRound(),a=tix(R.next(),T1,1e6),b=tix(R.next(),T1,1e6),opp=pick(BOTS);
  view(base()+`<div class='lab'>Ты</div>`+reel('r0',a,p1,3.4)+`<div class='lab'>${opp}<span class='mut'>демо-соперник</span></div>`+reel('r1',b,p1,4.2)+fairEl());spin('r0');spin('r1');
  later(()=>{busy=0;fairDone();
   if(V[a]>V[b])res=prize([a,b],'Очная ставка: твоя взяла',`${opp}: ${st(V[b])}. Ты забираешь оба приза.`,P0);
   else if(V[a]==V[b])res=prize([a],'Очная ставка: ничья','Призы равны, каждый остался при своём.',P0);
   else res=`<div class='res bad'><div class='hd'>Очная ставка: мимо</div><div class='row' style='justify-content:center;gap:6px;margin:8px 0'>${cell(a,'burn')}${cell(b)}</div><p>${opp}: приз дороже, оба приза уходят туда. Дом берёт только свои 4% с папок.</p></div>`;
   idle()},4600)};
 A.cash=v=>{const ids=v.split(',').map(Number),its=S.inv.filter(x=>ids.includes(x.id)&&!x.st);if(!its.length)return;S.inv=S.inv.filter(x=>!its.includes(x));const sum=its.reduce((a,x)=>a+x.v,0);credit(sum);nav();toast(`+${st(sum)} на баланс`,'win');res='';idle()};
 idle();
};

SCR.inv=()=>{
 view(`<div class='hd t1'>Вещдоки</div><div class='mut'>Призы из папок и покупки из лавки. У приза один статус: лежит, ушёл подарком или стоит в игре.</div>`
  +(S.inv.length?`<div class='g2 mt'>${S.inv.map(x=>`<button class='card iv${x.st?' sent':''}' data-a='it' data-v='${x.id}'><div class='row sp'>${ki(x.k)}<span class='pr'>${st(x.v)}</span></div><b>${kn(x.k,x.v)}</b><div class='mut'>${x.fr}</div><span class='chip${x.st?'':' or'}'>${x.st?'ушёл в Telegram':'лежит'}</span></button>`).join('')}</div>`
   :`<div class='card mt c mut'>Пока пусто. Призы из папок Лиса попадают сюда.<button class='btn' data-a='go' data-v='uliki'>К папкам</button></div>`));
 const get=v=>S.inv.find(i=>i.id==v&&!i.st);
 A.it=v=>{const x=get(v);if(!x)return toast('Этот подарок уже ушёл в Telegram. В демо понарошку.');
  modal(`<div class='hd t2'>${kn(x.k,x.v)} · ${st(x.v)}</div><button class='btn' data-a='tg' data-v='${x.id}'>Забрать в Telegram<small>без доплаты · в демо понарошку</small></button>`+(x.shop?'':`<button class='btn dk' data-a='cash' data-v='${x.id}'>Оставить звёздами<small>${st(x.v)} сразу на баланс</small></button><button class='btn dk' data-a='tostake' data-v='${x.id}'>Поставить в «Торг»<small>Жук примет подарок как ставку</small></button>`))};
 A.tg=v=>{const x=get(v);if(!x)return;x.st=1;save();go('inv');toast('Подарок отправлен. В демо понарошку.','win')};
 A.cash=v=>{const x=get(v);if(!x)return;S.inv=S.inv.filter(i=>i!=x);credit(x.v);go('inv');toast(`+${st(x.v)} на баланс`,'win')};
 A.tostake=v=>{const x=get(v);if(x)go('torg',{item:x})};
};

/* ЛАВКА: звезда доходит до нас по 0,013 $, GRAM считаем по 0,76 $ */
const GR=.76/.013;
SCR.shop=()=>{
 const q=g=>Math.round((g+.35)*GR*1.05);let qi=0;
 view(`<div class='hd t1'>Лавка</div><div class='mt'></div>`+say('zhuk','Цена видна заранее. Доплат при выводе нет.','Цена считается от того, во сколько подарок обходится нам.')
  +`<div class='lab'>Витрина Telegram<span class='chip or'>наценка 3%</span></div><div class='g3'>${[[25,'k'],[50,'k'],[100,'k'],[1000,'p'],[1500,'p'],[2500,'p']].map(([v,k])=>`<button class='card sh' data-a='buy' data-v='${v}'>${ki(k)}<b>${k=='p'?'Premium':'Подарок '+v+' ★'}</b><span class='mut'>${k=='p'?kn(k,v).slice(8):'из каталога'}</span><div class='pr'>${st(Math.round(v*1.03))}</div></button>`).join('')}</div>`
  +`<div class='lab'>С рынка под заказ<span class='chip or'>наценка 5%</span></div><div class='g2'>${[20,3].map(g=>`<button class='card sh' data-a='ask' data-v='${g}'>${ic('gift')}<b>Подарок за ${g} GRAM</b><span class='mut'>цена держится 60 секунд</span><div class='pr'>${st(q(g))}</div></button>`).join('')}</div>`
  +`<div class='lab'>Внести свой подарок<span class='chip or'>минус 7%</span></div><div class='card row'><div class='grow mut'>Зачислим минимальную цену коллекции минус 7%. Подарок за 20 GRAM даст ${st(Math.round(20*GR*.93))} на баланс. Эти звёзды можно выводить сразу.</div><button class='chip on' data-a='dep'>внести</button></div>`
  +`<div class='lab'>Как посчитана цена ${st(q(20))}</div><div class='card mut'>Лот 20 GRAM + 0,35 GRAM комиссия площадки = ${f(20.35*.76,2)} $<br>По курсу, по которому звёзды доходят до нас: ${st(Math.round(20.35*GR))}<br>Плюс наценка лавки 5%: итого ${st(q(20))}</div>`
  +`<p class='mut foot'>ⓘ Звёзды с пополнения выводятся через 22 дня. Отыгрыша нет. Вывод только на свой аккаунт.</p>`);
 const add=(v,k)=>{S.inv.unshift({id:S.id++,v,k,fr:'Лавка Жука',st:0,shop:1});save();nav();toast('Куплено. Подарок лежит в вещдоках.','win')};
 A.buy=v=>{v=+v;if(charge(Math.round(v*1.03),1))add(v,v>=1000?'p':'k')};
 A.ask=g=>{g=+g;clearInterval(qi);let left=60;modal(`<div class='hd t2'>Подарок за ${g} GRAM</div><div class='big'>${st(q(g))}</div><p class='mut c'>Купим на рынке под тебя. Цена держится <b id='qt'>60</b> с.</p><button class='btn' data-a='buym' data-v='${g}'>Купить</button>`);
  qi=setInterval(()=>{const e=$('#qt');if(!e)return clearInterval(qi);e.textContent=--left;if(left<=0){clearInterval(qi);closeM();toast('Цена сгорела. Запроси заново.')}},1000)};
 A.buym=g=>{g=+g;if(!$('#qt')||!charge(q(g),1))return;clearInterval(qi);closeM();add(q(g),'m')};
 A.dep=()=>{const v=Math.round(20*GR*.93);credit(v);toast(`Демо: внесли подарок за 20 GRAM, +${st(v)}`,'win')};
 TM.push(()=>clearInterval(qi));
};
