/*! Once Human Timers | Copyright © 2026 Aevryn. All rights reserved. | Proprietary freeware | https://ctrlasaltas.github.io/once-human-timers-releases/license.txt */
(()=>{
'use strict';
const _w1=window.OHTCore, _w3={"original":{"label":"Original","dark":true,"colors":["#0B100E","#121A16","#A4D6AD","#E3EEE6","#91A398","#203128","#294533","#E0F5E4","#E5BD75"]},"amoled":{"label":"AMOLED","dark":true,"colors":["#000000","#000000","#FFFFFF","#FFFFFF","#A5A5A5","#0D0D0D","#1A1A1A","#FFFFFF","#F3D28B"]},"arctic":{"label":"Arctic","dark":true,"colors":["#0C141E","#14202E","#83C5ED","#E5F1FF","#A2B7C9","#1B2E40","#254966","#E9F7FF","#F1C47C"]},"hazard":{"label":"Hazard","dark":true,"colors":["#151310","#211E18","#EDB94E","#F4E9D4","#C4B598","#2A251B","#4B3719","#FFF0CD","#FFCF7E"]},"daylight":{"label":"Daylight","dark":false,"colors":["#F0F3F5","#FFFFFF","#286744","#202C33","#4C6069","#E6EFEB","#D9EBDF","#204D35","#8F4E0A"]},"terminal":{"label":"Terminal","dark":true,"colors":["#030604","#0B130D","#00E85C","#58FF94","#70A783","#10251A","#19462A","#8BFFAD","#F4CF82"]},"jade":{"label":"Jade","dark":true,"colors":["#123B36","#194D46","#A9CDB8","#E4EEEA","#A9CDB8","#245A51","#28675B","#FFFFFF","#F8D08A"]},"magenta":{"label":"Magenta","dark":true,"colors":["#2B1725","#3F2335","#D18BAE","#F3DFE8","#C3A6B6","#523047","#6E405A","#F3DFE8","#E7BD87"]},"dusty-rose":{"label":"Dusty Rose","dark":true,"colors":["#643843","#76465A","#E7CBCB","#FFF2F4","#EDC8D6","#88536A","#663746","#FFF2F4","#FFD8AA"]},"blush-pink":{"label":"Blush Pink","dark":false,"colors":["#D2ABB9","#E2C3CE","#763D59","#492737","#763D59","#C698AD","#BA8AA1","#36192A","#71382B"]},"ember":{"label":"Ember","dark":true,"colors":["#2C1A1A","#402322","#FF9E62","#F8E4DA","#D5A49A","#58302A","#8E4036","#FFEBDD","#FFD28B"]}};
const _w0=id=>document.getElementById(id);
const _w2={
bell:'<path d="M4 15 6 12V8a6 6 0 0 1 12 0v4l2 3H4m6 4h4"/><path class="slash" d="M3 3l18 18"/>',
pop:'<path d="M12 5H4v15h15v-8M11 13l9-10m-7 0h7v7"/>',
sync:'<path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/><circle cx="12" cy="12" r="7"/>',
play:'<path fill="currentColor" stroke="none" d="m8 4 13 8-13 8z"/>',
pause:'<path stroke-width="4" d="M9 5v14m6-14v14"/>',
stop:'<rect x="6" y="6" width="12" height="12" rx="1" fill="currentColor" stroke="none"/>',
edit:'<path d="m5 16-1 5 5-1L21 8l-5-5L5 16zm8-10 5 5"/>',
trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
up:'<path d="m6 15 6-6 6 6"/>', down:'<path d="m6 9 6 6 6-6"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
hide:'<path d="M3 3l18 18M10 5c7-1 12 7 12 7s-2 3-5 5M7 7c-3 2-5 5-5 5s4 7 10 7h2"/>'
};
const _w17=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+_w2[name]+'</svg>';
function _ws(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;}
function _w5(_wm,fn,icon,cls=''){const e=_ws('button',cls);e.type='button';e.title=_wm;e.setAttribute('aria-label',_wm);if(icon)e.innerHTML=_w17(icon);else e.textContent=_wm;e.addEventListener('click',fn);return e;}
const _wl=Date.now();
let _wr=_w1.makeModel(_wl),_wf=null,_w16=0,_w19=false,_wo=0,_w18='Bundled schedule',_wu=0;
let _w6=new Map(),_w1f=new Map(),_wj=new Map(),_w14=[],_w8=null,_wz=false,_wn='';
const _wi=new URLSearchParams(location.search).get('floating')==='1';
const _wx='oht-web-float-v1',_wv=location.origin;
function _w4(){
const t=_w3[_wr.theme]||_w3.original;
document.documentElement.style.colorScheme=t.dark?'dark':'light';
['bg','surface','accent','text','muted','surface2','active','active-text','warning'].forEach((k,i)=>document.documentElement.style.setProperty('--'+k,t.colors[i]));
document.documentElement.style.setProperty('--line',t.colors[5]);
document.documentElement.style.setProperty('--waiting',t.dark?'#D65B60':'#B53F49');
document.documentElement.style.setProperty('--running',t.dark?'#65BB79':'#27834A');
}
function _wt(msg){if(_wi)return;_w0('notice').textContent=msg;_w0('notice').hidden=false;clearTimeout(_wu);_wu=setTimeout(()=>{_w0('notice').hidden=true;},14000);}
function _w1a(el,value){if(el.textContent!==String(value))el.textContent=value;}
function _wm(el,value){if(el.title!==value){el.title=value;el.setAttribute('aria-label',value);}}
function _wg(el,d){el.style.width=(100*d.progress)+'%';el.className=d.phase||'';}
function _wp(now){return new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23',...(_wr.utc?{timeZone:'UTC'}:{})}).format(now);}
function _w15(target,command,extra={}){try{if(target&&!target.closed)target.postMessage({protocol:_wx,command,...extra},_wv);}catch{}}
function _wy(){if(_wz&&_w8&&!_w8.closed)_w15(_w8,'state',{model:_wr,selected:_w14});}
function _w7(ids=[]){ids.forEach(id=>_w1f.delete(id));_w12();_wy();}
function _w1e(id){
const i=_wr.alerts.indexOf(id);
if(i>=0)_wr.alerts.splice(i,1);
else{_wr.alerts.push(id);window.OHTSound.unlock().then(ok=>{if(!ok&&_wr.alerts.includes(id))_wt('Sound needs browser interaction. Try Test sound.');});}
_w1f.delete(id);_w1c();_wy();
}
function _ww(id){
if(!_wr.order.includes(id)||id==='counter')return;
if(!_w8||_w8.closed){
_w14=[];_wz=false;
const url=new URL(location.href);url.search='?floating=1';url.hash='';
_w8=window.open(url.href,'once-human-web-timers-floating','popup,width=280,height=100,resizable=yes,scrollbars=yes');
if(!_w8){_wt('Pop-out blocked. Allow pop-ups for this site.');return;}
}
if(!_w14.includes(id))_w14.push(id);
_w15(_w8,'hello');_wy();try{_w8.focus();}catch{}
}
function _w11(id){
_w14=_w14.filter(v=>v!==id);
if(_wi){
_w15(window.opener,'remove',{id});
if(!_w14.length){window.close();_w0('float-empty').hidden=false;_w1a(_w0('float-empty'),'No floating timers.');}
_wd();
}else _wy();
}
function _wh(){
if(!_wi||!_w14.length)return;
const rect=_w0('floating-panel').getBoundingClientRect();
const width=Math.ceil(rect.width+12),height=Math.ceil(rect.height+12),key=width+','+height;
if(_wn===key)return;_wn=key;
try{if(window.opener&&!window.opener.closed)window.resizeTo(width+Math.max(0,outerWidth-innerWidth),Math.min(screen.availHeight,height+Math.max(0,outerHeight-innerHeight)));}catch{}
}
function _wd(){
for(const [id,r] of _wj)if(!_w14.includes(id)||!_w1.describe(id,_wr,Date.now())){r.row.remove();_wj.delete(id);}
for(const id of _w14){
if(_wj.has(id))continue;
const row=_ws('div','float-row');row.dataset.timerId=id;
const name=_ws('span','float-name'),time=_ws('span','float-time'),track=_ws('div','progress'),bar=_ws('i');
time.setAttribute('role','timer');time.setAttribute('aria-live','off');track.setAttribute('aria-hidden','true');track.append(bar);
const close=_w5('Remove timer',()=>_w11(id));close.textContent='×';row.append(name,time,close,track);
_w0('float-rows').append(row);_wj.set(id,{row,name,time,close,bar});
}
for(const id of _w14){const r=_wj.get(id);if(r)_w0('float-rows').append(r.row);}
_w0('float-empty').hidden=_w14.length>0;
_w1d();requestAnimationFrame(_wh);
}
function _w1d(){
const now=Date.now();
for(const [id,r] of _wj){const d=_w1.describe(id,_wr,now);if(!d)continue;_w1a(r.name,d.name);_w1a(r.time,d.digits);_wm(r.close,'Remove '+d.name);_wg(r.bar,d);}
requestAnimationFrame(_wh);
}
window.addEventListener('message',e=>{
const m=e.data;if(e.origin!==_wv||!m||m.protocol!==_wx)return;
if(_wi){
if(e.source!==window.opener||!window.opener)return;
if(m.command==='hello')_w15(window.opener,'ready');
if(m.command==='state'&&m.model&&Array.isArray(m.selected)){
_wr=m.model;_w14=m.selected.filter(id=>id!=='counter'&&_wr.order.includes(id));_w4();_wd();
if(!_w14.length&&_wj.size===0)window.close();
}
}else if(e.source===_w8){
if(m.command==='ready'){_wz=true;_wy();}
if(m.command==='remove'&&typeof m.id==='string')_w11(m.id);
}
});
if(_wi){
document.body.classList.add('timer-popout');document.title='Floating timers · Once Human Web Timers';_w0('floating-panel').hidden=false;
_w0('close-floating').addEventListener('click',()=>window.close());
_w15(window.opener,'ready');setInterval(()=>{if(!_w14.length&&window.opener&&!window.opener.closed)_w15(window.opener,'ready');_w1d();},250);
if(typeof ResizeObserver==='function')new ResizeObserver(_wh).observe(_w0('floating-panel'));
return;
}
_w0('settings-icon').innerHTML=_w17('gear');
const _w1b=['original','amoled','daylight','ember','hazard','terminal','jade','arctic','magenta','dusty-rose','blush-pink'];
for(const id of _w1b){const o=_ws('option','',_w3[id].label);o.value=id;_w0('theme').append(o);}
_w0('theme').addEventListener('change',()=>{_wr.theme=_w0('theme').value;_w4();_wy();});
_w0('settings-button').addEventListener('click',()=>{const show=_w0('settings').hidden;_w0('settings').hidden=!show;_w0('settings-button').setAttribute('aria-expanded',String(show));if(show)_w13();});
_w0('reset-order').addEventListener('click',()=>{_wr.order=[..._wr.custom.map(c=>c.id),..._w1.order];_wr.hidden=[];_w7();});
document.querySelectorAll('[data-region]').forEach(b=>b.addEventListener('click',()=>{if(_wr.region!==b.dataset.region){_wr.region=b.dataset.region;_w7(Object.keys(_w1.fixed));}}));
document.querySelectorAll('[data-layout]').forEach(b=>b.addEventListener('click',()=>{_wr.layout=b.dataset.layout;_w7();}));
document.querySelectorAll('[data-time]').forEach(b=>b.addEventListener('click',()=>{_wr.utc=b.dataset.time==='utc';_w7();}));
_w0('test-sound').addEventListener('click',()=>window.OHTSound.play().then(ok=>_wt(ok?'Test sound played.':'Sound unavailable. Check your browser audio settings.')));
function _wq(id){
const e=_ws('article','card');e.dataset.timerId=id;
if(id==='update'||id==='season')e.classList.add('full');
const title=_ws('div','title'),actions=_ws('div','actions'),digits=_ws('div','digits'),details=_ws('div','details'),track=_ws('div','progress'),bar=_ws('i'),note=_ws('div','note'),controls=_ws('div','controls');
digits.setAttribute('role','timer');digits.setAttribute('aria-live','off');track.append(bar);track.setAttribute('aria-hidden','true');
e.append(title,actions,digits,details);
const r={e,title,actions,digits,details,bar,note,controls};
if(id==='counter'){
e.classList.add('counter');digits.removeAttribute('role');actions.append(_w5('Edit counter',()=>_we('counter'),'edit','icon'));
controls.append(_w5('−',()=>_w9(-1)),_w5('+',()=>_w9(1)),_w5('Reset',()=>{_wr.counter.value=0;_w1c();}));e.append(controls);return r;
}
if(id==='update'||id==='season'){r.sync=_w5('Synchronize timer schedule',_w10,'sync','icon');actions.append(r.sync);}
r.bell=_w5('Enable sound alert',()=>_w1e(id),'bell','icon');r.pop=_w5('Pop out timer',()=>_ww(id),'pop','icon');actions.append(r.bell,r.pop);
e.append(track,note);
if(id==='wheel'){
actions.prepend(_w5('Edit Visional Wheel time',()=>_we('wheel'),'edit','icon'));
controls.append(_w5('Started',()=>{_wr.wheel={target:Date.now()+30*_w1.MINUTE,open:true};_w7([id]);}),_w5('Ended',()=>{_wr.wheel={target:Date.now()+30*_w1.MINUTE,open:false};_w7([id]);}));e.append(controls);
}else if(id==='update'||id==='season'){
const sourceRow=_ws('div','source-row');r.source=_ws('a','','Source');r.source.target='_blank';r.source.rel='noopener noreferrer';r.syncStatus=_ws('span');sourceRow.append(r.source,r.syncStatus);e.append(sourceRow);
}else if(id.startsWith('custom-')){
const c=_wr.custom.find(c=>c.id===id);r.custom=c.kind;
controls.classList.add('custom-controls');
const add=(name,action,icon)=>{const b=_w5(name,()=>_wc(id,action),icon);controls.append(b);return b;};
if(c.kind==='duration'){r.start=add('Start timer','start','play');r.pause=add('Pause timer','pause','pause');add('Restart timer','restart','sync');add('Stop timer','stop','stop');}
controls.append(_w5('Edit timer',()=>_we(id),'edit'),_w5('Delete timer',()=>_wb(id),'trash'));e.append(controls);
}
return r;
}
function _w9(delta){_wr.counter.value=Math.max(0,Math.min(999999,_wr.counter.value+delta));_w1c();}
function _wc(id,action){_wr.custom=_wr.custom.map(c=>c.id===id?_w1.act(c,action,Date.now()):c);_w7([id]);}
function _wb(id){
if(!confirm('Delete this custom timer?'))return;
_wr.custom=_wr.custom.filter(c=>c.id!==id);_wr.order=_wr.order.filter(x=>x!==id);_wr.alerts=_wr.alerts.filter(x=>x!==id);_wr.hidden=_wr.hidden.filter(x=>x!==id);
_w14=_w14.filter(x=>x!==id);_w7([id]);
}
function _w13(){
const root=_w0('order-list');root.replaceChildren();
_wr.order.forEach((id,i)=>{
const d=_w1.describe(id,_wr,Date.now());if(!d)return;
const row=_ws('div','order-row'),name=_ws('span','',id==='wheel'?_w1.names.wheel:d.name);row.append(name);
for(const [step,k] of [[-1,'up'],[1,'down']]){
const b=_w5('Move '+d.name+' '+k,()=>{const j=i+step;if(j<0||j>=_wr.order.length)return;[_wr.order[i],_wr.order[j]]=[_wr.order[j],_wr.order[i]];_w7();},k,'icon');b.disabled=i+step<0||i+step>=_wr.order.length;row.append(b);
}
const visible=!_wr.hidden.includes(id);
const b=_w5((visible?'Hide ':'Show ')+d.name,()=>{if(visible)_wr.hidden.push(id);else _wr.hidden=_wr.hidden.filter(x=>x!==id);_w7();},visible?'eye':'hide','icon');
b.setAttribute('aria-pressed',String(visible));row.append(b);root.append(row);
});
}
function _w12(){
document.querySelectorAll('[data-region]').forEach(b=>b.setAttribute('aria-pressed',String(_wr.region===b.dataset.region)));
document.querySelectorAll('[data-layout]').forEach(b=>b.setAttribute('aria-pressed',String(_wr.layout===b.dataset.layout)));
document.querySelectorAll('[data-time]').forEach(b=>b.setAttribute('aria-pressed',String(_wr.utc===(b.dataset.time==='utc'))));
_w0('dashboard').classList.toggle('grid',_wr.layout==='grid');
for(const [id,r] of _w6)if(!_wr.order.includes(id)||_wr.hidden.includes(id)||id.startsWith('custom-')&&r.custom!==_wr.custom.find(c=>c.id===id)?.kind){r.e.remove();_w6.delete(id);}
for(const id of _wr.order)if(!_wr.hidden.includes(id)){
let r=_w6.get(id);if(!r){r=_wq(id);_w6.set(id,r);}_w0('dashboard').append(r.e);
}
_w0('empty').hidden=_w6.size>0;
if(!_w0('settings').hidden)_w13();
_w1c();
}
function _w1c(){
const now=Date.now();_w1a(_w0('clock'),_wp(now));_w1a(_w0('clock-zone'),(_wr.utc?'UTC':Intl.DateTimeFormat().resolvedOptions().timeZone)+' · '+_wr.region);
let reached=[];
for(const id of _wr.order){
const d=_w1.describe(id,_wr,now);if(!d)continue;
const r=_w6.get(id);
if(id==='counter'){if(r){_w1a(r.title,d.name);_w1a(r.digits,d.count);}continue;}
const prev=_w1f.get(id);
if(_wr.alerts.includes(id)&&prev&&prev.target>0&&prev.target<=now&&!prev.fired){
reached.push(prev.name);prev.fired=true;
}
if(!prev||prev.target!==d.target)_w1f.set(id,{target:d.target,name:d.name,fired:!prev&&d.target<=now});
if(!r)continue;
_w1a(r.title,d.name);_w1a(r.digits,d.digits);_wg(r.bar,d);_w1a(r.note,d.note||'');
_w1a(r.details,d.target&&id!=='wheel'&&d.custom!=='duration'?_w1.formatDate(d.target,_wr.utc):'');
const enabled=_wr.alerts.includes(id);r.bell.setAttribute('aria-pressed',String(enabled));_wm(r.bell,(enabled?'Disable':'Enable')+' sound alert for '+d.name);_wm(r.pop,'Pop out '+d.name);
if(r.sync){r.sync.disabled=_w19;r.source.href=d.source;_w1a(r.syncStatus,_wo&&_w18.startsWith('Synced')?'Synced '+_w1.formatDate(_wo,_wr.utc):_wo&&_w18.startsWith('Sync failed')?'Sync failed · last '+_w1.formatDate(_wo,_wr.utc):_w18);}
if(r.start){r.start.disabled=d.status==='Running';r.pause.disabled=d.status!=='Running';}
}
if(reached.length){
const msg=reached.join(' · ')+' reached zero';_wt(msg);
window.OHTSound.play().then(ok=>_wt(msg+(ok?' · Sound played.':' · Sound unavailable; use Test sound.')));
}
}
async function _w10(){
if(_w19)return;_w19=true;_w18='Synchronizing…';_w1c();
const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
try{
const response=await fetch(_w1.feed,{cache:'no-store',credentials:'omit',signal:controller.signal});
if(!response.ok)throw Error('HTTP '+response.status);
const next=_w1.validate(await response.json(),Date.now());
if(next.revision<_wr.schedule.revision||next.revision===_wr.schedule.revision&&JSON.stringify(next)!==JSON.stringify(_wr.schedule))throw Error('Schedule revision mismatch');
if(next.season!==_wr.schedule.season)_wr.seasonStart=Date.now();
if(next.anchor!==_wr.schedule.anchor||next.duration!==_wr.schedule.duration)_w1f.delete('update');
if(next.season!==_wr.schedule.season)_w1f.delete('season');
_wr.schedule=next;_wo=Date.now();_w18='Synced '+_w1.formatDate(_wo,_wr.utc);_wy();
}catch{_w18=_wo?'Sync failed · last '+_w1.formatDate(_wo,_wr.utc):'Sync failed · bundled schedule';}
finally{clearTimeout(timeout);_w19=false;_w1c();}
}
function _wa(t){const d=new Date(t);return new Date(t-d.getTimezoneOffset()*60000).toISOString().slice(0,16);}
function _wk(){
const counter=_wf==='counter',wheel=_wf==='wheel',custom=!counter&&!wheel,date=_w0('timer-kind').value==='date';
_w0('timer-fields').hidden=!custom;_w0('counter-fields').hidden=!counter;_w0('wheel-fields').hidden=!wheel;
_w0('duration-fields').hidden=date;_w0('date-fields').hidden=!date;
for(const id of ['hours','minutes','seconds']){_w0(id).required=custom&&!date;_w0(id).disabled=!custom||date;}
_w0('target').required=custom&&date;_w0('target').disabled=!custom||!date;_w0('timer-name').required=custom;_w0('timer-name').disabled=!custom;
for(const id of ['timer-kind','repeat','alarm'])_w0(id).disabled=!custom;
_w0('counter-value').disabled=!counter;_w0('counter-name').disabled=!counter;
for(const id of ['wheel-minutes','wheel-seconds']){_w0(id).required=wheel;_w0(id).disabled=!wheel;}
}
function _we(id){
_wf=id;
_w0('editor-error').hidden=true;
_w0('editor-title').textContent=id==='counter'?'Edit counter':id==='wheel'?'Edit Visional Wheel time':id?'Edit timer':'New timer';
if(id==='wheel'){
const remaining=Math.ceil(_w1.wheelPhase(_wr.wheel,Date.now()).remaining/1000);
_w0('wheel-minutes').value=Math.floor(remaining/60);_w0('wheel-seconds').value=remaining%60;
}
const c=_wr.custom.find(c=>c.id===id);
_w0('timer-name').value=c?.name||'Custom timer';_w0('timer-kind').value=c?.kind||'duration';
const secs=Math.floor((c?.duration||30*_w1.MINUTE)/1000);
_w0('hours').value=Math.floor(secs/3600);_w0('minutes').value=Math.floor(secs%3600/60);_w0('seconds').value=secs%60;
_w0('repeat').checked=!!c?.repeat;_w0('target').value=_wa(c?.kind==='date'?c.target:Date.now()+_w1.HOUR);
_w0('alarm').checked=id?_wr.alerts.includes(id):false;
_w0('counter-name').value=_wr.counter.name;_w0('counter-value').value=_wr.counter.value;
_wk();_w0('edit-dialog').showModal();
}
_w0('new-timer').addEventListener('click',()=>_we(null));_w0('timer-kind').addEventListener('change',_wk);_w0('cancel-edit').addEventListener('click',()=>_w0('edit-dialog').close());
_w0('edit-form').addEventListener('submit',e=>{
e.preventDefault();const now=Date.now(),err=m=>{_w1a(_w0('editor-error'),m);_w0('editor-error').hidden=false;};
if(_wf==='wheel'){
const minutes=_w0('wheel-minutes').value,seconds=_w0('wheel-seconds').value;
if(minutes===''||seconds==='')return err('Enter both minutes and seconds.');
try{_wr.wheel=_w1.setWheelRemaining(_wr.wheel,now,Number(minutes),Number(seconds));}
catch(error){return err(error.message);}
_w0('edit-dialog').close();_w7(['wheel']);return;
}
if(_wf==='counter'){
const n=Number(_w0('counter-value').value);if(!Number.isInteger(n)||n<0||n>999999||_w0('counter-value').value==='')return err('Enter a number from 0 to 999999.');
_wr.counter={name:_w0('counter-name').value.trim()||'Counter',value:n};_w0('edit-dialog').close();_w7();return;
}
const kind=_w0('timer-kind').value,name=_w0('timer-name').value.trim();if(!name)return err('Enter a timer name.');
const duration=(Number(_w0('hours').value)*3600+Number(_w0('minutes').value)*60+Number(_w0('seconds').value))*1000;
const target=Date.parse(_w0('target').value);
if(kind==='duration'&&(!Number.isSafeInteger(duration)||duration<1000||duration>=1000*_w1.HOUR))return err('Enter a countdown of at least one second.');
if(kind==='date'&&(!Number.isFinite(target)||target<=now))return err('Choose a future date and time.');
const id=_wf||'custom-'+(++_w16),previous=_wr.custom.find(c=>c.id===id);
const repeat=_w0('repeat').checked;
let c={id,kind,name,duration:kind==='duration'?duration:0,repeat:kind==='duration'&&repeat,status:'Stopped',remaining:duration,target:kind==='date'?target:0,start:now};
if(previous&&previous.kind===kind&&((kind==='duration'&&previous.duration===duration&&previous.repeat===repeat)||(kind==='date'&&previous.target===target)))c={...previous,name};
if(previous)_wr.custom=_wr.custom.map(t=>t.id===id?c:t);else{_wr.custom.unshift(c);_wr.order.unshift(id);}
_wr.alerts=_wr.alerts.filter(x=>x!==id);
if(_w0('alarm').checked){_wr.alerts.push(id);window.OHTSound.unlock().then(ok=>{if(!ok)_wt('Sound needs browser interaction. Try Test sound.');});}
_w0('edit-dialog').close();_w7([id]);
});
_w4();_w12();setInterval(_w1c,250);document.addEventListener('visibilitychange',()=>{if(!document.hidden)_w1c();});_w10();
})();
