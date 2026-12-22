const en=location.search.includes('lang=en'),t=(a,b)=>en?b:a,lang=t('pt','en'),home='../../index.html?lang='+lang+'#projetos',base='../../projetos/Aqua_Rush_'
const $=q=>document.querySelector(q)
document.documentElement.lang=t('pt-BR','en')
const desktop=base+'Astra_6_3.html?',mobile=base+'Mobile.html?',q='lang='+lang,main=desktop+q
const guns=['Splash','Style Plus','Pop','Torrent','Tri-Spray','Aurora']
const shots=t(['Jato simples','Onda de pressão','Fluxo contínuo','Rajada de três','Leque de cinco','Mira de precisão'],['Single jet','Pressure wave','Continuous flow','Triple burst','Five-way spray','Precision sight'])
const media=[
['P001.jpg','Referência em linha','Line reference'],['P002.webp','Prancha em linha','Line sheet'],
['../../assets/portfolio/aqua.webp','Arte de abertura','Opening artwork'],['P162.png','Partida no desktop','Desktop round'],['P163.png','Partida no celular','Mobile round'],['P164.png','Menu da versão 1.6','Version 1.6 menu'],
...guns.map((n,i)=>['g'+i+'.webp',n+' · '+shots[i],n+' · '+shots[i]])]
media.push(['lookdev.png','Estudo de cor','Colour study'],['splash-3d.png','Vista 3D da Splash','Splash 3D view'],['park.webp','Abertura original do parque','Original park opening'])
const nav=t(['Criação','Como jogar','Galeria','Créditos'],['Making of','How to play','Gallery','Credits'])
const points=[10,20,30,45,20,20],types=['fixed','pop','move','armor','water','time'],labels=t(['Fixo','Retrátil','Móvel','Blindado','Recarga','Tempo'],['Fixed','Pop-up','Moving','Armoured','Refill','Time'])
const modes=[
['Desktop',main,t('Mire com o mouse e clique para disparar. Troque de pistola com E, a roda ou as teclas de 1 a 6.','Aim with the mouse and click to shoot. Switch with E, the wheel or keys 1–6.')],
['Mobile',mobile+q,t('Toque no alvo ou arraste a mira e aperte a gota, conforme o ajuste de toque.','Tap the target or drag to aim and press the drop, depending on your touch settings.')],
[t('Realidade aumentada','Augmented reality'),mobile+'mode=ar&'+q,t('Posicione a barraca no ambiente. Ajuste a escala e capture a camada 3D. A câmera fica fora da captura.','Place the booth in your space. Adjust the scale and capture the 3D layer. Camera imagery is excluded.')],
[t('Realidade virtual','Virtual reality'),desktop+'mode=vr&'+q,t('Mire com o controle rastreado e dispare com o gatilho. O analógico permite deslocamento limitado.','Aim with the tracked controller and fire with the trigger. The thumbstick allows limited movement.')]]
const drop='<svg width="21" height="24" viewBox="0 0 24 28" aria-hidden="true"><path fill="currentColor" d="M12 1C10 6 2 13 2 18a10 10 0 0 0 20 0C22 12 15 6 12 1Z"/><path d="M6 18q0 5 6 6" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/></svg>'
const title=i=>media[i][en?2:1],fig=i=>'<figure><button class="photo" data-i="'+i+'"><img loading="lazy" src="'+media[i][0]+'" alt="'+title(i)+'"><span>⤢</span></button><figcaption>'+title(i)+'</figcaption></figure>'
const heading=(n,p,e)=>'<small>'+n+' &nbsp; / &nbsp; '+t(p,e)+'</small>'
const group=(...ids)=>'<div class="tiles">'+ids.map(fig).join('')+'</div>'
document.body.innerHTML=`
<header><a class="brand" href="${home}"><img width="30" src="../../logo.svg" alt="">Guilda CG</a><nav>${nav.map((x,i)=>'<a href="#s'+i+'">'+x+'</a>').join('')}</nav><div class="languages"><a class="${en?'':'active'}" href="?lang=pt">PT</a><a class="${en?'active':''}" href="?lang=en">EN</a></div><a class="back" href="${home}">← ${t('Projetos','Projects')}</a><button id="menu" aria-label="Menu" aria-expanded="false">☰</button></header>
<main><div class="hero">
<div class="rays"></div>
<div class="accents" aria-hidden="true"><img src="pop.png"><img src="fixed.png"><img src="g2.webp"><img src="g4.webp"></div>
<svg class="waves" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="foam" x2="0" y2="1"><stop stop-color="#89fbff"/><stop offset=".38" stop-color="#1cd8ff"/><stop offset="1" stop-color="#0873da"/></linearGradient><g id="splash"><path d="M-10 49 Q80 48 171 136 C120 71 188 88 232 165 C198 89 288 164 333 190 Q457 208 600 240 H-10Z" fill="url(#foam)" stroke="#beffff" stroke-width="5"/><g fill="url(#foam)" stroke="#d2ffff" stroke-width="2"><ellipse cx="135" cy="53" rx="13" ry="28" transform="rotate(-40 135 53)"/><circle cx="209" cy="78" r="7"/><ellipse cx="271" cy="110" rx="9" ry="20" transform="rotate(30 271 110)"/><circle cx="350" cy="152" r="11"/><circle cx="308" cy="132" r="5"/></g></g></defs><use href="#splash"/><use href="#splash" transform="translate(1440 0) scale(-1 1)"/><path d="M-8 150 Q110 118 260 190 T575 198 T915 201 T1250 172 Q1380 123 1450 156V255H-8Z" fill="#178ee1" stroke="#56eaff" stroke-width="6"/><path d="M-8 172 Q110 232 293 209 T634 224 T968 207 T1240 215 Q1340 218 1450 173V250H-8Z" fill="#114db0"/></svg>
<h1><img src="marca.png" alt="Aqua Rush"></h1>
<h2>${t('Uma guerrinha de água.','One water battle.')}<br><span>${t('Muitos mundos para explorar.','Many worlds to explore.')}</span></h2>
<div class="entry"><a class="play" href="${main}">▶ &nbsp; ${t('Abrir Aqua Rush','Open Aqua Rush')}</a><a class="choice" href="#modes">${t('Outras modalidades','Other modes')} ↓</a></div></div>
<div class="strip"><small>${drop} ${t('Projeto','Project')} 06 / 08</small><span>Arcade &nbsp; ★ &nbsp; Game Design &nbsp; ★ &nbsp; WebXR</span><a href="#s0">${t('Ver processo','Making of')} ↓</a></div>
<section id="s0"><div class="pair"><article>${heading('01','A primeira pistola','The first blaster')}<h2>${t('Do desenho ao primeiro jato','From sketch to first splash')}</h2>
<p>${t('O <strong>professor Cleiton Cardoso</strong> desenhou à mão o conceito da primeira pistola de água. A mira alta e o reservatório alongado ajudam a reconhecer a silhueta nas diferentes etapas.','<strong>Professor Cleiton Cardoso</strong> drew the original water blaster concept by hand. The raised sight and long tank make the silhouette easy to recognise at each stage.')}</p>
<p>${t('No estudo de cor, o corpo branco destaca os detalhes em azul e laranja. Na Splash que chega ao jogo, o azul ocupa quase toda a superfície.','In the colour study, a white body sets off blue and orange details. In the playable Splash, blue covers most of the surface.')}</p></article>
<div class="prop"><button data-i="6"><img src="g0.webp" alt="Splash"></button><strong>01 &nbsp; / &nbsp; Splash</strong></div></div>
<div class="evolution">${[
[1,t('Desenho em linha','Line drawing'),t('Referência em linha do acervo. A autoria do conceito é de Cleiton Cardoso. A origem desta cópia digital segue em revisão.','Line reference from the archive. Cleiton Cardoso created the concept. The origin of this digital copy is under review.')],
[12,t('Acabamento colorido','Colour development'),t('Estudo visual com GPT. A cor e os reflexos sugerem a transparência do reservatório.','Visual study with GPT. Colour and highlights suggest the transparency of the tank.')],
[13,t('Modelo 3D','3D model'),t('Geração com Tripo. Esta vista foi renderizada para o estudo a partir da malha e da textura usadas no jogo.','Generated with Tripo. This view was rendered for the case study from the mesh and texture used in the game.')],
[3,t('No jogo','In play'),t('Na barraca de alvos, a Splash aparece em primeira pessoa. Cada disparo usa uma carga.','At the target booth, Splash appears in first person. Each shot uses one charge.')]
].map(([i,h,p],j)=>'<article><small>0'+(j+1)+' / '+h+'</small>'+fig(i)+'<p>'+p+'</p></article>').join('')}</div>
<div class="twins"><button data-i="0">${t('Outra referência em linha','Additional line reference')} ⤢</button></div></section>
<section class="park"><article>${heading('★','Experiência original','Original experience')}<h2>${t('Ritmo de parque','Arcade rhythm')}</h2><p>${t('À luz da roda-gigante, os alvos da barraca sobem e descem. A Guilda CG explorou comandos em linguagem natural para desenvolver a interface, os desafios e as recompensas desta experiência.','Under the Ferris wheel lights, targets rise and fall at the booth. Guilda CG explored natural language prompts to develop the interface, challenges and rewards for this experience.')}</p><a class="play" href="${main}">▶ &nbsp; ${t('Abrir o jogo','Open game')}</a></article><button data-i="14"><picture><source media="(max-width:640px)" srcset="phone.webp"><source media="(max-width:1040px)" srcset="tablet-art.webp"><img src="park.webp" alt="${title(14)}"></picture></button></section>
<section class="blue" id="s1">${heading('02','Como jogar','How to play')}<h2>${t('De olho nos alvos','Keep your eye on the targets')}</h2>
<p>${t('Você começa com 60 segundos e 14 cargas. A primeira recarga por pontos chega aos 100. Alcance 160 pontos para subir de nível e liberar a próxima pistola.','Start with 60 seconds and 14 shots. Your first score-based refill comes at 100 points. Reach 160 to level up and unlock the next blaster.')}</p>
<div class="targets">${types.map((k,i)=>'<div><img src="'+k+'.png" alt=""><b>'+labels[i]+'</b><strong>'+points[i]+' pts</strong></div>').join('')}</div>
<p>${t('Valores base. O retrátil da fileira superior vale 30 pontos. O blindado exige três impactos. Os bônus recuperam até três cargas ou oito segundos.','Base scores. A top-row pop-up is worth 30 points. Armoured targets take three hits. Bonuses restore up to three shots or eight seconds.')}</p>
<div class="combo"><b>★ &nbsp; Combo</b><span>${t('Acerte em intervalos de até 3,2 s. Quatro acertos dão ×1,25 e oito dão ×1,5.','Hit targets within 3.2 seconds of each other. Four hits earn ×1.25 and eight earn ×1.5.')}</span></div>
</section>
<section id="s2">${heading('03','Galeria','Gallery')}<h2>${t('Seis maneiras de acertar','Six ways to hit the mark')}</h2><p>${t('No treino livre, experimente todas as pistolas com água ilimitada. Selecione uma para ver os detalhes.','Try all six blasters with unlimited water in free practice. Select one for a closer look.')}</p>
<div class="guns">${guns.map((x,i)=>fig(i+6)).join('')}</div>
<h3>${t('Da abertura à partida','From menu to match')}</h3><div class="screens">${fig(2)}${fig(3)}${fig(4)}${fig(5)}</div></section>
<section class="blue" id="modes">${heading('04','Modalidades','Game modes')}<h2>${t('Escolha como jogar','Choose how to play')}</h2>
<div class="modes">${modes.map(([name,url,desc],i)=>'<a href="'+url+'"><small>'+['PC','TOUCH','AR','VR'][i]+' &nbsp; →</small><h3>'+name+'</h3><p>'+desc+'</p></a>').join('')}</div>
<p>${t('AR e VR são experimentais e exigem dispositivos compatíveis. A sessão imersiva começa pelo menu do jogo.','Experimental AR and VR require compatible devices. Start the immersive session from the game menu.')}</p></section>
<section id="s3">${heading('05','Créditos','Credits')}<div class="credits"><div>${t('Conceito e desenho da primeira pistola','First blaster concept and drawing')}<h3>Professor Cleiton Cardoso</h3></div><div>${t('Geração do modelo 3D','3D model generation')}<h3>Tripo</h3></div><div>${t('Jogo e experiência interativa','Game and interactive experience')}<h3>Guilda CG</h3></div></div></section></main>
<footer><a href="${home}">← Guilda CG</a><small>${t('v1.6 Beta','v1.6 Beta')}</small></footer>
<dialog><button id="close" aria-label="${t('Fechar','Close')}">×</button><div id="viewport"><img id="big" alt=""></div><div class="bar"><button id="prev">←</button><span id="caption"></span><button id="next">→</button></div></dialog>`
const d=$('dialog'),big=$('#big')
let pos=0
function show(i){pos=(i+media.length)%media.length;d.className='';big.className='';big.src=media[pos][0];big.alt=title(pos);$('#caption').textContent=(pos+1)+' / '+media.length+' · '+title(pos);if(!d.open)d.showModal()}
$('#prev').onclick=()=>show(pos-1);$('#next').onclick=()=>show(pos+1);$('#close').onclick=()=>d.close()
big.onclick=()=>big.classList.toggle('zoom')
document.onclick=e=>{const target=e.target.closest('[data-i]');if(target)show(+target.dataset.i);const nav=$('nav');nav.classList.toggle('open',e.target.id==='menu'&&!nav.classList.contains('open'));$('#menu').setAttribute('aria-expanded',nav.classList.contains('open'))}
document.onkeydown=e=>{if(d.open&&!d.className&&['ArrowLeft','ArrowRight'].includes(e.key))show(pos+(e.key==='ArrowLeft'?-1:1))}
document.querySelectorAll('.languages a').forEach(a=>a.onclick=()=>a.href=a.search+location.hash)

;(()=>{const say=t;
let worlds=[
['Parque de diversões','Amusement park','Acerte os alvos do parque e acompanhe a pontuação entre recargas.','Hit park targets and track your score between refills.'],
['Navio pirata','Pirate ship','Compensar o balanço do convés para manter a mira estável.','Counter the roll of the deck to keep your aim steady.'],
['Parque aquático','Water park','Seguir alvos e boias na correnteza e encher recipientes com o jato.','Track targets and inflatables in the current and fill containers with your water jet.'],
['Praia tropical','Tropical beach','Acertar objetos entre as ondas antes de acabar o tempo.','Hit floating objects between waves before time runs out.']]
document.querySelector('.park').insertAdjacentHTML('afterend','<section id="mundos"><small>AQUA RUSH / '+say('ARTE CONCEITUAL','CONCEPT ART')+'</small><h2>'+say('Mundos de Aqua Rush','Worlds of Aqua Rush')+'</h2><div class="atlas">'+worlds.map(([pt,en,a,b],i)=>'<article><div class="vista" style="background-position:'+(i%2*100)+'% '+(i>1?100:0)+'%"></div><div class="note">'+(i?'<strong>'+say('Conceito futuro · indisponível','Future concept · unavailable')+'</strong>':'<a href="#modes">'+say('Disponível · ver modos →','Available · see modes →')+'</a>')+'<h3>'+say(pt,en)+'</h3><p>'+say(a,b)+'</p></div></article>').join('')+'</div><p class="artnote">'+say('Ilustrações conceituais criadas com IA para esta prévia. Apenas o parque de diversões está no jogo.','Concept illustrations made with AI for this preview. Only the amusement park is in the game.')+'</p></section>')
})()
