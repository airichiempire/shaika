'use strict';
const GAMES=[['vylazka','Вылазка','kepka','Кепка','Рискни ещё на комнату или уноси мешок.','Соло','дому 3%'],['vzlom','Взлом','sova','Сова','Шайка вместе подбирает код сейфа.','Вместе до пяти','дому 3,5%',1],['zames','Замес','seryi','Серый','Стая на стаю: чья добыча больше.','Команды','комиссия 5%',1],['nychka','Нычка','laska','Ласка','Спрячь звёзды. Другие платят, чтобы найти.','Игроки между собой','комиссия 2%'],['tihiy','Тихий час','voron','Ворон','Мешок растёт, пока Ворон молчит.','Идёт фоном','дому 3%'],['torg','Торг','zhuk','Жук','Назови цену. У Жука в голове потолок.','Соло','дому от 4%'],['uliki','Улики','lis','Лис','Папки Лиса: подарки и дела на шайку.','Кейсы','дому 4%'],['vepr','Не буди Вепря','vepr','Вепрь','Тащит один, растёт у всех.','Комната до шести','дому 4%',1]];
const tile=(g,n,c)=>`<button class='card gm st${c||''}' style='--i:${n}' data-a='play' data-v='${g[0]}'><div class='row'>${g[2]?face(g[2],58):`<div class='tart'>${TART[g[0]]()}</div>`}<div><div class='hd t2'>${g[1]}</div><div class='mut'>ведёт ${g[3]}</div></div></div><p>${g[4]}</p><div class='row tags'><span class='chip'>${g[5]}</span><span class='chip or'>${g[6]}</span>${g[7]?`<span class='chip lv'>по ссылке</span>`:''}</div></button>`;
SCR.lobby=()=>{
 shUpd();const used=S.free==today(),T=RM&&(RM.live||RM.bye)?RM:null;
 view((T?`<button class='card tstrip row' data-a='go' data-v='table'><i class='dot on'></i><div class='grow'><b>${T.bye?'Ждём расчёт по столу':'Твой стол открыт'}: ${T.game?ENG[T.game].name:'подключаемся'}</b><div class='mut'>код ${T.bi}${T.id} · нажми, чтобы вернуться</div></div><span class='chip or'>живой</span></button>`:'')
  +`<button class='card gang row' data-a='go' data-v='gang'><div class='avs'><i class='av'>Я</i><i class='av'>М</i><i class='av'>Л</i><i class='av'>Д</i></div><div class='grow'><b>Шайка «Ночная смена»</b><div class='mut'>Налёт недели: норму сыграли 3 из 5 · осколков: ${shAll()}</div></div><div class='c'><b class='gold'>3 420 ★</b><div class='mut'>общак</div></div></button>`
  +`<div class='free'><div><div class='hd'>Бесплатная игра дня</div><p>Одна на выбор. Платит дом.<br><b>Вывод после пополнения и 7 дней в игре</b></p></div><div class='col'>${used?`<span class='chip'>сыграна, новая завтра</span>`:`<button data-a='freeV'>Вылазка</button><button data-a='freeP'>Папка Лиса</button>`}</div></div>`
  +`<div class='mut note'>ⓘ Потолок выигрыша сегодня: ${f(W)} ★ сверх ставки. Виден до каждой игры.</div>`
  +`<div class='g3 modes'><button class='card md' data-a='go' data-v='uliki'>${ic('gift')}<b>Кейсы</b><span class='mut'>папки Лиса</span></button><button class='card md' data-a='go' data-v='upg'>${ic('star')}<b>Апгрейд</b><span class='mut'>торг и связка</span></button><button class='card md' data-a='play' data-v='otryv'>${car3(34)}<b>Отрыв</b><span class='mut'>краш-погоня</span></button></div>`
  +`<div class='g2'>${GAMES.map((g,n)=>tile(g,n)).join('')}</div>`
  +lab('Скамейка','посчитаны, но в первый релиз не идут')+`<div class='g2'>${BENCH.map((g,n)=>tile(g,n+8,' bn')).join('')}</div>`
  +`<div class='card row mt'><div class='grow'><b>Стол друга</b><div class='mut'>Друг прислал ссылку или код? Введи код и садись к нему.</div></div><button class='chip on' data-a='code'>ввести код</button></div>`
  +lab('Лента','демо: боты и ты')+`<div id='feed' class='card'>${feedH()}</div>`
  +`<p class='mut foot'>Прототип механик: ставки, выигрыши и подарки здесь не настоящие, деньги и данные не собираются. Шансы и выплаты те же, что в проектном документе.</p>`);
 A.play=v=>GAMES.concat(BENCH).find(g=>g[0]==v)[7]?go('table',{game:v}):go(v);
 A.freeV=()=>go('vylazka',{free:1});
 A.freeP=()=>go('uliki',{free:1});
 A.code=()=>modal(`<div class='hd t2'>Код стола</div><p class='mt mut'>Шесть знаков из ссылки друга, после «r=».</p><input id='cdi' class='inp' maxlength='6' autocapitalize='characters' placeholder='0ABCDE'><button class='btn' data-a='codeok'>Сесть за стол</button>`);
 A.codeok=()=>{const v=$('#cdi').value;closeM();if(joinTable(v))go('table')};
 every(botFeed,2600);
};
/* ОСКОЛКИ: без денег. Осколок падает за каждые 25 ★, проигранные по итогу. Считаются только закрытые раунды: ставка, которая ещё в игре, осколков не даёт, поэтому счёт обновляется в лобби и на экране шайки. Десять осколков собирают страницу альбома, не больше одной в день */
const shUpd=()=>{if(S.live||(S.ny&&!S.ny.done)||(RM&&(RM.live||RM.bye)))return;const l=S.bet-S.won;if(l>(S.shh||0)){S.shh=l;save()}};
const shAll=()=>Math.floor((S.shh||0)/25)-(S.shs||0);
SCR.gang=()=>{
 shUpd();const have=new Set(S.album),sn=shAll(),sd=S.shd==today();
 view(`<div class='hd t1'>Шайка «Ночная смена»</div><div class='mut'>Пять человек, общий общак и налёт недели</div><div class='g2 mt'><div class='cell'><span>Общак</span><b class='gold'>3 420 ★</b></div><div class='cell'><span>Уровень шайки</span><b>4</b></div></div>`
  +`<div class='card mt'>${[[esc(myName()),'ставок в демо: '+S.n],['Марат','дежурный взломщик'],['Лена','норма сыграна'],['Дима','норма сыграна'],['Оля','ещё не заходила']].map((p,j)=>`<div class='pl${j?'':' me'}'><i class='av'>${j?p[0][0]:'Я'}</i><div>${p[0]}<small>${p[1]}</small></div></div>`).join('')}</div>`
  +lab('Налёт недели',`<span class='chip or'>ведёт Вепрь</span>`)+`<div class='card'><b>Норму сыграли 3 из 5</b><div class='bar' style='margin:8px 0'><i style='width:60%'></i></div><div class='mut'>Банк налёта собирают сами игроки, дом в него не докладывает. Банк делят шайки, которые выполнили норму. В демо это витрина: состав шайки нарисован, живые игроки садятся за столы по ссылке.</div></div>`
  +lab('Осколки','без денег · не продаются')+`<div class='card'><b>Осколков: ${sn}</b><div class='shb'>${[0,1,2,3,4,5,6,7,8,9].map(k=>`<i class='${k<sn?'on':''}'></i>`).join('')}</div><div class='mut'>Осколок падает за каждые 25 ★, проигранные по итогу закрытых раундов. Обменять на звёзды или подарки их нельзя. Десять осколков собирают страницу альбома, не больше одной в день.</div><button class='btn dk' data-a='shard' ${sn>=10&&!sd?'':'disabled'}>${sd?'Сегодня страница уже собрана':sn>=10?'Собрать страницу альбома':'Нужно ещё '+(10-sn)}</button></div>`
  +lab('Альбом',`собрано ${have.size} из 24 · без денежных призов`)+`<div class='alb'>${ALB.map((n,c)=>`<div class='${have.has(c*2)||have.has(c*2+1)?'on':''}'>${c<8?face(FACES[c],54):`<i class='av'>${n[0]}</i>`}<b>${n}</b><span>${have.has(c*2)?'●':'○'}${have.has(c*2+1)?'●':'○'}</span></div>`).join('')}</div>`
  +`<p class='mut foot'>Страницы альбома выпадают из бесплатной папки дня, за экзамен и собираются из осколков.</p>`);
 A.shard=()=>{if(shAll()<10||S.shd==today())return;const miss=Array.from({length:24},(x,k)=>k).filter(p=>!S.album.includes(p));if(!miss.length)return toast('Альбом уже собран целиком');S.shs=(S.shs||0)+10;S.shd=today();S.album.push(pick(miss));save();snd('stamp');go('gang');fx('win');toast('Страница альбома собрана из осколков','win')};
};
SCR.me=()=>{
 view(`<div class='hd t1'>Я</div><div class='card mt c'><div class='pzr'>${c3('coin',92,'me')}</div><div class='mut'>демо-баланс</div><div class='big gold'>${st(S.bal)}</div><div class='g2'><button class='btn' data-a='add'>+1 000 ★</button><button class='btn dk' data-a='reset'>Сбросить демо</button></div></div>`
  +`<div class='g2 mt'><button class='cell' data-a='name'><span>Имя за столом</span><b class='nm'>${esc(myName())}</b></button><button class='cell' data-a='mute'><span>Звук</span><b>${S.mute?'выкл':'вкл'}</b></button></div>`
  +`<div class='g3 mt'><div class='cell'><span>Ставок</span><b>${f(S.n)}</b></div><div class='cell'><span>Поставил</span><b>${f(S.bet,0)}</b></div><div class='cell'><span>Получил</span><b>${f(S.won,0)}</b></div></div>`
  +lab('Как дом остаётся в плюсе')+`<div class='card tb'><div class='tr'><span>Потолок выигрыша</span><b>${f(W)} ★ сверх ставки</b></div><div class='tr'><span>Откуда потолок</span><b>0,5% казны или 1/20 000 оборота за 30 дней</b></div><div class='tr'><span>Казна</span><b>не меньше 200 потолков</b></div><div class='tr'><span>Выплаты</span><b>только из уже заработанной маржи</b></div><div class='tr'><span>Бесплатные игры</span><b>7% вчерашней маржи</b></div><div class='tr'><span>Крупные призы</span><b>только из банков, собранных игроками</b></div></div>`
  +lab('Честная игра')+`<div class='card mut'>Хеш раунда виден до ставки, сид открывается после. Под каждой игрой есть строка «Честная игра»: нажми и сверь.</div>`
  +lab('Что в демо понарошку')+`<div class='card mut'>Баланс хранится в этом браузере, а не на сервере: у каждого игрока свои демо-звёзды. За живым столом роль сервера играет браузер хозяина. Поэтому закрытую кость в «Слабо?» и точку Лиса в «Отрыве» по-настоящему прячет только он: в игре это работа сервера. Платежей, вывода и уведомлений в Telegram здесь нет.</div>`
  +`<p class='mut foot'>Прототип механик: ставки, выигрыши и подарки здесь не настоящие, деньги и данные не собираются.</p>`);
 A.rd2=()=>go('me');
 A.add=()=>{credit(1000);gain(1000);go('me')};
 A.mute=()=>{S.mute=S.mute?0:1;save();go('me');snd('coin')};
 A.reset=()=>{if(RM)closeTable();const p=S.pid,n=S.name;S=DEF();S.pid=p;S.name=n;save();hud();go('me');toast('Демо сброшено')};
};
/* запуск */
document.body.insertAdjacentHTML('beforeend',`<svg width='0' height='0' style='position:absolute'><defs><pattern id='ht' width='3.2' height='3.2' patternUnits='userSpaceOnUse' patternTransform='rotate(35)'><rect width='3.2' height='3.2' fill='#f0e4ca'/><circle cx='1.6' cy='1.6' r='1.12' fill='#12100e'/></pattern></defs></svg>`);
pInit();hud();
if(S.live){const l=S.live;S.live=null;save();if(l.x>0){pay(l.x,'',0);note(`${esc(l.g)}: раунд закрыт без тебя, на баланс вернулось ${st(l.x)}`,'win')}}
nyBoot();
(()=>{const rc=QS.get('r'),bt=bootTable();
 if(rc){try{history.replaceState(null,'',location.pathname+(QS.get('p')?'?p='+esc(QS.get('p')):''))}catch(e){}if(joinTable(rc))return go('table')}
 go(bt?'table':'lobby')})();
setInterval(()=>{tick();nyTick();tblTick()},250);
