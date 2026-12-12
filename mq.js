'use strict';
/* MQTT 3.1.1 поверх WebSocket. Только то, что нужно столам: подключиться, подписаться, отправить без подтверждений */
const BRK=['wss://broker.hivemq.com:8884/mqtt','wss://broker.emqx.io:8084/mqtt'];
function MQ(url,on){
 const te=new TextEncoder(),td=new TextDecoder();let ws,buf=new Uint8Array(0),pi=0,ok=0,subs=[];
 const s2=s=>{const b=te.encode(s);return[b.length>>8,b.length&255,...b]};
 const pk=(h,body)=>{let n=body.length;const l=[];do{let d=n&127;n>>=7;if(n)d|=128;l.push(d)}while(n);try{ws.send(new Uint8Array([h,...l,...body]))}catch(e){}};
 const sub0=t=>pk(130,[0,1,...s2(t),0]);
 function parse(){for(;;){if(buf.length<2)return;let i=1,n=0,m=1,d;do{if(i>=buf.length)return;d=buf[i++];n+=(d&127)*m;m*=128}while(d&128);if(n>262144){try{ws.close()}catch(e){}return}if(buf.length<i+n)return;
  const h=buf[0],b=buf.slice(i,i+n);buf=buf.slice(i+n);
  if(h>>4==2){if(b[1]){ws.close();return}ok=1;pi=setInterval(()=>pk(192,[]),20000);subs.forEach(sub0);on('open')}
  else if(h>>4==3){const tl=b[0]<<8|b[1],o=2+tl+(h&6?2:0);let v=null;try{v=JSON.parse(td.decode(b.subarray(o)))}catch(e){}if(v)on('msg',td.decode(b.subarray(2,2+tl)),v,h&1)}}}
 try{ws=new WebSocket(url,'mqtt')}catch(e){setTimeout(()=>on('fail'),0);return{sub(){},pub(){},close(){},ok:0}}
 ws.binaryType='arraybuffer';
 const to=setTimeout(()=>{if(!ok)try{ws.close()}catch(e){}},7000);
 ws.onopen=()=>pk(16,[...s2('MQTT'),4,2,0,30,...s2('shk'+Math.random().toString(36).slice(2,12))]);
 ws.onmessage=e=>{const d=new Uint8Array(e.data),nb=new Uint8Array(buf.length+d.length);nb.set(buf);nb.set(d,buf.length);buf=nb;parse()};
 ws.onclose=()=>{clearInterval(pi);clearTimeout(to);const was=ok;ok=0;on(was?'close':'fail')};
 return{sub(t){subs.push(t);if(ok)sub0(t)},pub(t,o,ret){if(ok)pk(ret?49:48,[...s2(t),...te.encode(o==null?'':JSON.stringify(o))])},close(){ws.onclose=null;clearInterval(pi);clearTimeout(to);ok=0;try{ws.close()}catch(e){}},get ok(){return ok}};
}
