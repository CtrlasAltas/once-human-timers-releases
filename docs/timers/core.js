/*! Once Human Timers | Copyright © 2026 Aevryn. All rights reserved. | Proprietary freeware | https://ctrlasaltas.github.io/once-human-timers-releases/license.txt */
(function(_wo){
'use strict';
const _w2=60000, _w0=1440*_w2, _w1=60*_w2;
const _wa='https://raw.githubusercontent.com/CtrlasAltas/once-human-timers-releases/main/schedule.json';
const _w5={schema:1,revision:2,nextUpdate:'2027-01-13T23:00:00Z',maintenanceMinutes:120,seasonName:'Dissonant Resonance',seasonEnd:'2027-03-19T22:00:00Z',seasonConfirmed:false,updateSource:'https://www.oncehuman.game/news/update/20261230/40780_1324526.html',seasonSource:'https://www.oncehuman.game/news/devBlog/20261113/40781_1319568.html'};
const _wm=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const _wd=new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short'});
const _wf=new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short'});
function _we(t){
const p=Object.fromEntries(_wm.formatToParts(t).filter(x=>x.type!=='literal').map(x=>[x.type,+x.value]));
return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);
}
function _wg(wall){
let t=wall;
for(let i=0;i<4;i++){const corrected=t+wall-_we(t);if(corrected===t)break;t=corrected;}
return t;
}
function _wn(now,period,offset=0){return (Math.floor((now-offset)/period)+1)*period+offset;}
function _wk(now,anchor){
if(now<anchor)return anchor;
const wall=_we(anchor);
const days=Math.floor((Math.floor(_we(now)/_w0)-Math.floor(wall/_w0))/14);
let cycle=Math.max(0,days), target=_wg(wall+cycle*14*_w0);
while(target<=now){target=_wg(wall+(++cycle)*14*_w0);}
return target;
}
function _wq(now,anchor,duration){
const start=_wk(now-duration,anchor);
if(start<=now&&now<start+duration)return {target:start+duration,period:duration,maintenance:true,estimated:start!==anchor};
const target=_wk(now,anchor);
const previous=_wg(_we(target)-14*_w0);
return {target,period:previous?target-previous:0,maintenance:false,estimated:target!==anchor};
}
const _w6=(n)=>Math.min(1,Math.max(0,n));
function _w7(ms,short=false){
const sec=Math.ceil(Math.max(0,ms)/1000);
const two=n=>String(n).padStart(2,'0');
return short?two(Math.floor(sec/60))+':'+two(sec%60):
(sec>=86400?Math.floor(sec/86400)+'d ':'')+two(Math.floor(sec%86400/3600))+':'+two(Math.floor(sec%3600/60))+':'+two(sec%60);
}
function _wr(raw,now){
if(!raw||raw.schema!==1||!Number.isSafeInteger(raw.revision)||raw.revision<1||!Number.isInteger(raw.maintenanceMinutes)||raw.maintenanceMinutes<15||raw.maintenanceMinutes>720)throw Error('Invalid schedule');
if(typeof raw.nextUpdate!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(raw.nextUpdate))throw Error('Invalid schedule date');
const anchor=Date.parse(raw.nextUpdate);
if(!Number.isFinite(anchor)||anchor<Date.UTC(2026,0,1)||anchor>now+730*_w0)throw Error('Invalid schedule date');
const source=new URL(raw.updateSource);
if(source.protocol!=='https:'||source.hostname!=='www.oncehuman.game'||source.username||source.password||source.port||!source.pathname.startsWith('/news/'))throw Error('Invalid schedule source');
const season=Date.parse(raw.seasonEnd), seasonSource=new URL(raw.seasonSource);
if(typeof raw.seasonEnd!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(raw.seasonEnd)||!Number.isFinite(season)||season<Date.UTC(2026,0,1)||season>now+730*_w0||typeof raw.seasonConfirmed!=='boolean'||typeof raw.seasonName!=='string'||!raw.seasonName.trim()||raw.seasonName.length>120||seasonSource.protocol!=='https:'||seasonSource.hostname!=='www.oncehuman.game'||seasonSource.username||seasonSource.password||seasonSource.port||!seasonSource.pathname.startsWith('/news/'))throw Error('Invalid season schedule');
return {revision:raw.revision,anchor,duration:raw.maintenanceMinutes*_w2,source:source.href,season,seasonName:raw.seasonName,seasonConfirmed:raw.seasonConfirmed,seasonSource:seasonSource.href};
}
const _wi={wheel:'Visional Wheel',counter:'Counter',loot:'Loot reset',medbag:'Med bag reset',vendor:'Vendor reset',devbox:'Deviation box reset',bunny:'Fetch-A-Lot Bunny',digby:'The Digby Boy',wish:'Wish Box',daily:'Daily reset',weekly:'Weekly reset',update:'Next update',season:'Visional season ends'};
const _wl=Object.keys(_wi);
const _wb={loot:4*_w1,medbag:12*_w1,vendor:7*_w0,devbox:_w0,bunny:_w1,digby:30*_w2,wish:_w1,daily:_w0,weekly:7*_w0};
function _wj(id,now,region){
const na=region==='NA';
const offset=id==='devbox'||id==='medbag'?(na?7*_w1:0):id==='daily'?(na?13:6)*_w1:
id==='weekly'?4*_w0+(na?13:6)*_w1:id==='vendor'?(na?5*_w0+6*_w1:4*_w0+23*_w1):0;
return _wn(now,_wb[id],offset);
}
function _ws(wheel,now){
if(!wheel.target)return {target:0,open:false,remaining:30*_w2,phases:0};
const phases=now<wheel.target?0:Math.floor((now-wheel.target)/(30*_w2))+1;
const target=wheel.target+phases*30*_w2;
return {target,open:phases%2===0?wheel.open:!wheel.open,remaining:target-now,phases};
}
function _wp(wheel,now,minutes,seconds){
if(!Number.isInteger(minutes)||!Number.isInteger(seconds)||minutes<0||minutes>30||seconds<0||seconds>60||minutes*60+seconds>1800)
throw RangeError('Enter a remaining time from 00:00 to 30:00.');
const open=_ws(wheel,now).open;
const remaining=(minutes*60+seconds)*1000;
return remaining?{target:now+remaining,open}:{target:now+30*_w2,open:!open};
}
function _w8(c,now){
if(c.kind==='date')return {target:c.target,remaining:Math.max(0,c.target-now),status:c.target>now?'Running':'Finished',period:Math.max(1,c.target-c.start)};
if(c.status!=='Running')return {target:0,remaining:c.remaining,status:c.status,period:c.duration};
const target=c.repeat&&c.target<=now?_wn(now,c.duration,c.target):c.target;
return {target,remaining:Math.max(0,target-now),status:target<=now?'Finished':'Running',period:c.duration};
}
function _w3(c,action,now){
const s=_w8(c,now);
if(c.kind==='date')return c;
if(action==='pause'&&s.status==='Running')return {...c,status:'Paused',remaining:s.remaining,target:0};
if(action==='stop')return {...c,status:'Stopped',remaining:c.duration,target:0};
if(action==='restart'||(action==='start'&&s.status!=='Running')){
const remaining=action==='start'&&s.status==='Paused'?s.remaining:c.duration;
return {...c,status:'Running',remaining,target:now+remaining};
}
return c;
}
function _w9(id,m,now){
const name=_wi[id];
let x;
if(id==='counter')return {id,name:m.counter.name,count:m.counter.value};
if(id==='wheel'){
const w=_ws(m.wheel,now);
x={name:w.open?'Visional Wheel ends in':'Visional Wheel starts in',target:w.target,remaining:w.remaining,period:30*_w2,phase:w.open?'active':'waiting',note:w.target?'':'Not started',short:true};
}else if(id==='update'){
const u=_wq(now,m.schedule.anchor,m.schedule.duration);
x={name:u.maintenance?'Maintenance ends':'Next update',target:u.target,remaining:u.target-now,period:u.period,note:u.maintenance?'Estimated maintenance end':u.estimated?'Estimated recurring schedule':'Published schedule',source:m.schedule.source};
}else if(id==='season'){
x={name,target:m.schedule.season,remaining:Math.max(0,m.schedule.season-now),period:Math.max(1,m.schedule.season-m.seasonStart),note:m.schedule.seasonName+' · '+(m.schedule.seasonConfirmed?'Confirmed end date':'Estimated end date'),source:m.schedule.seasonSource};
}else if(_wb[id]){
const target=_wj(id,now,m.region);x={name,target,remaining:target-now,period:_wb[id]};
}else{
const c=m.custom.find(t=>t.id===id);
if(!c)return null;
const s=_w8(c,now);x={...s,name:c.name,short:c.kind==='duration'&&c.duration<60*_w2,note:s.status+(c.kind==='duration'&&c.repeat?' · Repeat':''),custom:c.kind};
}
return {id,...x,digits:_w7(x.remaining,x.short),progress:x.period>0?_w6(x.remaining/x.period):0};
}
function _wh(now){
return {region:'EU',utc:false,theme:'original',layout:'compact',schedule:_wr(_w5,Math.max(now,Date.parse(_w5.nextUpdate))),seasonStart:now,wheel:{target:0,open:false},counter:{name:'Counter',value:0},custom:[],order:[..._wl],hidden:[],alerts:[]};
}
const _wc=(t,utc)=>new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short',...(utc?{timeZone:'UTC'}:{})}).format(t);
const _w4={MINUTE:_w2,HOUR:_w1,DAY:_w0,feed:_wa,bundled:_w5,names:_wi,order:_wl,fixed:_wb,nextFixed:_wj,wheelPhase:_ws,setWheelRemaining:_wp,customState:_w8,act:_w3,describe:_w9,makeModel:_wh,countdown:_w7,validate:_wr,formatDate:_wc,nextUpdate:_wk,updateWindow:_wq,clamp:_w6};
if(typeof module!=='undefined'&&module.exports)module.exports=_w4;else _wo.OHTCore=_w4;
})(typeof window==='undefined'?globalThis:window);
