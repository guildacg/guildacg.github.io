/* Original Guilda CG ambient audio. No autoplay assumptions. */
(()=> {
 const script=document.currentScript,track=script.dataset.track,robots=script.dataset.robots==='true';
 if(!track)return;
 const audio=new Audio(new URL('../assets/audio/'+track,script.src));audio.loop=true;audio.preload='none';
 const level=Number(script.dataset.volume||.18);audio.volume=level;
 let enabled=true,started=false,ac=null;
 const b=document.createElement('button');b.id='guilda-ambient';b.type='button';b.textContent='♪ Ambiente: ligar';b.title='Música ambiente e efeitos adicionais';
 b.style.cssText='position:fixed;z-index:2147482990;bottom:calc(10px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);font:600 11px system-ui;color:white;background:#102421e8;border:1px solid #ffffff52;padding:8px 11px;border-radius:99px;cursor:pointer;touch-action:manipulation';
 if(robots){b.style.left='12px';b.style.transform='none';b.style.bottom='12px'}
 document.body.append(b);
 function resume(){if(!enabled||document.hidden)return;audio.volume=level;audio.play().then(()=>{started=true;b.textContent='♪ Ambiente: ligado';}).catch(()=>{b.textContent='♪ Ambiente: ligar'});}
 function stop(){audio.pause();b.textContent='♪ Ambiente: desligado';}
 function tryFirst(e){if(e.target.closest?.('#guilda-ambient'))return;resume();if(robots){try{ac??=new AudioContext();ac.resume()}catch{}}}
 document.addEventListener('pointerdown',tryFirst,{once:true,capture:true});document.addEventListener('keydown',tryFirst,{once:true,capture:true});
 b.addEventListener('pointerdown',e=>e.stopPropagation());b.onclick=e=>{e.stopPropagation();if(!started){enabled=true;resume();return}enabled=!enabled;enabled?resume():stop()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause();else if(started&&enabled)resume()});
 window.addEventListener('pagehide',()=>audio.pause());document.addEventListener('pointerlockchange',()=>{b.hidden=!!document.pointerLockElement});
 // Subtle original two-note robot chirps. Speech remains intelligible.
 if(robots){
  function chirp(f=660){if(!enabled||!ac||ac.state!=='running')return;let now=ac.currentTime;
   [f,f*1.35].forEach((freq,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=now+i*.075;o.type='sine';o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq*.82,t+.08);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.13);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.14)});
  }
  document.addEventListener('click',e=>{if(e.target.closest('[data-eye],[data-say],#reset,#play'))chirp(e.target.closest('[data-eye]')?760:470)});
  document.querySelector('#command-form')?.addEventListener('submit',()=>chirp(600));
  let last='';const observer=new MutationObserver(()=>{let s=document.querySelector('#feedback')?.textContent;if(s&&s!==last){last=s;if(!window.speechSynthesis?.speaking)chirp(590)}});const el=document.querySelector('#feedback');if(el)observer.observe(el,{childList:true,subtree:true,characterData:true});
  setInterval(()=>{if(started)audio.volume=window.speechSynthesis?.speaking||document.querySelector('#mic')?.getAttribute('aria-pressed')==='true'?level*.22:level},250);
 }
})();
