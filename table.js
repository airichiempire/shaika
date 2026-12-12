'use strict';
/* ЭКРАН СТОЛА: один на все игры со столом. Рисует то, что прислал хозяин (или свой же браузер, если за столом боты) */
const TXT={vepr:['Хр-р-р…','Общий множитель двигают сами игроки. Слиток: ×1,25, удаётся в 80%. Мешок: ×2, удаётся в 50%. Разбудили: теряют все, кто остался. Уйти можно в любой момент за ставку × множитель × 0,96.'],
 vzlom:['Тише. Замок сам всё скажет.','Код из 4 разных цифр от 1 до 7. После каждой попытки замок отвечает: сколько цифр стоит точно и сколько рядом. Решает большинство, при равенстве голосов решает дежурный взломщик. Чем раньше вскрыли, тем больше каждому.'],
 zames:['Один в поле не волк.','Команды через одного по списку. Перед каждой комнатой тайно решаешь: уйти со своим множителем или идти дальше. Сирена ловит всех, кто внутри. Побеждает команда с большей суммой унесённого, победителям по 1,9 ставки.'],
 duel:['Очная ставка. Чья улика тяжелее?','Оба открывают одну и ту же папку. Чей приз дороже, тот забирает оба. Ничья: каждый при своём. Дом берёт только свои 4% с папок.'],
 nychka:['Спрячу так, что сама не найду.','Один прячет звёзды, остальные платят за обыск. Прячущему идёт 98% каждого взноса. Нашёл: забираешь всю сумму. Восемь обысков мимо: сумма и взносы остаются прячущему. Прячут по очереди.']};
/* игры со скамейки дописывают сюда свои экраны, не трогая этот файл */
const XVW={},XVR={},XFX={},XLB={},XA={},XSAY={};
const BTN={vepr:'Сесть за стол',vzlom:'Ломать сейф',zames:'В замес',duel:'Открыть папки',nychka:'Начать раунд'};
const STK={vzlom:'потолок 12 ★ на шайку из четырёх',zames:'банк между игроками, дому 5% банка',nychka:'прячущий в среднем в плюсе на 1,85%'};
SCR.table=arg=>{
 if(arg&&arg.game){if(RM&&(RM.live||RM.bye)){if(RM.bye||RM.game!=arg.game)toast(RM.bye?'Сначала дождись расчёта по прошлому столу':'У тебя уже открыт стол «'+ENG[RM.game].name+'». Закрой его, чтобы сесть за другой.')}else openTable(arg.game,arg.opt)}
 if(!RM||RM.bye)return later(()=>go('lobby'),0);
 const R=RM,send=tSend;let inp=[],lastK='',sel=-1,remC=[],remK='',oSeen=-1,idleS=-1;
 const remF=g=>{const k=g.id+':'+g.hist.length;if(remK!=k){remK=k;remC=remOf(g.hist)}return remC};
 const zRooms=(g,k)=>lab('Комнаты','множитель ухода · шанс сирены')+`<div class='rooms'>${ZP.map((p,j)=>`<div class='${g.over?(g.sr==j+1?'sir':j<g.k?'done':''):j<k?'done':j==k?'cur':''}'>${j+1}<b>${mx(ZM[j+1])}</b>${Math.round(p*100)}%</div>`).join('')}</div>`;
 const codes=g=>g.hist.map((x,j)=>`<div class='code${j==g.hist.length-1?' new':''}'><i>${j+1}</i>${x.g.map(d=>`<span class='dg'>${+d}</span>`).join('')}<div class='fbk'><span class='chip${x.e?' or':''}'>точно ${+x.e}</span><span class='chip'>рядом ${+x.n}</span></div></div>`).join('');
 const spect=`<div class='c mut mt'>Ты зритель: сядешь в следующем раунде.</div>`;
 const VW={
 vepr(sn,g){const mp=g.pl.find(p=>p.i==S.pid),a=g.act,w=a&&a.w,an=a?esc(g.pl[a.p].n):'',mine=a&&g.pl[a.p].i==S.pid;
  let h=`<div class='big' id='vm'>${mx(g.M)}</div><div class='c mut'>общий множитель: растёт у всех, кто остался · потолок раунда ${mx(g.cap)}</div><div class='den'>${face('vepr',150)}<span class='zz'><i>Z</i><i>z</i><i>z</i></span>${w?`<div class='grab'>${c3(a.k==1?'ingot':'sack',74,'gr')}</div>`:''}</div>`
   +`<div class='pls'>${g.pl.map((p,k)=>`<div class='${a&&a.p==k?'act':''}${p.in?'':' out'}${p.i==S.pid?' me':''}'><b>${esc(p.n)}</b>${st(p.s)}<small>${p.in?(a&&a.p==k?(w?'замах: '+(a.k==1?'слиток':'мешок'):'ходит'):'внутри'):'вышел '+mx(p.m)}</small></div>`).join('')}</div>`
   +`<div class='wind'>${w?`${mine?'Ты тянешься':an+' тянется'} за ${a.k==1?'слитком: ×1,25, удаётся в 80%':'мешком: ×2, удаётся в 50%'}${tbar(g.dl,2)}`:mine?`Твой ход${tbar(g.dl,5)}<span class='mut'>не успеешь за 5 секунд: пас</span>`:esc(g.log)||'Раунд начался'}</div>`;
  if(mp&&mp.in){if(mine&&!w)h+=`<div class='g3'><button class='btn dk' data-a='mv' data-v='1'>Слиток<small>×1,25 · 80%</small></button><button class='btn dk' data-a='mv' data-v='2'>Мешок<small>×2 · 50%</small></button><button class='btn dk' data-a='mv' data-v='0'>Пас</button></div>`;
   h+=`<button class='btn' data-a='lv'>Уйти · ${st(mp.s*g.M*.96)}<small>${f(mp.s)} × ${f(g.M,2)} × 0,96</small></button>`}
  else h+=mp?`<div class='c mut mt'>Ты вышел на ${mx(mp.m)}. Раунд доигрывается без тебя.</div>`:spect;
  return h},
 vzlom(sn,g){const mp=g.pl.find(p=>p.i==S.pid),rem=remF(g),voted=g.vt[S.pid],k=g.k;if(lastK!=g.id+':'+k){lastK=g.id+':'+k;inp=[]}
  let h=`<div class='row vz'>${c3('vault',108,'vz')}<div class='grow'><div class='att'>${VM.map((m,j)=>`<div class='${j<k?'old':j==k?'on':''}'><span>попытка ${j+1}</span><b>${mx(m)}</b></div>`).join('')}</div><div class='mut'>по ${st(g.s)} с каждого · вскроете сейчас: каждому ${mx(VM[k])} ставки</div></div></div>`+codes(g);
  if(mp&&!voted&&!g.lock)h+=`<div class='code'><i>${k+1}</i>${[0,1,2,3].map(j=>`<button class='dg or' data-a='del' data-v='${j}'>${inp[j]||''}</button>`).join('')}<button class='chip or' data-a='hint'>лучший ход</button></div><div class='pad'>${[1,2,3,4,5,6,7].map(d=>`<button class='dg${inp.includes(d)?' off':''}' data-a='dig' data-v='${d}'>${d}</button>`).join('')}<button class='dg' data-a='del' data-v='-1'>‹</button></div>`;
  h+=lab('Блокнот','осталось кодов: '+rem.length,'or')+`<div class='card nb'>${[0,1,2,3].map(p=>`<span>Место ${p+1}</span>`+[1,2,3,4,5,6,7].map(d=>`<span class='dg${rem.some(c=>c[p]==d)?'':' off'}'>${d}</span>`).join('')).join('')}</div>`
   +`<div class='lab'>Шайка голосует<span class='chip or' id='tm'></span></div>`+tbar(g.dl,g.lock?1.1:30)+`<div class='votes'>${g.pl.map((p,j)=>{const v=g.vt[p.i];return`<div class='${p.i==S.pid?'me':''}${v?' vd':''}'>${esc(p.n)}${j==g.duty?' ★':''}<b>${v?v.map(Number).join(''):p.i==S.pid&&inp.length?inp.join('').padEnd(4,'·'):'····'}</b></div>`}).join('')}</div><div class='mut c mt'>★ дежурный взломщик: его голос решает при равенстве</div>`;
  h+=mp?`<button class='btn' data-a='vote' ${inp.length==4&&!voted&&!g.lock?'':'disabled'}>${g.lock?'Замок отвечает…':voted?'Голос принят: '+voted.map(Number).join(' '):'Предложить '+inp.join(' ')}<small>Решает большинство. Вскроете сейчас: каждому ${mx(VM[k])} ставки</small></button>`:spect;
  return h},
 zames(sn,g){const mp=g.pl.find(p=>p.i==S.pid),t=mp?mp.t:0,k=g.k,sum=x=>g.pl.reduce((a,p)=>a+(p.t==x?p.m:0),0);
  const team=(x,ttl)=>`<div class='card'><div class='lab' style='margin:0 0 4px'>${ttl}<span class='${x==t?'or':'mut'}'>${x==t?'унесли '+mx(sum(x)):'в тумане'}</span></div>${g.pl.filter(p=>p.t==x).map(p=>x!=t?`<div class='pl fog'><i class='av'>?</i><div>…<small>скрыт до конца</small></div></div>`:`<div class='pl${p.i==S.pid?' me':''}'><i class='av'>${esc(p.n)[0]}</i><div>${esc(p.n)}<small>${p.st=='in'?'внутри, на руках '+mx(ZM[k]):p.st=='out'?'унёс '+mx(p.m):'пойман сиреной'}</small></div></div>`).join('')}</div>`;
  let h=zRooms(g,k)+`<div class='g2'>${team(t,'Свои')}${team(1-t,'Чужие')}</div>`;
  if(mp&&mp.st=='in')h+=`<div class='wind'>Комната ${k+1}: шанс сирены ${Math.round(ZP[k]*100)}%${tbar(g.dl,7)}<span class='mut'>${mp.d<0?'Реши сразу и тайно. Не успеешь за 7 секунд: уйдёшь с тем, что на руках.':mp.d?'Решено: идёшь дальше. Ждём остальных.':'Решено: уходишь. Ждём остальных.'}</span></div>`+lab('План ухода','сам идёт до комнаты и уходит')+seg('zp',[0,2,3,4,5,6],mp.pn,o=>o?'после '+o:'нет')
   +`<div class='g2'><button class='btn gh${mp.d===0?' pick':''}' data-a='zd' data-v='0'>Уйти с ${mx(ZM[k])}<small>в счёт команды</small></button><button class='btn${mp.d===1?' pick':''}' data-a='zd' data-v='1'>Дальше: ${mx(ZM[k+1])}<small>пройду с шансом ${100-Math.round(ZP[k]*100)}%</small></button></div>`;
  else h+=`<div class='wind'>${mp?(mp.st=='out'?'Ты унёс '+mx(mp.m)+'. ':'')+'Матч доигрывается до сирены или до конца маршрута, чтобы по времени нельзя было понять, кто ещё внутри.':'Ты зритель: сядешь в следующем матче.'}</div>`;
  return h},
 duel(sn,g){const F=FD[g.j],me=Math.max(0,g.pl.findIndex(p=>p.i==S.pid)),op=1-me,pool=()=>tix(rnd(),F[4],1e6);
  return`<div class='card row'><div class='fold xl opn' style='--c:${F[6]}'>${F[0]}</div><div><div class='hd t2'>Очная ставка</div><div class='mut'>папка «${F[0]}» · по ${st(F[1])} с каждого</div></div></div>`+lab(esc(g.pl[me].n),g.pl[me].i==S.pid?'это ты':'')+reel('r0',g.j,g.pr[me],pool,3.4)+lab(esc(g.pl[op].n),g.pl[op].b?'бот':'живой соперник')+reel('r1',g.j,g.pr[op],pool,4.2)},
 nychka(sn,g){const hid=g.hi==S.pid,mp=g.pl.find(p=>p.i==S.pid),m=9-g.o.length,pr=nyPrice(g.H,m),idle=Math.max(0,Math.ceil((g.last+15000-hnow())/1000)),fl=g.o.length!=oSeen;oSeen=g.o.length;idleS=idle;
  let h=`<div class='wind'>Прячет ${esc(g.hn)}${hid?' (это ты)':''} · внутри ${st(g.H)} · обысков уже ${g.o.length}</div><div class='hide'>${PLACES.map((p,c)=>{const no=g.o.includes(c);return`<button ${!hid&&mp&&!no?`data-a='ncell' data-v='${c}'`:'disabled'} class='${no?'no':c==sel&&!hid?'on':''}${fl&&c==g.fl&&no?' flip':''}'><b>${no?'×':'?'}</b>${no?'пусто':p}</button>`}).join('')}</div>`
   +`<div class='g2'><div class='cell'><span>Шанс найти</span><b>${pc(1/m)}</b></div><div class='cell'><span>${hid?'Взносы тебе':'Найдёшь'}</span><b class='gold'>${hid?'+'+st(g.fee):st(g.H)}</b></div></div>`;
  if(hid)h+=`<button class='btn dk' data-a='ntk' ${idle?'disabled':''}>Забрать нычку<small>${idle?'можно, если 15 секунд никто не ищет: ещё '+idle+' с':'никто не ищет: забирай сумму и взносы'}</small></button>`;
  else if(mp)h+=`<button class='btn' data-a='nsr' ${sel<0||g.o.includes(sel)?'disabled':''}>${sel<0||g.o.includes(sel)?'Выбери место':'Обыскать «'+PLACES[sel]+'» за '+st(pr)}<small>выигрыш к цене ${mx(.96*m)} · возврат 96%</small></button>`;
  else h+=spect;
  return h+`<div class='card mt'>${g.lg.map(l=>`<div class='logl'>${esc(l)}</div>`).join('')||`<div class='mut'>Пока никто не искал</div>`}</div>`}};
 /* итог раунда: у каждого свой, считается из того же снимка */
 const VR={
 vepr(sn,g){const p=g.pl.find(q=>q.i==S.pid),tail=g.ok?'Раунд закрыт на '+mx(g.M)+'.':'Вепря будит: '+esc(g.woke)+'. Порог сна был '+mx(g.Ms)+'.',
   pls=`<div class='pls mt'>${g.pl.map(q=>`<div class='${q.x?'out':''}${q.i==S.pid?' me':''}'><b>${esc(q.n)}</b>${st(q.s)}<small>${q.x?'попал':'унёс '+mx(q.m)}</small></div>`).join('')}</div>`;
  if(g.void)return resB('vepr','lo','Раунд отменён','0 ★','Стол закрыли посреди раунда: ставки вернулись.');
  return(!p?resB('vepr','lo','Раунд окончен',mx(g.M),tail):p.x?resB('vepr','bad','Вепря будит: '+esc(g.woke),'−'+st(p.s),'Порог сна был '+mx(g.Ms)+'. Попали все, кто остался внутри.')
   :resB('vepr','win',g.ok&&p.m==g.M?(g.M>=g.cap?'Потолок раунда':'Все спасовали'):'Ты вышел на '+mx(p.m),'+'+st(p.s*p.m*.96),`${f(p.s)} × ${f(p.m,2)} × 0,96. `+tail))+pls},
 vzlom(sn,g){const p=g.pl.find(q=>q.i==S.pid),k=Math.min(g.k,3);
  if(g.void)return resB('sova','lo','Взлом отменён','0 ★','Стол закрыли посреди раунда: ставки вернулись.');
  return`<div class='c'>${c3('vault',132,'vz')}</div>`+codes(g)+resB('sova',g.win?'win':'bad',g.win?'Сейф вскрыт с попытки '+(g.k+1):'Замок заклинило',p?(g.win?'+'+st(g.s*VM[k]):'−'+st(g.s)):g.win?mx(VM[k]):'мимо',g.win?`Каждый в шайке получает ${mx(VM[k])} ставки`:`Код был ${(g.code||[]).map(Number).join(' ')}. Четыре попытки вышли.`)},
 zames(sn,g){const p=g.pl.find(q=>q.i==S.pid),t=p?p.t:0,w=g.win<0?0:g.win==t?1:-1,hit=g.pl.some(x=>x.st=='caught');
  if(g.void)return resB('seryi','lo','Матч отменён','0 ★','Стол закрыли посреди матча: ставки вернулись.');
  const a=g.sum[t],b=g.sum[1-t],team=(x,ttl)=>`<div class='card'><div class='lab' style='margin:0 0 4px'>${ttl}<span class='${x==t?'or':'mut'}'>унесли ${mx(g.sum[x])}</span></div>${g.pl.filter(q=>q.t==x).map(q=>`<div class='pl${q.i==S.pid?' me':''}'><i class='av'>${esc(q.n)[0]}</i><div>${esc(q.n)}<small>${q.st=='out'?'унёс '+mx(q.m):'пойман сиреной'}</small></div></div>`).join('')}</div>`;
  return zRooms(g,-1)+`<div class='g2'>${team(t,'Свои')}${team(1-t,'Чужие')}</div>`+resB('seryi',w<0?'bad':'win',w>0?'Стая взяла банк':w<0?'Чужие унесли больше':'Ничья',p?(w>0?'+'+st(g.s*1.9):w<0?'−'+st(g.s):st(g.s)):mx(a)+' : '+mx(b),`Свои ${mx(a)} против ${mx(b)}. ${hit?'Сирена в комнате '+(+g.sr)+'.':'Обошлось без сирены.'} ${w?'Банк '+st(g.s*g.pl.length)+', дому 5%.':'Ничья: ставки вернулись.'}`)},
 duel(sn,g){const me=Math.max(0,g.pl.findIndex(p=>p.i==S.pid)),op=1-me,w=g.win<0?0:g.win==me?1:-1,V=FD[g.j][2],on=esc(g.pl[op].n);
  return`<div class='res ${w<0?'bad':'win'}'><div class='rf'>${face('lis',62)}</div><div class='hd'>${w>0?'Очная ставка: твоя взяла':w<0?'Очная ставка: мимо':'Очная ставка: ничья'}</div><div class='row pzs'>${pzc(g.j,g.pr[me],w<0?'burn':'')}<b class='vs'>VS</b>${pzc(g.j,g.pr[op],w>0?'':'')}</div><p>${w>0?`${on}: ${st(V[g.pr[op]])}. Ты забираешь оба приза: они уже в вещдоках или на балансе.`:w<0?`${on}: приз дороже, оба приза уходят туда. Дом берёт только свои 4% с папок.`:'Призы равны, каждый остался при своём.'}</p></div>`},
 nychka(sn,g){const hid=g.hi==S.pid,d=r2(g.fee+(g.surv?g.H:0)-g.H),fn=g.pl.find(p=>p.i==g.fnd),hn=esc(g.hn);
  if(g.void)return resB('laska','lo','Раунд отменён','0 ★','Стол закрыли посреди раунда: нычка вернулась хозяину.');
  return`<div class='hide'>${PLACES.map((p,c)=>`<button disabled class='${g.o.includes(c)?'no':c==g.pos?'hit':''}'><b>${g.o.includes(c)?'×':c==g.pos?'★':'?'}</b>${g.o.includes(c)?'пусто':p}</button>`).join('')}</div>`
   +(hid?resB('laska',d>=0?'win':'bad',g.surv?'Нычка выжила':'Нычку нашли',(d>=0?'+':'−')+st(Math.abs(d)),(g.surv?'Сумма вернулась, все взносы твои.':'Сумма ушла нашедшему, взносы остались тебе.')+' Итог против спрятанного.')
    :g.fnd==S.pid?resB('laska','win','Нашёл нычку','+'+st(g.H),'Вся сумма твоя. Взносы искавших получает '+hn+'.')
    :resB('laska','lo',g.surv?'Нычка выжила':'Нычку нашёл '+esc(fn?fn.n:'бот'),st(g.H),g.surv?hn+' забирает сумму и взносы.':'Сумма ушла нашедшему.'))}};
 function lobbyB(sn,E,me,host){const need=gNeed(),el=sn.P.filter(p=>p.b||p.on&&p.ok).length,hs=sn.P.filter(p=>!p.b&&p.on&&p.ok),hn=sn.game=='nychka'&&hs.length?hs[(sn.g?sn.g.id:0)%hs.length]:null,
   bad=el<E.min?'нужно игроков: '+E.min:el>E.max?'за столом тесно: максимум '+E.max:E.even&&el%2?'нужно чётное число игроков':S.bal<need&&!(hn&&hn.i!=S.pid)?'не хватает звёзд':'';
  let h=`<div class='card seats mt'>${sn.P.map((p,k)=>`<div class='pl${p.i==S.pid?' me':''}${p.on?'':' off'}'><i class='av${p.b?' bot':''}'>${esc(p.n)[0]||'?'}</i><div class='grow'>${esc(p.n)}${p.i==S.pid?' (ты)':''}<small>${p.b?'бот':p.i==sn.hp?'хозяин стола':p.on?(p.ok?'за столом':'не хватает звёзд'):'не в сети'}${sn.game=='zames'?' · команда '+(k%2?'Б':'А'):''}${hn&&hn.i==p.i?' · прячет в этом раунде':''}</small></div>${E.own?`<b class='pr'>${st(p.s||25)}</b>`:''}${sn.live&&!p.b?`<i class='dot${p.on?' on':''}'></i>`:''}</div>`).join('')}</div>`;
  if(E.own)h+=lab('Твоя ставка','чем крупнее стол, тем ниже потолок раунда')+seg('tst',E.stakes,me.s||25)+(E.noau?'':lab('Автовыход','уйдёшь сам, если дорастёт')+seg('tau',[0,1.5,2,3,5],me.au||0,o=>o?'×'+f(o):'нет'));
  else if(sn.game=='duel'){const F=FD[sn.opt.j];h+=`<div class='cell mt'><span>Папка «${F[0]}» · с каждого</span><b>${st(F[1])}</b></div>`}
  else if(host)h+=lab(sn.game=='nychka'?'Сколько прячем':'Ставка с каждого',STK[sn.game])+seg('tst',E.stakes,sn.opt.s);
  else h+=`<div class='cell mt'><span>${sn.game=='nychka'?'В нычке':'Ставка с каждого'} · выбирает хозяин</span><b>${st(sn.opt.s)}</b></div>`;
  if(XLB[sn.game])h+=XLB[sn.game](sn,me,host);
  if(host)h+=`<div class='row mt botc'><span class='mut grow'>Боты добирают стол. Гость по ссылке садится на место бота.</span><button class='chip' data-a='tbot' data-v='-1'>− бот</button><button class='chip' data-a='tbot' data-v='1'>+ бот</button></div>`;
  h+=host?`<button class='btn' data-a='tgo' ${bad?'disabled':''}>${BTN[sn.game]} · ${st(E.need?sn.opt.s:need)}<small>${bad||(E.need?'на счёте нужно '+st(need)+': это предел удвоений':sn.g?'новый раунд за тем же столом':'ставка спишется в момент старта')}</small></button>`
   :`<div class='wind'>${S.bal<need?'Не хватает звёзд на ставку: пополни демо-баланс во вкладке «Я»':'Ждём, когда хозяин начнёт раунд. Ставка спишется в момент старта.'}</div>`;
  if(host&&!sn.live)h+=`<button class='btn gh' data-a='tlive'>Позвать друзей по ссылке<small>стол станет живым: друг откроет ссылку и сядет вместо бота</small></button>`;
  if(sn.live)h+=`<div class='card lnk mt'><div class='row sp'><b class='hd t2'><i class='dot on'></i> Стол открыт</b><span class='chip or'>код ${R.bi}${R.id}</span></div>${host&&R.up?`<div class='url'>${esc(rlink())}</div><div class='g2'><button class='btn dk' data-a='tcopy'>Скопировать</button><button class='btn dk' data-a='tshare'>Поделиться</button></div>`:''}<div class='mut mt'>Стол живёт в браузере хозяина: пока его вкладка открыта, игра идёт. Демо-звёзды у каждого свои, на своём устройстве.</div></div>`;
  return h+(host?(sn.live?`<button class='btn dk' data-a='tclose'>Закрыть стол</button>`:''):`<button class='btn dk' data-a='tleave'>Выйти из-за стола</button>`)}
 function tfx(pv,sn){const g=sn.g,o=pv&&pv.g;if(!g)return;if(XFX[sn.game])return XFX[sn.game](pv,sn);const me=g.pl.findIndex(p=>p.i==S.pid),mp=g.pl[me];
  if(!o||o.id!=g.id){if(pv){snd('stamp');if(sn.game=='vzlom')m3set('vz',{a:0,ta:0,open:0,to:0})}return}
  if(sn.game=='vepr'){if(g.M>o.M){snd('up');kick($('#vm'),'popn')}if(g.act&&g.act.w&&!(o.act&&o.act.w))snd('tick')}
  if(sn.game=='vzlom'&&g.hist.length>o.hist.length){m3set('vz',{ta:m3p('vz').ta+2.4});snd('flip')}
  if(sn.game=='zames'&&g.k>o.k)snd('up');
  if(sn.game=='nychka'&&g.o.length>o.o.length)snd('flip');
  if(!g.over||o.over||g.void)return;
  if(sn.game=='vepr'){if(!g.ok)fx('siren');else if(mp&&!mp.x)fx('win')}
  else if(sn.game=='vzlom'){if(g.win){m3set('vz',{to:-1.15,ta:m3p('vz').ta+5});fx(g.k<2?'big':'win')}else fx('siren')}
  else if(sn.game=='zames'){if(g.pl.some(p=>p.st=='caught'))fx('siren');else if(mp&&g.win==mp.t)fx('win');else snd('lose')}
  else if(sn.game=='duel'){if(g.win==me)fx('big');else if(g.win>=0)snd('lose')}
  else if(sn.game=='nychka'){if(g.fnd==S.pid)fx('big');else if(g.hi==S.pid&&g.surv)fx('win');else snd(g.hi==S.pid?'lose':'flip')}}
 function draw(pv){
  if(RM!=R){if(CUR=='table')later(()=>go('lobby'),0);return}
  const sn=R.snap;
  if(!sn)return view(hdr('Стол друга','код '+R.bi+R.id)+`<div class='card c mt'><div class='spin'></div><b>${esc(R.st)||'ждём хозяина…'}</b><div class='mut mt'>Стол живёт в браузере хозяина. Если он закрыл вкладку, стол не ответит.</div></div><button class='btn dk' data-a='tleave'>Отмена</button>`);
  try{const E=ENG[sn.game],g=sn.g,run=g&&!g.over,me=sn.P.find(p=>p.i==S.pid)||{};
   fairSet(g&&g.hash,g&&g.seed);
   if(E.still&&run&&pv&&pv.g&&pv.g.id==g.id&&!pv.g.over&&$('#app .reel'))return fairUp();
   let h=hdr(E.name,sn.live?`Живой стол · код ${R.bi}${R.id} · людей за столом: ${sn.P.filter(p=>!p.b&&p.on).length}`:'Стол с ботами на этом устройстве')+(R.st?`<div class='wind warn'>${esc(R.st)}</div>`:'');
   h+=run?(VW[sn.game]||XVW[sn.game])(sn,g):(g?(VR[sn.game]||XVR[sn.game])(sn,g):XSAY[sn.game]?XSAY[sn.game]():say(E.fc,TXT[sn.game][0],TXT[sn.game][1]))+lobbyB(sn,E,me,R.host);
   view(h+fairEl());if(run&&sn.game=='duel'){const q=g.dl-hnow()<1500;spin('r0',q);spin('r1',q)}tfx(pv,sn);
  }catch(e){view(hdr('Стол','')+`<div class='card c mt'><b>Снимок стола не читается</b><div class='mut mt'>Хозяин прислал что-то странное. Можно выйти и зайти снова.</div></div><button class='btn dk' data-a='${R.host?'tclose':'tleave'}'>Выйти</button>`)}
 }
 A.rd2=()=>draw();
 A.tgo=()=>{snd('stamp');send({t:'go'})};
 A.tst=v=>send(ENG[R.game].own?{t:'st',v:+v}:{t:'opt',s:+v});
 A.tau=v=>send({t:'au',v:+v});
 A.tbot=v=>send({t:'bot',v:+v});
 A.tlive=()=>goLive();
 A.tcopy=()=>copy(rlink());
 A.tshare=()=>{try{navigator.share({title:'Шайка',text:'Садись за мой стол в «Шайке»',url:rlink()}).catch(()=>{})}catch(e){copy(rlink())}};
 A.tleave=()=>{leaveTable();go('lobby')};
 A.tclose=()=>{closeTable();go('lobby')};
 A.mv=v=>send({t:'mv',k:+v});A.lv=()=>send({t:'lv'});
 A.dig=v=>{if(inp.length<4&&!inp.includes(+v)){inp.push(+v);snd('tick');draw()}};
 A.del=v=>{if(v<0)inp.pop();else inp.splice(+v,1);draw()};
 A.hint=()=>{const g=R.snap&&R.snap.g;if(g&&!g.over){inp=bestMove(remF(g)).slice();draw()}};
 A.vote=()=>{if(inp.length==4)send({t:'v',c:inp.slice()})};
 A.zd=v=>send({t:'d',v:+v});A.zp=v=>send({t:'pl',v:+v});
 A.ncell=v=>{sel=+v;draw()};
 A.nsr=()=>{const g=R.snap&&R.snap.g;if(sel<0||!g||g.over)return;if(S.bal<nyPrice(g.H,9-g.o.length))return toast('Не хватает звёзд на обыск','bad');send({t:'s',c:sel});sel=-1};
 A.ntk=()=>send({t:'tk'});
 Object.assign(A,XA);
 A.exit=()=>{if(RM!=R)return;R.on=null;if(R.host&&!R.live&&closeTable())toast('Ты встал из-за стола: раунд доигран, расчёт уже на балансе')};
 R.on=draw;
 every(()=>{const g=R.snap&&R.snap.g;if(!g||g.over)return;const e=$('#tm');if(e){const s=Math.max(0,Math.ceil((g.dl-hnow())/1000));e.textContent='0:'+(s<10?'0':'')+s}
  if(R.snap.game=='nychka'&&g.hi==S.pid){const i=Math.max(0,Math.ceil((g.last+15000-hnow())/1000));if(i!=idleS)draw()}},250);
 draw();
};
