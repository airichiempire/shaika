'use strict';
/* ВКЛАДКА «Я»: демо-счёт, статистика по играм, журнал операций, проверка честности и «спокойная игра» */
const JK={b:'Ставка',w:'Выигрыш',g:'Приз в вещдоки',r:'Возврат ставки',c:'Зачисление',s:'Списание'};
const jName=e=>e[1]=='c'?(e[2]=='Демо-счёт'?'Пополнение демо':e[2]=='Вещдоки'||e[2]=='Улики'?'Подарок в звёзды':e[2]=='Лавка'?'Взнос подарка':JK.c):e[1]=='s'&&e[2]=='Лавка'?'Покупка':JK[e[1]]||'Операция';
const jRow=e=>`<div class='jr'><div class='grow'><b>${jName(e)}</b><small>${e[2]?e[2]+' · ':''}${hm(e[0])}</small></div><div class='jx'><b class='${e[1]=='g'?'':e[3]<0?'red':'gold'}'>${e[1]=='g'?st(e[3])+' подарком':(e[3]<0?'−':'+')+st(Math.abs(e[3]))}</b><small>на счёте ${st(e[4])}</small></div></div>`;
const limTxt=()=>{const L=limNow();return(L.d?'лимит '+st(L.d)+' в день':'лимита нет')+' · '+(L.r?'напоминание раз в '+L.r+' мин':'без напоминаний')+(L.p>Date.now()?' · пауза до '+hm(L.p):'')};
SCR.me=()=>{
 const gs=Object.keys(S.gs).map(k=>[k,S.gs[k]]).filter(x=>x[1].b>0||x[1].w>0).sort((a,b)=>b[1].b-a[1].b),net=r2(S.won-S.bet);
 view(`<h1 class='hd t1'>Я</h1><div class='card mt c'><div class='pzr'>${c3('coin',92,'me')}</div><div class='mut'>демо-баланс</div><div class='big gold'>${st(S.bal)}</div><div class='g2'><button class='btn' data-a='add'>+1 000 ★</button><button class='btn dk' data-a='reset'>Сбросить демо</button></div></div>`
  +`<div class='g2 mt'><button class='cell' data-a='name'><span>Имя за столом</span><b class='nm'>${esc(myName())}</b></button><button class='cell' data-a='mute'><span>Звук и вибрация</span><b>${S.mute?'выкл':'вкл'}</b></button></div>`
  +`<div class='g3 mt'><div class='cell col'><span>Ставок</span><b>${f(S.n)}</b></div><div class='cell col'><span>Поставил</span><b>${f(S.bet,0)}</b></div><div class='cell col'><span>Итог</span><b class='${net<0?'red':'gold'}'>${net<0?'−':'+'}${f(Math.abs(net),0)}</b></div></div>`
  +lab('Мои игры','ставки, возврат и итог по каждой')+(gs.length?`<div class='card tb'>${gs.map(([k,z])=>{const d=r2(z.w-z.b);return`<div class='tr'><span>${k}<small class='sm'>раундов ${f(z.n)} · поставил ${st(z.b)} · лучший выигрыш ${st(z.t)}</small></span><b class='${d<0?'red':'gold'}'>${d<0?'−':'+'}${st(Math.abs(d))}</b></div>`}).join('')}</div>`:`<div class='card mut'>Пока пусто. Сыграй раунд: здесь появится итог по каждой игре.</div>`)
  +lab('Журнал и честная игра')+`<button class='card row lk' data-a='go' data-v='log'><div class='grow'><b>Журнал операций</b><div class='mut'>${S.jr.length?'Последняя: '+jName(S.jr[0]).toLowerCase()+', '+hm(S.jr[0][0])+'. Всего записей: '+S.jr.length:'Каждая ставка, выигрыш и покупка попадает сюда'}</div></div><i>›</i></button><button class='card row lk mt' data-a='go' data-v='log'><div class='grow'><b>Проверить прошлые раунды</b><div class='mut'>${S.fr.length?'Сохранено раундов: '+S.fr.length+'. Хеш до ставки и сид после':'Хеш и сид каждого закрытого раунда сохраняются здесь'}</div></div><i>›</i></button>`
  +lab('Спокойная игра')+`<button class='card row lk' data-a='go' data-v='calm'><div class='grow'><b>Лимит, пауза и напоминание</b><div class='mut'>Сейчас: ${limTxt()}</div></div><i>›</i></button>`
  +lab('Как дом остаётся в плюсе')+`<div class='card tb'><div class='tr'><span>Потолок выигрыша</span><b>${f(W)} ★ сверх ставки</b></div><div class='tr'><span>Откуда потолок</span><b>0,5% казны или 1/20 000 оборота за 30 дней</b></div><div class='tr'><span>Казна</span><b>не меньше 200 потолков</b></div><div class='tr'><span>Выплаты</span><b>только из уже заработанной маржи</b></div><div class='tr'><span>Бесплатные игры</span><b>7% вчерашней маржи</b></div><div class='tr'><span>Крупные призы</span><b>только из банков, собранных игроками</b></div></div>`
  +lab('Что в демо понарошку')+`<div class='card mut'>Баланс хранится в этом браузере, а не на сервере: у каждого игрока свои демо-звёзды. За живым столом роль сервера играет браузер хозяина. Поэтому закрытую кость в «Слабо?» и точку Лиса в «Отрыве» по-настоящему прячет только он: в игре это работа сервера. Платежей, вывода и уведомлений в Telegram здесь нет.</div>`
  +(ERRS.length?lab('Сбои демо','записаны для разработчика')+`<div class='card mut mono'>${esc(ERRS[ERRS.length-1])}</div>`:'')
  +`<p class='mut foot'>Прототип механик: ставки, выигрыши и подарки здесь не настоящие, деньги и данные не собираются. Версия демо: 8.</p>`);
 A.rd2=()=>go('me');
 A.add=()=>{if(S.bal>=1e5)return toast('В демо хватит и ста тысяч. Сначала потрать эти.');credit(1000);gain(1000);go('me')};
 A.mute=()=>{S.mute=S.mute?0:1;save();go('me');snd('coin')};
 A.reset=()=>modal(`<div class='hd t2'>Сбросить демо?</div><p class='mt mut'>Баланс вернётся к 1 000 ★. Вещдоки, альбом, осколки, журнал и статистика очистятся. Имя, лимиты и пауза останутся.</p><button class='btn' data-a='resetok'>Сбросить</button><button class='btn dk' data-a='close'>Оставить как есть</button>`);
 A.resetok=()=>{if(RM)closeTable();wipe();Object.assign(SES,{bet:0,won:0,n:0});hud();go('me');toast('Демо сброшено')};
};
SCR.log=()=>{
 view(hdr('Журнал','Последние 60 операций и 12 закрытых раундов','me')
  +lab('Операции','списано, зачислено и сколько осталось')+(S.jr.length?`<div class='card'>${S.jr.map(jRow).join('')}</div>`:`<div class='card mut'>Журнал пуст. Он пишется сам: при каждой ставке, выигрыше, покупке и пополнении.</div>`)
  +lab('Честная игра','нажми на раунд и сверь хеш с сидом')+(S.fr.length?`<div class='card'>${S.fr.map((e,k)=>`<button class='jr lk' data-a='fr' data-v='${k}'><div class='grow'><b>${e.g||'Раунд'}</b><small>${hm(e.t)} · хеш ${e.h.slice(0,8)}…${e.h.slice(-4)}</small></div><i>›</i></button>`).join('')}</div>`:`<div class='card mut'>Здесь появятся раунды, которые ты доиграл: хеш, показанный до ставки, и сид, открытый после.</div>`)
  +`<p class='mut foot'>Журнал пишется в одном месте, по разнице баланса при каждом сохранении. В игре его ведёт сервер, и он хранится не шестьдесят строк, а всегда.</p>`);
 A.fr=v=>{const e=S.fr[+v];if(e)modal(`<div class='hd t2'>${e.g||'Раунд'} · ${hm(e.t)}</div>${fairBox(e.h,e.s,+v)}<p class='mt mut'>Сид и хеш можно скопировать и проверить в любом другом калькуляторе SHA-256.</p><button class='btn dk' data-a='close'>Закрыть</button>`)};
};
SCR.calm=()=>{
 const L=limNow(),now=Date.now(),lost=lossToday(),on=L.p>now,D=[0,100,500,2000];
 view(hdr('Спокойная игра','Правила, которые ты ставишь себе сам','me')+say('vepr','Вовремя уйти: тоже добыча.','Лимит и пауза действуют на все игры и столы. Сбросом демо их не снять.')
  +lab('Лимит проигрыша в день',`сегодня проиграно ${st(lost)}`)+seg('ld',D.includes(L.d)?D:D.concat(L.d),L.d,o=>+o?f(+o)+' ★':'нет')
  +(L.nd>=0?`<div class='card row mt'><div class='grow mut'>${L.nd?'Новый лимит '+st(L.nd):'Снятие лимита'} вступит в силу ${hm(L.nt)}.</div><button class='chip on' data-a='ldx'>отменить</button></div>`:'')
  +`<p class='mut'>Понизить лимит можно сразу. Повысить или снять: только через 24 часа после запроса, чтобы решение не принималось сгоряча.</p>`
  +lab('Напоминание о времени','покажет, сколько ты в игре и какой итог')+seg('rc',[0,15,30,60],L.r,o=>+o?o+' мин':'нет')
  +lab('Пауза','ставки закрыты до конца паузы')+(on?`<div class='card'><b>Пауза до ${hm(L.p)}</b><div class='mut'>Ставки и столы закрыты. Раньше срока паузу не снять: в этом её смысл. Лавка, вещдоки и альбом работают.</div></div>`:`<div class='g3'><button class='btn dk' data-a='ps' data-v='15'>15 минут</button><button class='btn dk' data-a='ps' data-v='1440'>Сутки</button><button class='btn dk' data-a='ps' data-v='10080'>Неделя</button></div>`)
  +`<p class='mut foot'>В демо эти настройки лежат в браузере. В игре их хранит сервер и проверяет при каждой ставке, с любого устройства.</p>`);
 A.ld=v=>{v=+v;const cur=L.d||Infinity,nw=v||Infinity;if(v==L.d&&L.nd<0)return;
  if(nw<=cur){L.d=v;L.nd=-1;L.nt=0;save();toast(v?`Лимит ${st(v)} в день действует с этой минуты`:'Лимита нет')}
  else{L.nd=v;L.nt=Date.now()+864e5;save();toast(`${v?'Лимит '+st(v):'Снятие лимита'} вступит в силу через 24 часа`)}
  go('calm')};
 A.ldx=()=>{L.nd=-1;L.nt=0;save();go('calm')};
 A.rc=v=>{L.r=[0,15,30,60].includes(+v)?+v:30;SES.at=Date.now();save();go('calm')};
 A.ps=v=>{const m=[15,1440,10080].includes(+v)?+v:15;modal(`<div class='hd t2'>Пауза на ${m==15?'15 минут':m==1440?'сутки':'неделю'}?</div><p class='mt mut'>До конца паузы ставки и столы будут закрыты. Отменить её раньше срока нельзя.</p><button class='btn' data-a='psok' data-v='${m}'>Поставить паузу</button><button class='btn dk' data-a='close'>Не сейчас</button>`)};
 A.psok=v=>{const m=[15,1440,10080].includes(+v)?+v:15;L.p=Date.now()+m*6e4;save();if(RM&&RM.host&&!RM.live)closeTable();go('calm');toast(`Пауза до ${hm(L.p)}`)};
};
