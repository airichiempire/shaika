'use strict';
/* ВЫЛАЗКА: шанс пройти комнату 1/жадность, выплата ставка × мешок × 0,97 */
const ROOMS=[['Прихожая',1.1,1.6],['Кладовка',1.05,1.4],['Гостиная',1.1,2],['Лестница',1.05,1.3],['Кабинет',1.2,2.5],['Сейф',1.5,5]];
let vS=10;
SCR.vylazka=arg=>{
 const free=arg&&arg.free;let s=free?1:vS,ph=0,i=0,M=1,g=1,hist=[],R,raf=0,t0=0,res='',card='';
 function draw(){
  let h=hdr('Вылазка',`Маршрут «Дача» · ставка ${st(s)}${free?' за счёт дома':''}`);
  if(!ph){
   h+=say('kepka','Жадность не порок. Порок попасться.','В каждой комнате сам решаешь, сколько хватать. Шанс пройти равен 1 / жадность. Уйти с мешком можно после любой комнаты.');
   if(!free)h+=`<div class='lab'>Ставка<span class='mut'>потолок 35 ★: выигрыш не больше ${f(W)} ★</span></div>`+seg('stake',[5,10,20,35],s);
   h+=`<div class='lab'>Маршрут<span class='mut'>жадность от и до</span></div><div class='card tb'>${ROOMS.map((r,k)=>`<div class='tr'><span>${k+1}. ${r[0]}</span><b>${mx(r[1])} … ${mx(r[2])}</b></div>`).join('')}</div><button class='btn' data-a='start'>На дело · ${free?'бесплатно':st(s)}</button>`;
  }else{
   h+=`<div class='route'>${ROOMS.map((r,k)=>`<div class='${k<hist.length?'done':k==i&&ph==1?'cur':''}'><i>${k<hist.length?ic('ok'):k+1}</i><span>${r[0]}</span><b>${k<hist.length?mx(hist[k]):''}</b></div>`).join('')}</div>`;
   if(ph==1)h+=`<div id='sack'><div class='bag'><b id='gv'></b></div></div><div class='c'><b id='ch'></b><div class='mut'>Держи мешок: он растёт, шанс падает. Отпустил: схватил. Увёл палец: передумал.</div></div><div class='g2 mt'><div class='cell'><span>Мешок сейчас</span><b>${mx(M)}</b></div><div class='cell'><span>Если пройдёшь</span><b id='nx' class='or'></b></div></div><button class='btn gh' data-a='out' ${hist.length?'':'disabled'}>Уйти с мешком · ${st(s*M*.97)}<small>${f(s)} × ${f(M,2)} × 0,97</small></button>`;
   else h+=res;
  }
  view(h+fairEl());if(ph==1)bind();
 }
 function bind(){
  const el=$('#sack'),lo=ROOMS[i][1],hi=ROOMS[i][2];let busy=0;
  const set=p=>{g=r2(lo+(hi-lo)*p);el.style.setProperty('--p',p);$('#gv').textContent=mx(g);$('#ch').textContent='Шанс пройти: '+pc(1/g);$('#nx').textContent=mx(M*g)};
  const stop=()=>{cancelAnimationFrame(raf);raf=0};
  set(0);
  el.onpointerdown=e=>{if(busy||raf)return;e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(x){}t0=performance.now();const step=()=>{set(Math.min(1,(performance.now()-t0)/2600));raf=requestAnimationFrame(step)};step()};
  el.onpointerup=e=>{if(!raf)return;stop();const b=el.getBoundingClientRect();
   if(performance.now()-t0<280){set(0);return toast('Короткое нажатие не считается. Держи мешок.')}
   if(e.clientX<b.left-30||e.clientX>b.right+30||e.clientY<b.top-30||e.clientY>b.bottom+30){set(0);return toast('Передумал. Мешок на месте.')}
   busy=1;$('#ch').textContent='Тащим…';const ok=R.next()<1/g;
   later(()=>{if(!ok)return fin(0);M*=g;hist.push(g);i++;if(i==6)return fin(1);toast('Прошёл. Мешок '+mx(M),'win');draw()},500)};
  el.onpointercancel=()=>{if(raf){stop();set(0)}};
 }
 function fin(w){
  ph=2;fairDone();const p=r2(s*M*.97),sq=ROOMS.map((r,k)=>k<hist.length?(hist[k]>(r[1]+r[2])/2?'🟧':'⬜'):k==i&&!w?'🟥':'⬛').join('');
  if(w){pay(p,'Вылазка',M*.97);fx('win')}else fx('siren');
  res=`<div class='res ${w?'win':'bad'}'><div class='hd'>${w?(i==6?'Маршрут пройден':'Унёс мешок'):'Сирена!'}</div><div class='big'>${w?'+'+st(p):free?'0 ★':'−'+st(s)}</div><p>${w?`Мешок ${mx(M)}: ${f(s)} × ${f(M,2)} × 0,97`:`${ROOMS[i][0]}: жадность ${mx(g)}, шанс был ${pc(1/g)}. Мешок сгорел.`}</p><div class='sq'>${sq}</div></div><div class='g2'><button class='btn dk' data-a='copy'>Карточка в чат</button><button class='btn' data-a='again'>Ещё раз</button></div>`;
  card=`Шайка · Вылазка «Дача» · ${w?mx(M):'сирена'}
${sq}`;draw();
 }
 A.stake=v=>{vS=s=+v;draw()};
 A.start=()=>{if(free){if(S.free==today())return toast('Бесплатная игра сегодня уже сыграна');S.free=today();save()}else if(!charge(s))return;R=newRound();ph=1;i=0;M=1;hist=[];draw()};
 A.out=()=>{if(ph==1&&hist.length)fin(1)};
 A.again=()=>go('vylazka');
 A.copy=()=>{try{navigator.clipboard.writeText(card).then(()=>toast('Карточка скопирована. Вставь её в чат.'),()=>toast('Не вышло скопировать'))}catch(e){toast('Не вышло скопировать')}};
 TM.push(()=>cancelAnimationFrame(raf));
 draw();
};

/* ВЗЛОМ: код из 4 разных цифр от 1 до 7, 840 кодов */
const VM=[50,10,3,1.1],CODES=[];
for(let a=1;a<8;a++)for(let b=1;b<8;b++)for(let c=1;c<8;c++)for(let d=1;d<8;d++)if(a!=b&&a!=c&&a!=d&&b!=c&&b!=d&&c!=d)CODES.push([a,b,c,d]);
const fbk=(c,g)=>{let e=0,n=0;for(let k=0;k<4;k++)if(c[k]==g[k])e++;else if(c.includes(g[k]))n++;return e*5+n};
function bestMove(rem){if(rem.length>839)return CODES[ri(840)];let b=rem[0],bv=1e9;for(const g of rem){const cnt={};let v=0;for(const c of rem){const k=fbk(c,g);cnt[k]=(cnt[k]||0)+1}for(const k in cnt)v+=cnt[k]*cnt[k];if(v<bv){bv=v;b=g}}return b}
let zS=10;
SCR.vzlom=()=>{
 let s=zS,ph=0,k=0,sec,rem,hist=[],inp=[],R,best,votes=null,left=30,res='';
 const mates=BOTS.slice().sort(()=>rnd()-.5).slice(0,3),tm=()=>'0:'+(left<10?'0':'')+left;
 function draw(){
  let h=hdr('Взлом',`Замок «Сейф» · код из 4 разных цифр от 1 до 7 · по ${st(s)} с каждого`);
  const att=`<div class='att'>${VM.map((m,j)=>`<div class='${ph&&j<k?'old':ph==1&&j==k?'on':''}'><span>попытка ${j+1}</span><b>${mx(m)}</b></div>`).join('')}</div>`;
  if(!ph)h+=say('sova','Тише. Замок сам всё скажет.','После каждой попытки замок отвечает: сколько цифр стоит точно и сколько рядом. Чем раньше вскрыли, тем больше каждому.')
   +`<div class='lab'>Ставка с каждого<span class='mut'>потолок 12 ★ на шайку из четырёх</span></div>`+seg('stake',[3,5,10,12],s)+`<div class='lab'>Множители по попыткам</div>`+att
   +`<div class='card mut'>Идеальная игра возвращает 96,54%, игра наугад по блокноту 91,16%. Разница и есть награда за то, что шайка думает.</div><button class='btn' data-a='start'>Ломать сейф · ${st(s)}</button>`;
  else{
   h+=att+hist.map((x,j)=>`<div class='code'><i>${j+1}</i>${x.g.map(d=>`<span class='dg'>${d}</span>`).join('')}<div class='fbk'><span class='chip${x.e?' or':''}'>точно ${x.e}</span><span class='chip'>рядом ${x.n}</span></div></div>`).join('');
   if(ph==1)h+=`<div class='code'><i>${k+1}</i>${[0,1,2,3].map(j=>`<button class='dg or' data-a='del' data-v='${j}'>${inp[j]||''}</button>`).join('')}<button class='chip or' data-a='hint'>лучший ход</button></div>`
    +`<div class='pad'>${[1,2,3,4,5,6,7].map(d=>`<button class='dg${inp.includes(d)?' off':''}' data-a='dig' data-v='${d}'>${d}</button>`).join('')}<button class='dg' data-a='del' data-v='-1'>‹</button></div>`
    +`<div class='lab'>Блокнот<span class='or'>осталось кодов: ${rem.length}</span></div><div class='card nb'>${[0,1,2,3].map(p=>`<span>Место ${p+1}</span>`+[1,2,3,4,5,6,7].map(d=>`<span class='dg${rem.some(c=>c[p]==d)?'':' off'}'>${d}</span>`).join('')).join('')}</div>`
    +`<div class='lab'>Шайка голосует<span class='chip or' id='tm'>${tm()}</span></div><div class='votes'><div class='me'>Ты<b>${inp.length==4?inp.join(''):'····'}</b></div>${mates.map((n,j)=>`<div>${n}<b>${votes?votes[j].join(''):'····'}</b></div>`).join('')}</div>`
    +`<button class='btn' data-a='prop' ${inp.length==4&&!votes?'':'disabled'}>Предложить ${inp.join(' ')}<small>Решает большинство. Вскроете сейчас: каждому ${mx(VM[k])} ставки</small></button>`;
   else h+=res;
  }
  view(h+fairEl());
 }
 function prop(){
  if(inp.length<4||votes||ph!=1)return;const ok=rem.some(c=>''+c==''+inp),g=(ok?inp:best).slice();
  votes=[g,g,pick(rem)];draw();
  later(()=>{const v=fbk(sec,g),e=Math.floor(v/5);hist.push({g,e,n:v%5});votes=null;inp=[];
   if(!ok)toast('Такой код блокнот уже вычеркнул. Большинство выбрало '+g.join(' '));
   if(e==4)return fin(1);rem=rem.filter(c=>fbk(c,g)==v);k++;if(k==4)return fin(0);best=bestMove(rem);left=30;draw()},1100);
 }
 function fin(w){
  ph=2;fairDone();const p=r2(s*VM[Math.min(k,3)]);if(w){pay(p,'Взлом',VM[k]);fx('win')}else fx('siren');
  res=`<div class='res ${w?'win':'bad'}'><div class='hd'>${w?'Сейф вскрыт с попытки '+(k+1):'Замок заклинило'}</div><div class='big'>${w?'+'+st(p):'−'+st(s)}</div><p>${w?`Каждый в шайке получает ${mx(VM[k])} ставки`:`Код был ${sec.join(' ')}. Четыре попытки вышли.`}</p></div><button class='btn' data-a='again'>Ещё раз</button>`;draw();
 }
 A.stake=v=>{zS=s=+v;draw()};
 A.start=()=>{if(!charge(s))return;R=newRound();sec=CODES[Math.floor(R.next()*840)];rem=CODES.slice();best=bestMove(rem);k=0;hist=[];inp=[];left=30;ph=1;draw();
  every(()=>{if(ph!=1||votes)return;left--;const e=$('#tm');if(e)e.textContent=tm();if(left<=0){inp=best.slice();prop()}},1000)};
 A.dig=v=>{if(votes||inp.length>3||inp.includes(+v))return;inp.push(+v);draw()};
 A.del=v=>{if(votes)return;if(v<0)inp.pop();else inp.splice(+v,1);draw()};
 A.hint=()=>{if(votes)return;inp=best.slice();draw()};
 A.prop=prop;
 A.again=()=>go('vzlom');
 draw();
};

/* ЗАМЕС: 2 на 2, сирена общая, побеждает сумма унесённого */
const ZP=[.1,.12,.15,.18,.22,.27,.33,.4],ZM=[1,1.11,1.26,1.49,1.81,2.32,3.18,4.75,7.91];
let mS=25;
SCR.zames=()=>{
 let s=mS,ph=0,k=0,sr=9,P=[],plan=0,res='',tid=0;
 const sum=t=>P.filter(p=>p.t==t).reduce((a,p)=>a+p.m,0);
 const rooms=()=>`<div class='lab'>Комнаты<span class='mut'>множитель ухода · шанс сирены</span></div><div class='rooms'>${ZP.map((p,j)=>`<div class='${ph&&j<k?'done':ph==1&&j==k?'cur':ph==2&&sr==j+1?'sir':''}'>${j+1}<b>${mx(ZM[j+1])}</b>${Math.round(p*100)}%</div>`).join('')}</div>`;
 const team=(t,ttl)=>`<div class='card'><div class='lab' style='margin:0 0 4px'>${ttl}<span class='${t?'mut':'or'}'>${t&&ph==1?'в тумане':'унесли '+mx(sum(t))}</span></div>${P.filter(p=>p.t==t).map(p=>t&&ph==1?`<div class='pl fog'><i class='av'>?</i><div>…<small>скрыт до конца</small></div></div>`:`<div class='pl${p.me?' me':''}'><i class='av'>${p.n[0]}</i><div>${p.n}<small>${p.st=='in'?'внутри, на руках '+mx(ZM[k]):p.st=='out'?'унёс '+mx(p.m):'пойман сиреной'}</small></div></div>`).join('')}</div>`;
 function draw(){
  let h=hdr('Замес',`Лига 2 на 2 · ставка ${st(s)} · победителям по ${st(s*1.9)}`);
  if(!ph)h+=say('seryi','Один в поле не волк.','Перед каждой комнатой тайно решаешь: уйти со своим множителем или идти дальше. Сирена ловит всех, кто внутри. Побеждает команда с большей суммой унесённого.')
   +`<div class='lab'>Ставка<span class='mut'>банк между игроками, дому 5% банка</span></div>`+seg('stake',[10,25,50,100],s)+rooms()+`<button class='btn' data-a='start'>В замес · ${st(s)}</button>`;
  else{
   h+=rooms()+`<div class='g2'>${team(0,'Свои')}${team(1,'Чужие')}</div>`;
   if(ph==2)h+=res;
   else if(P[0].st=='in')h+=`<div class='wind'>Комната ${k+1}: шанс сирены ${Math.round(ZP[k]*100)}%<div class='timer'><i></i></div><span class='mut'>Реши сразу и тайно. Не успеешь за 7 секунд: уйдёшь с тем, что на руках.</span></div><div class='lab'>План ухода<span class='mut'>сработает сам</span></div>`+seg('plan',[0,2,3,4,5,6],plan,o=>o?'после '+o:'нет')
    +`<div class='g2'><button class='btn gh' data-a='leave'>Уйти с ${mx(ZM[k])}<small>в счёт команды</small></button><button class='btn' data-a='stay'>Дальше: ${mx(ZM[k+1])}<small>пройду с шансом ${100-Math.round(ZP[k]*100)}%</small></button></div>`;
   else h+=`<div class='wind'>Ты унёс ${mx(P[0].m)}. Матч доигрывается до сирены или до конца маршрута, чтобы по времени нельзя было понять, кто ещё внутри.</div>`;
  }
  view(h+fairEl());
 }
 function ask(){
  clearTimeout(tid);const me=P[0];
  if(me.st=='in'&&plan&&k>=plan)return decide(0);
  draw();tid=setTimeout(()=>decide(me.st!='in'),me.st=='in'?7000:900);
 }
 function decide(stay){
  clearTimeout(tid);const me=P[0];
  if(me.st=='in'&&!stay){me.st='out';me.m=ZM[k]}
  P.forEach(p=>{if(!p.me&&p.st=='in'&&p.plan<=k){p.st='out';p.m=ZM[k]}});
  if(!P.some(p=>p.st=='in'))return fin();
  if(sr==k+1){P.forEach(p=>{if(p.st=='in')p.st='caught'});return fin()}
  k++;if(k==8){P.forEach(p=>{if(p.st=='in'){p.st='out';p.m=ZM[8]}});return fin()}
  ask();
 }
 function fin(){
  ph=2;fairDone();const a=sum(0),b=sum(1),w=a>b+1e-9?1:b>a+1e-9?-1:0,p=w>0?r2(s*1.9):w?0:s,hit=P.some(x=>x.st=='caught');
  if(w>0){pay(p,'Замес',1.9);fx('win')}else{if(!w)credit(p);if(hit)fx('siren')}
  res=`<div class='res ${w<0?'bad':'win'}'><div class='hd'>${w>0?'Стая взяла банк':w<0?'Чужие унесли больше':'Ничья'}</div><div class='big'>${w>0?'+'+st(p):w<0?'−'+st(s):st(s)}</div><p>Свои ${mx(a)} против ${mx(b)}. ${hit?'Сирена в комнате '+sr+'.':'Обошлось без сирены.'} ${w?'Банк '+st(s*4)+', дому 5%.':'В игре была бы переигровка тем же банком, в демо ставка вернулась.'}</p></div><button class='btn' data-a='again'>Ещё раз</button>`;draw();
 }
 A.stake=v=>{mS=s=+v;draw()};
 A.start=()=>{if(!charge(s))return;const R=newRound(),nm=BOTS.slice().sort(()=>rnd()-.5),pl=()=>pick([1,2,2,2,3,3,3,3,4,4,4,4,5,5,5,6,6,7,8]);
  sr=9;for(let j=0;j<8;j++)if(R.next()<ZP[j]&&sr==9)sr=j+1;
  P=[{n:'Ты',me:1,t:0,st:'in',m:0},{n:nm[0],t:0,st:'in',m:0,plan:pl()},{n:nm[1],t:1,st:'in',m:0,plan:pl()},{n:nm[2],t:1,st:'in',m:0,plan:pl()}];k=0;ph=1;ask()};
 A.plan=v=>{plan=+v;ask()};
 A.leave=()=>{if(ph==1&&P[0].st=='in')decide(0)};
 A.stay=()=>{if(ph==1&&P[0].st=='in')decide(1)};
 A.again=()=>go('zames');
 TM.push(()=>clearTimeout(tid));
 draw();
};
