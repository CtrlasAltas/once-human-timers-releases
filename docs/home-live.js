/*! Once Human Timers | Copyright © 2026 Aevryn. All rights reserved. | Proprietary freeware | https://ctrlasaltas.github.io/once-human-timers-releases/license.txt */
(() => {
const _w2=60000, _w0=1440*_w2, _w1=60*_w2;
const _wd='https://raw.githubusercontent.com/CtrlasAltas/once-human-timers-releases/main/schedule.json';
const _w8={schema:1,revision:2,nextUpdate:'2027-01-13T23:00:00Z',maintenanceMinutes:120,updateSource:'https://www.oncehuman.game/news/update/20261230/40780_1324526.html'};
const _ww=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const _wp=new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short'});
const _wr=new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short'});
function _wq(t){
const p=Object.fromEntries(_ww.formatToParts(t).filter(x=>x.type!=='literal').map(x=>[x.type,+x.value]));
return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);
}
function _ws(wall){
let t=wall;
for(let i=0;i<4;i++){const corrected=t+wall-_wq(t);if(corrected===t)break;t=corrected;}
return t;
}
function _w11(now,period,offset=0){return (Math.floor((now-offset)/period)+1)*period+offset;}
function _wt(now,anchor){
if(now<anchor)return anchor;
const wall=_wq(anchor);
const days=Math.floor((Math.floor(_wq(now)/_w0)-Math.floor(wall/_w0))/14);
let cycle=Math.max(0,days), target=_ws(wall+cycle*14*_w0);
while(target<=now){target=_ws(wall+(++cycle)*14*_w0);}
return target;
}
function _w1p(now,anchor,duration){
const start=_wt(now-duration,anchor);
if(start<=now&&now<start+duration)return {target:start+duration,period:duration,maintenance:true,estimated:start!==anchor};
const target=_wt(now,anchor);
const previous=_ws(_wq(target)-14*_w0);
return {target,period:previous?target-previous:0,maintenance:false,estimated:target!==anchor};
}
const _wa=(n)=>Math.min(1,Math.max(0,n));
function _wc(ms,short=false){
const sec=Math.ceil(Math.max(0,ms)/1000);
const two=n=>String(n).padStart(2,'0');
return short?two(Math.floor(sec/60))+':'+two(sec%60):
(sec>=86400?Math.floor(sec/86400)+'d ':'')+two(Math.floor(sec%86400/3600))+':'+two(Math.floor(sec%3600/60))+':'+two(sec%60);
}
function _w1r(raw,now){
if(!raw||raw.schema!==1||!Number.isSafeInteger(raw.revision)||raw.revision<1||!Number.isInteger(raw.maintenanceMinutes)||raw.maintenanceMinutes<15||raw.maintenanceMinutes>720)throw Error('Invalid schedule');
if(typeof raw.nextUpdate!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(raw.nextUpdate))throw Error('Invalid schedule date');
const anchor=Date.parse(raw.nextUpdate);
if(!Number.isFinite(anchor)||anchor<Date.UTC(2026,0,1)||anchor>now+730*_w0)throw Error('Invalid schedule date');
const _w1e=new URL(raw.updateSource);
if(_w1e.protocol!=='https:'||_w1e.hostname!=='www.oncehuman.game'||_w1e.username||_w1e.password||_w1e.port||!_w1e.pathname.startsWith('/news/'))throw Error('Invalid schedule source');
return {revision:raw.revision,anchor,duration:raw.maintenanceMinutes*_w2,source:_w1e.href};
}
const _w9=id=>document.getElementById(id);
const _w1g=_w9('live-sync'), _w1f=_w9('live-sync-status'), _w1e=_w9('live-source');
const _w16=[...document.querySelectorAll('#live-timers [data-region]')];
const _w1s=_w9('live-widget');
let _w15='EU', _w1b=_w1r(_w8,Math.max(Date.now(),Date.parse(_w8.nextUpdate))), _w1h=false, _wo=0;
let _w1i=0, _w7=Date.now(), _w1t=performance.now(), _wn=-1;
const _w5=[...document.querySelectorAll('#live-timers [data-alert]')];
const _w12=[...document.querySelectorAll('#live-timers [data-popout]')];
const _w1m={update:'Next update',loot:'Loot reset',daily:'Daily reset'};
const _w6=new Set(), _w1j={};
let _w13=[];
const _w3=_w9('live-alert-status');
const _wz=new URLSearchParams(location.search);
const _w1q=id=>Object.prototype.hasOwnProperty.call(_w1m,id);
const _wk=[...new Set((_wz.get('popout')||'').split(',').filter(_w1q))];
const _wl=_wk.length>0;
const _wh=new Map();
const _wf='once-human-timers-floating-v2';
let _wi=null,_wg=false,_w10=new Set(),_wm='';
const _wv=location.origin;
function _wu(message){
_w3.textContent=message;
_w3.hidden=false;
}
function _w1l(id){return id==='update'?_w9('live-update-title').textContent:_w1m[id];}
function _w1o(){
_w5.forEach(b=>{
const id=b.dataset.alert, enabled=_w6.has(id);
const label=(enabled?'Disable':'Enable')+' page alert for '+_w1l(id);
b.setAttribute('aria-label',label);b.title=label;b.setAttribute('aria-pressed',String(enabled));
});
_w12.forEach(b=>{
const label='Pop out '+_w1l(b.dataset.popout);
b.setAttribute('aria-label',label);b.title=label;
});
}
function _w17(){
if(!_wl||!_wh.size)return;
const url=new URL(location.href);
url.searchParams.set('popout',[..._wh.keys()].join(','));
url.searchParams.set('region',_w15);
history.replaceState(null,'',url.href);
}
function _we(){
if(!_wl||!_wh.size)return;
const panel=_w9('compact-popout');
const rect=panel.getBoundingClientRect();
const width=Math.ceil(rect.width+12),height=Math.ceil(rect.height+12);
const key=width+','+height;
if(_wm===key)return;
_wm=key;
try{
if(window.opener&&!window.opener.closed){
window.resizeTo(width+Math.max(0,window.outerWidth-window.innerWidth),height+Math.max(0,window.outerHeight-window.innerHeight));
}
}catch(e){}
}
function _w1a(){requestAnimationFrame(_we);}
function _w4(id){
if(!_w1q(id)||_wh.has(id))return;
const row=document.createElement('div');
row.className='compact-floater-row';row.dataset.timerId=id;
const name=document.createElement('span');
name.className='compact-floater-name';name.textContent=_w1l(id);
const time=document.createElement('span');
time.className='compact-floater-time';time.setAttribute('role','timer');time.setAttribute('aria-live','off');time.textContent=_w9('live-'+id).textContent;
const close=document.createElement('button');
close.type='button';close.className='compact-floater-close';close.textContent='×';close.title='Remove '+_w1l(id);close.setAttribute('aria-label',close.title);
close.addEventListener('click',()=>_w18(id));
const track=document.createElement('div'),fill=document.createElement('span');
track.className='compact-floater-bar';track.setAttribute('aria-hidden','true');track.append(fill);
row.append(name,time,close,track);
_w9('compact-popout-rows').append(row);
_wh.set(id,{row,name,time,close,fill});
_w17();_w1a();
}
function _w18(id){
const item=_wh.get(id);
if(!item)return;
item.row.remove();_wh.delete(id);
if(!_wh.size){window.close();return;}
_w17();_w1a();
}
function _w1c(next){
if(next!=='EU'&&next!=='NA')return;
if(_w15!==next)delete _w1j.daily;
_w15=next;
_w17();
_w1k(true);
}
function _w1n(target,command,extra={}){
try{if(target&&!target.closed)target.postMessage({protocol:_wf,command,...extra},_wv);}catch(e){}
}
function _wj(){
if(!_wg||!_wi||_wi.closed)return;
_w1n(_wi,'region',{region:_w15});
_w10.forEach(id=>_w1n(_wi,'add',{id}));
_w10.clear();
}
function _wb(){
if(!_wl)return;
if(_wz.get('region')==='NA')_w15='NA';
document.body.classList.add('timer-popout');
document.title='Floating timers · Once Human Timers';
_w9('compact-popout-close').addEventListener('click',()=>window.close());
_wk.forEach(_w4);
if(typeof ResizeObserver==='function')new ResizeObserver(_w1a).observe(_w9('compact-popout'));
_w1a();
}
window.addEventListener('message',event=>{
const msg=event.data;
if(event.origin!==_wv||!msg||msg.protocol!==_wf)return;
if(_wl){
if(!window.opener||event.source!==window.opener)return;
if(msg.command==='hello')_w1n(window.opener,'ready');
else if(msg.command==='add'&&_w1q(msg.id)){_w4(msg.id);_w1k(true);}
else if(msg.command==='region')_w1c(msg.region);
else if(msg.command==='refresh')_w14();
}else if(event.source===_wi&&msg.command==='ready'){
_wg=true;_wj();
}
});
function _w1d(id){
if(!_w1q(id)||_wl)return;
if(!_wi||_wi.closed){
_w10.clear();_wg=false;
const url=new URL(location.href);
url.hash='';url.search='';url.searchParams.set('popout',id);url.searchParams.set('region',_w15);
const child=window.open('','once-human-timers-floating','popup,width=280,height=90,resizable=yes,scrollbars=no');
if(!child){_wu('Pop-out blocked by the browser. Allow pop-ups to open this timer.');return;}
_wi=child;
let alreadyFloating=false;
try{
const current=new URL(child.location.href);
alreadyFloating=current.origin===_wv&&current.pathname===url.pathname&&
(current.searchParams.get('popout')||'').split(',').some(_w1q);
}catch(e){}
if(!alreadyFloating){
try{child.location.replace(url.href);}catch(e){_wi=null;_wu('Unable to open the floating timer window.');return;}
}
}
_w10.add(id);
_w1n(_wi,'hello');
try{_wi.focus();}catch(e){}
}
_wb();
if(_wl)_w1n(window.opener,'ready');
function _wx(id,remaining,period){const width=(period>0?_wa(remaining/period)*100:0)+'%';_w9('live-'+id+'-bar').style.width=width;const row=_wh.get(id);if(row)row.fill.style.width=width;}
function _wy(id,target,period,now){
const old=_w1j[id];
if(_w6.has(id)&&old&&old.target!==target&&old.target<=now){
_w13.push(old.label+' reached zero');
}
_w1j[id]={target,label:_w1l(id)};
const digits=_wc(target-now);
_w9('live-'+id).textContent=digits;
const floating=_wh.get(id);
if(floating){
const name=_w1l(id);
if(floating.name.textContent!==name){
floating.name.textContent=name;floating.close.title='Remove '+name;floating.close.setAttribute('aria-label',floating.close.title);
_w1a();
}
if(floating.time.textContent!==digits)floating.time.textContent=digits;
}
_wx(id,target-now,period);
}
function _w19(now){
_w13=[];
const u=_w1p(now,_w1b.anchor,_w1b.duration);
if(_w1i!==u.target){_w1i=u.target;_w7=now;}
const label=u.maintenance?'Maintenance ends':'Next update';
if(_w9('live-update-title').textContent!==label){_w9('live-update-title').textContent=label;_w1o();}
const note=u.maintenance?'Estimated maintenance end':u.estimated?'Estimated recurring schedule':'Published schedule';
_w9('live-update-date').textContent=_wp.format(u.target)+' · '+note;
_wy('update',u.target,u.period||Math.max(1,u.target-_w7),now);
_wy('loot',_w11(now,4*_w1),4*_w1,now);
_wy('daily',_w11(now,_w0,(_w15==='NA'?13:6)*_w1),_w0,now);
if(_w13.length){
const message=_w13.join(' · ');
_wu(message);
if(!_wl)window.OHTSound.play().then(ok=>_wu(message+(ok?' · Sound played.':' · Sound unavailable; use Test sound.')));
}
_wn=Math.floor(now/1000);
}
function _w1k(force=false){
const now=Date.now();
if(force||Math.floor(now/1000)!==_wn)_w19(now);
if(_wl)return;
const elapsed=Math.max(0,performance.now()-_w1t)%30000;
const remaining=30000-elapsed;
const digits=_wc(remaining,true);
if(_w9('live-widget-time').textContent!==digits)_w9('live-widget-time').textContent=digits;
_w1s.style.setProperty('--widget-fill',_wa(remaining/30000)*100+'%');
}
async function _w14(){
if(_w1h)return;
_w1h=true;_w1g.disabled=true;_w1f.textContent='Synchronizing…';
const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
try{
const response=await fetch(_wd,{cache:'no-store',signal:controller.signal,credentials:'omit'});
if(!response.ok)throw Error('HTTP '+response.status);
const next=_w1r(await response.json(),Date.now());
if(next.revision<_w1b.revision)throw Error('Older schedule');
if(next.revision===_w1b.revision&&(next.anchor!==_w1b.anchor||next.duration!==_w1b.duration||next.source!==_w1b.source))throw Error('Conflicting revision');
if(next.anchor!==_w1b.anchor||next.duration!==_w1b.duration)delete _w1j.update;
_w1b=next;_w1e.href=next.source;_wo=Date.now();
_w1f.textContent='Synced '+_wr.format(_wo);
if(!_wl&&_wg)_w1n(_wi,'refresh');
}catch(e){
_w1f.textContent=_wo?'Sync failed · last synced '+_wr.format(_wo):'Sync failed · bundled schedule';
}finally{
clearTimeout(timeout);_w1h=false;_w1g.disabled=false;_w1k(true);
}
}
_w1e.href=_w1b.source;
_w16.forEach(button=>{
button.disabled=false;
button.addEventListener('click',()=>{
if(_w15!==button.dataset.region)delete _w1j.daily;
_w15=button.dataset.region;
_w16.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
if(_wg)_w1n(_wi,'region',{region:_w15});
_w1k(true);
});
});
_w5.forEach(button=>{
button.disabled=false;
button.addEventListener('click',()=>{
const id=button.dataset.alert;
if(_w6.has(id))_w6.delete(id);else{
_w6.add(id);
window.OHTSound.unlock().then(ok=>{if(!ok&&_w6.has(id))_wu('Sound needs browser permission or interaction. Try Test sound.');});
}
_w1o();
});
});
_w12.forEach(button=>{
button.disabled=false;
button.addEventListener('click',()=>_w1d(button.dataset.popout));
});
_w9('live-test-sound').addEventListener('click',()=>window.OHTSound.play().then(ok=>_wu(ok?'Test sound played.':'Sound unavailable. Check your browser audio settings.')));
_w1o();
_w1s.disabled=false;
_w1s.addEventListener('click',()=>{_w1t=performance.now();_w1k(true);});
_w1g.addEventListener('click',_w14);
_w1k(true);
setInterval(_w1k,_wl?250:100);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)_w1k(true);});
_w14();
})();
