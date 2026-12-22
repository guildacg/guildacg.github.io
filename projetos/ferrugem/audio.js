// Original Web Audio score. Each row is a bar of eighth notes, in semitones.
const themes = [
  [[0,4,7,12,9,7,4,2],[5,9,12,14,12,9,7,4],[2,5,9,12,11,9,5,2],[7,11,14,16,14,11,7,2]],
  [[0,7,12,7,0,7,15,14],[-4,3,8,3,-4,3,10,8],[-2,5,10,5,-2,5,12,14],[-5,2,7,2,6,7,11,14]]
];

export function soundtrack(stage, button, en) {
  let ctx, master, noise, timer, running = false, muted = false;
  let beat = 0, next = 0, step = 0;
  try { muted = localStorage.getItem('ferrugem-muted') === '1'; } catch {}

  function label() {
    button.textContent = muted ? (en ? 'Sound off' : 'Sem som') : (en ? 'Sound on' : 'Com som');
    button.setAttribute('aria-pressed', String(!muted));
  }
  function sound(at, wave, hz, end, duration, level) {
    const gain = ctx.createGain();
    const src = wave === 'noise' ? ctx.createBufferSource() : ctx.createOscillator();
    if (wave === 'noise') {
      src.buffer = noise;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = hz;
      src.connect(filter).connect(gain);
    } else {
      src.type = wave;
      src.frequency.setValueAtTime(hz, at);
      src.frequency.exponentialRampToValueAtTime(end, at + duration);
      src.connect(gain);
    }
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level, at + .008);
    gain.gain.exponentialRampToValueAtTime(.0001, at + duration);
    gain.connect(master);
    src.start(at);
    src.stop(at + duration + .01);
  }
  function schedule() {
    if (!running || muted || document.hidden || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (next < now) next = now + .01;
    const interval = 30 / (stage === 1 ? 112 : 132);
    while (next < now + .16) {
      const i = beat % 8, bar = Math.floor(beat / 8) % 4;
      const notes = themes[stage-1][bar];
      const pitch = n => (stage === 1 ? 293.66 : 220) * 2 ** (n/12);
      const at = next + (stage === 1 && i%2 ? .028 : 0);
      if (i !== 6 || beat % 64 >= 32) {
        const hz = pitch(notes[i] + (beat%64 >= 32 && i===3 ? 12 : 0));
        sound(at,'triangle',hz,hz,interval*1.32,.105);
        if (stage===1) sound(at,'sine',hz*2.01,hz*2,.09,.026);
      }
      if (i%2===0) {
        const bass = pitch(notes[0]+(i===4 ? 7 : 0))/4;
        sound(at,'sine',bass,bass,interval*1.9,.16);
        sound(at,'sine',124,50,.13,.09);
      } else {
        sound(at,'noise',3100,0,.064,.047);
      }
      // Mechanical clank and pneumatic hiss.
      if (i===2 || i===6) {
        sound(at,'sine',815,783,.11,.033);
        sound(at,'noise',1300,0,.14,.085);
      }
      if (i===7 && bar%2) sound(at,'noise',2200,0,.34,.065);
      beat++;
      next += interval;
    }
  }
  function sync() {
    clearInterval(timer);
    const active = running && !muted && !document.hidden;
    if (active && !ctx) {
      if (!window.AudioContext) { button.disabled=true; return; }
      try { ctx = new AudioContext(); } catch { button.disabled=true; return; }
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      noise = ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
      const samples = noise.getChannelData(0);
      for (let i=0;i<samples.length;i++) samples[i] = Math.random()*2-1;
    }
    if (!ctx) return;
    master.gain.setTargetAtTime(active ? .34 : 0,ctx.currentTime,.012);
    if (active) {
      ctx.resume().catch(()=>{ muted=true; label(); sync(); });
      next = ctx.currentTime + .02;
      timer = setInterval(schedule,65);
    }
  }
  function effect(kind) {
    if (!ctx || muted || !running || document.hidden) return;
    const at = ctx.currentTime;
    if (kind==='jump' || kind==='hit') {
      const up = kind==='jump';
      const f = (up ? 510 : 740) + Math.random()*35;
      sound(at,'noise',up?1800:630,0,.17,up ? .12 : .31);
      sound(at,'sine',up?180:145,up?380:43,.21,.22);
      // Short, pitched two-part chirp, with a quieter overtone.
      sound(at+.025,'triangle',f,up?860:370,.13,.16);
      sound(at+.035,'sine',f*2,up?1720:740,.095,.035);
      sound(at+.11,'sine',up?820:450,up?680:310,.09,.08);
    } else if (kind==='land') {
      sound(at,'sine',142,58,.13,.21);
      sound(at,'noise',800,0,.1,.16);
    } else if (kind==='crawl') {
      sound(at,'noise',1100+Math.random()*300,0,.21,.13);
    } else {
      const run = kind==='run';
      const f = (run?190:154) + (step++%2)*18 + Math.random()*10;
      sound(at,'triangle',f,80,.087,run ? .14 : .1);
      sound(at,'noise',run?1600:1200,0,.074,.11);
    }
  }
  button.onclick = () => {
    muted = !muted;
    try { localStorage.setItem('ferrugem-muted', muted?'1':'0'); } catch {}
    label(); sync(); button.blur();
  };
  label();
  document.addEventListener('visibilitychange',sync);
  addEventListener('pagehide',()=>{ clearInterval(timer); ctx?.suspend(); });
  addEventListener('pageshow',e=>{ if(e.persisted) sync(); });
  return {
    start(){ running=true; beat=0; sync(); },
    stop(){ running=false; sync(); },
    effect
  };
}
