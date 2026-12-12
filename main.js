'use strict';
const GAMES=[['vylazka','Вылазка','kepka','Кепка','Рискни ещё на комнату или уноси мешок.','Соло','дому 3%'],['vzlom','Взлом','sova','Сова','Шайка вместе подбирает код сейфа.','Вместе до пяти','дому 3,5%'],['zames','Замес','seryi','Серый','Стая на стаю: чья добыча больше.','Команды','комиссия 5%'],['nychka','Нычка','laska','Ласка','Спрячь звёзды. Другие платят, чтобы найти.','Игроки между собой','комиссия 2%'],['tihiy','Тихий час','voron','Ворон','Мешок растёт, пока Ворон молчит.','Идёт фоном','дому 3%'],['torg','Торг','zhuk','Жук','Назови цену. У Жука в голове потолок.','Соло','дому от 4%'],['uliki','Улики','lis','Лис','Папки Лиса: подарки и дела на шайку.','Кейсы','дому 4%'],['vepr','Не буди Вепря','vepr','Вепрь','Тащит один, растёт у всех.','Комната до шести','дому 4%']];
SCR.lobby=()=>{
 const used=S.free==today();
 view(`<button class='card gang row' data-a='go' data-v='gang'><div class='avs'><i class='av'>Я</i><i class='av'>М</i><i class='av'>Л</i><i class='av'>Д</i></div><div class='grow'><b>Шайка «Ночная смена»</b><div class='mut'>Налёт недели: норму сыграли 3 из 5</div></div><div class='c'><b class='gold'>3 420 ★</b><div class='mut'>общак</div></div></button>`
  +`<div class='free'><div><div class='hd'>Бесплатная игра дня</div><p>Одна на выбор. Платит дом.<br><b>Вывод после пополнения и 7 дней в игре</b></p></div><div class='col'>${used?`<span class='chip'>сыграна, новая завтра</span>`:`<button data-a='freeV'>Вылазка</button><button data-a='freeP'>Папка Лиса</button>`}</div></div>`
  +`<div class='mut note'>ⓘ Потолок выигрыша сегодня: ${f(W)} ★ сверх ставки. Виден до каждой игры.</div>`
  +`<div class='g2'>${GAMES.map(g=>`<button class='card gm' data-a='go' data-v='${g[0]}'><div class='row'>${face(g[2],58)}<div><div class='hd t2'>${g[1]}</div><div class='mut'>ведёт ${g[3]}</div></div></div><p>${g[4]}</p><div class='row tags'><span class='chip'>${g[5]}</span><span class='chip or'>${g[6]}</span></div></button>`).join('')}</div>`
  +`<div class='lab'>Лента<span class='mut'>демо: боты и ты</span></div><div id='feed' class='card'>${feedH()}</div>`
  +`<p class='mut foot'>Прототип механик: ставки, выигрыши и подарки здесь не настоящие, деньги и данные не собираются. Шансы и выплаты те же, что в проектном документе.</p>`);
 A.freeV=()=>go('vylazka',{free:1});
 A.freeP=()=>go('uliki',{free:1});
 every(botFeed,2600);
};
SCR.gang=()=>{
 const have=new Set(S.album);
 view(`<div class='hd t1'>Шайка «Ночная смена»</div><div class='mut'>Пять человек, общий общак и налёт недели</div><div class='g2 mt'><div class='cell'><span>Общак</span><b class='gold'>3 420 ★</b></div><div class='cell'><span>Уровень шайки</span><b>4</b></div></div>`
  +`<div class='card mt'>${[['Ты','ставок в демо: '+S.n],['Марат','дежурный взломщик'],['Лена','норма сыграна'],['Дима','норма сыграна'],['Оля','ещё не заходила']].map((p,j)=>`<div class='pl${j?'':' me'}'><i class='av'>${j?p[0][0]:'Я'}</i><div>${p[0]}<small>${p[1]}</small></div></div>`).join('')}</div>`
  +`<div class='lab'>Налёт недели<span class='chip or'>ведёт Вепрь</span></div><div class='card'><b>Норму сыграли 3 из 5</b><div class='bar' style='margin:8px 0'><i style='width:60%'></i></div><div class='mut'>Банк налёта собирают сами игроки, дом в него не докладывает. Банк делят шайки, которые выполнили норму. В демо это витрина.</div></div>`
  +`<div class='lab'>Альбом<span class='mut'>собрано ${have.size} из 24 · без денежных призов</span></div><div class='alb'>${ALB.map((n,c)=>`<div class='${have.has(c*2)||have.has(c*2+1)?'on':''}'>${c<8?face(FACES[c],54):`<i class='av'>${n[0]}</i>`}<b>${n}</b><span>${have.has(c*2)?'●':'○'}${have.has(c*2+1)?'●':'○'}</span></div>`).join('')}</div>`
  +`<p class='mut foot'>Страницы альбома выпадают из бесплатной папки дня.</p>`);
};
SCR.me=()=>{
 view(`<div class='hd t1'>Я</div><div class='card mt c'><div class='mut'>демо-баланс</div><div class='big gold'>${st(S.bal)}</div><div class='g2'><button class='btn' data-a='add'>+1 000 ★</button><button class='btn dk' data-a='reset'>Сбросить демо</button></div></div>`
  +`<div class='g3 mt'><div class='cell'><span>Ставок</span><b>${f(S.n)}</b></div><div class='cell'><span>Поставил</span><b>${f(S.bet,0)}</b></div><div class='cell'><span>Получил</span><b>${f(S.won,0)}</b></div></div>`
  +`<div class='lab'>Как дом остаётся в плюсе</div><div class='card tb'><div class='tr'><span>Потолок выигрыша</span><b>${f(W)} ★ сверх ставки</b></div><div class='tr'><span>Откуда потолок</span><b>0,5% казны или 1/20 000 оборота за 30 дней</b></div><div class='tr'><span>Казна</span><b>не меньше 200 потолков</b></div><div class='tr'><span>Выплаты</span><b>только из уже заработанной маржи</b></div><div class='tr'><span>Бесплатные игры</span><b>7% вчерашней маржи</b></div><div class='tr'><span>Крупные призы</span><b>только из банков, собранных игроками</b></div></div>`
  +`<div class='lab'>Честная игра</div><div class='card mut'>Хеш раунда виден до ставки, сид открывается после. Под каждой игрой есть строка «Честная игра»: нажми и сверь.</div>`
  +`<p class='mut foot'>Прототип механик: ставки, выигрыши и подарки здесь не настоящие, деньги и данные не собираются.</p>`);
 A.add=()=>{credit(1000);go('me')};
 A.reset=()=>{S=DEF();save();hud();go('me');toast('Демо сброшено')};
};
document.body.insertAdjacentHTML('beforeend',`<svg width='0' height='0' style='position:absolute'><defs><pattern id='ht' width='3.2' height='3.2' patternUnits='userSpaceOnUse' patternTransform='rotate(35)'><rect width='3.2' height='3.2' fill='#f0e4ca'/><circle cx='1.6' cy='1.6' r='1.12' fill='#12100e'/></pattern></defs></svg>`);
hud();go('lobby');
