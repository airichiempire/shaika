'use strict';
/* ЯДРО 1.0. Механики, общие для любой оболочки: кейс с полом внутри таблицы, должок, который входит в расчёт возврата, проверка стола перед открытием, сверка заявленных шансов с фактом, голос ведущего. Все числа берутся из BR */
const RAR=BR.rar;
const kdef=(c,fl)=>({price:c.price,rtp:c.rtp,m:c.m,w:c.w,fl:BR.floors[fl][1],N:c.pity[fl]|0});
const KB={
 vals:d=>[r2(d.fl*d.price)].concat(d.m.map(m=>Math.min(r2(m*d.price),d.price+BR.cap))),
 probs:(d,s)=>{const p=d.w.map(w=>w*s);return[1-p.reduce((a,x)=>a+x,0)].concat(p)},
 /* возврат на длинной серии. Цикл кончается карточкой выше обычной: своей или по должку. За цикл в среднем g обычных открытий и с шансом q^N ещё одно по должку */
 rtp:(d,V,p)=>{const q=p[0],N=d.N,up=V.reduce((a,v,i)=>i?a+v*p[i]:a,0);if(q>=1)return V[0]/d.price;if(!N)return(V[0]*q+up)/d.price;
  const qn=Math.pow(q,N),g=(1-qn)/(1-q);return(V[0]*q*g+up/(1-q))/((g+qn)*d.price)},
 /* сколько открытий в среднем приходится на одну карточку выше обычной */
 cyc:(d,p)=>{const q=p[0];if(!d.N)return 1/(1-q);const qn=Math.pow(q,d.N);return(1-qn)/(1-q)+qn},
 build:d=>{const V=KB.vals(d),sw=d.w.reduce((a,x)=>a+x,0);let lo=0,hi=.999/sw;
  for(let i=0;i<80;i++){const s=(lo+hi)/2;if(KB.rtp(d,V,KB.probs(d,s))>d.rtp)hi=s;else lo=s}
  const p=KB.probs(d,lo);return{V,p,rtp:KB.rtp(d,V,p),max:r2(V[4]-d.price),D:KB.cyc(d,p)}},
 /* стол, на котором дом может оказаться в минусе, ядро не открывает */
 why:d=>{if(!(d.price>0)||!(d.rtp>0)||!Array.isArray(d.m)||!Array.isArray(d.w)||d.m.length!=4||d.w.length!=4||!d.w.every(w=>w>0)||!(d.N>=0))return'в настройках нет цены, возврата, тиров или должка';
  if(d.rtp>1-BR.minEdge+1e-9)return'возврат выше разрешённого '+pc(1-BR.minEdge,0);if(!(d.fl>0)||d.fl>=d.rtp)return'пол не ниже возврата';
  const V=KB.vals(d);if(V.some((v,i)=>i&&v<=V[i-1]))return'тиры идут не по возрастанию или упёрлись в потолок';if(V[4]-d.price>BR.cap+1e-9)return'выигрыш выше потолка';
  if(d.N){const sw=d.w.reduce((a,x)=>a+x,0),eg=V.reduce((a,v,i)=>i?a+v*d.w[i-1]:a,0)/sw;if((d.N*V[0]+eg)/((d.N+1)*d.price)>=d.rtp)return'должок при таком поле один платит больше возврата'}
  const T=KB.build(d);if(Math.abs(T.rtp-d.rtp)>1e-6||!(T.p[0]>0&&T.p[0]<1))return'таблица не сходится к возврату '+pc(d.rtp,0);return''},
 /* одно число раунда выбирает тир. Счёт идёт сверху: погрешность округления достаётся самому дешёвому тиру */
 draw:(T,u,g)=>{let x=u*(g?1-T.p[0]:1);for(let i=4;i>g;i--){if(x<T.p[i])return i;x-=T.p[i]}return g}};
const KT={},kt=(i,fl)=>KT[i+'.'+fl]||(KT[i+'.'+fl]=KB.build(kdef(BR.cases[i],fl)));
const kwhy=(i,fl)=>KB.why(kdef(BR.cases[i],fl));
Object.assign(SG,{dela:'Дела героев',delo:'Дела героев',kol:'Коллекция',otchet:'Отчёт дома'});
FHOW['Дела героев']='Тир карточки выбирает число № 0. Счёт идёт сверху: число меньше шанса мифической, значит выпала она; иначе этот шанс вычитается и проверяется легендарная, и так до обычной. Если сработал должок, число сначала умножается на общую долю тиров выше обычной.';
const kcard=(h,r,v,hs,tag,at)=>`<${tag||'div'} class='kcd r${r}' style='--rc:${RAR[r][1]}'${at||''}>${face(h,72)}<b>${RAR[r][0]}</b><span class='pr'>${st(v)}</span>${hs?`<small class='mono'>оттиск ${hs}</small>`:''}</${tag||'div'}>`;
const ksell=id=>{const K=S.kn,x=K.cd.find(c=>c.id==id);if(!x)return 0;K.cd=K.cd.filter(c=>c!=x);credit(x.v);gain(x.v);toast(`+${st(x.v)} на баланс`,'win');return x.v};
/* сверка по хи-квадрат: редкие тиры складываются вместе, пока ожидание меньше пяти */
const kchi=(p,o)=>{const n=o[0]+o[1]+o[2]+o[3]+o[4];let x=0,e=0,b=0,k=0;for(let r=4;r>=0;r--){e+=n*p[r];b+=o[r];if(e>=5||!r){if(e>0){x+=(b-e)*(b-e)/e;k++}e=0;b=0}}return{n,x,df:k-1}};

SCR.dela=()=>{const K=S.kn,fl=K.fl,sum=K.cd.reduce((a,c)=>a+c.v,0);
 view(hdr('Дела героев','Именные кейсы: у каждой карточки есть пол')+say(BR.host.id,'Ниже пола дом не платит никогда.','Пол стоит внутри таблицы шансов, а не обещан сверху. Возврат и доля дома от выбора пола не меняются.')
  +lab('Выбери пол','ниже пол: чаще редкие карточки')+seg('fl',[0,1,2],fl,o=>BR.floors[o][0]+' '+pc(BR.floors[o][1],0))
  +BR.cases.map((c,i)=>{const w=kwhy(i,fl);if(w)return`<div class='card kdc row off'>${face(c.h,56)}<div class='grow'><b class='hd t2'>Дело ${c.who}</b><div class='mut'>Стол закрыт ядром: ${w}.</div></div></div>`;
   const T=kt(i,fl),n=K.py[c.h+fl]||0,N=c.pity[fl];
   return`<button class='card kdc row st' style='--i:${i}' data-a='delo' data-v='${i}'>${face(c.h,56)}<div class='grow'><div class='row sp'><span class='hd t2'>Дело ${c.who}</span><b class='gold'>${st(c.price)}</b></div><div class='mut'>пол <b>${st(T.V[0])}</b> · мифическая <b>${st(T.V[4])}</b></div><div class='bar'><i style='width:${Math.min(1,n/N)*100}%'></i></div><div class='mut'>должок: ${n} из ${N}</div></div></button>`}).join('')
  +`<button class='card row lk mt' data-a='go' data-v='kol'><div class='grow'><b>Коллекция</b><div class='mut'>${K.cd.length?'Карточек: '+K.cd.length+' на '+st(sum)+'. Любую дом выкупит по полу':'Карточки из дел попадают сюда'}</div></div><i>›</i></button><button class='card row lk mt' data-a='go' data-v='otchet'><div class='grow'><b>Отчёт дома</b><div class='mut'>Заявленные шансы против факта и куда уходит маржа</div></div><i>›</i></button>`
  +`<p class='mut foot'>Должок: если в одном деле подряд выпало столько обычных карточек, сколько указано на шкале, следующая будет не ниже редкой. Он уже учтён в возврате.</p>`);
 A.fl=v=>{K.fl=[0,1,2].includes(+v)?+v:1;save();go('dela')};
 A.delo=v=>go('delo',+v)};

SCR.delo=i=>{i=i|0;const c=BR.cases[i],K=S.kn,fl=K.fl;if(!c||kwhy(i,fl))return go('dela');
 const F=BR.floors[fl],key=c.h+fl,T=kt(i,fl),V=T.V,p=T.p,N=c.pity[fl],up=1-p[0];let res='',busy=0,gs=-1,pend=null;
 const head=()=>hdr('Дело '+c.who,`Именной кейс · ${st(c.price)} · пол ${F[0].toLowerCase()}`,'dela')+`<div class='kh2'>${face(c.h,112)}<div><div class='big'>${st(c.price)}</div><div class='row tags'><span class='chip or'>возврат ${pc(c.rtp,0)}</span><span class='chip'>дому ${pc(1-c.rtp,0)}</span><span class='chip'>пол ${st(V[0])}</span></div><div class='mut mt'>мифическая <b class='gold'>${st(V[4])}</b> · в среднем 1 на ${f(Math.round(T.D*up/p[4]))}</div></div></div>`;
 const pity=()=>{const n=K.py[key]||0;return N?`<div class='card'><div class='row sp'><b>Должок</b><span class='chip${n>=N?' or':''}'>${n>=N?'следующая не ниже редкой':n+' из '+N}</span></div><div class='bar'><i style='width:${Math.min(1,n/N)*100}%'></i></div><div class='mut'>${N} обычных подряд, и следующая карточка не ниже редкой. Должок уже сидит в возврате ${pc(c.rtp,0)}.</div></div>`:''};
 const rows=()=>`<div class='card tb'>${[4,3,2,1,0].map(r=>`<div class='tr'><span><i class='kdot' style='background:${RAR[r][1]}'></i>${RAR[r][0]}<small class='sm'>${r?'в обычном открытии '+pc(p[r],2)+' · с должком 1 на '+f(Math.round(T.D*up/p[r])):'пол: дом выкупает по этой цене · '+pc(p[0],1)}</small></span><b>${st(V[r])}</b></div>`).join('')}</div>`;
 function idle(){view(head()+res+pity()+lab('Угадай редкость','без ставки, на меткость')+`<div class='seg kg'>${[-1,0,1,2,3,4].map(r=>`<button data-a='gs' data-v='${r}' class='${r==gs?'on':''}'${r==gs?` aria-pressed='true'`:''}>${r<0?'не гадаю':RAR[r][0].slice(0,4)+'.'}</button>`).join('')}</div>`
  +`<button class='btn' data-a='open'>Открыть за ${st(c.price)}</button><button class='btn gh' data-a='as'>Обычные карточки: ${K.as?'сразу сдавать дому':'оставлять в коллекции'}<small>нажми, чтобы сменить</small></button>`
  +lab('Что внутри и с каким шансом')+rows()+`<p class='mut foot'>Любую карточку дом выкупает по её цене из таблицы. Выигрыш сверх цены дела не больше ${st(BR.cap)}.</p>`+fairEl())}
 const reveal=()=>{const G=pend;if(!G)return;pend=null;busy=0;fairDone();balTo();
  if(G.v>=c.price*3)fx('big');else if(G.v>=c.price)fx('win');else snd('coin');if(G.v>=c.price)feed('Ты','Дела героев',G.v,G.v/c.price);
  const hit=G.gs<0?'':G.gs==G.r?' Редкость угадана.':' Редкость не угадана: шанс такой догадки был '+pc(G.gp,1)+'.';
  res=`<div class='res ${G.v>=c.price?'win':'lo'}'>${kcard(c.h,G.r,G.v,G.hs)}<div class='hd'>${G.g?'Должок закрыт':'Выпала'}: ${RAR[G.r][0]}</div><p>${G.id?'Карточка лежит в коллекции. Дом выкупит её по полу в любой момент.':'Карточка сразу сдана дому: '+st(G.v)+' на балансе.'}${hit}</p>${G.id?`<button class='btn dk' data-a='sell' data-v='${G.id}'>Сдать дому · +${st(G.v)}</button>`:''}</div>`;idle();hostSay()};
 A.gs=v=>{if(busy)return;gs=[0,1,2,3,4].includes(+v)?+v:-1;idle()};
 A.as=()=>{if(busy)return;K.as=K.as?0:1;save();idle()};
 A.open=()=>{if(busy||!charge(c.price))return;busy=1;const R=newRound(),n=K.py[key]||0,g=N&&n>=N?1:0,r=KB.draw(T,R.next(),g),v=V[r],hs=(R.hash||'').slice(0,6),o=K.op[key]||(K.op[key]=[0,0,0,0,0,0]);
  K.py[key]=r?0:n+1;if(g)o[5]++;else o[r]++;if(!K.al.includes(c.h+r))K.al.push(c.h+r);
  const gp=gs<0?0:g?(gs?p[gs]/up:0):p[gs];if(gs>=0){K.gn++;K.ge=r2(K.ge+gp);if(gs==r)K.gh++}
  let id=0;S.won=r2(S.won+v);if((r||!K.as)&&K.cd.length<120){id=K.cd.reduce((a,x)=>Math.max(a,x.id),0)+1;K.cd.unshift({id,c:c.h,r,v,h:hs})}else S.bal=Math.min(MAXB,r2(S.bal+v));save();
  pend={r,v,g,id,hs,gs,gp};snd('flip');
  view(head()+`<div class='kopen c'><div class='kcd back' style='--rc:var(--line)'>${face(c.h,72)}<b>Дело ${c.who}</b></div><div class='mut'>${g?'Должок закрыт: карточка не ниже редкой':'Конверт вскрывается'}<span class='dots'><i>.</i><i>.</i><i>.</i></span></div></div>`+fairEl());later(reveal,1500)};
 A.sell=v=>{if(ksell(+v)){res='';idle()}};
 A.exit=()=>{if(pend){pend=null;balTo();toast('Конверт уже вскрыт: карточка в коллекции или сдана дому','win')}};
 idle()};

SCR.kol=()=>{const K=S.kn,cd=K.cd,sum=cd.reduce((a,c)=>a+c.v,0),cm=cd.filter(c=>!c.r),all=BR.cases.length*5;
 view(hdr('Коллекция','Карточки героев: каждую дом выкупит по полу','dela')
  +`<div class='g2'><div class='cell'><span>Карточек</span><b>${f(cd.length)}</b></div><div class='cell'><span>По полу</span><b class='gold'>${st(sum)}</b></div></div>`
  +lab('Альбом героев',`открыто ${K.al.length} из ${all} · без денежных призов`)+`<div class='card kal'>${BR.cases.map(c=>`<div class='row'>${face(c.h,34)}<div class='grow'>${[0,1,2,3,4].map(r=>`<i class='kdot${K.al.includes(c.h+r)?'':' no'}' style='background:${RAR[r][1]}'></i>`).join('')}</div><span class='mut'>дело ${c.who}</span></div>`).join('')}</div>`
  +(cd.length?lab('Карточки',cm.length?`<button class='chip on' data-a='sellc'>сдать обычные · +${st(cm.reduce((a,c)=>a+c.v,0))}</button>`:'')+`<div class='kcs'>${cd.map(c=>kcard(c.c,c.r,c.v,c.h,'button',` data-a='card' data-v='${c.id}'`)).join('')}</div>`
   :`<div class='card mt c mut'>Пока пусто. Карточки выше обычной остаются здесь, обычные по умолчанию сразу сдаются дому.<button class='btn' data-a='go' data-v='dela'>К делам</button></div>`));
 A.card=v=>{const x=cd.find(c=>c.id==v);if(!x)return;modal(`<div class='c'>${kcard(x.c,x.r,x.v,x.h)}</div><button class='btn' data-a='sell' data-v='${x.id}'>Сдать дому<small>${st(x.v)} сразу на баланс</small></button><button class='btn dk' data-a='close'>Оставить</button><p class='mut c mt'>Оттиск: начало хеша раунда, в котором выпала карточка. По нему раунд находится в журнале честной игры.</p>`)};
 A.sell=v=>{if(ksell(+v)){closeM();go('kol')}};
 A.sellc=()=>{const cm=K.cd.filter(c=>!c.r);if(!cm.length)return;const s=cm.reduce((a,c)=>a+c.v,0);K.cd=K.cd.filter(c=>c.r);credit(s);gain(s);toast(`+${st(s)} на баланс`,'win');go('kol')}};

SCR.otchet=()=>{const K=S.kn,gs=Object.keys(S.gs).map(k=>[k,S.gs[k]]).filter(x=>x[1].b>0).sort((a,b)=>b[1].b-a[1].b),net=r2(S.bet-S.won),recs=[];
 const DE={'Вылазка':'97%','Взлом':'96,5%','Замес':'95% банка','Тихий час':'97%','Торг':'от 92 до 96%','Улики':'96%','Очная ставка':'96%','Не буди Вепря':'96%','Нычка':'98% сборов','Нычка для друзей':'98% сборов','Дела героев':BR.cases.map(c=>pc(c.rtp,0)).filter((x,j,a)=>a.indexOf(x)==j).join(' и ')};
 BR.cases.forEach((c,i)=>BR.floors.forEach((F,fl)=>{const o=K.op[c.h+fl];if(o&&!kwhy(i,fl)&&o.reduce((a,x)=>a+x,0)>0)recs.push([c,F,kt(i,fl),o])}));
 const CR=[10.83,13.82,16.27,18.47],SC=['var(--grey)','var(--or)','var(--gold)','#5aa9e6'];
 view(hdr('Отчёт дома','Заявлено против факта, по твоим раундам','dela')+say(BR.host.id,'Верить на слово не надо. Сверяй.','В настоящей игре такой отчёт дом публикует раз в месяц по всем игрокам. Здесь он собран на этом устройстве.')
  +lab('Возврат по играм','заявлено и у тебя')+(gs.length?`<div class='card tb'>${gs.map(([k,z])=>`<div class='tr'><span>${k}<small class='sm'>раундов ${f(z.n)} · заявлено ${DE[k]||'зависит от игроков'}</small></span><b>${pc(z.w/z.b,1)}</b></div>`).join('')}</div><p class='mut'>На коротком отрезке факт гуляет: сотня раундов легко даёт и 60%, и 140%. Сходится он на тысячах.</p>`:`<div class='card mut'>Пока нет раундов. Сыграй, и здесь появится сверка.</div>`)
  +lab('Шансы в делах','обычные открытия, без карточек по должку')+(recs.length?recs.map(([c,F,T,o])=>{const X=kchi(T.p,o);return`<div class='card tb mt'><div class='row sp'><b>Дело ${c.who} · ${F[0].toLowerCase()}</b><span class='chip'>открытий ${f(X.n+o[5])}</span></div>${[4,3,2,1,0].map(r=>`<div class='tr'><span><i class='kdot' style='background:${RAR[r][1]}'></i>${RAR[r][0]}<small class='sm'>заявлено ${pc(T.p[r],2)}</small></span><b>${X.n?pc(o[r]/X.n,2):'нет данных'}<small class='sm'>${f(o[r])} шт.</small></b></div>`).join('')}<p class='mut'>${o[5]?'По должку выдано карточек: '+f(o[5])+'. ':''}${X.n<50?'Для вывода мало открытий: нужно хотя бы 50.':X.x<=CR[Math.max(0,X.df-1)]?'Расхождение в пределах случайного.':'Расхождение больше случайного: такое бывает раз на тысячу проверок. Сохрани журнал и напиши нам.'}</p></div>`}).join(''):`<div class='card mut'>Открой дело, и здесь появится сверка шансов по тирам.</div>`)
  +lab('Проверка столов','стол, где дом в минусе, ядро не откроет')+`<div class='card tb'>${BR.cases.map((c,i)=>BR.floors.map((F,fl)=>{const w=kwhy(i,fl),T=w?null:kt(i,fl);return`<div class='tr'><span>Дело ${c.who} · ${F[0].toLowerCase()}<small class='sm'>${w?w:'возврат '+pc(T.rtp,2)+' · выигрыш до '+st(T.max)+' сверх цены'}</small></span><b class='${w?'red':'gold'}'>${w?'закрыт':'открыт'}</b></div>`}).join('')).join('')}</div>`
  +lab('Куда уходит маржа дома','доли от маржи, не от оборота')+`<div class='card tb'><div class='ksp'>${BR.split.map((s,j)=>`<i style='width:${s[1]*100}%;background:${SC[j%4]}'></i>`).join('')}</div>${BR.split.map((s,j)=>`<div class='tr'><span><i class='kdot' style='background:${SC[j%4]}'></i>${s[0]}</span><b>${pc(s[1],0)}${net>0?`<small class='sm'>${st(net*s[1])}</small>`:''}</b></div>`).join('')}<p class='mut'>${net>0?'Дом заработал на твоей игре '+st(net)+'.':'Сейчас ты в плюсе на '+st(-net)+': дом платит из резерва.'} Доли считаются от маржи. От оборота их считать нельзя: при марже 4% доля в 10% оборота разоряет дом.</p></div>`
  +lab('Твоя игра')+`<div class='g2'><div class='cell'><span>Выдержка</span><b>${f(K.dc)}</b></div><div class='cell'><span>Меткость</span><b>${K.gn?f(K.gh)+' из '+f(K.gn):'нет догадок'}</b></div></div><p class='mut'>Выдержка растёт, когда ты соглашаешься на паузу ведущего. Меткость: сколько раз угадана редкость карточки${K.gn?'; по таблице ожидалось '+f(K.ge,1):''}. Ни то, ни другое не даёт звёзд.</p>`
  +`<a class='btn dk' href='verify.html' target='_blank' rel='noopener'>Открытый верификатор</a><p class='mut foot'>Ядро ${CORE}: одна таблица, одна проверка и один отчёт для любой оболочки.</p>`)};

/* ведущий: единственный, кто говорит «хватит». Срабатывает по проигрышу за заход, а не по времени: о времени напоминает «спокойная игра» */
let KHA=0;const KB0=Math.max(100,S.bal);
function hostSay(){const H=BR.host,now=Date.now(),d=r2(S.won-SES.won-(S.bet-SES.bet)),n=S.n-SES.n;
 if(n<5||d>-H.loss*KB0||now-KHA<H.again*6e4||$('#modal').className=='on'||RM||S.live||S.lim.p>tnow())return;KHA=now;
 modal(say(H.id,H.stop,H.name+' следит за счётом, а не за ставками')+`<p class='mt'>С начала захода ты в минусе на <b class='red'>${st(-d)}</b>. Это больше ${pc(H.loss,0)} того, с чем ты пришёл. Ставок за заход: ${f(n)}.</p><button class='btn' data-a='hp' data-v='1440'>Пауза на сутки</button><button class='btn dk' data-a='hp' data-v='15'>Пауза на 15 минут</button><button class='btn dk' data-a='close'>Играю дальше</button><p class='mut c mt'>Паузу нельзя отменить раньше срока. Ведущий повторит не раньше чем через ${H.again} минут.</p>`)}
GA.hp=v=>{const m=+v==1440?1440:15;S.lim.p=tnow()+m*6e4;S.kn.dc++;save();closeM();go('lobby');toast(`Пауза до ${hm(S.lim.p-TOFF)}. Выдержка: ${S.kn.dc}`)};
HK.go.push(hostSay);
/* ядро дописывает свои строки на общие экраны: профиль и вещдоки */
HK.view.push(h=>CUR=='me'?h.replace('Версия демо: 9.',()=>'Версия демо: '+VER+', ядро '+CORE+'.').replace(`<p class='mut foot'>`,()=>lab('Ядро '+CORE)+`<button class='card row lk' data-a='go' data-v='otchet'><div class='grow'><b>Отчёт дома</b><div class='mut'>Заявленные шансы против факта, проверка столов, доли маржи</div></div><i>›</i></button><p class='mut foot'>`)
 :CUR=='inv'&&S.kn.cd.length?h+lab('Карточки героев',S.kn.cd.length+' шт.')+`<button class='card row lk' data-a='go' data-v='kol'><div class='grow'><b>Коллекция</b><div class='mut'>Карточки из именных дел: каждую дом выкупит по полу</div></div><i>›</i></button>`:h);
