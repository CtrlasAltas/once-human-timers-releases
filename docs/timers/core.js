/* Independently implemented web timer engine, aligned with the project's native reset rules. */
(function(root){
  'use strict';
      const MINUTE=60000, DAY=1440*MINUTE, HOUR=60*MINUTE;
      const feed='https://raw.githubusercontent.com/CtrlasAltas/once-human-timers-releases/main/schedule.json';
      // Public schedule snapshot, used only if the network is unavailable.
      const bundled={schema:1,revision:2,nextUpdate:'2027-01-13T23:00:00Z',maintenanceMinutes:120,seasonName:'Dissonant Resonance',seasonEnd:'2027-03-19T22:00:00Z',seasonConfirmed:false,updateSource:'https://www.oncehuman.game/news/update/20261230/40780_1324526.html',seasonSource:'https://www.oncehuman.game/news/devBlog/20261113/40781_1319568.html'};
      const pacific=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
      const localDate=new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short'});
      const localSync=new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short'});
      function localParts(t){
        const p=Object.fromEntries(pacific.formatToParts(t).filter(x=>x.type!=='literal').map(x=>[x.type,+x.value]));
        return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);
      }
      function localToInstant(wall){
        let t=wall;
        for(let i=0;i<4;i++){const corrected=t+wall-localParts(t);if(corrected===t)break;t=corrected;}
        return t;
      }
      function periodic(now,period,offset=0){return (Math.floor((now-offset)/period)+1)*period+offset;}
      function nextUpdate(now,anchor){
        if(now<anchor)return anchor;
        const wall=localParts(anchor);
        const days=Math.floor((Math.floor(localParts(now)/DAY)-Math.floor(wall/DAY))/14);
        let cycle=Math.max(0,days), target=localToInstant(wall+cycle*14*DAY);
        while(target<=now){target=localToInstant(wall+(++cycle)*14*DAY);}
        return target;
      }
      function updateWindow(now,anchor,duration){
        const start=nextUpdate(now-duration,anchor);
        if(start<=now&&now<start+duration)return {target:start+duration,period:duration,maintenance:true,estimated:start!==anchor};
        const target=nextUpdate(now,anchor);
        const previous=localToInstant(localParts(target)-14*DAY);
        return {target,period:previous?target-previous:0,maintenance:false,estimated:target!==anchor};
      }
      const clamp=(n)=>Math.min(1,Math.max(0,n));
      function countdown(ms,short=false){
        const sec=Math.ceil(Math.max(0,ms)/1000);
        const two=n=>String(n).padStart(2,'0');
        return short?two(Math.floor(sec/60))+':'+two(sec%60):
          (sec>=86400?Math.floor(sec/86400)+'d ':'')+two(Math.floor(sec%86400/3600))+':'+two(Math.floor(sec%3600/60))+':'+two(sec%60);
      }
      function validate(raw,now){
        if(!raw||raw.schema!==1||!Number.isSafeInteger(raw.revision)||raw.revision<1||!Number.isInteger(raw.maintenanceMinutes)||raw.maintenanceMinutes<15||raw.maintenanceMinutes>720)throw Error('Invalid schedule');
        if(typeof raw.nextUpdate!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(raw.nextUpdate))throw Error('Invalid schedule date');
        const anchor=Date.parse(raw.nextUpdate);
        if(!Number.isFinite(anchor)||anchor<Date.UTC(2026,0,1)||anchor>now+730*DAY)throw Error('Invalid schedule date');
        const source=new URL(raw.updateSource);
        if(source.protocol!=='https:'||source.hostname!=='www.oncehuman.game'||source.username||source.password||source.port||!source.pathname.startsWith('/news/'))throw Error('Invalid schedule source');
        const season=Date.parse(raw.seasonEnd), seasonSource=new URL(raw.seasonSource);
        if(typeof raw.seasonEnd!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(raw.seasonEnd)||!Number.isFinite(season)||season<Date.UTC(2026,0,1)||season>now+730*DAY||typeof raw.seasonConfirmed!=='boolean'||typeof raw.seasonName!=='string'||!raw.seasonName.trim()||raw.seasonName.length>120||seasonSource.protocol!=='https:'||seasonSource.hostname!=='www.oncehuman.game'||seasonSource.username||seasonSource.password||seasonSource.port||!seasonSource.pathname.startsWith('/news/'))throw Error('Invalid season schedule');
        return {revision:raw.revision,anchor,duration:raw.maintenanceMinutes*MINUTE,source:source.href,season,seasonName:raw.seasonName,seasonConfirmed:raw.seasonConfirmed,seasonSource:seasonSource.href};
      }

  const names={wheel:'Visional Wheel',counter:'Counter',loot:'Loot reset',medbag:'Med bag reset',vendor:'Vendor reset',devbox:'Deviation box reset',bunny:'Fetch-A-Lot Bunny',digby:'The Digby Boy',wish:'Wish Box',daily:'Daily reset',weekly:'Weekly reset',update:'Next update',season:'Visional season ends'};
  const order=Object.keys(names);
  const fixed={loot:4*HOUR,medbag:12*HOUR,vendor:7*DAY,devbox:DAY,bunny:HOUR,digby:30*MINUTE,wish:HOUR,daily:DAY,weekly:7*DAY};
  function nextFixed(id,now,region){
    const na=region==='NA';
    const offset=id==='devbox'||id==='medbag'?(na?7*HOUR:0):id==='daily'?(na?13:6)*HOUR:
      id==='weekly'?4*DAY+(na?13:6)*HOUR:id==='vendor'?(na?5*DAY+6*HOUR:4*DAY+23*HOUR):0;
    return periodic(now,fixed[id],offset);
  }
  function wheelPhase(wheel,now){
    if(!wheel.target)return {target:0,open:false,remaining:30*MINUTE,phases:0};
    const phases=now<wheel.target?0:Math.floor((now-wheel.target)/(30*MINUTE))+1;
    const target=wheel.target+phases*30*MINUTE;
    return {target,open:phases%2===0?wheel.open:!wheel.open,remaining:target-now,phases};
  }
  function customState(c,now){
    if(c.kind==='date')return {target:c.target,remaining:Math.max(0,c.target-now),status:c.target>now?'Running':'Finished',period:Math.max(1,c.target-c.start)};
    if(c.status!=='Running')return {target:0,remaining:c.remaining,status:c.status,period:c.duration};
    const target=c.repeat&&c.target<=now?periodic(now,c.duration,c.target):c.target;
    return {target,remaining:Math.max(0,target-now),status:target<=now?'Finished':'Running',period:c.duration};
  }
  function act(c,action,now){
    const s=customState(c,now);
    if(c.kind==='date')return c;
    if(action==='pause'&&s.status==='Running')return {...c,status:'Paused',remaining:s.remaining,target:0};
    if(action==='stop')return {...c,status:'Stopped',remaining:c.duration,target:0};
    if(action==='restart'||(action==='start'&&s.status!=='Running')){
      const remaining=action==='start'&&s.status==='Paused'?s.remaining:c.duration;
      return {...c,status:'Running',remaining,target:now+remaining};
    }
    return c;
  }
  function describe(id,m,now){
    const name=names[id];
    let x;
    if(id==='counter')return {id,name:m.counter.name,count:m.counter.value};
    if(id==='wheel'){
      const w=wheelPhase(m.wheel,now);
      x={name:w.open?'Visional Wheel ends in':'Visional Wheel starts in',target:w.target,remaining:w.remaining,period:30*MINUTE,phase:w.open?'active':'waiting',note:w.target?'':'Not started',short:true};
    }else if(id==='update'){
      const u=updateWindow(now,m.schedule.anchor,m.schedule.duration);
      x={name:u.maintenance?'Maintenance ends':'Next update',target:u.target,remaining:u.target-now,period:u.period,note:u.maintenance?'Estimated maintenance end':u.estimated?'Estimated recurring schedule':'Published schedule',source:m.schedule.source};
    }else if(id==='season'){
      x={name,target:m.schedule.season,remaining:Math.max(0,m.schedule.season-now),period:Math.max(1,m.schedule.season-m.seasonStart),note:m.schedule.seasonName+' · '+(m.schedule.seasonConfirmed?'Confirmed end date':'Estimated end date'),source:m.schedule.seasonSource};
    }else if(fixed[id]){
      const target=nextFixed(id,now,m.region);x={name,target,remaining:target-now,period:fixed[id]};
    }else{
      const c=m.custom.find(t=>t.id===id);
      if(!c)return null;
      const s=customState(c,now);x={...s,name:c.name,short:c.kind==='duration'&&c.duration<60*MINUTE,note:s.status+(c.kind==='duration'&&c.repeat?' · Repeat':''),custom:c.kind};
    }
    return {id,...x,digits:countdown(x.remaining,x.short),progress:x.period>0?clamp(x.remaining/x.period):0};
  }
  function makeModel(now){
    return {region:'EU',utc:false,theme:'original',layout:'compact',schedule:validate(bundled,Math.max(now,Date.parse(bundled.nextUpdate))),seasonStart:now,wheel:{target:0,open:false},counter:{name:'Counter',value:0},custom:[],order:[...order],hidden:[],alerts:[]};
  }
  const formatDate=(t,utc)=>new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short',...(utc?{timeZone:'UTC'}:{})}).format(t);
  const api={MINUTE,HOUR,DAY,feed,bundled,names,order,fixed,nextFixed,wheelPhase,customState,act,describe,makeModel,countdown,validate,formatDate,nextUpdate,updateWindow,clamp};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.OHTCore=api;
})(typeof window==='undefined'?globalThis:window);
