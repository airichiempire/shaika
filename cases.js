'use strict';
/* УЛИКИ: в каждой папке 1 000 000 билетов, возврат 96%. Поля: имя, цена, призы, виды, билеты одиночной папки, билеты связки, цвет */
const FD=[
 ['Карманная',25,[5,10,15,25,50,100,300,1000,2400],'zzkkkkmpm',[428582,226416,155482,97002,51139,26960,9773,3214,1432],[467735,226606,147961,86618,41886,20255,6403,1812,724],'#d9cfb4'],
 ['Протокол',50,[10,25,50,100,250,600,1000,1500,2400],'zkkkmmppm',[571259,223932,110114,54183,21220,8664,5137,3393,2098],[615276,215786,97470,44073,15435,5664,3155,1983,1158],'#e3bd7c'],
 ['Дело',100,[25,50,100,150,300,600,1000,1500,2500],'kkkzmmppp',[501164,239141,113995,73921,35252,16811,9740,6316,3660],[522773,238452,108681,68646,31297,14269,7998,5052,2832],'#f0a23c'],
 ['Том',250,[50,100,250,400,600,1000,1500,2500],'kkzmmppp',[448147,245232,110469,73388,51570,33064,23234,14896],[465522,246902,106688,69382,47868,29988,20689,12961],'#f6821f'],
 ['Сейф',500,[100,250,500,750,1000,1500,2500,2900],'kzzmpppm',[447219,203449,112085,79093,61760,43581,28089,24724],[461125,203612,109685,76388,59094,41154,26089,22853],'#8a8273']];
/* папки в 3D: каждая собрана кодом из коробок, как остальной реквизит. Пятая папка: сейф из «Взлома» */
const kbx=(n,bs)=>{const v=[],f=[];bs.forEach(b=>{const o=v.length;[[0,2,4],[1,2,4],[1,3,4],[0,3,4],[0,2,5],[1,2,5],[1,3,5],[0,3,5]].forEach(q=>v.push(q.map(i=>b[i]/50)));[[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]].forEach(q=>f.push([b[6]].concat(q.map(i=>i+o))))});M3[n]={v,f}};
kbx('kf0',[[-34,34,-46,46,-6,-3,4],[-31,32,-43,43,-3,3,1],[-34,34,-46,46,3,6,5],[-26,6,12,32,6,7,1],[16,23,-47,47,6,8,3]]);
kbx('kf1',[[-40,40,-52,52,-4,0,4],[-34,34,-46,40,0,3,1],[-26,26,18,22,3,4,5],[-26,12,6,10,3,4,5],[-26,20,-6,-2,3,4,5],[4,28,-38,-18,3,4,3],[-18,18,36,54,3,7,2],[-9,9,50,59,3,8,5]]);
kbx('kf2',[[-48,48,-36,36,-5,-2,3],[-48,-12,36,47,-5,-2,3],[-43,45,-32,42,-2,2,1],[-48,48,-36,28,2,5,3],[-32,26,-2,16,5,6,1],[16,38,-30,-12,5,6,5]]);
kbx('kf3',[[-40,40,-50,50,-14,-11,5],[-36,38,-47,47,-11,11,1],[-44,-38,-50,50,-14,14,5],[-45,-37,22,32,-15,15,2],[-45,-37,-32,-22,-15,15,2],[-40,40,-50,50,11,14,5],[-20,26,8,32,14,15,2]]);
[0,1,2,3].forEach(j=>{M3K['f'+j]=(t,p)=>({parts:[{m:'kf'+j}],ry:Math.sin(t*.8+j)*.42-.3,rx:.2,s:[1.06,.94,1.04,.94][j]*(p.s||1),cy:.5})});
const kart=(j,s,q)=>c3(j<4?'f'+j:'vault',s,q||'kf'+j);
const ALB=['Кепка','Сова','Серый','Ласка','Ворон','Жук','Лис','Вепрь','Боня','Клык','Тихий','Шкет'];
const kn=(k,v)=>k=='z'?'Звёзды на баланс':k=='k'?'Подарок из каталога':k=='m'?'Подарок с рынка':'Premium на '+(v==1000?'3 месяца':v==1500?'6 месяцев':'год');
const ki=k=>ic(k=='z'||k=='p'?'star':'gift');
const tix=(u,t,n)=>{let x=Math.floor(u*n),j=0;while(x>=t[j]){x-=t[j];j++}return j};
const pzc=(j,i,c)=>{const F=FD[j],V=F[2],K=F[3],P0=F[1];return`<div class='pz${V[i]>=P0?V[i]>=3*P0?i==V.length-1?' t3':' t2':' t1':''} ${c||''}'>${ki(K[i])}<b>${st(V[i])}</b>${K[i]=='z'?'звёзды':K[i]=='k'?'каталог':K[i]=='m'?'рынок':'Premium'}</div>`};
const reel=(id,j,win,pool,d)=>`<div class='reel'><div class='strip' id='${id}' style='--d:${d}s'>${Array.from({length:34},(x,n)=>pzc(j,n==29?win:pool())).join('')}</div></div>`;
/* барабан едет по CSS, а код слушает, когда клетка проходит под стрелкой: щелчок на каждой клетке и вспышка в конце */
function spin(id,quick){const e=$('#'+id);if(!e)return;const w=e.parentNode.clientWidth,x=-(29*90+42-w/2+ri(50)-25);
 if(quick){e.style.transition='none';e.style.transform=`translateX(${x}px)`;e.children[29].classList.add('hitp');return}
 requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transform=`translateX(${x}px)`}));
 let last=0;const lp=()=>{if(!e.isConnected)return;const m=getComputedStyle(e).transform.split(','),px=m.length>5?-parseFloat(m[4]):0,n=Math.floor(px/90);if(n!=last){last=n;snd('tick')}if(px<-x-1)requestAnimationFrame(lp);else{e.children[29].classList.add('hitp');const b=e.parentNode.getBoundingClientRect();burst(b.left+b.width/2,b.top+b.height/2,14)}};requestAnimationFrame(lp)}
/* приз выдаётся в момент покупки, а показывается после барабана: закрытая вкладка ничего не съест */
function grant(j,list,quiet){const F=FD[j],its=[];let stars=0;
 list.forEach(i=>{const v=F[2][i];if(F[3][i]=='z'){stars+=v;S.bal=r2(S.bal+v)}else{const it={id:S.id++,v,k:F[3][i],fr:'Папка «'+F[0]+'»',st:0};S.inv.unshift(it);its.push(it)}S.won=r2(S.won+v)});save();
 let shown=0;const show=()=>{if(shown)return;shown=1;balTo();nav();if(stars)gain(stars);list.forEach(i=>feed('Ты','Улики',F[2][i],F[2][i]/F[1]))};
 if(!quiet)show();return{its,stars,show}}
const prizeB=(j,list,ttl,noteT,paid,G)=>{const V=FD[j][2],K=FD[j][3],tot=list.reduce((a,i)=>a+V[i],0),top=list.reduce((a,i)=>V[i]>V[a]?i:a,list[0]),its=G?G.its:[],sum=its.reduce((a,x)=>a+x.v,0);
 return`<div class='res${tot>=paid?' win':' lo'}'><div class='pzr'>${c3(K[top]=='z'?'coin':'gift',96,'pz')}</div><div class='hd'>${ttl}</div><div class='row pzs'>${list.map(i=>pzc(j,i)).join('')}</div><p>${noteT||''} ${its.length?'Подарки лежат в вещдоках: забери без доплаты, оставь звёздами или поставь в «Торг».':G&&G.stars?'Звёзды уже на балансе.':''}</p>${its.length?`<button class='btn dk' data-a='cash' data-v='${its.map(x=>x.id).join()}'>Оставить звёздами · +${st(sum)}</button>`:''}</div>`};

SCR.uliki=arg=>{
 const used=S.free==today();
 view(hdr('Улики','Папки Лиса: состав и шансы видны до открытия')+say('lis','Улики не врут. Шансы тоже.',`Возврат 96%, дому 4%. Главный приз не дороже папки плюс потолок ${f(W)} ★.`)
  +`<div class='card row'>${kart(2,62,'kd')}<div class='grow'><b class='hd t2'>Папка дня</b><div class='mut'>Бесплатно раз в сутки, вместо бесплатной вылазки. Внутри страница альбома, без звёзд.</div></div><button class='chip ${used?'':'on'}' data-a='free' ${used?'disabled':''}>${used?'завтра':'открыть'}</button></div>`
  +lab('Пять папок','чем дороже папка, тем чаще приз не дешевле её')
  +FD.map((F,j)=>{const V=F[2],K=F[3],n=V.length-1,ge=V.reduce((a,v,i)=>a+(v>=F[1]?F[4][i]:0),0)/1e6;
   return`<button class='card kc st' style='--i:${j};--c:${F[6]}' data-a='fold' data-v='${j}'><div class='kca'>${kart(j,92)}<b>${F[1]} ★</b></div><div class='grow'><div class='row sp'><span class='hd t2'>${F[0]}</span><span class='chip or'>дело № ${j+1}</span></div><div class='mut'>главный приз <b class='gold'>${st(V[n])}</b> · 1 из ${f(Math.round(1e6/F[4][n]))}</div><div class='kps'>${[n,n-1,n-2,n-3].map(i=>`<span class='kp${i==n?' g':V[i]>=3*F[1]?' o':''}'>${ki(K[i])}${f(V[i])}</span>`).join('')}</div><div class='kbar'><i style='width:${ge*100}%'></i></div><div class='mut'>приз не дешевле папки: <b>${pc(ge)}</b></div></div></button>`}).join('')
  +`<p class='mut foot'>Батл «Очная ставка» открывается из любой папки: против бота на этом устройстве или против друга по ссылке. Альбом без денежных призов.</p>`);
 A.fold=v=>go('papka',+v);
 A.free=()=>{if(S.free==today())return toast('Бесплатная игра сегодня уже сыграна');S.free=today();const p=ri(24);S.album.push(p);save();go('uliki');snd('stamp');
  modal(`<div class='hd t2'>Папка дня</div><div class='c pop'>${p<16?face(FACES[p>>1],120):`<i class='av xl'>${ALB[p>>1][0]}</i>`}</div><p class='mt'>Внутри страница альбома: <b>${ALB[p>>1]}, страница ${p%2+1}</b>. Альбом собирается без денежных призов.</p><button class='btn' data-a='go' data-v='gang'>Открыть альбом</button>`)};
 if(arg&&arg.free&&!used)A.free();
};

SCR.papka=j=>{
 const [nm,P0,V,K,T1,T3,col]=FD[j],up=V.map((v,i)=>i).filter(i=>V[i]>P0),NU=up.reduce((a,i)=>a+T1[i],0),TU=up.map(i=>T1[i]);
 let res='',busy=0,pend=null;
 const base=o=>hdr(nm,`Папка Лиса · ${st(P0)} · 1 000 000 билетов`,'uliki')+`<div class='khero${o?' opn':''}' style='--c:${col}'>${kart(j,148,'kh')}<div><div class='mut'>дело № ${j+1}</div><div class='big'>${st(P0)}</div><div class='row tags'><span class='chip or'>возврат 96%</span><span class='chip'>дому 4%</span></div><div class='mut mt'>главный приз <b class='gold'>${st(V[V.length-1])}</b> · 1 из ${f(Math.round(1e6/T1[V.length-1]))}</div></div></div>`;
 const p1=()=>tix(rnd(),T1,1e6),p3=()=>tix(rnd(),T3,1e6),pu=()=>up[tix(rnd(),TU,NU)];
 const done=(list,ttl,noteT,paid)=>{const G=pend;pend=null;busy=0;fairDone();G.show();const tot=list.reduce((a,i)=>a+V[i],0);if(tot>=paid*3)fx('big');else if(tot>=paid)snd('win');res=prizeB(j,list,ttl,noteT,paid,G);idle()};
 function idle(){
  view(base()+res+lab('Что внутри и с каким шансом')+`<div class='kgrid'>${V.map((v,i)=>i).reverse().map(i=>`<div class='ko'>${pzc(j,i)}<div class='kch'><i style='width:${Math.max(4,Math.sqrt(T1[i]/1e6)*100)}%'></i></div><span>${pc(T1[i]/1e6,2)}</span></div>`).join('')}</div><div class='mut c'>Рамка белая: приз не дешевле папки. Оранжевая: от трёх цен папки. Золотая: главный приз.</div>`
   +`<button class='btn' data-a='open'>Открыть за ${st(P0)}</button><button class='btn gh' data-a='tri'>Связка ×3 за ${st(P0*3)}<small>три мелких приза могут уйти на доследование</small></button><button class='btn dk' data-a='duel'>Очная ставка 1 на 1 · ${st(P0)}<small>чей приз дороже, тот забирает оба · с ботом или с другом по ссылке</small></button>`
   +`<p class='mut foot'>Связка: три папки одной покупкой. Если все три приза дешевле папки, каждая пятая такая связка уходит на доследование: мелочь сгорает, открывается особая папка только с призами дороже папки. Возврат те же 96%.</p>`+fairEl());
 }
 A.open=()=>{if(busy||!charge(P0))return;busy=1;const R=newRound(),i=tix(R.next(),T1,1e6);pend=grant(j,[i],1);snd('flip');
  view(base(1)+reel('r0',j,i,p1,4)+`<div class='c mut'>Лис листает папку…</div>`+fairEl());spin('r0');
  later(()=>done([i],'Выпало','',P0),4500)};
 A.tri=()=>{if(busy||!charge(P0*3))return;busy=1;const R=newRound(),a=[0,1,2].map(()=>tix(R.next(),T3,1e6)),small=a.every(i=>V[i]<P0),hit=small&&R.next()<.2,sp=hit?up[tix(R.next(),TU,NU)]:-1;pend=grant(j,hit?[sp]:a,1);snd('flip');
  view(base(1)+a.map((i,n)=>reel('r'+n,j,i,p3,3+n*.6)).join('')+`<div class='c mut'>Три папки одной покупкой…</div>`+fairEl());a.forEach((i,n)=>spin('r'+n));
  later(()=>{
   if(!small)return done(a,'Связка','',P0*3);
   const three=c=>`<div class='lab' style='justify-content:center'>Выпало три мелких приза</div><div class='row pzs'>${a.map(i=>pzc(j,i,c)).join('')}</div>`;
   view(base()+`<div class='c'>${three('wob')}<p class='mut mt'>Лис решает, назначать ли доследование: шанс 1 из 5<span class='dots'><i>.</i><i>.</i><i>.</i></span></p></div>`+fairEl());
   later(()=>{
    if(!hit)return done(a,'Связка: без доследования','Доследование получает каждая пятая связка из трёх мелких призов.',P0*3);
    snd('stamp');view(base()+`<div class='c'>${three('burn')}<div class='stamp'>Доследование</div><div class='mut'>Мелочь сгорела. Открывается особая папка: только призы дороже папки.</div></div>`+reel('rs',j,sp,pu,4)+fairEl());spin('rs');
    later(()=>done([sp],'Особая папка','Три мелких приза сгорели, вместо них приз из особой папки.',P0*3),4500);
   },1600);
  },4600)};
 A.duel=()=>{if(!busy)go('table',{game:'duel',opt:{j}})};
 A.cash=v=>{const ids=v.split(',').map(Number),its=S.inv.filter(x=>ids.includes(x.id)&&!x.st);if(!its.length)return;S.inv=S.inv.filter(x=>!its.includes(x));const sum=its.reduce((a,x)=>a+x.v,0);credit(sum);gain(sum);nav();toast(`+${st(sum)} на баланс`,'win');res='';idle()};
 A.exit=()=>{if(pend){pend.show();pend=null;toast('Папка уже открыта: приз ждёт тебя в вещдоках или на балансе','win')}};
 idle();
};

SCR.inv=()=>{
 view(`<div class='hd t1'>Вещдоки</div><div class='mut'>Призы из папок и покупки из лавки. У приза один статус: лежит, ушёл подарком или стоит в игре.</div>`
  +(S.inv.length?`<div class='g2 mt'>${S.inv.map((x,n)=>`<button class='card iv st${x.st?' sent':''}' style='--i:${Math.min(n,8)}' data-a='it' data-v='${x.id}'><div class='row sp'>${ki(x.k)}<span class='pr'>${st(x.v)}</span></div><b>${kn(x.k,x.v)}</b><div class='mut'>${x.fr}</div><span class='chip${x.st?'':' or'}'>${x.st?'ушёл в Telegram':'лежит'}</span></button>`).join('')}</div>`
   :`<div class='card mt c mut'><div class='pzr'>${c3('gift',110,'ie')}</div>Пока пусто. Призы из папок Лиса попадают сюда.<button class='btn' data-a='go' data-v='uliki'>К папкам</button></div>`));
 const get=v=>S.inv.find(i=>i.id==v&&!i.st);
 A.it=v=>{const x=get(v);if(!x)return toast('Этот подарок уже ушёл в Telegram. В демо понарошку.');
  modal(`<div class='c'>${c3('gift',120,'im')}</div><div class='hd t2 c'>${kn(x.k,x.v)} · ${st(x.v)}</div><button class='btn' data-a='tg' data-v='${x.id}'>Забрать в Telegram<small>без доплаты · в демо понарошку</small></button>`+(x.shop?'':`<button class='btn dk' data-a='cash' data-v='${x.id}'>Оставить звёздами<small>${st(x.v)} сразу на баланс</small></button><button class='btn dk' data-a='tostake' data-v='${x.id}'>Поставить в «Торг»<small>Жук примет подарок как ставку</small></button>`))};
 A.tg=v=>{const x=get(v);if(!x)return;x.st=1;save();go('inv');snd('stamp');toast('Подарок отправлен. В демо понарошку.','win')};
 A.cash=v=>{const x=get(v);if(!x)return;S.inv=S.inv.filter(i=>i!=x);credit(x.v);gain(x.v);go('inv');toast(`+${st(x.v)} на баланс`,'win')};
 A.tostake=v=>{const x=get(v);if(x)go('torg',{item:x})};
};

/* ЛАВКА: звезда доходит до нас по 0,013 $, GRAM считаем по 0,76 $ */
const GR=.76/.013;
SCR.shop=()=>{
 const q=g=>Math.round((g+.35)*GR*1.05);let qi=0;
 view(`<div class='hd t1'>Лавка</div><div class='mt'></div>`+say('zhuk','Цена видна заранее. Доплат при выводе нет.','Цена считается от того, во сколько подарок обходится нам.')
  +lab('Витрина Telegram',`<span class='chip or'>наценка 3%</span>`)+`<div class='g3'>${[[25,'k'],[50,'k'],[100,'k'],[1000,'p'],[1500,'p'],[2500,'p']].map(([v,k],n)=>`<button class='card sh st' style='--i:${n}' data-a='buy' data-v='${v}'>${ki(k)}<b>${k=='p'?'Premium':'Подарок '+v+' ★'}</b><span class='mut'>${k=='p'?kn(k,v).slice(8):'из каталога'}</span><div class='pr'>${st(Math.round(v*1.03))}</div></button>`).join('')}</div>`
  +lab('С рынка под заказ',`<span class='chip or'>наценка 5%</span>`)+`<div class='g2'>${[20,3].map(g=>`<button class='card sh' data-a='ask' data-v='${g}'>${ic('gift')}<b>Подарок за ${g} GRAM</b><span class='mut'>цена держится 60 секунд</span><div class='pr'>${st(q(g))}</div></button>`).join('')}</div>`
  +lab('Внести свой подарок',`<span class='chip or'>минус 7%</span>`)+`<div class='card row'><div class='grow mut'>Зачислим минимальную цену коллекции минус 7%. Подарок за 20 GRAM даст ${st(Math.round(20*GR*.93))} на баланс. Эти звёзды можно выводить сразу.</div><button class='chip on' data-a='dep'>внести</button></div>`
  +lab(`Как посчитана цена ${st(q(20))}`)+`<div class='card mut'>Лот 20 GRAM + 0,35 GRAM комиссия площадки = ${f(20.35*.76,2)} $<br>По курсу, по которому звёзды доходят до нас: ${st(Math.round(20.35*GR))}<br>Плюс наценка лавки 5%: итого ${st(q(20))}</div>`
  +`<p class='mut foot'>ⓘ Звёзды с пополнения выводятся через 22 дня. Отыгрыша нет. Вывод только на свой аккаунт.</p>`);
 const add=(v,k)=>{S.inv.unshift({id:S.id++,v,k,fr:'Лавка Жука',st:0,shop:1});save();nav();snd('stamp');kick($('#nav button:nth-child(3)'),'bmp');toast('Куплено. Подарок лежит в вещдоках.','win')};
 A.buy=v=>{v=+v;if(charge(Math.round(v*1.03),1))add(v,v>=1000?'p':'k')};
 A.ask=g=>{g=+g;clearInterval(qi);let left=60;modal(`<div class='c'>${c3('gift',120,'sm')}</div><div class='hd t2 c'>Подарок за ${g} GRAM</div><div class='big'>${st(q(g))}</div><p class='mut c'>Купим на рынке под тебя. Цена держится <b id='qt'>60</b> с.</p><button class='btn' data-a='buym' data-v='${g}'>Купить</button>`);
  qi=setInterval(()=>{const e=$('#qt');if(!e)return clearInterval(qi);e.textContent=--left;if(left<=0){clearInterval(qi);closeM();toast('Цена сгорела. Запроси заново.')}},1000)};
 A.buym=g=>{g=+g;if(!$('#qt')||!charge(q(g),1))return;clearInterval(qi);closeM();add(q(g),'m')};
 A.dep=()=>{const v=Math.round(20*GR*.93);credit(v);gain(v);toast(`Демо: внесли подарок за 20 GRAM, +${st(v)}`,'win')};
 TM.push(()=>clearInterval(qi));
};
