// I.R.I.S. • Reconhecimento optativo, uma sessão por ativação.
window.IrisVoice = (() => {
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/(\d),(?=\d)/g,'$1.').replace(/[!?;:]|[.,](?!\d)/g,' ').trim();
  function answer(s,en){
    if(/semente|seed|missao|mission/.test(s))return en?'I protect the last seed. I need to reach the greenhouse.':'Eu protejo a última semente. Preciso chegar à estufa.';
    if(/quem e voce|seu nome|who are you|your name/.test(s))return en?'I am I.R.I.S., a gardening robot powered by sunlight.':'Sou a I.R.I.S., uma robô jardineira movida pela luz do sol.';
    if(/painel|energia|energy|solar/.test(s))return en?'My leaf-shaped panels turn sunlight into energy.':'Meus painéis em forma de folha transformam luz do sol em energia.';
    if(/\b(ola|oi|hello|hi|hey)\b/.test(s))return en?'Hello! Ask me about my mission.':'Olá! Pergunte sobre a minha missão.';
    return '';
  }
  function attach({mic,en,report,command,focus=()=>{},replies}) {
    const tr=(pt,eng)=>en?eng:pt;
    const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
    const synth=window.speechSynthesis;
    let current=null, utterance=null, enabled=false;
    function ui(){
      mic.setAttribute('aria-pressed',String(enabled));
      mic.classList.toggle('listening',enabled);
      mic.textContent=!Rec?tr('Voz indisponível','Voice unavailable'):enabled?tr('● Parar voz','● Stop voice'):tr('Ativar voz','Enable voice');
    }
    function abort(){
      const rec=current;
      current=null;
      if(rec)try{rec.abort()}catch{}
    }
    function stop(){
      enabled=false;abort();ui();
      if(utterance){utterance=null;synth.cancel()}
    }
    function failed(){
      stop();report(tr('Microfone indisponível. Use o texto.','Microphone unavailable. Use text instead.'),false);focus();
    }
    function start(){
      if(!enabled||current||utterance||document.hidden)return;
      try{
        const rec=current=new Rec();
        rec.lang=tr('pt-BR','en-US');rec.continuous=true;rec.interimResults=false;
        rec.onresult=e=>{
          for(let i=e.resultIndex;i<e.results.length&&rec===current;i++){
            if(!e.results[i].isFinal)continue;
            const text=e.results[i][0].transcript;
            if(/pare de ouvir|parar de ouvir|desligar microfone|desative o microfone|stop listening|microphone off/.test(normalize(text))){
              stop();report(tr('Microfone desativado.','Microphone off.'),false);
            }else command(text);
            focus();
          }
        };
        rec.onerror=()=>{if(current===rec)failed()};
        rec.onend=()=>{
          if(current!==rec)return;
          current=null;enabled=false;ui();focus();
        };
        rec.start();
      }catch{failed()}
    }
    function speak(text){
      if(!replies?.checked||!synth||!window.SpeechSynthesisUtterance)return;
      abort();
      const u=utterance=new SpeechSynthesisUtterance(text);
      u.lang=tr('pt-BR','en-US');u.rate=1.05;
      u.onend=u.onerror=()=>{if(utterance===u){utterance=null;start()}};
      synth.cancel();synth.speak(u);
    }
    mic.disabled=!Rec;ui();
    mic.onclick=()=>{
      if(enabled){stop();report(tr('Microfone desativado.','Microphone off.'),false)}
      else{enabled=true;ui();report(tr('Estou ouvindo. Diga um comando.','Listening. Say a command.'),false);start()}
      focus();
    };
    if(replies){
      replies.disabled=!synth||!window.SpeechSynthesisUtterance;
      replies.onchange=()=>{if(!replies.checked&&utterance){utterance=null;synth.cancel();start()}};
    }
    window.addEventListener('pagehide',stop);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
    return {stop,speak};
  }
  return {normalize,answer,attach};
})();

// Experimento exclusivo da I.R.I.S. em WebXR com sobreposição HTML.
window.IrisVoice.ar = (viewer, host, en) => {
  const tr=(pt,eng)=>en?eng:pt;
  const panel=document.createElement('div');
  panel.style.cssText='padding:12px;border-radius:12px;background:#0c261feb;color:#ecffed;max-width:300px;pointer-events:auto';
  panel.innerHTML=`<strong>${tr('Voz em AR · experimental','AR voice · experimental')}</strong>
    <p role="status" style="font-size:13px;margin:6px 0">${tr('Pergunte sobre a semente. A voz pode usar um serviço online.','Ask about the seed. Voice may use an online service.')}</p>
    <form style="display:flex;gap:4px;margin:8px 0">
      <input style="font-size:16px;width:0;flex:1;border-radius:8px;padding:6px" aria-label="${tr('Pergunta','Question')}" placeholder="${tr('Sua missão?','Your mission?')}">
      <button type="submit">${tr('Enviar','Send')}</button>
    </form>
    <button type="button"></button>`;
  host.after(panel);
  const mic=panel.querySelector('[type=button]'),input=panel.querySelector('input');
  const report=text=>panel.querySelector('p').textContent=text;
  function command(text){
    report(IrisVoice.answer(IrisVoice.normalize(text),en)||tr('Pergunte sobre a missão ou a energia solar.','Ask about my mission or solar power.'));
  }
  const voice=IrisVoice.attach({mic,en,report,command});
  panel.querySelector('form').onsubmit=e=>{e.preventDefault();command(input.value);input.value=''};
  panel.addEventListener('beforexrselect',e=>e.preventDefault());
  for(const name of ['pointerdown','click','touchstart'])panel.addEventListener(name,e=>e.stopPropagation());
  viewer.addEventListener('ar-status',({detail})=>{
    if(detail.status==='session-started'){
      viewer.append(panel);
      Object.assign(panel.style,{position:'absolute',bottom:'12px',left:'10px',right:'10px',zIndex:'4'});
    }else if(['not-presenting','failed'].includes(detail.status)){
      voice.stop();panel.style.position='static';host.after(panel);
    }
  });
};
