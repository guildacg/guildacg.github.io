const en=new URLSearchParams(location.search).get('lang')==='en',t=(p,e)=>en?e:p,lang=t('pt','en'),sim='../../projetos/Skybreak_Quest_VR.html?lang='+lang,home='../../index.html?lang='+lang+'#projetos'
document.documentElement.lang=t('pt-BR','en')
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const names=t(['Anéis de voo','Interceptação','Cânion glacial','Pouso suspenso','Tempestade'],['Flight rings','Interception','Glacial canyon','Sky landing','Storm'])
const regions=t(['Cidade Aurora','Deserto Rubro','Cordilheira Glacial','Arquipélago Vulcânico','Fronteira Noturna'],['Aurora City','Red Desert','Glacial Range','Volcanic Archipelago','Night Frontier'])
const objectives=t(['Atravesse os quatro anéis amarelos em ordem sobre os prédios da cidade.','Use a mira e o radar para derrubar cinco drones entre os picos do deserto.','Siga os cinco anéis pelo cânion. A neblina encurta o campo de visão.','Reduza a velocidade e alinhe a nave com o H da plataforma. A menos de 160 m, use L para ativar a assistência.','Atravesse quatro anéis sob chuva e relâmpagos, com a linha do horizonte quase apagada.'],['Fly through four yellow rings in order above the city skyline.','Use the sight and radar to take down five drones among the desert peaks.','Follow the five rings through the canyon as fog narrows your field of view.','Slow down and line up with the H on the platform. Within 160 m, press L for landing assistance.','Cross four rings in rain and lightning with the horizon barely visible.'])
const media=[['../../projetos/skybreak/opening.webp',t('Abertura original','Original opening')],['../../assets/portfolio/sky2.webp',t('Vista traseira sobre a cidade','Chase view above the city')],...names.map((n,i)=>['m'+i+'.jpg',n+' · '+regions[i]]),['P158.png',t('Manche e controles por toque','Stick and touch controls')],['P159.png',t('Menu original','Original menu')]]
const img=i=>'<button class="photo" data-i="'+i+'" aria-label="'+t('Ampliar','Enlarge')+' · '+media[i][1]+'"><img src="'+media[i][0]+'" alt="'+media[i][1]+'"><span>⤢</span></button>'
const label=(i,x)=>'<small>'+i+' &nbsp; / &nbsp; '+x+'</small>'
const cta='<a class="cta" href="'+sim+'"><svg width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M12 1 22 22 12 17 2 22Z"/></svg>'+t('Abrir simulador','Open simulator')+' →</a>'
const nav=t(['Projeto','Campanha','Controles','Galeria'],['Project','Campaign','Controls','Gallery'])
const brand='<a class="brand" href="'+home+'"><img width="31" src="../../logo.svg" alt="">Guilda CG</a>'
document.body.innerHTML=`
<header>${brand}<nav>${nav.map((a,i)=>'<a href="#s'+i+'">'+a+'</a>').join('')}</nav><div class="langs"><a href="?lang=pt" class="${en?'':'on'}">PT</a><a href="?lang=en" class="${en?'on':''}">EN</a></div><a class="back" href="${home}">← ${t('Projetos','Projects')}</a><button id="burger" aria-label="Menu" aria-expanded="false">☰</button></header>
<main>
<div class="hero">
<div class="intro"><small><i></i> ${t('Projeto 04 / 08','Project 04 / 08')} &nbsp; + &nbsp; ${t('Simulação de voo','Flight simulation')}</small>
<h1>SKY<span>BREAK</span></h1>
<h2>${t('O horizonte como referência','The horizon as a reference')}</h2>
<p>${t('Da primeira curva sobre a Cidade Aurora ao último anel na tempestade. Cinco missões e um céu aberto para explorar em voo livre.','From the first turn above Aurora City to the last ring in the storm. Five missions and an open sky to explore in free flight.')}</p>
<div class="actions">${cta}<a href="#s1" class="more">${t('Ver missões','View missions')} ↓</a></div></div>
<div class="line"><a href="#s0">↓ &nbsp; ${t('Estudo de caso','Case study')}</a><div class="scale"><b>W</b><b>NW</b><b>N</b><b>NE</b><b>E</b></div><button data-i="0">${t('Ampliar abertura','View opening')} &nbsp; ⤢</button></div></div>
<section id="s0" class="split"><article>${label('01',t('Nave e cenário','Aircraft and scenery'))}
<h2>${t('Uma silhueta no horizonte','A silhouette on the horizon')}</h2>
<p>${t('Vista por trás, a nave tem asas escuras, pontas âmbar e dois propulsores azuis. Ao inclinar as asas, a linha dos prédios dá ao piloto uma referência para nivelar o voo.','Seen from behind, the craft has dark wings, amber tips and twin blue thrusters. As the wings bank, the skyline gives the pilot a reference for levelling out.')}</p>
<p>${t('O código combina blocos e cunhas para construir a fuselagem e as asas. No terreno, as faces triangulares ganham cores e contrastes diferentes conforme a região, a iluminação e a densidade da névoa.','The code assembles the fuselage and wings from boxes and wedges. Triangular terrain faces shift in colour and contrast with each region’s lighting and fog density.')}</p></article>${img(1)}</section>
<section id="s1">${label('02',t('Campanha','Campaign'))}<h2>${t('Cinco missões de voo','Five flight missions')}</h2>
<div class="missions"><div id="tabs">${names.map((n,i)=>'<button><em>0'+(i+1)+'</em>'+n+'<span>›</span></button>').join('')}</div><div id="scene" aria-live="polite"></div></div>
<div class="free"><strong>∞ &nbsp; ${t('Voo livre','Free flight')}</strong><p>${t('Explore os cinco ambientes no seu ritmo. Pratique loopings, turbo e pousos em “Missões e voo livre” no menu do simulador.','Explore all five environments at your own pace. Practise loops, boost and landings under “Missions and free flight” in the simulator menu.')}</p></div></section>
<section id="s2"><div class="split">${img(2)}<article>${label('03',t('Instrumentos','Instruments'))}<h2>${t('Leitura de voo','Reading the HUD')}</h2>
<p>${t('O HUD reúne velocidade, altitude, pontos, integridade e turbo. No canto inferior direito, o radar localiza três referências.','The HUD shows speed, altitude, score, hull and boost. The radar at the bottom right tracks three markers.')}</p>
<div class="key">${t('Destino','Target')}<span>${t('Drones','Drones')}</span><b>${t('Plataformas','Platforms')}</b></div>
<p>${t('O motor e o vento acompanham a velocidade. Disparos e impactos marcam a interceptação. Na tempestade, a chuva e os trovões se misturam à música ambiente.','Engine and wind follow your speed. Shots and impacts punctuate the interception. In the storm, rain and thunder blend with the ambient score.')}</p></article></div>
<div class="platforms">${[
['Desktop',t('W baixa o nariz e S eleva. A/D rolam a nave e Q/E giram. R/F ajustam a potência. Shift ativa o turbo. Clique esquerdo ou espaço dispara.','W pitches down and S pitches up. A/D roll and Q/E turn. R/F adjust power. Shift boosts. Left click or Space fires.')],
['Mobile',t('Empurre o manche para descer e puxe para subir. Deslize para os lados para girar. Os botões à direita controlam potência, freio, turbo e disparo.','Push the stick to pitch down and pull to pitch up. Slide sideways to turn. Buttons on the right control power, braking, boost and fire.')],
['VR / WebXR',t('Em VR / Meta Quest, escolha a missão e a câmera. Use os controles Touch sentado, em headset compatível. Homologação física pendente.','Under VR / Meta Quest, select a mission and camera. Use Touch controllers while seated with a compatible headset. Hardware validation pending.')]].map(([a,b],i)=>'<article><small>0'+(i+1)+' / '+a+'</small><p>'+b+'</p></article>').join('')}</div></section>
<section id="s3">${label('04',t('Galeria','Gallery'))}<h2>${t('Registros de voo','Flight log')}</h2><div class="grid">${media.map((m,i)=>'<figure>'+img(i)+'<figcaption>'+m[1]+'</figcaption></figure>').join('')}</div></section>
</main><footer><div><small>${t('Simulação e desenvolvimento','Simulation and development')}</small><h2>Guilda CG</h2></div>${cta}<a href="${home}">← Guilda CG</a></footer>
<dialog aria-label="${nav[3]}"><button id="close" aria-label="${t('Fechar','Close')}">×</button><img id="big"><div><button id="prev" aria-label="${t('Anterior','Previous')}">←</button><span id="cap"></span><button id="next" aria-label="${t('Próxima','Next')}">→</button></div></dialog>`
function mission(i){all('#tabs button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j));$('#scene').innerHTML=img(i+2)+'<article><small>0'+(i+1)+' / '+regions[i]+'</small><p>'+objectives[i]+'</p></article>';$('#scene article').dataset.title=names[i]}
all('#tabs button').forEach((el,i)=>el.onclick=()=>mission(i));mission(0)
let pos=0,d=$('dialog')
function show(i){pos=(i+media.length)%media.length;$('#big').src=media[pos][0];$('#big').alt=media[pos][1];$('#cap').textContent=(pos+1)+' / '+media.length+'   ·   '+media[pos][1];if(!d.open)d.showModal()}
document.onclick=e=>{const b=e.target.closest('[data-i]');if(b)show(+b.dataset.i);if(e.target===d)d.close();const menu=$('nav');menu.classList.toggle('open',e.target.id==='burger'&&!menu.classList.contains('open'));$('#burger').setAttribute('aria-expanded',menu.classList.contains('open'))}
$('#prev').onclick=()=>show(pos-1);$('#next').onclick=()=>show(pos+1);$('#close').onclick=()=>d.close()
document.onkeydown=e=>{if(d.open&&['ArrowLeft','ArrowRight'].includes(e.key))show(pos+(e.key==='ArrowLeft'?-1:1))}
all('.langs a').forEach(a=>a.onclick=()=>a.href=a.search+location.hash)
