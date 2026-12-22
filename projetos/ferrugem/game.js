import { soundtrack } from './audio.js';

export const en = new URLSearchParams(location.search).get('lang') === 'en';
export const t = (pt,english) => en ? english : pt;
export const credit = t('Conceito original e escultura digital','Original concept and digital sculpture') +
  ' • Professor Cleiton Cardoso · ' + t('Desenvolvimento técnico','Technical development') + ' • Victor de Freitas Botelho';
const names = {
  idle:t('Repouso','Idle'),walk:t('Caminhada','Walk'),run:t('Corrida','Run'),
  crawl:t('Rastejando','Crawl'),jump:t('Salto','Jump'),fall:t('Queda','Fall'),up:t('Levantando','Getting up')
};
export function homeLink(){
  const link=document.getElementById('guildacg-return-link');
  link.href=new URL('index.html?lang='+t('pt','en'),Guilda.root);
  link.setAttribute('aria-label',t('Página inicial da Guilda CG','Guilda CG homepage'));
}
const $ = id => document.getElementById(id);

export function factory(stage,root,actions) {
  const first = stage===1;
  const address = path => new URL('projetos/'+path+'?lang='+t('pt','en'),Guilda.root).href;
  document.documentElement.lang=t('pt-BR','en');
  homeLink();
  const bar = $('guildacg-nav-group');
  const menu=document.createElement('a'), sound=document.createElement('button');
  menu.href=address('Ferrugem_Intro.html');
  menu.textContent='← Ferrugem';
  menu.setAttribute('aria-label',t('Menu da Ferrugem','Ferrugem menu'));
  sound.id='fg-sound';
  bar.prepend(menu,sound);
  const audio=soundtrack(stage,sound,en);
  const panel=$('overlay').firstElementChild;
  panel.classList.add('menu');
  const credits=panel.querySelector('.credits') || document.createElement('div');
  credits.className='credits';
  credits.textContent=credit;
  panel.append(credits);
  const back=menu.cloneNode();
  back.textContent=t('Menu da Ferrugem','Ferrugem menu');
  back.className='fg-back';
  const next=document.createElement('a');
  next.href=address('Ferrugem_Fase_02_Linha_de_Montagem.html');
  next.textContent=t('Jogar Fase 02 →','Play Stage 02 →');
  next.className='fg-next';
  next.hidden=true;
  $('start').before(next);
  $('start').after(back);
  if(en){
    document.title='Ferrugem | '+(first?'Chaos Factory':'Assembly Line');
    document.querySelector('#hud small').textContent='FERRUGEM / STAGE 0'+stage;
    $('msg').textContent=(first?'WASD':'A / D')+' · Shift run · Space jump · Ctrl crawl · R restart';
    panel.querySelector('h2').textContent=first?'Chaos Factory':'Assembly Line';
    panel.firstElementChild.textContent='STAGE 0'+stage+' / '+(first?'3D':'2.5D');
    $('load').textContent='Loading character and animations…';
    $('start').textContent='LOADING…';
    if(!first){
      panel.querySelector('p').textContent='Move right, collect gears and reach the portal. Move to get up faster after a hit.';
      $('hint').textContent='Internet access is required to load the engine.';
      document.querySelectorAll('.stat label').forEach((l,i)=>l.textContent=i?'TIME':'GEARS');
    }
  }
  let vx=0,vz=0,remaining=0,fallTime=0,upTime=0,phase='',current='';
  let blend=0;
  const weights=new Map();
  const moving=k=>k==='walk'||k==='run';
  function pose(k,freeze=false,instant=false,rate=1) {
    const action=actions[k];
    if(!action)return;
    if(current!==k || instant){
      const old=actions[current];
      const cycle=old && moving(k) && moving(current) ? old.time/old.getClip().duration : 0;
      if(instant){
        for(const a of weights.keys())a.stop();
        weights.clear();
      }
      action.reset().play();
      action.time=(k==='up' ? .15 : cycle)*action.getClip().duration;
      // Preserve the last mixed weights on interrupted transitions.
      weights.set(action,instant || !old ? 1 : weights.get(action) || 0);
      blend=instant || !old ? 0 : (k==='up' ? .105 : ['jump','fall'].includes(k) ? .085 : .15);
      current=k;
      $('state').textContent=names[k].toUpperCase();
    }
    action.paused=freeze;
    action.setEffectiveTimeScale(rate);
  }
  function update(dt,mixer){
    if(!mixer)return;
    const mix=blend>0?Math.min(1,dt/blend):1;
    blend=Math.max(0,blend-dt);
    for(const [a,w] of weights){
      const target=a===actions[current]?1:0;
      const v=w+(target-w)*mix;
      if(!target && v<.0001){a.stop();weights.delete(a);continue}
      a.setEffectiveWeight(v);
      weights.set(a,v);
    }
    const a=actions[current];
    const before=a?.time;
    mixer.update(dt);
    // Two ground contacts per walk/run cycle. Crawl uses alternating hands and knees.
    if(a && !a.paused && (moving(current) || current==='crawl')){
      const divisions=current==='crawl' ? 4 : 2;
      const contact=time=>Math.floor(time*divisions/a.getClip().duration);
      if(contact(before)!==contact(a.time))audio.effect(current);
    }
  }
  function recover(dt,command){
    if(remaining<=0)return false;
    const advance=command?1.65:1;
    const falling=remaining>upTime;
    const key=falling?'fall':'up';
    // Skip the extended ground hold and idle tail in the original clips.
    const rate=actions[key].getClip().duration*advance*.60/(falling?fallTime:upTime);
    pose(key,false,false,rate);
    remaining=Math.max(0,remaining-dt*advance);
    return true;
  }
  return {
    audio,pose,update,recover,
    get recovering(){return remaining>0},
    hit(respawn){
      vx=vz=0;
      fallTime=respawn && !first?0:.34;
      upTime=respawn && !first ? .49 : .51;
      remaining=fallTime+upTime;
      pose(fallTime?'fall':'up',false,false,fallTime ? actions.fall.getClip().duration*.60/fallTime : actions.up.getClip().duration*.60/upTime);
      audio.effect('hit');
    },
    start(){
      vx=vz=remaining=0;
      next.hidden=true;
      pose('idle',false,true);
      audio.start();
      $('start').blur();
    },
    finish(win){
      remaining=vx=vz=0;
      audio.stop();
      next.hidden=!(first && win);
      $('start').textContent=t('REJOGAR','REPLAY');
    },
    move(x,z,limit,dt){
      const [sx,sz]=Guilda.readAxis('move');
      if(!x && !z){x=sx;z=sz}
      const magnitude=Math.hypot(x,z);
      const factor=limit/Math.max(1,magnitude);
      const ease=1-Math.exp(-dt*(magnitude?15:25));
      vx+=(x*factor-vx)*ease;
      vz+=(z*factor-vz)*ease;
      if(Math.hypot(vx,vz)<.045)vx=vz=0;
      if(magnitude){
        const angle=Math.atan2(x,z)-root.rotation.y;
        root.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*(1-Math.exp(-dt*18));
      }
      return [vx*dt,vz*dt];
    },
    gait(distance,dt,crawl,ground){
      if(!ground){pose('jump');return}
      const speed=distance/Math.max(.001,dt);
      const key=crawl?'crawl':speed>5?'run':speed>.04?'walk':'idle';
      const pace=key==='crawl'?(first?2:3.5):key==='run'?8:4.5;
      pose(key,crawl && !distance,false,key==='idle'?1:Math.max(.12,Math.min(1.8,1.55*speed/pace)));

    }
  };
}
