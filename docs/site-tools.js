/*! Once Human Timers | Copyright © 2026 Aevryn. All rights reserved. | Proprietary freeware | https://ctrlasaltas.github.io/once-human-timers-releases/license.txt */
(function(_w2){
let _w0=null;
async function _w4(){
const C=_w2.AudioContext||_w2.webkitAudioContext;
if(!C)return false;
try{
if(!_w0||_w0.state==='closed')_w0=new C();
if(_w0.state!=='running'){
const pending=_w0.resume().then(()=>true,()=>false);
return await Promise.race([pending,new Promise(resolve=>setTimeout(()=>resolve(false),700))]) && _w0.state==='running';
}
return true;
}catch{return false;}
}
async function _w1(){
if(!await _w4())return false;
try{
const now=_w0.currentTime, osc=_w0.createOscillator(), gain=_w0.createGain();
osc.type='sine';osc.frequency.setValueAtTime(660,now);osc.frequency.exponentialRampToValueAtTime(520,now+.20);
gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.12,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+.32);
osc.connect(gain);gain.connect(_w0.destination);osc.start(now);osc.stop(now+.34);
osc.onended=()=>{osc.disconnect();gain.disconnect();};
return true;
}catch{return false;}
}
_w2.OHTSound={unlock:_w4,play:_w1};
function _w3(){
const button=document.getElementById('back-to-top');
if(!button)return;
const update=()=>{button.hidden=document.body.classList.contains('timer-popout')||window.scrollY<Math.max(400,window.innerHeight*.65);};
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
button.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',_w3);else _w3();
})(window);
