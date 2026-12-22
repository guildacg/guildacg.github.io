const en=location.search.includes('lang=en'),t=(a,b)=>en?b:a,lang=t('pt','en'),home='../../index.html?lang='+lang+'#projetos',base='../../projetos/',official='https://developers.tripo3d.ai/pt/events/tripothon-s1'
const $=q=>document.querySelector(q)
document.documentElement.lang=t('pt-BR','en')
const media=[
['I07.png','Cartaz horizontal original','Original banner'],
['pg41.jpg','São Paulo sob a areia • Apresentação, p. 41','São Paulo under sand • Presentation, p. 41'],
['I01.png','Conceito da personagem • Mariana Macedo de Oliveira','Character concept • Mariana Macedo de Oliveira'],
['I12.jpg','Storyboard • Cenas 01–16','Storyboard • Scenes 01–16'],
['I13.jpg','Storyboard • Cenas 17–25','Storyboard • Scenes 17–25'],
['P092.jpg','ZBrush • Estudo de UVs','ZBrush • UV study'],
['P100.jpg','Bolsa e painéis solares • Materiais','Bag and solar panels • Materials'],
['P098.jpg','Maya • Rig em desenvolvimento','Maya • Rig in progress'],
['P067.png','Pré-visualização • A descoberta','Previsualisation • Discovery'],
['P070.png','Pré-visualização • A escolha','Previsualisation • The choice'],
['P071.png','Pré-visualização • O broto','Previsualisation • The sprout']]
const title=i=>media[i][en?2:1],fig=i=>'<figure><button class="photo" data-i="'+i+'"><img loading="lazy" src="'+media[i][0]+'" alt="'+title(i)+'"><span>⤢</span></button><figcaption>'+title(i)+'</figcaption></figure>'
const nav=t(['História','Processo','Experiência','Créditos'],['Story','Process','Experience','Credits'])
const leaf='<svg viewBox="0 0 48 40" width="42" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M24 39Q26 18 8 12M24 31Q25 17 40 7M21 22Q3 24 2 6Q21 5 21 22ZM27 19Q25 2 46 1Q46 19 27 19Z"/></svg>'
const heading=(n,p,e)=>'<small>'+n+' &nbsp; / &nbsp; '+t(p,e)+'</small>'
const group=(...ids)=>'<div class="tiles">'+ids.map(fig).join('')+'</div>'
document.body.innerHTML=`
<header><a class="brand" href="${home}"><img width="30" src="../../logo.svg" alt="">Guilda CG</a><nav>${nav.map((x,i)=>'<a href="#s'+i+'">'+x+'</a>').join('')}</nav><div class="languages"><a class="${en?'':'active'}" href="?lang=pt">PT</a><a class="${en?'active':''}" href="?lang=en">EN</a></div><a class="back" href="${home}">← ${t('Projetos','Projects')}</a><button id="menu" aria-label="Menu" aria-expanded="false">☰</button></header>
<main><div class="hero"><div class="art"></div><div class="copy">
<small>${leaf} GROWSEED &nbsp; / &nbsp; TRIPOTHON S1</small>
<h1>I.R.I.S.</h1><h2>${t('A última semente','The last seed')}</h2>
<p>${t('Em uma São Paulo coberta de areia, uma pequena robô jardineira encontra a última semente. A energia que resta só pode manter uma das duas vivas.','In a São Paulo buried beneath sand, a little gardening robot finds the last seed. There is only enough power to keep one of them alive.')}</p>
<div class="actions"><button class="primary" id="watch">▶ &nbsp; ${t('Assistir ao teaser','Watch teaser')}</button><a class="outline" href="#s2">${t('Interagir com I.R.I.S.','Meet I.R.I.S.')} &nbsp; ↓</a></div>
</div><div class="edge"><a href="#s0">↓ &nbsp; ${t('Projeto','Project')} 05 / 08</a><button data-i="0">${t('Ver cartaz original','View original banner')} &nbsp; ⤢</button></div></div>
<aside><span>✧</span><strong>${t('Escolha do Público','Audience Choice')}</strong><div>Tripothon S1 &nbsp; · &nbsp; São Paulo &nbsp; / &nbsp; Growseed</div><a target="_blank" rel="noopener noreferrer" href="${official}/results">${t('Resultados','Results')} ↗</a></aside>
<section id="s0"><div class="pair"><article>${heading('01','A história','The story')}<h2>A Gift for São Paulo: <em>Hope</em></h2>
<p>${t('Que presente dar a uma cidade onde já não crescem jardins? No desafio de criação de mundos do Tripothon S1, a equipe Growseed imaginou a Ponte Estaiada e o edifício Banespa cercados de dunas.','What could you give a city where gardens no longer grow? For the Tripothon S1 world-building challenge, Growseed imagined dunes surrounding the Ponte Estaiada and the Banespa building.')}</p>
<p>${t('Entre as ruínas, I.R.I.S. prepara uma estufa. Ao cair da noite, ela conecta o próprio núcleo de energia à cápsula e se apaga. Quando o sol volta, duas folhas rompem a terra.','In the ruins, I.R.I.S. prepares a greenhouse. As night falls, she connects her own power core to the capsule and shuts down. When the sun returns, two leaves break through the soil.')}</p></article>${fig(1)}</div></section>
<section class="paper" id="s1">${heading('02','Desenvolvimento visual','Visual development')}<h2>${t('Uma jardineira de metal','A gardener made of metal')}</h2>
<p>${t('No conceito de <strong>Mariana Macedo de Oliveira</strong>, os painéis solares têm forma de folhas. As mãos articuladas seguram plantas delicadas e os olhos circulares mudam de expressão sem uma palavra.','In <strong>Mariana Macedo de Oliveira’s</strong> character concept, the solar panels take the shape of leaves. Articulated hands hold delicate plants and circular eyes convey emotion without a word.')}</p>
${fig(2)}<h3>Storyboard</h3><p>${t('As duas pranchas acompanham 25 cenas. Na cena 17, a abertura do peito revela o núcleo. Na cena 23, as folhas do broto lembram os olhos de I.R.I.S.','The two sheets cover 25 scenes. In scene 17, the chest opens to reveal the power core. In scene 23, the first leaves echo the shape of the robot’s eyes.')}</p>${group(3,4)}</section>
<section>${heading('03','Produção 3D','3D production')}<h2>${t('Da malha ao movimento','From mesh to motion')}</h2>
<div class="steps">${[
[t('Modelo e superfícies','Model and surfaces'),t('A equipe usou referências criadas com GPT a partir do conceito para gerar o modelo no Tripo 3D. No ZBrush, trabalhou a retopologia, as UVs e a transferência de texturas por baking.','The team used GPT references based on the concept to generate the Tripo 3D model. ZBrush handled retopology, UV mapping and texture baking.')],
[t('Materiais e expressão','Materials and expression'),t('O verde e o dourado das placas metálicas reaparecem nas nervuras dos painéis. Na versão interativa, oito estados dos olhos vão da curiosidade ao sono.','Green and gold metal plates echo the veins of the solar panels. In the interactive version, eight eye states range from curiosity to sleepiness.')],
[t('Rigging e animação','Rigging and animation'),t('O esqueleto do Mixamo ganhou articulações no peito e nas asas no Maya. A equipe ajustou os pesos da malha, usou HumanIK e combinou clipes e poses manuais no Time Editor.','The Mixamo skeleton gained chest and wing joints in Maya. The team refined skin weights, used HumanIK and blended clips with hand-keyed poses in the Time Editor.')]].map(([h,p],i)=>'<article>'+fig(i+5)+'<h3>'+h+'</h3><p>'+p+'</p></article>').join('')}</div>
<p class="note">${t('Registros técnicos em revisão. As texturas dos olhos no rig são provisórias.','Technical records under review. Eye textures on the rig are provisional.')}</p></section>
<section class="film">${heading('04','Cinema e efeitos visuais','Film and visual effects')}<h2>${t('A luz da estufa','Light in the greenhouse')}</h2>
<p>${t('Para planejar a câmera, a equipe explorou ambientes 3D no Marble, da World Labs. O rastreamento no After Effects orientou a câmera do Maya. Shadow Matte e passes EXR separaram sombras e reflexos. Máscaras do Photoshop ajudaram a integrar os planos na composição.','The team explored 3D settings in Marble by World Labs to plan camera moves. After Effects tracking guided the Maya camera. Shadow Matte and EXR passes isolated shadows and reflections. Photoshop masks helped blend the layers in compositing.')}</p>
${group(8,9,10)}<div class="pair"><article><h3>${t('Teaser original','Original teaser')}</h3><p>${t('O storyboard guiou um animatic com imagens geradas por GPT. A equipe explorou ritmo e atmosfera neste teaser produzido com IA. O curta completo não está disponível nesta prévia.','The storyboard guided an animatic with GPT-generated images. The team tested pacing and atmosphere in this AI-generated teaser. The full film is unavailable in this preview.')}</p></article><button class="poster" id="play" aria-label="Play teaser">▶</button></div></section>
<section id="s2">${heading('05','Experiência interativa','Interactive experience')}<h2>${t('Converse com I.R.I.S.','Talk to I.R.I.S.')}</h2><p>${t('Digite “fique feliz”, “caminhe” ou “pare”. Se o navegador permitir, ative o microfone para falar. Em realidade aumentada, observe o modelo estático no seu espaço. Os comandos de movimento e expressão ficam na experiência de conversa.','Type “be happy”, “walk” or “stop”. If supported, enable your microphone to speak. In augmented reality, view the static model in your surroundings. Movement and expression commands are available in the conversation experience.')}</p>
<div class="actions"><a class="primary" href="${base}IRIS_Interactive_Companion.html?lang=${lang}">${t('Texto e voz','Text and voice')} →</a><a class="outline" href="${base}AR_Lab.html?model=iris&lang=${lang}">${t('Realidade aumentada','Augmented reality')} →</a><a href="${base}IRIS_Intro.html?lang=${lang}#menu">${t('Menu original','Original menu')} →</a></div></section>
<section id="s3"><div>${heading('06','Créditos','Credits')}<h2>Growseed</h2><p>${t('Escolha do Público na etapa regional de São Paulo do Tripothon S1. Reconfirmação documental pendente.','Audience Choice at the São Paulo regional round of Tripothon S1. Documentary confirmation pending.')}</p></div>
<div>${[[t('Conceito da personagem','Character concept'),'Mariana Macedo de Oliveira'],[t('Equipe Growseed','Growseed team'),'Mariana Macedo de Oliveira · Thiago da Silva Andrade'],[t('Projeto interativo','Interactive project'),'Guilda CG · Equipe I.R.I.S.'],[t('Júri de Filme/VFX do evento','Event film/VFX jury'),'Victor de Freitas Botelho']].map(([x,y])=>'<div class="credit"><small>'+x+'</small>'+y+'</div>').join('')}</div></section></main>
<footer><a href="${home}">← Guilda CG</a><a target="_blank" rel="noopener noreferrer" href="${official}">Tripothon S1 ↗</a><a target="_blank" rel="noopener noreferrer" href="https://developers.tripo3d.com/en/showcase/a-gift-for-sao-paulo">Tripo · Growseed ↗</a><small>${t('v1.6 Beta','v1.6 Beta')}</small></footer>
<dialog><button id="close" aria-label="${t('Fechar','Close')}">×</button><div id="viewport"><img id="big" alt=""></div><video controls playsinline preload="none" src="../../assets/media/iris-teaser.mp4"></video><div class="bar"><button id="prev">←</button><span id="caption"></span><button id="next">→</button></div></dialog>`
const d=$('dialog'),video=$('video'),big=$('#big')
let pos=0
function show(i){pos=(i+media.length)%media.length;d.className='';big.className='';big.src=media[pos][0];big.alt=title(pos);$('#caption').textContent=(pos+1)+' / '+media.length+' · '+title(pos);if(!d.open)d.showModal()}
$('#prev').onclick=()=>show(pos-1);$('#next').onclick=()=>show(pos+1);$('#close').onclick=()=>d.close()
big.onclick=()=>big.classList.toggle('zoom')
$('#watch').onclick=$('#play').onclick=()=>{d.className='cinema';d.showModal();video.play().catch(()=>{})}
d.onclose=()=>{if(!d.open||!d.classList.contains('cinema'))video.pause()}
document.onclick=e=>{const target=e.target.closest('[data-i]');if(target)show(+target.dataset.i);const nav=$('nav');nav.classList.toggle('open',e.target.id==='menu'&&!nav.classList.contains('open'));$('#menu').setAttribute('aria-expanded',nav.classList.contains('open'))}
document.onkeydown=e=>{if(d.open&&!d.className&&['ArrowLeft','ArrowRight'].includes(e.key))show(pos+(e.key==='ArrowLeft'?-1:1))}
document.querySelectorAll('.languages a').forEach(a=>a.onclick=()=>a.href=a.search+location.hash)
