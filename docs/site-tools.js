/* Original, short notification sound. No external audio or notification permission. */
(function(root){
  let context=null;
  async function unlock(){
    const C=root.AudioContext||root.webkitAudioContext;
    if(!C)return false;
    try{
      if(!context||context.state==='closed')context=new C();
      if(context.state!=='running'){
        // Invoke resume directly within the click/tap handler (mobile autoplay policy).
        const pending=context.resume().then(()=>true,()=>false);
        // Some browsers keep a resume pending until a later user gesture.
        return await Promise.race([pending,new Promise(resolve=>setTimeout(()=>resolve(false),700))]) && context.state==='running';
      }
      return true;
    }catch{return false;}
  }
  async function play(){
    if(!await unlock())return false;
    try{
      const now=context.currentTime, osc=context.createOscillator(), gain=context.createGain();
      osc.type='sine';osc.frequency.setValueAtTime(660,now);osc.frequency.exponentialRampToValueAtTime(520,now+.20);
      gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.12,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+.32);
      osc.connect(gain);gain.connect(context.destination);osc.start(now);osc.stop(now+.34);
      osc.onended=()=>{osc.disconnect();gain.disconnect();};
      return true;
    }catch{return false;}
  }
  root.OHTSound={unlock,play};
  function scrollControl(){
    const button=document.getElementById('back-to-top');
    if(!button)return;
    const update=()=>{button.hidden=document.body.classList.contains('timer-popout')||window.scrollY<Math.max(400,window.innerHeight*.65);};
    addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
    button.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scrollControl);else scrollControl();
})(window);
