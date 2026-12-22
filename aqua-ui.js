// Canvas labels shared by both editions. Keep game identifiers and rule data intact.
const aquaQuery = new URLSearchParams(location.search);
const aquaEN = aquaQuery.get('lang') === 'en';
const sayAqua = (pt,en) => aquaEN ? en : pt;
document.documentElement.lang = sayAqua('pt-BR','en');
const aquaLabels = {
 'Jato simples':'Single jet','Onda de pressão':'Pressure wave','Fluxo contínuo':'Continuous stream','Rajada de três':'Triple burst','Leque de cinco':'Five-way spray','Mira de precisão':'Precision sight',
 'Fixo':'Fixed','Retrátil':'Pop-up','Móvel':'Moving','Blindado':'Armored','Recarga':'Refill','Tempo':'Time',
 'RECORDE':'BEST','Ativar som':'Enable sound','Silenciar':'Mute','Tela cheia':'Fullscreen','Realidade virtual':'Virtual reality',
 'JOGAR':'PLAY','Jogar partida':'Play game','Treino livre':'Free practice','TREINO LIVRE':'FREE PRACTICE','Como jogar':'How to play',
 'O modo imersivo requer WebXR.':'Immersive mode requires WebXR.','Abra por HTTPS em um navegador':'Use HTTPS and a browser','compatível com o headset.':'compatible with your headset.',
 'Entrar em VR':'Enter VR','VR indisponível neste navegador':'VR unavailable in this browser','Voltar':'Back','O TEMPO ACABOU':'TIME IS UP','ACABOU A ÁGUA':'OUT OF WATER',
 'Pausa':'Pause','Pausar':'Pause','Nível':'Level','Precisão':'Accuracy','Combo máx.':'Top combo','Pontos':'Points','Água total':'Total water',
 'Jogar de novo':'Play again','Continuar':'Resume','Novo recorde!':'New record!','Reiniciar':'Restart','Som desligado':'Sound off','Som ligado':'Sound on',
 'Alvos':'Targets','20 ou 30 pts':'20 or 30 pts','3 impactos · 45 pts':'3 hits · 45 pts','Água':'Water','+3 cargas':'+3 shots','Relógio':'Clock','+8 segundos':'+8 seconds',
 'Controles':'Controls','Fechar instruções':'Close instructions','Arrastar':'Drag','Mirar':'Aim','Gota':'Drop','Disparar':'Fire','Setas ou miniatura':'Arrows or icon','Trocar':'Switch','Mira':'Sight','Zoom compatível':'Zoom if available','Abrir menu':'Open menu',
 'Mouse  /  clique':'Mouse  /  click','Mirar  /  disparar':'Aim  /  fire','Mover':'Move','E  /  roda  /  1 a 6':'E  /  wheel  /  1–6','Botão direito  /  Q':'Right click  /  Q',
 'Passe de nível para ganhar tempo e lançadores.':'Level up to gain time and new blasters.',
 'Suba de nível para ganhar tempo e lançadores.':'Level up to gain time and new blasters.',
 'A água vai primeiro para a reserva. Troque quando secar.':'Reserve tanks refill first. Switch when empty.',
 'A água vai primeiro para a reserva. Troque ao secar.':'Reserve tanks refill first. Switch when empty.',
 'A rodada acaba sem tempo ou sem água em todos os tanques.':'The round ends when time or all water runs out.',
 'Sem tempo ou sem água em todos os tanques, a rodada acaba.':'The round ends when time or all water runs out.',
 'Entendi':'Got it','TREINO':'PRACTICE','Reservas infinitas':'Unlimited water','Toque para trocar':'Tap to switch','E   Trocar de lançador':'E   Switch blaster',
 'É preciso ativar o WebGL para usar VR':'Enable WebGL for VR','Não foi possível iniciar. Verifique o dispositivo.':'Could not start. Check your device.',
 'Tela cheia indisponível':'Fullscreen unavailable','Sem outro tanque disponível':'No other tank available','Mira disponível em Style Plus, Torrent e Aurora':'Zoom on Style Plus, Torrent and Aurora',
 'Ajustes de toque':'Touch settings','Como mirar':'Aiming','Toque':'Tap','Arraste':'Drag','Toque em pé, arraste deitado.':'Tap in portrait, drag in landscape.',
 'Toque no alvo para disparar.':'Tap the target to shoot.','Arraste a mira e aperte a gota.':'Drag to aim and press the drop.',
 'Mão do disparo':'Firing hand','Esquerda':'Left','Direita':'Right','Sensibilidade ao arrastar':'Drag sensitivity','Diminuir sensibilidade':'Lower sensitivity','Aumentar sensibilidade':'Raise sensitivity',
 'Sem som':'Muted','Som':'Sound','Vibra':'Haptics','Vibrar':'Vibrate','Pronto':'Done','Fechar':'Close','As opções ficam salvas neste navegador.':'Options are saved in this browser.',
 '3 jatos · 45 pts':'3 hits · 45 pts','Dois jeitos de jogar':'Two ways to play','Toque direto no alvo para atirar.':'Tap a target to shoot.',
 'Ou arraste a mira e aperte a gota.':'Or drag and press the drop.','Toque nas setas para trocar de tanque.':'Tap the arrows to switch tanks.',
 'A mira aproxima em três lançadores.':'Three blasters support zoom.','Bata a meta para ganhar tempo.':'Reach the goal for more time.',
 'Ajuste a mira e a mão de disparo na engrenagem.':'Use settings to change aim and firing hand.',
 'O modo imersivo requer WebXR e HTTPS.':'VR requires WebXR and HTTPS.','Sem headset compatível.':'No compatible headset.',
 'Ajuda':'Help','Trocar de lançador':'Switch blaster','Alternar zoom':'Toggle zoom','Ajustar modo de mira':'Change aiming mode',
 'Arraste para mirar  •  Gota para atirar':'Drag to aim  •  Tap drop to shoot','Toque no alvo para atirar':'Tap a target to shoot','Tanque vazio! Toque nas setas':'Empty! Tap the arrows',
 'Mira em Style Plus, Torrent e Aurora':'Zoom on Style Plus, Torrent and Aurora','Disparar água':'Shoot water','Troque de lançador':'Switch blaster'
};
function aquaText(value){
 if(!aquaEN||typeof value!=='string')return value;
 if(Object.hasOwn(aquaLabels,value))return aquaLabels[value];
 if(!/[A-Za-zÀ-ÿ]/.test(value))return value;
 const parts=value.split('  ·  ');
 if(parts.length>1)return parts.map(aquaText).join('  ·  ');
 return value.replace('NÍVEL ','LEVEL ').replace('S RESTANTES','S LEFT').replace('NV. ','LV. ')
 .replace('Recorde   ','Best   ').replace('Recarga em ','Refill in ').replace('Disponível no nível ','Available at level ')
 .replace(', nível ',', level ').replace(' no nível ',' at level ').replace('Nível ','Level ').replace(' em ',' in ').replace(' acertos',' hits')
 .replace(' sem água',' empty').replace(' de água',' water').replace(' água',' water').replace(' cargas',' shots')
 .replace('Pausar','Pause').replace('Trocar','Switch').replace('Escolher','Select').replace('Mira','Zoom');
}

function aquaMenu(app,mobile,enterXR){
 const $=id=>document.getElementById(id), t=sayAqua, lang=t('pt','en');
 const bar=$('guildacg-nav-group'),home=$('guildacg-return-link'),ambient=$('guilda-ambient');
 const sheet=document.createElement('dialog');
 sheet.dataset.guildaUi='';
 sheet.id='aqua-options';
 sheet.setAttribute('aria-labelledby','mode-title');
 sheet.innerHTML=`
 <h2 id="mode-title"></h2>
 <section id="ar-guide">
  <p>${t('Aponte para a barraca e toque para disparar. Troque de tanque no painel ou com o grip.','Aim at the booth and tap to fire. Switch tanks on the panel or with grip.')}</p>
  <p>${t('Com painel disponível, use − e + para ajustar a escala, Centralizar para reposicionar e Capturar 3D para salvar sem a câmera. Use Sair ou a saída do sistema.','When available, use − and + to resize, Recenter to reposition and Capture 3D to save without camera imagery. Use Exit or the system exit.')}</p>
  <button id="aqua-ar">${t('Entrar em AR','Enter AR')}</button>
  <p id="ar-status" role="status"></p>
 </section>
 <section id="audio-guide">
  <label>${t('Volume geral','Master volume')} <output id="percent"></output><input type="range" min="0" max="100" id="volume"></label>
  <button id="effects"></button>
 </section>
 <button id="close-mode">${t('Voltar','Back')}</button>`;
 document.body.append(sheet);
 const css=document.createElement('style');
 css.textContent=`
 body #guildacg-nav-group.guildacg-float{top:auto;bottom:max(8px,env(safe-area-inset-bottom));width:max-content;gap:6px;padding:5px;border-radius:22px;background:#071a41dc;max-width:99vw}
 body:not([data-aqua="menu"]) #guildacg-nav-group{display:none}
 body #guildacg-nav-group :is(a,button),#aqua-options :is(button,a){position:static;transform:none;display:inline-flex;align-items:center;justify-content:center;pointer-events:auto;text-decoration:none;background:#10376b;border:1px solid #8fccef88;color:#fff;border-radius:15px;min-height:37px;font:700 13px system-ui;padding:8px 15px;white-space:nowrap}
 body #guildacg-nav-group :is(a,button):hover,#aqua-options button:hover{background:#215590}
 body #guildacg-nav-group #guildacg-return-link{background:#173b2e}
 #aqua-options{color:white;background:linear-gradient(#153974,#071c42);border:2px solid #81def4;border-radius:22px;width:min(94vw,410px);padding:20px;text-align:center;max-height:90dvh;overflow-y:auto;font:600 15px/1.48 system-ui}
 #aqua-options,#aqua-options *{touch-action:pan-y}
 #aqua-options::backdrop{background:#020c2bcc}
 #aqua-options h2{margin:0;color:#63f7fc}
 #aqua-options :is(button,a){margin:4px}
 #aqua-options #aqua-ar{background:#ffd04e;color:#091942}
 #aqua-options input{width:100%;display:block;accent-color:#ffcf49;margin:14px auto;touch-action:none}
 #audio-guide{padding:14px 0}
 #aqua-options #close-mode{width:90%}
 @media(max-width:500px),(max-height:520px){
 body #guildacg-nav-group.guildacg-float{gap:3px;padding:3px;bottom:max(4px,env(safe-area-inset-bottom))}
 body #guildacg-nav-group.guildacg-float :is(a,button){padding:6px 9px;font-size:12px;min-height:34px}
 }
 @media(max-height:370px){body #guildacg-nav-group.guildacg-float :is(a,button){min-height:30px;padding:4px 9px}}
 `;
 document.head.append(css);
 home.href='../index.html?lang='+lang;home.textContent='← Guilda CG';home.ariaLabel=t('Início da Guilda CG','Guilda CG home');
 const other=document.createElement('a');
 other.href=(mobile?'Aqua_Rush_Astra_6_3.html':'Aqua_Rush_Mobile.html')+'?lang='+lang;
 other.textContent=mobile?'Desktop':t('Celular','Mobile');
 bar.prepend(other);
 function action(label,fn){
   const b=document.createElement('button');
   b.textContent=label;b.onclick=fn;bar.insertBefore(b,home);return b;
 }
 const arStatus=$('ar-status');
 function show(ar){
   $('mode-title').textContent=ar?t('Realidade aumentada','Augmented reality'):t('Áudio','Audio');
   $('ar-guide').hidden=!ar;$('audio-guide').hidden=ar;
   $('effects').textContent=app.muted?t('Ativar efeitos','Enable effects'):t('Silenciar efeitos','Mute effects');
   if(!sheet.open)sheet.showModal();
 }
 action('AR',()=>show(true));
 action('VR',()=>app.vrMenu());
 const audio=action('♪',()=>show(false));audio.ariaLabel=t('Configurar áudio','Audio settings');
 $('audio-guide').append(ambient,$('guildacg-performance-link'));
 ambient.style.cssText='';
 $('effects').onclick=()=>{app.silence();show(false)};
 $('close-mode').onclick=()=>sheet.close();
 const volume=$('volume');
 volume.value='100';
 try{volume.value=localStorage.getItem('aqua-volume')??'100'}catch{}
 $('percent').textContent=volume.value+'%';
 volume.oninput=()=>{
   app.volume=Number(volume.value)/100;
   $('percent').textContent=volume.value+'%';
   ambient.dispatchEvent(new CustomEvent('aqua-volume',{detail:app.volume}));
   try{localStorage.setItem('aqua-volume',volume.value)}catch{}
 };
 volume.oninput();
 $('aqua-ar').onclick=async()=>{
  if(!navigator.xr||!isSecureContext||!window.XRWebGLLayer||!app.renderer){
    arStatus.textContent=t('AR requer WebGL, conexão segura e dispositivo compatível.','AR requires WebGL, a secure context and a compatible device.');return;
  }
  if(app.waitXR||app.session)return;
  sheet.close();await enterXR(true);
  if(!app.session&&app.state==='menu'){
    arStatus.textContent=t('AR indisponível ou cancelada. O jogo normal continua disponível.','AR unavailable or canceled. Standard play is still available.');
    show(true);
  }
 };
 document.body.dataset.aqua=app.state;
 if(aquaQuery.get('mode')==='ar')show(true);
 if(aquaQuery.get('mode')==='vr')app.vrMenu();
}

// The canvas uses logical coordinates, including on rotated phones.
function aquaBindings(c,x,y,scale,wide=false){
 const t=sayAqua,classic=aquaQuery.get('controls')==='classic'
 const controls=[
  [t('Gatilho','Trigger'),t('Disparar','Fire')],['Grip',t('Trocar','Switch')],
  classic?[t('Clássico','Classic'),t('Sem avanço','Stationary')]:[t('Analógico','Stick'),t('Mover','Move')],
  ['B / Y',t('Sair','Exit')]
 ]
 c.save();c.translate(x,y);c.scale(scale,scale)
 c.textAlign='center';c.textBaseline='middle';c.font='700 15px Pop, sans-serif'
 controls.forEach(([key,label],i)=>{
   const dx=(i%2?1:-1)*(wide?111:84),dy=(i<2?-1:1)*19
   c.fillStyle='#13467a';c.beginPath();c.roundRect(dx-81,dy-16,162,32,11);c.fill()
   c.fillStyle='#68f9ff';c.fillText(key,dx-37,dy,78)
   c.fillStyle='#fff';c.fillText(label,dx+41,dy,69)
 })
 c.restore()
}
