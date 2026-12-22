/* Original Guilda CG ambient audio. No autoplay assumptions. */
(()=> {
 const script=document.currentScript,track=script.dataset.track,robots=script.dataset.robots==='true';
 if(!track)return;
 const audio=new Audio(new URL('../assets/audio/'+track,script.src));audio.loop=true;audio.preload='none';
 const level=Number(script.dataset.volume||.18);audio.volume=level;
 let enabled=true,started=false,ac=null;
 const b=document.createElement('button');b.id='guilda-ambient';b.dataset.guildaUi='';b.type='button';b.textContent='♪ Ambiente: ligar';b.title='Música ambiente e efeitos adicionais';
 b.style.cssText='position:fixed;z-index:2147482990;bottom:calc(10px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);font:600 11px system-ui;color:white;background:#102421e8;border:1px solid #ffffff52;padding:8px 11px;border-radius:99px;cursor:pointer;touch-action:manipulation';
 if(robots){b.style.left='max(12px,env(safe-area-inset-left))';b.style.transform='none';b.style.bottom='calc(12px + env(safe-area-inset-bottom))'}
 document.body.append(b);

 const aqua=track==='aqua-park.mp3';
 let aquaGain=1;
 if(aqua)b.addEventListener('aqua-volume',e=>{aquaGain=e.detail;audio.volume=level*aquaGain});
 const english=(robots||aqua)&&new URLSearchParams(location.search).get('lang')==='en';
 if(english)b.title=aqua?'Park music':'Ambient music and robot sounds';
 function label(mode){
   if(aqua&&english){b.textContent=['♪ Music on','♪ Music off','♪ Enable music'][mode];return}
   b.textContent=english?['♪ Sound on','♪ Sound off','♪ Enable sound'][mode]:['♪ Ambiente: ligado','♪ Ambiente: desligado','♪ Ambiente: ligar'][mode];
 }
 label(2);
 let requested=false, generation=0, away=false;
 function resume(){
   if(robots&&enabled&&!away&&!document.hidden)try{ac??=new AudioContext();ac.resume()}catch{}
   if(!enabled||Guilda.phase==="suspended"||away||document.hidden||!audio.paused)return;
   requested=true;
   const request=++generation;
   audio.volume=level*aquaGain;
   audio.play().then(()=>{
     if(request!==generation)return;
     started=true;b.setAttribute('aria-pressed','true');label(0);
   }).catch(()=>{
     if(request!==generation)return;
     requested=false;b.setAttribute('aria-pressed','false');label(2);
   });
 }
 function suspend(){generation++;audio.pause()}
 function stop(){requested=false;suspend();b.setAttribute('aria-pressed','false');label(1)}
 function tryFirst(e){
   if(aqua&&e.target.id==='aqua-ar'&&!requested){resume();return}
   if(requested||!enabled||e.target.closest?.('[data-guilda-ui]')||Guilda.context(e)==='form')return;
   resume();
 }
 document.addEventListener('pointerdown',tryFirst,true);
 document.addEventListener('keydown',tryFirst,true);
 b.addEventListener('pointerdown',e=>e.stopPropagation());
 b.onclick=e=>{e.stopPropagation();enabled=!requested;enabled?resume():stop()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();else if(requested)resume()});
 window.addEventListener('pagehide',()=>{away=true;suspend()});
 window.addEventListener('pageshow',()=>{away=false;if(requested)resume()});
 const sync=()=>{b.hidden=!!document.pointerLockElement||Guilda.phase!=='idle'};
 document.addEventListener('pointerlockchange',sync);
 window.addEventListener('guilda-xr',()=>{
   sync();
   if(Guilda.phase==='suspended')suspend();
   else if(requested)resume();
 });
 // Subtle original two-note robot chirps. Speech remains intelligible.
 if(robots){
  function chirp(f=660){if(!enabled||!requested||!ac||ac.state!=='running'||document.hidden||window.speechSynthesis?.speaking||document.querySelector('#mic')?.getAttribute('aria-pressed')==='true')return;let now=ac.currentTime;
   [f,f*1.35].forEach((freq,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=now+i*.075;o.type='sine';o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq*.82,t+.08);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.13);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.14)});
  }
  document.addEventListener('click',e=>{if(e.target.closest('#reset,#play'))chirp(470)});
  // Feedback changes trigger a single chirp for text and expression buttons.
  let last='';const observer=new MutationObserver(()=>{let s=document.querySelector('#feedback')?.textContent;if(s&&s!==last){last=s;if(!window.speechSynthesis?.speaking)chirp(590)}});const el=document.querySelector('#feedback');if(el)observer.observe(el,{childList:true,subtree:true,characterData:true});
  setInterval(()=>{if(started)audio.volume=window.speechSynthesis?.speaking||document.querySelector('#mic')?.getAttribute('aria-pressed')==='true'?level*.22:level},250);
 }
})();
