'use strict';
/* БРЕНД. Всё, чем одно казино отличается от другого, лежит в этом файле: имя, валюта, тема, слова, ведущий, набор игр, потолок выигрыша, именные кейсы, доли маржи. Игры и ядро читают только отсюда. Вторая оболочка открывается по адресу ?b=staya */
const VER=10,CORE='1.0';
const RAR0=[['обычная','#9a917f'],['редкая','#5aa9e6'],['эпическая','#b98cf5'],['легендарная','#f0c24b'],['мифическая','#f26a5b']];
const BRANDS={
 shaika:{id:'shaika',name:'Шайка',title:'Шайка: демо-прототип',sign:'★',cap:2404,minEdge:.02,rar:RAR0,
  host:{id:'voron',name:'Ворон',stop:'Хватит на сегодня.',loss:.3,again:10},
  floors:[['Тихо',.8],['Ровно',.5],['Дерзко',.2]],
  cases:[{h:'kepka',who:'Кепки',price:25,rtp:.96,m:[1.5,4,15,60],w:[100,20,3,.5],pity:[20,10,10]},
   {h:'sova',who:'Совы',price:100,rtp:.96,m:[1.5,4,10,25],w:[100,20,3,.5],pity:[20,10,10]},
   {h:'vepr',who:'Вепря',price:500,rtp:.96,m:[1.3,2,3.5,5.8],w:[100,25,6,1.5],pity:[20,10,10]}],
  split:[['Казна и расходы',.5],['Партнёрам, не больше',.35],['Фонд пола: выкуп',.1],['Фонд помощи игрокам',.05]],
  games:null,bench:1},
 staya:{id:'staya',name:'Стая',title:'Стая: демо-прототип',sign:'◉',cap:2404,minEdge:.02,rar:RAR0,
  theme:{ink:'#0d1117',card:'#161c26',c2:'#1f2836',line:'#2f3b4e',cream:'#e6edf7',grey:'#a3b2c7',dim:'#8696ab',or:'#22c3a6',gold:'#ffd166',red:'#ff7b72'},
  voc:[[/★/g,'◉'],[/([Зз])в[её]зд/g,(m,a)=>(a=='З'?'М':'м')+'онет'],[/([Шш])айк(ой|а|и|у|е)/g,(m,a,e)=>(a=='Ш'?'Ста':'ста')+({а:'я',и:'и',у:'ю',ой:'ей',е:'е'})[e]],[/([Шш])аек/g,(m,a)=>a=='Ш'?'Стай':'стай']],
  host:{id:'sova',name:'Сова',stop:'На сегодня достаточно.',loss:.25,again:10},
  floors:[['Спокойно',.75],['Ровно',.5],['Остро',.25]],
  cases:[{h:'laska',who:'Ласки',price:50,rtp:.95,m:[1.5,3,12,40],w:[100,25,4,.6],pity:[16,8,8]},
   {h:'lis',who:'Лиса',price:250,rtp:.95,m:[1.4,2.5,5,10.6],w:[100,25,5,1],pity:[16,8,8]},
   {h:'zhuk',who:'Жука',price:100,rtp:.99,m:[1.5,4,10,25],w:[100,20,3,.5],pity:[16,8,8]}],
  split:[['Казна и расходы',.55],['Партнёрам, не больше',.3],['Фонд пола: выкуп',.1],['Фонд помощи игрокам',.05]],
  games:['vylazka','tihiy','torg','uliki','vepr'],bench:0}};
const BQ=new URLSearchParams(location.search).get('b')||'';
const BR=BRANDS[Object.prototype.hasOwnProperty.call(BRANDS,BQ)?BQ:'shaika'];
/* слова оболочки: текст экрана проходит через словарь перед показом */
const TR=BR.voc?h=>BR.voc.reduce((s,v)=>s.replace(v[0],v[1]),String(h)):h=>h;
try{document.title=BR.title;
 if(BR.theme&&document.head){const s=document.createElement('style');s.textContent=':root{'+Object.keys(BR.theme).map(k=>'--'+k+':'+BR.theme[k]).join(';')+'}';document.head.appendChild(s);const m=document.querySelector('meta[name=theme-color]');if(m&&m.setAttribute)m.setAttribute('content',BR.theme.ink)}
 /* страховка для кусков, которые игра дописывает на экран мимо общих функций */
 if(BR.voc&&typeof MutationObserver=='function'){const one=x=>{const t=TR(x.nodeValue);if(t!=x.nodeValue)x.nodeValue=t},fix=n=>{if(n.nodeType==3)one(n);else if(n.nodeType==1&&n.tagName!='SCRIPT'&&n.tagName!='STYLE'){const w=document.createTreeWalker(n,4);let x;while((x=w.nextNode()))one(x)}};
  new MutationObserver(ms=>ms.forEach(m=>{if(m.type=='characterData')fix(m.target);else m.addedNodes.forEach(fix)})).observe(document.documentElement,{childList:true,subtree:true,characterData:true})}}catch(e){}
