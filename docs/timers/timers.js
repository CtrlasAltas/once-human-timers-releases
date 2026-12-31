(()=>{
'use strict';
const C=window.OHTCore, THEMES={"original":{"label":"Original","dark":true,"colors":["#0B100E","#121A16","#A4D6AD","#E3EEE6","#91A398","#203128","#294533","#E0F5E4","#E5BD75"]},"amoled":{"label":"AMOLED","dark":true,"colors":["#000000","#000000","#FFFFFF","#FFFFFF","#A5A5A5","#0D0D0D","#1A1A1A","#FFFFFF","#F3D28B"]},"arctic":{"label":"Arctic","dark":true,"colors":["#0C141E","#14202E","#83C5ED","#E5F1FF","#A2B7C9","#1B2E40","#254966","#E9F7FF","#F1C47C"]},"hazard":{"label":"Hazard","dark":true,"colors":["#151310","#211E18","#EDB94E","#F4E9D4","#C4B598","#2A251B","#4B3719","#FFF0CD","#FFCF7E"]},"daylight":{"label":"Daylight","dark":false,"colors":["#F0F3F5","#FFFFFF","#286744","#202C33","#4C6069","#E6EFEB","#D9EBDF","#204D35","#8F4E0A"]},"terminal":{"label":"Terminal","dark":true,"colors":["#030604","#0B130D","#00E85C","#58FF94","#70A783","#10251A","#19462A","#8BFFAD","#F4CF82"]},"jade":{"label":"Jade","dark":true,"colors":["#123B36","#194D46","#A9CDB8","#E4EEEA","#A9CDB8","#245A51","#28675B","#FFFFFF","#F8D08A"]},"magenta":{"label":"Magenta","dark":true,"colors":["#2B1725","#3F2335","#D18BAE","#F3DFE8","#C3A6B6","#523047","#6E405A","#F3DFE8","#E7BD87"]},"dusty-rose":{"label":"Dusty Rose","dark":true,"colors":["#643843","#76465A","#E7CBCB","#FFF2F4","#EDC8D6","#88536A","#663746","#FFF2F4","#FFD8AA"]},"blush-pink":{"label":"Blush Pink","dark":false,"colors":["#D2ABB9","#E2C3CE","#763D59","#492737","#763D59","#C698AD","#BA8AA1","#36192A","#71382B"]},"ember":{"label":"Ember","dark":true,"colors":["#2C1A1A","#402322","#FF9E62","#F8E4DA","#D5A49A","#58302A","#8E4036","#FFEBDD","#FFD28B"]}};
const $=id=>document.getElementById(id);
const ICONS={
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
const svg=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+ICONS[name]+'</svg>';
function node(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;}
function button(label,fn,icon,cls=''){const e=node('button',cls);e.type='button';e.title=label;e.setAttribute('aria-label',label);if(icon)e.innerHTML=svg(icon);else e.textContent=label;e.addEventListener('click',fn);return e;}
const initial=Date.now();
let model=C.makeModel(initial),editing=null,serial=0,syncing=false,lastSync=0,syncText='Bundled schedule',noticeTimer=0;
let cards=new Map(),tracking=new Map(),floatingRows=new Map(),selected=[],child=null,ready=false,lastFit='';
const floating=new URLSearchParams(location.search).get('floating')==='1';
const protocol='oht-web-float-v1',origin=location.origin;
function applyTheme(){
 const t=THEMES[model.theme]||THEMES.original;
 document.documentElement.style.colorScheme=t.dark?'dark':'light';
 ['bg','surface','accent','text','muted','surface2','active','active-text','warning'].forEach((k,i)=>document.documentElement.style.setProperty('--'+k,t.colors[i]));
 document.documentElement.style.setProperty('--line',t.colors[5]);
 document.documentElement.style.setProperty('--waiting',t.dark?'#D65B60':'#B53F49');
 document.documentElement.style.setProperty('--running',t.dark?'#65BB79':'#27834A');
}
function notice(msg){if(floating)return;$('notice').textContent=msg;$('notice').hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{$('notice').hidden=true;},14000);}
function text(el,value){if(el.textContent!==String(value))el.textContent=value;}
function label(el,value){if(el.title!==value){el.title=value;el.setAttribute('aria-label',value);}}
function fill(el,d){el.style.width=(100*d.progress)+'%';el.className=d.phase||'';}
function localTime(now){return new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23',...(model.utc?{timeZone:'UTC'}:{})}).format(now);}
function send(target,command,extra={}){try{if(target&&!target.closed)target.postMessage({protocol,command,...extra},origin);}catch{}}
function publish(){if(ready&&child&&!child.closed)send(child,'state',{model,selected});}
function changed(ids=[]){ids.forEach(id=>tracking.delete(id));render();publish();}
function toggleAlert(id){
 const i=model.alerts.indexOf(id);
 if(i>=0)model.alerts.splice(i,1);
 else{model.alerts.push(id);window.OHTSound.unlock().then(ok=>{if(!ok&&model.alerts.includes(id))notice('Sound needs browser interaction. Try Test sound.');});}
 tracking.delete(id);tick();publish();
}
function pop(id){
 if(!model.order.includes(id)||id==='counter')return;
 if(!child||child.closed){
   selected=[];ready=false;
   const url=new URL(location.href);url.search='?floating=1';url.hash='';
   child=window.open(url.href,'once-human-web-timers-floating','popup,width=280,height=100,resizable=yes,scrollbars=yes');
   if(!child){notice('Pop-out blocked. Allow pop-ups for this site.');return;}
 }
 if(!selected.includes(id))selected.push(id);
 send(child,'hello');publish();try{child.focus();}catch{}
}
function removeFloat(id){
 selected=selected.filter(v=>v!==id);
 if(floating){
   send(window.opener,'remove',{id});
   if(!selected.length){window.close();$('float-empty').hidden=false;text($('float-empty'),'No floating timers.');}
   drawFloat();
 }else publish();
}
function fit(){
 if(!floating||!selected.length)return;
 const rect=$('floating-panel').getBoundingClientRect();
 const width=Math.ceil(rect.width+12),height=Math.ceil(rect.height+12),key=width+','+height;
 if(lastFit===key)return;lastFit=key;
 try{if(window.opener&&!window.opener.closed)window.resizeTo(width+Math.max(0,outerWidth-innerWidth),Math.min(screen.availHeight,height+Math.max(0,outerHeight-innerHeight)));}catch{}
}
function drawFloat(){
 for(const [id,r] of floatingRows)if(!selected.includes(id)||!C.describe(id,model,Date.now())){r.row.remove();floatingRows.delete(id);}
 for(const id of selected){
   if(floatingRows.has(id))continue;
   const row=node('div','float-row');row.dataset.timerId=id;
   const name=node('span','float-name'),time=node('span','float-time'),track=node('div','progress'),bar=node('i');
   time.setAttribute('role','timer');time.setAttribute('aria-live','off');track.setAttribute('aria-hidden','true');track.append(bar);
   const close=button('Remove timer',()=>removeFloat(id));close.textContent='×';row.append(name,time,close,track);
   $('float-rows').append(row);floatingRows.set(id,{row,name,time,close,bar});
 }
 // Preserve the main dashboard's insertion order, even after rapid removals/additions.
 for(const id of selected){const r=floatingRows.get(id);if(r)$('float-rows').append(r.row);}
 $('float-empty').hidden=selected.length>0;
 tickFloat();requestAnimationFrame(fit);
}
function tickFloat(){
 const now=Date.now();
 for(const [id,r] of floatingRows){const d=C.describe(id,model,now);if(!d)continue;text(r.name,d.name);text(r.time,d.digits);label(r.close,'Remove '+d.name);fill(r.bar,d);}
 requestAnimationFrame(fit);
}
window.addEventListener('message',e=>{
 const m=e.data;if(e.origin!==origin||!m||m.protocol!==protocol)return;
 if(floating){
   if(e.source!==window.opener||!window.opener)return;
   if(m.command==='hello')send(window.opener,'ready');
   if(m.command==='state'&&m.model&&Array.isArray(m.selected)){
     model=m.model;selected=m.selected.filter(id=>id!=='counter'&&model.order.includes(id));applyTheme();drawFloat();
     if(!selected.length&&floatingRows.size===0)window.close();
   }
 }else if(e.source===child){
   if(m.command==='ready'){ready=true;publish();}
   if(m.command==='remove'&&typeof m.id==='string')removeFloat(m.id);
 }
});
if(floating){
 document.body.classList.add('timer-popout');document.title='Floating timers · Once Human Web Timers';$('floating-panel').hidden=false;
 $('close-floating').addEventListener('click',()=>window.close());
 send(window.opener,'ready');setInterval(()=>{if(!selected.length&&window.opener&&!window.opener.closed)send(window.opener,'ready');tickFloat();},250);
 if(typeof ResizeObserver==='function')new ResizeObserver(fit).observe($('floating-panel'));
 return;
}
$('settings-icon').innerHTML=svg('gear');
const themeOrder=['original','amoled','daylight','ember','hazard','terminal','jade','arctic','magenta','dusty-rose','blush-pink'];
for(const id of themeOrder){const o=node('option','',THEMES[id].label);o.value=id;$('theme').append(o);}
$('theme').addEventListener('change',()=>{model.theme=$('theme').value;applyTheme();publish();});
$('settings-button').addEventListener('click',()=>{const show=$('settings').hidden;$('settings').hidden=!show;$('settings-button').setAttribute('aria-expanded',String(show));if(show)renderOrder();});
$('reset-order').addEventListener('click',()=>{model.order=[...model.custom.map(c=>c.id),...C.order];model.hidden=[];changed();});
document.querySelectorAll('[data-region]').forEach(b=>b.addEventListener('click',()=>{if(model.region!==b.dataset.region){model.region=b.dataset.region;changed(Object.keys(C.fixed));}}));
document.querySelectorAll('[data-layout]').forEach(b=>b.addEventListener('click',()=>{model.layout=b.dataset.layout;changed();}));
document.querySelectorAll('[data-time]').forEach(b=>b.addEventListener('click',()=>{model.utc=b.dataset.time==='utc';changed();}));
$('test-sound').addEventListener('click',()=>window.OHTSound.play().then(ok=>notice(ok?'Test sound played.':'Sound unavailable. Check your browser audio settings.')));
function makeCard(id){
 const e=node('article','card');e.dataset.timerId=id;
 if(id==='update'||id==='season')e.classList.add('full');
 const title=node('div','title'),actions=node('div','actions'),digits=node('div','digits'),details=node('div','details'),track=node('div','progress'),bar=node('i'),note=node('div','note'),controls=node('div','controls');
 digits.setAttribute('role','timer');digits.setAttribute('aria-live','off');track.append(bar);track.setAttribute('aria-hidden','true');
 e.append(title,actions,digits,details);
 const r={e,title,actions,digits,details,bar,note,controls};
 if(id==='counter'){
   e.classList.add('counter');digits.removeAttribute('role');actions.append(button('Edit counter',()=>edit('counter'),'edit','icon'));
   controls.append(button('−',()=>count(-1)),button('+',()=>count(1)),button('Reset',()=>{model.counter.value=0;tick();}));e.append(controls);return r;
 }
 if(id==='update'||id==='season'){r.sync=button('Synchronize timer schedule',refresh,'sync','icon');actions.append(r.sync);}
 r.bell=button('Enable sound alert',()=>toggleAlert(id),'bell','icon');r.pop=button('Pop out timer',()=>pop(id),'pop','icon');actions.append(r.bell,r.pop);
 e.append(track,note);
 if(id==='wheel'){
  controls.append(button('Started',()=>{model.wheel={target:Date.now()+30*C.MINUTE,open:true};changed([id]);}),button('Ended',()=>{model.wheel={target:Date.now()+30*C.MINUTE,open:false};changed([id]);}));e.append(controls);
 }else if(id==='update'||id==='season'){
   const sourceRow=node('div','source-row');r.source=node('a','','Source');r.source.target='_blank';r.source.rel='noopener noreferrer';r.syncStatus=node('span');sourceRow.append(r.source,r.syncStatus);e.append(sourceRow);
 }else if(id.startsWith('custom-')){
   const c=model.custom.find(c=>c.id===id);r.custom=c.kind;
   controls.classList.add('custom-controls');
   const add=(name,action,icon)=>{const b=button(name,()=>doAction(id,action),icon);controls.append(b);return b;};
   if(c.kind==='duration'){r.start=add('Start timer','start','play');r.pause=add('Pause timer','pause','pause');add('Restart timer','restart','sync');add('Stop timer','stop','stop');}
   controls.append(button('Edit timer',()=>edit(id),'edit'),button('Delete timer',()=>del(id),'trash'));e.append(controls);
 }
 return r;
}
function count(delta){model.counter.value=Math.max(0,Math.min(999999,model.counter.value+delta));tick();}
function doAction(id,action){model.custom=model.custom.map(c=>c.id===id?C.act(c,action,Date.now()):c);changed([id]);}
function del(id){
 if(!confirm('Delete this custom timer?'))return;
 model.custom=model.custom.filter(c=>c.id!==id);model.order=model.order.filter(x=>x!==id);model.alerts=model.alerts.filter(x=>x!==id);model.hidden=model.hidden.filter(x=>x!==id);
 selected=selected.filter(x=>x!==id);changed([id]);
}
function renderOrder(){
 const root=$('order-list');root.replaceChildren();
 model.order.forEach((id,i)=>{
  const d=C.describe(id,model,Date.now());if(!d)return;
  const row=node('div','order-row'),name=node('span','',id==='wheel'?C.names.wheel:d.name);row.append(name);
  for(const [step,k] of [[-1,'up'],[1,'down']]){
   const b=button('Move '+d.name+' '+k,()=>{const j=i+step;if(j<0||j>=model.order.length)return;[model.order[i],model.order[j]]=[model.order[j],model.order[i]];changed();},k,'icon');b.disabled=i+step<0||i+step>=model.order.length;row.append(b);
  }
  const visible=!model.hidden.includes(id);
  const b=button((visible?'Hide ':'Show ')+d.name,()=>{if(visible)model.hidden.push(id);else model.hidden=model.hidden.filter(x=>x!==id);changed();},visible?'eye':'hide','icon');
  b.setAttribute('aria-pressed',String(visible));row.append(b);root.append(row);
 });
}
function render(){
 document.querySelectorAll('[data-region]').forEach(b=>b.setAttribute('aria-pressed',String(model.region===b.dataset.region)));
 document.querySelectorAll('[data-layout]').forEach(b=>b.setAttribute('aria-pressed',String(model.layout===b.dataset.layout)));
 document.querySelectorAll('[data-time]').forEach(b=>b.setAttribute('aria-pressed',String(model.utc===(b.dataset.time==='utc'))));
 $('dashboard').classList.toggle('grid',model.layout==='grid');
 for(const [id,r] of cards)if(!model.order.includes(id)||model.hidden.includes(id)||id.startsWith('custom-')&&r.custom!==model.custom.find(c=>c.id===id)?.kind){r.e.remove();cards.delete(id);}
 for(const id of model.order)if(!model.hidden.includes(id)){
  let r=cards.get(id);if(!r){r=makeCard(id);cards.set(id,r);}$('dashboard').append(r.e);
 }
 $('empty').hidden=cards.size>0;
 if(!$('settings').hidden)renderOrder();
 tick();
}
function tick(){
 const now=Date.now();text($('clock'),localTime(now));text($('clock-zone'),(model.utc?'UTC':Intl.DateTimeFormat().resolvedOptions().timeZone)+' · '+model.region);
 let reached=[];
 for(const id of model.order){
  const d=C.describe(id,model,now);if(!d)continue;
  const r=cards.get(id);
  if(id==='counter'){if(r){text(r.title,d.name);text(r.digits,d.count);}continue;}
  // Use the previous actual deadline; never sound on initial load, on manual edits,
  // or repeatedly for a completed one-shot countdown.
  const prev=tracking.get(id);
  if(model.alerts.includes(id)&&prev&&prev.target>0&&prev.target<=now&&!prev.fired){
   reached.push(prev.name);prev.fired=true;
  }
  if(!prev||prev.target!==d.target)tracking.set(id,{target:d.target,name:d.name,fired:!prev&&d.target<=now});
  if(!r)continue;
  text(r.title,d.name);text(r.digits,d.digits);fill(r.bar,d);text(r.note,d.note||'');
  text(r.details,d.target&&id!=='wheel'&&d.custom!=='duration'?C.formatDate(d.target,model.utc):'');
  const enabled=model.alerts.includes(id);r.bell.setAttribute('aria-pressed',String(enabled));label(r.bell,(enabled?'Disable':'Enable')+' sound alert for '+d.name);label(r.pop,'Pop out '+d.name);
  if(r.sync){r.sync.disabled=syncing;r.source.href=d.source;text(r.syncStatus,lastSync&&syncText.startsWith('Synced')?'Synced '+C.formatDate(lastSync,model.utc):lastSync&&syncText.startsWith('Sync failed')?'Sync failed · last '+C.formatDate(lastSync,model.utc):syncText);}
  if(r.start){r.start.disabled=d.status==='Running';r.pause.disabled=d.status!=='Running';}
 }
 if(reached.length){
   const msg=reached.join(' · ')+' reached zero';notice(msg);
   window.OHTSound.play().then(ok=>notice(msg+(ok?' · Sound played.':' · Sound unavailable; use Test sound.')));
 }
}
async function refresh(){
 if(syncing)return;syncing=true;syncText='Synchronizing…';tick();
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
 try{
  const response=await fetch(C.feed,{cache:'no-store',credentials:'omit',signal:controller.signal});
  if(!response.ok)throw Error('HTTP '+response.status);
  const next=C.validate(await response.json(),Date.now());
  if(next.revision<model.schedule.revision||next.revision===model.schedule.revision&&JSON.stringify(next)!==JSON.stringify(model.schedule))throw Error('Schedule revision mismatch');
  if(next.season!==model.schedule.season)model.seasonStart=Date.now();
  if(next.anchor!==model.schedule.anchor||next.duration!==model.schedule.duration)tracking.delete('update');
  if(next.season!==model.schedule.season)tracking.delete('season');
  model.schedule=next;lastSync=Date.now();syncText='Synced '+C.formatDate(lastSync,model.utc);publish();
 }catch{syncText=lastSync?'Sync failed · last '+C.formatDate(lastSync,model.utc):'Sync failed · bundled schedule';}
 finally{clearTimeout(timeout);syncing=false;tick();}
}
function dateLocal(t){const d=new Date(t);return new Date(t-d.getTimezoneOffset()*60000).toISOString().slice(0,16);}
function formMode(){
 const counter=editing==='counter',date=$('timer-kind').value==='date';
 $('timer-fields').hidden=counter;$('counter-fields').hidden=!counter;
 $('duration-fields').hidden=date;$('date-fields').hidden=!date;
 for(const id of ['hours','minutes','seconds']){$(id).required=!counter&&!date;$(id).disabled=counter||date;}
 $('target').required=!counter&&date;$('target').disabled=counter||!date;$('timer-name').required=!counter;$('timer-name').disabled=counter;$('counter-value').disabled=!counter;$('counter-name').disabled=!counter;
}
function edit(id){
 editing=id;
 $('editor-error').hidden=true;
 $('editor-title').textContent=id==='counter'?'Edit counter':id?'Edit timer':'New timer';
 const c=model.custom.find(c=>c.id===id);
 $('timer-name').value=c?.name||'Custom timer';$('timer-kind').value=c?.kind||'duration';
 const secs=Math.floor((c?.duration||30*C.MINUTE)/1000);
 $('hours').value=Math.floor(secs/3600);$('minutes').value=Math.floor(secs%3600/60);$('seconds').value=secs%60;
 $('repeat').checked=!!c?.repeat;$('target').value=dateLocal(c?.kind==='date'?c.target:Date.now()+C.HOUR);
 $('alarm').checked=id?model.alerts.includes(id):false;
 $('counter-name').value=model.counter.name;$('counter-value').value=model.counter.value;
 formMode();$('edit-dialog').showModal();
}
$('new-timer').addEventListener('click',()=>edit(null));$('timer-kind').addEventListener('change',formMode);$('cancel-edit').addEventListener('click',()=>$('edit-dialog').close());
$('edit-form').addEventListener('submit',e=>{
 e.preventDefault();const now=Date.now(),err=m=>{text($('editor-error'),m);$('editor-error').hidden=false;};
 if(editing==='counter'){
  const n=Number($('counter-value').value);if(!Number.isInteger(n)||n<0||n>999999||$('counter-value').value==='')return err('Enter a number from 0 to 999999.');
  model.counter={name:$('counter-name').value.trim()||'Counter',value:n};$('edit-dialog').close();changed();return;
 }
 const kind=$('timer-kind').value,name=$('timer-name').value.trim();if(!name)return err('Enter a timer name.');
 const duration=(Number($('hours').value)*3600+Number($('minutes').value)*60+Number($('seconds').value))*1000;
 const target=Date.parse($('target').value);
 if(kind==='duration'&&(!Number.isSafeInteger(duration)||duration<1000||duration>=1000*C.HOUR))return err('Enter a countdown of at least one second.');
 if(kind==='date'&&(!Number.isFinite(target)||target<=now))return err('Choose a future date and time.');
 const id=editing||'custom-'+(++serial),previous=model.custom.find(c=>c.id===id);
 const repeat=$('repeat').checked;
 let c={id,kind,name,duration:kind==='duration'?duration:0,repeat:kind==='duration'&&repeat,status:'Stopped',remaining:duration,target:kind==='date'?target:0,start:now};
 // Renaming alone does not reset a running countdown.
 if(previous&&previous.kind===kind&&((kind==='duration'&&previous.duration===duration&&previous.repeat===repeat)||(kind==='date'&&previous.target===target)))c={...previous,name};
 if(previous)model.custom=model.custom.map(t=>t.id===id?c:t);else{model.custom.unshift(c);model.order.unshift(id);}
 model.alerts=model.alerts.filter(x=>x!==id);
 if($('alarm').checked){model.alerts.push(id);window.OHTSound.unlock().then(ok=>{if(!ok)notice('Sound needs browser interaction. Try Test sound.');});}
 $('edit-dialog').close();changed([id]);
});
applyTheme();render();setInterval(tick,250);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});refresh();
})();
