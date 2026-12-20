(()=> {
 const f1=document.currentScript.dataset.phase==='1';
 const wrap=document.createElement('div');wrap.id='fg-touch';wrap.setAttribute('aria-label','Controles de toque');
 const move=f1?[['↑','ArrowUp'],['←','ArrowLeft'],['↓','ArrowDown'],['→','ArrowRight']]:[['←','ArrowLeft'],['→','ArrowRight']];
 const action=[['CORRER','ShiftLeft'],['RASTEJAR','ControlLeft'],['PULAR','Space']];
 const make=items=>items.map(([label,code])=>'<button type="button" data-code="'+code+'" aria-label="'+code+'">'+label+'</button>').join('');
 wrap.innerHTML='<div class="dir">'+make(move)+'</div><div class="act">'+make(action)+'</div>';
 const css=document.createElement('style');css.textContent=`
 #fg-touch{display:none;position:fixed;inset:auto 12px calc(12px + env(safe-area-inset-bottom,0px));z-index:9999;pointer-events:none;justify-content:space-between;align-items:end;gap:5px}
 #fg-touch .dir,#fg-touch .act{display:grid;grid-template-columns:repeat(2, minmax(55px,1fr));gap:7px;pointer-events:auto}
 #fg-touch .act{grid-template-columns:repeat(2,minmax(60px,1fr))}
 #fg-touch button{margin:0;min-height:51px;min-width:54px;padding:5px 10px;border-radius:13px;font:bold 13px system-ui;color:#ffe4a1;border:1px solid #b89450;background:#13202ae6;touch-action:none;user-select:none;-webkit-user-select:none}
 #fg-touch .dir button{font-size:24px}#fg-touch button.on{background:#f5bd54;color:#151e27;transform:scale(.96)}
 @media(pointer:coarse),(max-width:820px){#fg-touch.ready{display:flex}#msg{bottom:132px!important;max-width:92vw;white-space:normal!important;font-size:11px;pointer-events:none}#hint{font-size:11px}#hud{top:40px!important}#hud .panel{padding:6px 9px!important}}
 @media(max-width:430px){#fg-touch{inset-inline:6px}#fg-touch button{min-width:46px;min-height:44px;font-size:11px;padding:5px}#fg-touch .dir button{font-size:20px}}
 `;document.head.append(css);document.body.append(wrap);
 const map={ArrowLeft:'ArrowLeft',ArrowRight:'ArrowRight',ArrowUp:'ArrowUp',ArrowDown:'ArrowDown',ShiftLeft:'Shift',ControlLeft:'Control',Space:' '},held=new Map();
 function fire(code,on){window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{key:map[code],code,bubbles:true,cancelable:true,repeat:false,shiftKey:code==='ShiftLeft'&&on,ctrlKey:code==='ControlLeft'&&on}))}
 function release(e){const b=held.get(e.pointerId);if(!b)return;held.delete(e.pointerId);if(![...held.values()].includes(b)){fire(b.dataset.code,false);b.classList.remove('on')}}
 wrap.querySelectorAll('button').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();b.setPointerCapture(e.pointerId);held.set(e.pointerId,b);b.classList.add('on');fire(b.dataset.code,true)};b.onpointerup=release;b.onpointercancel=release;b.onlostpointercapture=release});
 function clear(){for(const b of held.values())fire(b.dataset.code,false);held.clear();wrap.querySelectorAll('.on').forEach(b=>b.classList.remove('on'))}
 window.addEventListener('blur',clear);document.addEventListener('visibilitychange',clear);
 const overlay=document.getElementById('overlay');function sync(){const hidden=overlay.classList.contains('hidden')||getComputedStyle(overlay).display==='none';wrap.classList.toggle('ready',hidden);if(!hidden)clear()}
 new MutationObserver(sync).observe(overlay,{attributes:true,attributeFilter:['class','style']});sync();
})();
