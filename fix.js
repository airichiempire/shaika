'use strict';
/* ушёл с экрана посреди раунда: забираешь то, что на руках */
const go0=go;
go=function(n,arg){const b=S.bal;try{if(CUR=='vepr'&&A.leave)A.leave();if(CUR=='vylazka'&&A.out){A.out();if(S.bal>b)toast('Унёс мешок перед уходом: +'+st(S.bal-b),'win')}}catch(e){}go0(n,arg)};
