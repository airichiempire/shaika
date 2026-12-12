'use strict';
/* общие числа столов: «Взлом» и «Замес» */
const VM=[50,10,3,1.1],CODES=[];
for(let a=1;a<8;a++)for(let b=1;b<8;b++)for(let c=1;c<8;c++)for(let d=1;d<8;d++)if(a!=b&&a!=c&&a!=d&&b!=c&&b!=d&&c!=d)CODES.push([a,b,c,d]);
const fbk=(c,g)=>{let e=0,n=0;for(let k=0;k<4;k++)if(c[k]==g[k])e++;else if(c.includes(g[k]))n++;return e*5+n};
/* лучший ход по выплатам ×50, ×10, ×3, ×1,1: полный перебор, возврат 96,54%. Второй ход берётся из таблицы, посчитанной заранее для первого хода 1234: любой первый ход сводится к нему заменой цифр. Третий ход считается на месте, четвёртый: любой оставшийся код */
const VZT={1:'2567',2:'2356',3:'2345',4:'2341',5:'1356',6:'1356',7:'1345',8:'1342',10:'1256',11:'1245',12:'1243',15:'1356'};
function bestMove(rem){const h=rem.h||[];if(rem.length>839||!h.length)return CODES[ri(840)];
 if(h.length==1){const g=h[0].g,t=VZT[h[0].e*5+h[0].n],rest=[1,2,3,4,5,6,7].filter(d=>!g.includes(d));if(t)return t.split('').map(d=>d<5?g[d-1]:rest[d-5])}
 if(h.length==2){let b=rem[0],bv=-1;for(const g of CODES){const seen={};let cls=0,inr=0;for(const c of rem){const k=fbk(c,g);if(k==20)inr=1;else if(!seen[k]){seen[k]=1;cls++}}const v=inr*3+1.1*cls;if(v>bv+1e-9){bv=v;b=g}}return b}
 return rem[0]}
const remOf=hist=>{const r=CODES.filter(c=>hist.every(x=>fbk(c,x.g)==x.e*5+x.n));r.h=hist;return r};
const ZP=[.1,.12,.15,.18,.22,.27,.33,.4],ZM=[1,1.11,1.26,1.49,1.81,2.32,3.18,4.75,7.91];
const resB=(id,cls,ttl,big,p,extra)=>`<div class='res ${cls}'><div class='rf'>${face(id,62)}</div><div class='hd'>${ttl}</div><div class='big'>${big}</div><p>${p}</p>${extra||''}</div>`;

/* ВЫЛАЗКА: шанс пройти комнату 1/жадность, выплата ставка × мешок × 0,97 */
const ROOMS=[['Прихожая',1.1,1.6],['Кладовка',1.05,1.4],['Гостиная',1.1,2],['Лестница',1.05,1.3],['Кабинет',1.2,2.5],['Сейф',1.5,4.9]];
let vS=10;
SCR.vylazka=arg=>{
 const free=arg&&arg.free;let s=free?1:vS,ph=0,i=0,M=1,g=1,hist=[],R,raf=0,t0=0,res='',card='',dead=0;
 function draw(){
  let h=hdr('Вылазка',`Маршрут «Дача» · ставка ${st(s)}${free?' за счёт дома':''}`);
  if(!ph){
   h+=say('kepka','Жадность не порок. Порок попасться.','В каждой комнате сам решаешь, сколько хватать. Шанс пройти равен 1 / жадность. Уйти с мешком можно после любой комнаты.');
   if(!free)h+=lab('Ставка',`потолок 35 ★: выигрыш не больше ${f(W)} ★`)+seg('stake',[5,10,20,35],s);
   h+=lab('Маршрут','жадность от и до')+`<div class='card tb'>${ROOMS.map((r,k)=>`<div class='tr'><span>${k+1}. ${r[0]}</span><b>${mx(r[1])} … ${mx(r[2])}</b></div>`).join('')}</div><button class='btn' data-a='start'>На дело · ${free?'бесплатно':st(s)}</button><p class='mut foot'>Вышел из игры посреди вылазки: мешок уходит с тобой по текущей цене. До первой комнаты ставка просто возвращается.</p>`;
  }else{
   h+=`<div class='route'>${ROOMS.map((r,k)=>`<div class='${k<hist.length?'done':k==i&&ph==1?'cur':''}'><i>${k<hist.length?ic('ok'):k+1}</i><span>${r[0]}</span><b>${k<hist.length?mx(hist[k]):''}</b></div>`).join('')}</div>`;
   if(ph==1)h+=`<div id='sack'>${c3('sack',168,'vy')}<b id='gv'></b></div><div class='c'><b id='ch'></b><div class='mut'>Держи мешок: он растёт, шанс падает. Отпустил: схватил. Увёл палец: передумал.</div></div><div class='g2 mt'><div class='cell'><span>Мешок сейчас</span><b>${mx(M)}</b></div><div class='cell'><span>Если пройдёшь</span><b id='nx' class='or'></b></div></div><button class='btn gh' data-a='out' ${hist.length?'':'disabled'}>Уйти с мешком · ${st(s*M*.97)}<small>${f(s)} × ${f(M,2)} × 0,97</small></button>`;
   else h+=res;
  }
  view(h+fairEl());if(ph==1)bind();
 }
 function bind(){
  const el=$('#sack'),lo=ROOMS[i][1],hi=ROOMS[i][2];let busy=0;
  const set=p=>{g=r2(lo+(hi-lo)*p);el.style.setProperty('--p',p);m3set('vy',{p});el.style.transform=p>.45?`translate(${(rnd()-.5)*p*7}px,${(rnd()-.5)*p*7}px)`:'';$('#gv').textContent=mx(g);$('#ch').textContent='Шанс пройти: '+pc(1/g);$('#nx').textContent=mx(M*g)};
  const stop=()=>{cancelAnimationFrame(raf);raf=0};
  set(0);
  el.onpointerdown=e=>{if(busy||raf)return;e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(x){}t0=performance.now();let lt=0;const step=()=>{const p=Math.min(1,(performance.now()-t0)/2600);set(p);if(p-lt>.07){lt=p;snd('tick')}raf=requestAnimationFrame(step)};step()};
  el.onpointerup=e=>{if(!raf)return;stop();const b=el.getBoundingClientRect();
   if(performance.now()-t0<280){set(0);return toast('Короткое нажатие не считается. Держи мешок.')}
   if(e.clientX<b.left-30||e.clientX>b.right+30||e.clientY<b.top-30||e.clientY>b.bottom+30){set(0);return toast('Передумал. Мешок на месте.')}
   busy=1;el.style.transform='';$('#ch').textContent='Тащим…';el.classList.add('pull');
   const ok=R.next()<1/g;if(free)S.free=today();if(ok){M*=g;hist.push(g);i++;liveSet('Вылазка',s*M*.97)}else{dead=1;liveSet(null)}
   later(()=>{if(!ok)return fin(0);if(i==6)return fin(1);snd('up');toast('Прошёл. Мешок '+mx(M),'win');draw()},520)};
  el.onpointercancel=()=>{if(raf){stop();set(0)}};
 }
 function fin(w){
  ph=2;fairDone();liveSet(null);m3set('vy',{p:0});const p=r2(s*M*.97),sq=ROOMS.map((r,k)=>k<hist.length?(hist[k]>(r[1]+r[2])/2?'🟧':'⬜'):k==i&&!w?'🟥':'⬛').join('');
  if(w){pay(p,'Вылазка',M*.97);fx(M>=4?'big':'win')}else fx('siren');
  res=resB('kepka',w?'win':'bad',w?(i==6?'Маршрут пройден':'Унёс мешок'):'Сирена!',w?'+'+st(p):free?'0 ★':'−'+st(s),w?`Мешок ${mx(M)}: ${f(s)} × ${f(M,2)} × 0,97`:`${ROOMS[i][0]}: жадность ${mx(g)}, шанс был ${pc(1/g)}. Мешок сгорел.`,`<div class='sq'>${sq}</div>`)+`<div class='g2'><button class='btn dk' data-a='copy'>Карточка в чат</button><button class='btn' data-a='again'>Ещё раз</button></div>`;
  card=`Шайка · Вылазка «Дача» · ${w?mx(M):'сирена'}
${sq}
${location.origin+location.pathname}`;draw();
 }
 A.stake=v=>{vS=s=+v;draw()};
 A.start=()=>{if(free){if(S.free==today())return toast('Бесплатная игра сегодня уже сыграна')}else if(!charge(s))return;R=newRound();ph=1;i=0;M=1;hist=[];dead=0;liveSet('Вылазка',free?0:s);draw()};
 A.out=()=>{if(ph==1&&hist.length&&!dead)fin(1)};
 A.again=()=>go('vylazka');
 A.copy=()=>copy(card);
 A.exit=()=>{cancelAnimationFrame(raf);if(ph!=1)return;liveSet(null);m3set('vy',{p:0});if(dead)return toast('Сирена: мешок сгорел','bad');
  if(hist.length){const p=r2(s*M*.97);pay(p,'Вылазка',M*.97);toast(`Ушёл с мешком посреди вылазки: +${st(p)}`,'win')}
  else if(free){S.free='';save();toast('Вылазка отменена. Бесплатная игра осталась за тобой.')}
  else{refund(s);toast('Вылазка отменена: ставка вернулась')}};
 draw();
};
