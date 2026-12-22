const english=new URLSearchParams(location.search).get('lang')==='en'
const tr=(pt,en)=>english?en:pt, locale=tr('pt','en')
const isLibrary=document.body.dataset.page==='tutoriais'
const home='../index.html?lang='+locale
const parent=home+(isLibrary?'#educacao':'#coletivos')
const back=tr('Voltar à Guilda CG','Back to Guilda CG')
const name=isLibrary?tr('Tutoriais','Tutorials'):'Projeto Integrador'
document.documentElement.lang=tr('pt-BR','en')
document.title=name+' · Guilda CG'
const series=[
 ['Autodesk Maya & Substance Painter','PLoWx1QIN-4-DI_HOqL6Hli_FnvpQ_HfNm',19,
 tr('Produção de personagens 3D','3D character production'),
 tr('Comece pela interface, pelos módulos e pela linha do tempo do Maya. Avance até a integração do personagem do Mixamo ao HumanIK.','Start with Maya’s interface, modules and timeline. Work up to bringing a character from Mixamo into HumanIK.')],
 ['Autodesk 3ds Max','PLoWx1QIN-4-CX5t7dnGweVhZvRokHapxL',11,
 tr('Modelagem Poly by Poly','Poly-by-poly modeling'),
 tr('Observe como as faces se conectam para dar forma à malha de um personagem, polígono por polígono.','See how faces connect to shape a character mesh, one polygon at a time.')],
 ['Autodesk 3ds Max','PLoWx1QIN-4-BJGJ_fX9uHZjnyYU0HrOZY',1,
 tr('UVs, texturas e shaders','UVs, textures and shaders'),
 tr('Acompanhe a abertura das UVs e veja como mapas, texturas e shaders definem a superfície do personagem.','Follow the UV unwrapping process and see how maps, textures and shaders define a character’s surface.')],
 ['Autodesk AutoCAD','PLNEC0SB9e3I0',10,tr('Desenho técnico digital','Digital technical drawing'),
 tr('Explore a área de desenho do AutoCAD e acompanhe a construção de arcos e círculos a partir de um desenho cotado.','Explore the AutoCAD drawing area and follow the construction of arcs and circles from a dimensioned drawing.')]
]
const outside=(href,label,context)=>`<a class="btn" target="_blank" rel="noopener noreferrer" href="${href}" aria-label="${label} · ${context} · ${tr('nova aba','new tab')}">${label} <span aria-hidden="true">↗</span></a>`
function lesson([software,id,n,title,desc],i){
 const qty=n===1?tr('1 aula','1 lesson'):n+tr(' aulas',' lessons')
 return `<article class="course"><div class="still"><img width="686" height="386" loading="lazy" decoding="async" src="t${i}.webp" alt="" style="height:auto">
 <span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 4v16l13-8Z"/></svg></span>
 <span class="count">Playlist · ${qty}</span></div><div class="copy"><div class="label">${software}</div>
 <h2>${title}</h2><p>${desc}</p><div class="topics"><span class="meta">${tr('Áudio em português','Audio in Portuguese')}</span>
 ${outside('https://www.youtube.com/playlist?list='+id,tr('Assistir no YouTube','Watch on YouTube'),title)}</div></div></article>`
}
const library=()=>`<div class="intro"><div class="label">Criatividade Fora da Caixa</div><h1>${name}</h1>
<p>${tr('Escolha uma série para acompanhar o processo na tela do artista. As playlists abrem no YouTube em uma nova aba.','Choose a series to follow along on the artist’s screen. Playlists open on YouTube in a new tab.')}</p></div>
<div class="library">${series.map(lesson).join('')}</div>`
const gallery=[
 [1,tr('Sala de aula','Classroom')],[2,tr('Casa de Léo','Léo’s home')],[3,tr('Recepção','Reception')],
 [4,tr('Léo em pose de referência','Léo in reference pose')],[7,tr('Personagem secundária','Supporting character')],[5,tr('Controles do rosto','Facial controls')]]
const project=()=>`
<section class="feature"><div><div class="label">${tr('Metaverso','Metaverse')} · FrameVR</div>
<h1>Projeto Integrador</h1><p>${tr('Em uma cidade cinzenta, Léo encontra uma porta dourada. Do outro lado, cada lição abre um caminho para o futuro que ele já não conseguia imaginar.','In a grey city, Léo finds a golden door. On the other side, each lesson opens a path to a future he could no longer imagine.')}</p>
${outside('https://framevr.io/virtualtoursenacosa',tr('Explorar o metaverso','Explore the metaverse'),'FrameVR')}
<small class="note">${tr('O FrameVR abre em outra aba. Na recepção, escolha um nome e selecione Connect. A entrada depende das vagas disponíveis.','FrameVR opens in a new tab. In the lobby, choose a name and select Connect. Entry depends on available space.')}</small></div>
<figure><img src="m0.webp" alt="${tr('Léo caminha diante de um muro de tijolos com grafite.','Léo walks past graffiti on a brick wall.')}"><figcaption>01 / ${tr('Fotograma da animação · Rua','Animation still · Street')}</figcaption></figure></section>
<section class="story block"><div><div class="label">${tr('Projeto coletivo educacional','Collaborative student project')}</div>
<h2>${tr('Por que voltar à escola?','Why go back to school?')}</h2>
<p>${tr('A turma do Técnico em Computação Gráfica escolheu a evasão escolar como ponto de partida. Aos 13 anos, Léo se afasta dos estudos. Ao atravessar o portal, ele descobre novas possibilidades e decide voltar à escola.','Students in the Computer Graphics technical program chose to explore why young people leave school. At 13, Léo is losing interest in his studies. Beyond the portal, he discovers new possibilities and decides to return to school.')}</p>
<p>${tr('O projeto reuniu produção 3D e maquete eletrônica. A turma passou do roteiro e da planta baixa à modelagem de ambientes e personagens. A abertura de UVs, a texturização e o rig prepararam os modelos para a animação.','The project brought together 3D production and architectural visualization. The team moved from a script and floor plan to modeling environments and characters. UV unwrapping, texturing and rigging prepared the models for animation.')}</p>
<p>${tr('A visita virtual acontece no FrameVR. As imagens desta página documentam a produção da turma.','The virtual visit takes place on FrameVR. The images here document the students’ production process.')}</p></div>
<figure><video controls playsinline preload="none" poster="m6.webp" src="expressoes.mp4" aria-label="${tr('Léo muda a direção do olhar, pisca e move as sobrancelhas. Sem áudio.','Léo shifts his gaze, blinks and moves his eyebrows. Silent.')}"></video><figcaption>02 / ${tr('Expressões de Léo · teste sem áudio','Léo’s expressions · silent test')}</figcaption></figure></section>
<section class="block"><div class="label">03 / ${tr('Galeria de produção','Production gallery')}</div><h2>${tr('Cenários e personagens','Sets and characters')}</h2>
<div class="photos">${gallery.map(([i,label])=>`<button type="button" aria-haspopup="dialog"><img src="m${i}.webp" loading="lazy" decoding="async" alt=""><span>${label} <b aria-hidden="true">⤢</b></span></button>`).join('')}</div></section>
<section class="block"><div class="label">04 / ${tr('Créditos','Credits')}</div>
<h2>${tr('Equipe do projeto','Project team')}</h2><div class="people">Luis Felipe dos Santos Silva · Mikaela Vitoria Xavier Borges · Thiago da Silva Andrade · Murilo Portella de Lima Lopes · Raissa da Silva Neres</div>
</section>
<dialog aria-labelledby="caption"><div class="topics"><strong id="caption"></strong><button autofocus>${tr('Fechar','Close')} ×</button></div><img alt=""></dialog>`
document.body.innerHTML=`<a class="skip" href="#main">${tr('Ir ao conteúdo','Skip to content')}</a>
<header><div class="wrap bar"><a class="logo" href="${home}"><img src="../logo.svg" alt="">Guilda CG</a>
<div class="tools">${['pt','en'].map(l=>`<a class="lang ${locale===l?'on':''}" hreflang="${l}" ${locale===l?'aria-current="page"':''} href="?lang=${l}">${l.toUpperCase()}</a>`).join(' / ')}</div></div></header>
<main class="wrap" id="main"><div class="row"><a href="${parent}">← ${isLibrary?tr('Educação','Education'):tr('Projetos coletivos','Group projects')}</a><span class="meta">v1.6 Beta</span></div>
${isLibrary?library():project()}<footer><a href="${parent}">← ${back}</a></footer></main>`
if(!isLibrary){
 const dialog=document.querySelector('dialog')
 document.querySelectorAll('.photos button').forEach((el,k)=>el.onclick=()=>{
  dialog.querySelector('img').src=el.querySelector('img').src
  dialog.querySelector('strong').textContent=gallery[k][1]
  dialog.showModal()
 })
 dialog.querySelector('button').onclick=()=>dialog.close()
}
