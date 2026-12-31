/*! Once Human Timers | Copyright © 2026 Aevryn. All rights reserved. | Proprietary freeware | https://ctrlasaltas.github.io/once-human-timers-releases/license.txt */
(() => {
const _w2 = document.getElementById('shot-gallery');
const _wd = [..._w2.querySelectorAll('[role="tab"]')];
const _w7 = [..._w2.querySelectorAll('.shot-panel')];
const _w4 = [..._w2.querySelectorAll('.shot-link')];
const _wg = document.getElementById('shot-viewer');
const _w3 = document.getElementById('viewer-image');
const _we = document.getElementById('viewer-title');
const _w8 = document.getElementById('viewer-position');
const _wa = document.getElementById('viewer-scroll');
const _w6 = document.getElementById('viewer-original');
const _w9 = document.getElementById('shot-prev');
const _w5 = document.getElementById('shot-next');
const _w0 = document.getElementById('shot-close');
let _w1 = 0, _wf = null;
function _wb(index,focus=false) {
_wd.forEach((tab,i) => {
tab.setAttribute('aria-selected',String(index===i));
tab.tabIndex = index===i ? 0 : -1;
_w7[i].hidden = index!==i;
});
if(focus) _wd[index].focus();
}
_w7.forEach((panel,i) => {panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',_wd[i].id);});
_wd.forEach((tab,i) => {
tab.addEventListener('click',() => _wb(i));
tab.addEventListener('keydown',event => {
const index = event.key==='ArrowRight' ? (i+1)%_wd.length : event.key==='ArrowLeft' ? (i+_wd.length-1)%_wd.length : event.key==='Home' ? 0 : event.key==='End' ? _wd.length-1 : -1;
if(index>=0){event.preventDefault();_wb(index,true);}
});
});
_wb(0);_w2.classList.add('gallery-ready');
function _wc(index){
if(index<0||index>=_w4.length)return;
_w1=index;
const link=_w4[index],thumb=link.querySelector('img');
_we.textContent=link.dataset.title;
_w8.textContent=(index+1)+' / '+_w4.length;
_w3.src=link.href;_w3.alt=thumb.alt;
_w6.href=link.href;
_wa.scrollTop=0;_w9.disabled=index===0;_w5.disabled=index===_w4.length-1;
}
if(typeof _wg.showModal==='function'){
_w4.forEach((link,index)=>link.addEventListener('click',event=>{
if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
event.preventDefault();_wf=link;_wc(index);_wg.showModal();_w0.focus();
}));
_w9.addEventListener('click',()=>_wc(_w1-1));
_w5.addEventListener('click',()=>_wc(_w1+1));
_w0.addEventListener('click',()=>_wg.close());
_wg.addEventListener('close',()=>{if(_wf)_wf.focus();});
_wg.addEventListener('click',event=>{if(event.target===_wg)_wg.close();});
_wg.addEventListener('keydown',event=>{
if(event.key==='ArrowLeft'){event.preventDefault();_wc(_w1-1);}
if(event.key==='ArrowRight'){event.preventDefault();_wc(_w1+1);}
});
}
})();
