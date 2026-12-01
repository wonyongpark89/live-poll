/* Live Poll adapter for custom HTML decks. No framework or credentials required here. */
(() => {
  'use strict';
  if(window.LivePoll?.version)return;
  const script=document.currentScript||document.querySelector('script[data-live-poll-adapter]');
  const pollOrigin=new URL(script?.src||'/embed.js',location.href).origin;
  const records=new Map();let active=null,revision=0,scheduled=false;
  function post(frame,isActive,force=false) {
    const state=records.get(frame);if(!state)return;
    if(state.sent===isActive&&!force)return;
    state.sent=isActive;
    frame.contentWindow?.postMessage({type:'live-poll:visibility',active:isActive,activation:++revision},pollOrigin);
  }
  function visibleScore(frame) {
    let node=frame;
    while(node&&node.nodeType===1) {
      const style=getComputedStyle(node);
      if(node.hidden||node.getAttribute('aria-hidden')==='true'||style.display==='none'||style.visibility==='hidden'||Number(style.opacity||1)<.5)return 0;
      node=node.parentElement;
    }
    const r=frame.getBoundingClientRect();if(r.width<1||r.height<1)return 0;
    return Math.max(0,Math.min(r.right,innerWidth)-Math.max(r.left,0))*Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,0))/(r.width*r.height);
  }
  function scan() {
    for(const frame of document.querySelectorAll('iframe[data-live-poll]')) {
      if(records.has(frame))continue;
      let url;try{url=new URL(frame.src,location.href);}catch{continue;}
      if(url.origin!==pollOrigin||!url.searchParams.has('embed'))continue;
      records.set(frame,{sent:null});
      frame.addEventListener('load',()=>{frame.contentWindow?.postMessage({type:'live-poll:hello'},pollOrigin);schedule(true);});
      frame.contentWindow?.postMessage({type:'live-poll:hello'},pollOrigin);
    }
    for(const frame of records.keys())if(!frame.isConnected){records.delete(frame);if(active===frame)active=null;}
  }
  function refresh(force=false) {
    scheduled=false;scan();if(document.hidden)return;
    let next=null,best=.59;
    for(const frame of records.keys()) {const score=visibleScore(frame);if(score>best||(score===best&&frame===active)){next=frame;best=score;}}
    if(next!==active){if(active)post(active,false);active=next;if(active)post(active,true,true);}
    else if(active&&force)post(active,true,true);
  }
  function schedule(force=false) {
    if(force){requestAnimationFrame(()=>refresh(true));return;}
    if(!scheduled){scheduled=true;requestAnimationFrame(()=>refresh());}
  }
  window.addEventListener('message',event=>{
    if(event.origin!==pollOrigin||!event.data||typeof event.data!=='object')return;
    const frame=[...records.keys()].find(f=>f.contentWindow===event.source);if(!frame)return;
    if(event.data.type==='live-poll:ready'){frame.contentWindow?.postMessage({type:'live-poll:hello'},pollOrigin);if(frame===active)post(frame,true,true);else schedule();}
    if(event.data.type!=='live-poll:key'||frame!==active)return;
    const key=event.data.key,keys={ArrowLeft:['ArrowLeft',37],ArrowRight:['ArrowRight',39],PageUp:['PageUp',33],PageDown:['PageDown',34],' ':['Space',32]};
    if(!Object.hasOwn(keys,key))return;
    const direction=['ArrowLeft','PageUp'].includes(key)?'previous':'next';
    const custom=new CustomEvent('livepoll:navigate',{detail:{key,direction},cancelable:true});
    if(window.dispatchEvent(custom))document.dispatchEvent(new KeyboardEvent('keydown',{key,code:keys[key][0],keyCode:keys[key][1],which:keys[key][1],bubbles:true,cancelable:true}));
  });
  for(const name of ['resize','scroll','transitionend','animationend','livepoll:slidechange'])window.addEventListener(name,()=>schedule(),{passive:true});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(true);});
  new MutationObserver(()=>schedule()).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style','hidden','aria-hidden']});
  window.LivePoll={version:1,refresh:()=>schedule(true),activate:frame=>{scan();if(!records.has(frame)||visibleScore(frame)<.6)return false;if(active&&active!==frame)post(active,false);active=frame;post(frame,true,true);return true;}};
  schedule();
})();
