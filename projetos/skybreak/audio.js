// Síntese local. Um único contexto, ativado por gesto de início.
function skySound() {
  let ac, master, engine, wind, rain, noise, boosting=false, next=0, zone=-1, beat=0, lastThunder=-10;
  const themes=[
    [146.83, .66, [0,7,14,16,19,11,7,14]],
    [110, .47, [0,7,8,12,15,8,7,3]],
    [164.81, .91, [0,12,19,26,23,14,7,19]],
    [98, .43, [0,3,7,10,15,7,3,12]],
    [123.47, .57, [0,7,10,14,15,10,5,7]]
  ];
  function bus(v) {
    const node=ac.createGain();
    node.gain.value=v;
    node.connect(master);
    return node;
  }
  function layer(type,hz) {
    const level=bus(0),src=type?ac.createOscillator():ac.createBufferSource();
    if(type){src.type=type;src.frequency.value=hz;src.connect(level)}
    else{
      const filter=ac.createBiquadFilter();
      filter.frequency.value=hz;
      src.buffer=noise;src.loop=true;src.connect(filter).connect(level);
    }
    src.start();
    return {src,level:level.gain};
  }
  function unlock(){
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return;
    if(!ac){
      ac=new Audio();
      master=ac.createGain();master.gain.value=0;master.connect(ac.destination);
      noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);
      const data=noise.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
      engine=layer('triangle',65);wind=layer(null,550);rain=layer(null,6900);
    }
    if(ac.state==='suspended')ac.resume().catch(()=>{});
  }
  function sync(){
    if(!ac)return;
    if(document.hidden||state!=='play')ac.suspend().catch(()=>{});
    else ac.resume().catch(()=>{});
  }
  document.addEventListener('visibilitychange',sync);
  addEventListener('pagehide',()=>ac?.suspend().catch(()=>{}));
  addEventListener('pageshow',sync);
  function volume(){
    sync();
    if(ac)master.gain.setTargetAtTime(state==='play'&&!$('mute').checked?Number($('volume').value)/100:0,ac.currentTime,.025);
  }
  function tone(from,to,duration,gain,type='sine',attack=.014){
    if(!ac||state!=='play'||$('mute').checked)return;
    const t=ac.currentTime,node=bus(0),source=ac.createOscillator();
    source.type=type;
    source.frequency.setValueAtTime(from,t);
    source.frequency.exponentialRampToValueAtTime(to,t+duration);
    node.gain.linearRampToValueAtTime(gain,t+attack);
    node.gain.exponentialRampToValueAtTime(.0001,t+duration);
    source.connect(node);source.start();source.stop(t+duration);
    source.onended=()=>node.disconnect();
  }
  function tick(boost){
    if(!ac||$('mute').checked)return;
    const t=ac.currentTime,z=zoneAt(P[2]),v=Math.min(speed/110,1);
    engine.src.frequency.setTargetAtTime(43+107*v+throttle*18,t,.1);
    engine.level.setTargetAtTime(.046+.044*v,t,.12);
    wind.level.setTargetAtTime(v*.29,t,.25);
    rain.level.setTargetAtTime(z>=3?.102:0,t,.5);
    if(boost!==boosting){
      boosting=boost;
      if(boost)tone(125,730,.65,.094,'triangle',.12);
      else tone(410,68,.48,.072);
    }
    if(zone!==z){zone=z;next=t;beat=0}
    if(t<next)return;
    const [root,interval,notes]=themes[z],step=beat++%8;
    const note=root*2**(notes[(step+(Math.random()<.23?2:0))%8]/12);
    if(step%4===0)tone(root/2,root/2,interval*5,.072,'sine',.19);
    if(step%2===0||Math.random()>.35)tone(note,note,interval*3,.057,z===1?'triangle':'sine',.09);
    next=t+interval;
  }
  return {unlock,volume,tick,
    shot:()=>tone(1050,135,.16,.085,'triangle'),
    impact:()=>tone(175+Math.random()*55,31,.39,.19,'triangle'),
    thunder(){
      if(!ac||ac.currentTime-lastThunder<3)return;
      lastThunder=ac.currentTime;
      tone(103,32,2.6,.23,'triangle',.12);
      tone(79,38,3.1,.15,'sine',.37);
    }
  };
}
