(()=> {
 const en=new URLSearchParams(location.search).get('lang')==='en';
 const wrap=document.createElement('div');wrap.id='fg-touch';wrap.setAttribute('aria-label',en?'Touch controls':'Controles de toque');
 const action=en?[['RUN','ShiftLeft'],['CRAWL','ControlLeft'],['JUMP','Space']]:[['CORRER','ShiftLeft'],['RASTEJAR','ControlLeft'],['PULAR','Space']];
 const make=items=>items.map(([label,code])=>'<button type="button" data-code="'+code+'" aria-label="'+label+'">'+label+'</button>').join('');
 wrap.innerHTML='<div class="dir"><i></i></div><div class="act">'+make(action)+'</div>';
 const css=document.createElement('style');css.textContent=`
 #fg-touch{display:none;position:fixed;inset:auto max(12px,env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom,0px));left:max(12px,env(safe-area-inset-left));z-index:9999;pointer-events:none;justify-content:space-between;align-items:end;gap:5px}
 #fg-touch .act{display:grid;grid-template-columns:repeat(2, minmax(55px,1fr));gap:7px;pointer-events:auto}
 #fg-touch .act{grid-template-columns:repeat(2,minmax(60px,1fr))}
 #fg-touch button{margin:0;min-height:51px;min-width:54px;padding:5px 10px;border-radius:13px;font:bold 13px system-ui;color:#ffe4a1;border:1px solid #b89450;background:#13202ae6;touch-action:none;user-select:none;-webkit-user-select:none}

 #fg-touch .dir{width:clamp(96px,26vw,116px);aspect-ratio:1;display:grid;place-items:center;pointer-events:auto;touch-action:none;user-select:none;border-radius:50%;border:1px solid #ffcf7e99;background:radial-gradient(#16212aba 45%,#101921dd 46%,#26313be6);box-shadow:inset 0 0 0 6px #0c182470,0 6px 18px #0004}
 #fg-touch .dir i{width:40%;aspect-ratio:1;border-radius:50%;background:radial-gradient(at 35% 25%,#fff2bf,#d48c31 75%);box-shadow:0 3px 10px #070e16;pointer-events:none}
 #fg-touch .dir.active{border-color:#ffdb80;box-shadow:0 0 14px #ffa53450}
 #fg-touch button.on{background:#f5bd54;color:#151e27;transform:scale(.96)}
 @media(pointer:coarse),(max-width:820px){#fg-touch.ready{display:flex}#msg{bottom:132px!important;max-width:92vw;white-space:normal!important;font-size:11px;pointer-events:none}#hint{font-size:11px}#hud{top:calc(48px + env(safe-area-inset-top))!important}#hud .panel{padding:6px 9px!important}}
 @media(pointer:coarse){body:has(#fg-touch.ready) #msg{display:none}}
 @media(max-width:430px){#fg-touch{inset-inline:max(6px,env(safe-area-inset-left)) max(6px,env(safe-area-inset-right))}#fg-touch button{min-width:46px;min-height:44px;font-size:11px;padding:5px}}
 `;document.head.append(css);document.body.append(wrap);
 const map={ShiftLeft:'Shift',ControlLeft:'Control',Space:' '},held=new Map();
 function fire(code,on){window.Guilda.send(new KeyboardEvent(on?'keydown':'keyup',{key:map[code],code,bubbles:true,cancelable:true,repeat:false,shiftKey:code==='ShiftLeft'&&on,ctrlKey:code==='ControlLeft'&&on}))}
 function release(e){const b=held.get(e.pointerId);if(!b)return;held.delete(e.pointerId);if(![...held.values()].includes(b)){fire(b.dataset.code,false);b.classList.remove('on')}}
 wrap.querySelectorAll('button').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();b.setPointerCapture(e.pointerId);held.set(e.pointerId,b);b.classList.add('on');fire(b.dataset.code,true)};b.onpointerup=release;b.onpointercancel=release;b.onlostpointercapture=release});

 const pad=wrap.querySelector('.dir'), knob=pad.firstChild;
 pad.setAttribute('aria-label',en?'Move in any direction':'Mover em qualquer direção');
 let finger=null;
 function drag(e){
   if(e.pointerId!==finger)return;
   const r=pad.getBoundingClientRect(), radius=r.width*.32;
   const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
   window.Guilda.axis('move',x/radius,y/radius,.09);
   const m=Math.max(radius,Math.hypot(x,y));
   knob.style.transform='translate('+x*radius/m+'px,'+y*radius/m+'px)';

 }
 function center(e){
   if(e&&finger!==e.pointerId)return;
   window.Guilda.axis('move',0,0);finger=null;knob.style.transform='';pad.classList.remove('active');
 }
 pad.onpointerdown=e=>{
   if(finger!==null)return;
   e.preventDefault();e.stopPropagation();finger=e.pointerId;
   pad.setPointerCapture(finger);pad.classList.add('active');drag(e);
 };
 pad.onpointermove=drag;
 pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=center;
 function clear(){center();for(const b of held.values())fire(b.dataset.code,false);held.clear();wrap.querySelectorAll('.on').forEach(b=>b.classList.remove('on'))}
 window.addEventListener('guilda-reset',clear);document.addEventListener('visibilitychange',clear);
 const overlay=document.getElementById('overlay');function sync(){const hidden=overlay.classList.contains('hidden')||getComputedStyle(overlay).display==='none';wrap.classList.toggle('ready',hidden);if(!hidden)clear()}
 new MutationObserver(sync).observe(overlay,{attributes:true,attributeFilter:['class','style']});sync();
})();
