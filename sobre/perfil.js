const en=new URLSearchParams(location.search).get('lang')==='en'
const t=(a,b)=>en?b:a, lang=t('pt','en'), home='../index.html?lang='+lang
const linkedin='https://www.linkedin.com/in/creative-technologist-3d/'
const badge='https://www.credly.com/badges/befa8400-c018-41f3-862a-7294bc850b20'
const external=(url,label,cl='out')=>`<a class="${cl}" href="${url}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`
const gallery=k=>'../galeria.html?cat='+k+'&lang='+lang
const study=k=>'../estudos/'+k+'/index.html?lang='+lang
const fields=[
 [t('Personagens e mundos','Characters and worlds'),t('Do desenho de uma silhueta à expressão do rosto. Concept Art, desenvolvimento visual, escultura digital e animação 3D.','From a silhouette sketch to a facial expression. Concept art, visual development, digital sculpting and 3D animation.'),gallery('concept'),t('Desenho e conceito','Drawing and concept art')],
 [t('Design e comunicação','Design and communication'),t('Design gráfico e digital, posicionamento de marca, identidade visual, embalagens e interfaces.','Graphic and digital design, brand positioning, visual identity, packaging and interfaces.'),study('cookie-vivabem'),'Cookie VivaBem'],
 [t('Imagem e movimento','Images in motion'),t('Roteiro, storyboard, animação 2D, edição, motion graphics e integração de elementos 3D em cenas filmadas.','Scripts, storyboards, 2D animation, editing, motion graphics and integrating CG elements into live action.'),gallery('vfx'),t('Efeitos visuais','Visual effects')],
 [t('Games e XR','Games and XR'),t('Mecânicas, level design e protótipos para jogos, realidade virtual, realidade aumentada e metaverso.','Game mechanics, level design and prototypes for games, VR, AR and virtual worlds.'),study('aqua-rush'),'Aqua Rush'],
 [t('Tecnologia criativa','Creative technology'),t('Programação, visualização em tempo real e experimentos com inteligência artificial em projetos interativos.','Creative coding, real-time visualization and experiments with AI in interactive projects.'),study('iris'),'I.R.I.S.'],
 [t('Educação e projetos','Teaching and projects'),t('Na sala de aula, uso protótipos para aproximar áreas diferentes. As turmas planejam, produzem e apresentam uma experiência em conjunto.','In the classroom, I use prototypes to bring disciplines together. Students plan, produce and present a shared experience.'),'../educacao/metaverso.html?lang='+lang,'Projeto Integrador']
]
const jobs=[
 [t('Out 2022 — presente','Oct 2022 — present'),'Senac São Paulo',t('Professor de Design, Audiovisual, 3D e Games','Design, Media Production, 3D and Games Instructor'),t('Oriento projetos de comunicação visual, animação e jogos. Com as turmas, organizo a produção em sprints e acompanho o caminho do briefing à apresentação.','I teach visual communication, animation and game development. My students and I organize production into sprints, from the initial brief to the final presentation.')],
 [t('Out 2021 — out 2022','Oct 2021 — Oct 2022'),t('Animação infantil para YouTube','Children’s animation for YouTube'),t('Generalista 2D · freelance','2D Generalist · freelance'),t('Comecei pelos cenários e objetos de uma série musical educativa. Também trabalhei no roteiro, nos storyboards, nos personagens e na preparação da arte para animação.','I started with sets and props for an educational music series. I also worked on scripts, storyboards, character design and artwork preparation for animation.')],
 [t('Set 2021 — mar 2022','Sep 2021 — Mar 2022'),'DK Systems',t('Generalista 3D · freelance','3D Generalist · freelance'),t('Digitalizei peças de vestuário para um provador virtual em lojas físicas e produzi personagens animados para campanhas de varejo em realidade aumentada.','I digitized clothing for an in-store virtual fitting room and created animated characters for augmented reality retail campaigns.')],
 [t('Fev 2021 — ago 2021','Feb 2021 — Aug 2021'),'Big Studios',t('Editor de vídeo · temporário','Video Editor · temporary'),t('Na equipe de pós-produção do estúdio, montei episódios de uma série de animação 3D produzida para a Disney, ajustando cortes, ritmo e continuidade.','On the studio’s post-production team, I edited episodes of a 3D animated series produced for Disney, refining timing, cuts and continuity.')],
 [t('Jan 2020 — jan 2021','Jan 2020 — Jan 2021'),'TESS MODELS',t('Editor de imagens','Photo Editor'),t('Tratei fotografias de moda para álbuns, catálogos, revistas e publicidade.','I retouched fashion photography for albums, catalogs, magazines and advertising.')],
 [t('Mar 2018 — nov 2019','Mar 2018 — Nov 2019'),t('Provador virtual · pesquisa com apoio da FAPESP','Virtual fitting room · research supported by FAPESP'),t('Generalista 3D · pesquisa e desenvolvimento','3D Generalist · research and development'),t('Estudei anatomia e variações corporais para criar avatares ajustáveis e simular o caimento de roupas em um provador para comércio eletrônico.','I studied anatomy and body variation to build adjustable avatars and simulate how clothes fit in an online fitting room.')],
 [t('Fev 2016 — nov 2017','Feb 2016 — Nov 2017'),'Galeria nuVEM',t('Assistente de artes plásticas e digitais · estágio','Fine and Digital Arts Assistant · internship'),t('Desenhei materiais de divulgação para exposições e colaborei em estudos digitais de formas para a coleção Hybrid.','I designed exhibition graphics and contributed digital form studies to the Hybrid collection.')]
]
const degrees=[
 [t('Fev 2023 — fev 2025','Feb 2023 — Feb 2025'),'Centro Universitário Senac',t('Pós-graduação lato sensu · MBA em Visual Effects','Postgraduate specialization · MBA in Visual Effects')],
 ['2016 — 2018','Centro Universitário Senac',t('Graduação em Design de Animação','Undergraduate degree in Animation Design')],
 ['2014 — 2015','Senac São Paulo',t('Técnico em Multimídia','Technical Diploma in Multimedia')]]
const tools=[
 [t('Design e comunicação visual','Design and visual communication'),'Illustrator, Photoshop, Figma, AutoCAD'],
 [t('Modelagem e escultura digital','Modeling and digital sculpting'),'Maya, 3ds Max, ZBrush, Marvelous Designer, CLO'],
 [t('Texturização e materiais','Texturing and materials'),'Substance 3D Painter, Photoshop, ZBrush'],
 [t('Rigging e animação','Rigging and animation'),'Maya, HumanIK, Mixamo, Toon Boom Harmony'],
 [t('Renderização','Rendering'),'Arnold'],
 [t('Audiovisual e VFX','Video and VFX'),t('Adobe Creative Cloud · edição, matchmoving e composição','Adobe Creative Cloud · editing, matchmoving and compositing')],
 ['Games & XR','Unreal Engine, Unity, Construct 3, WebXR'],
 [t('IA e tecnologias emergentes','AI and emerging technologies'),'GPT, Tripo 3D']]
const headings=[t('Áreas de atuação','Areas of expertise'),t('Experiência profissional','Professional experience'),t('Formação acadêmica','Education'),t('Certificações e credenciais','Certifications & credentials'),t('Ferramentas e tecnologias','Tools & technologies')]
const heading=i=>`<h2><span class="num">0${i+1} /</span>${headings[i]}</h2>`
document.documentElement.lang=t('pt-BR','en')
document.title=t('Sobre','About')+' · Victor de Freitas Botelho · Guilda CG'
document.body.innerHTML=`
<a class="skip" href="#bio">${t('Ir ao conteúdo','Skip to content')}</a>
<header><div class="wrap bar"><a class="logo" href="${home}"><img src="../logo.svg" alt="">Guilda CG</a>
<div class="tools">${['pt','en'].map(l=>`<a class="lang ${lang===l?'on':''}" lang="${l}" ${l===lang?'aria-current="page"':''} href="?lang=${l}">${l.toUpperCase()}</a>`).join(' / ')}</div></div></header>
<main class="wrap" id="bio">
<div class="crumb"><a href="${home}#sobre">← ${t('Voltar à Guilda CG','Back to Guilda CG')}</a></div>
<div class="opening">
<div><div class="identity"><img src="victor.webp" alt="Victor de Freitas Botelho"><div><span class="num">${t('Quem sou eu','About me')}</span><strong>Victor de Freitas Botelho</strong></div></div>
<h1>Viktor Guerra<span>.</span></h1>
<p class="lead">${t('Artista 3D, artista de personagens e professor.','3D artist, character artist and educator.')}</p>
<div class="actions" id="servicos">${external('https://www.linkedin.com/services/page/b14571311661b3b889/',t('Consultar serviços','View services'))}${external(linkedin,t('Conversar no LinkedIn','Connect on LinkedIn'))}</div></div>
<div class="story">
<p>${t('O desenho é o meu ponto de partida. Quando crio um personagem, procuro o que faz dele alguém reconhecível. Pode ser a curva de uma sobrancelha, o peso do corpo ou o jeito de olhar. Na computação gráfica, levo essas escolhas do papel à escultura e ao movimento.','Drawing is where I start. When I design a character, I look for what makes them recognizable. It might be the curve of an eyebrow, the weight of a stance or a particular gaze. In 3D, I carry those choices from the page into sculpture and motion.')}</p>
<p>${t('Em sala de aula, gosto de abrir esse processo. Na Guilda CG, reúno meus trabalhos de design e desenvolvimento visual, minha pesquisa em tempo real e projetos que construo com estudantes e colaboradores.','In the classroom, I like to open up that process. Guilda CG brings together my design and visual development work, my real-time research and the projects I build with students and collaborators.')}</p>
</div>
</div>
<section class="perspective" aria-labelledby="art-access">
<h2 id="art-access">${t("Arte, tecnologia e acesso","Art, Technology, and Access")}</h2>
<div>
<p>${t("Como artista e educador, reconheço o valor do trabalho humano, dos anos de estudo, da sensibilidade e da dedicação que existem por trás de cada obra. Compreendo as preocupações da comunidade artística diante da inteligência artificial, especialmente em relação à autoria, aos direitos, à remuneração e às transformações do mercado de trabalho.","As an artist and educator, I recognize the value of human work, the years of study, the sensitivity, and the dedication behind every creation. I understand the artistic community's concerns about artificial intelligence, particularly regarding authorship, rights, compensation, and changes in the labor market.")}</p>
<p>${t("Entretanto, também acredito que essa tecnologia precisa ser observada sob uma perspectiva humana, social e econômica.","However, I also believe this technology must be considered from a human, social, and economic perspective.")}</p>
<p>${t("Um pequeno comerciante que sonha com uma fachada mais bonita, um empreendedor que deseja construir uma identidade visual, um estudante que não dispõe de recursos ou alguém que sempre teve uma ideia, mas nunca encontrou meios para realizá-la. Para essas pessoas, a inteligência artificial pode representar uma oportunidade de expressão, acesso e transformação.","A small business owner dreaming of a more inviting storefront, an entrepreneur seeking a visual identity, a student with limited resources, or someone who has always had an idea but never had the means to bring it to life. For these people, artificial intelligence can represent an opportunity for expression, access, and transformation.")}</p>
<p>${t("Não se trata de diminuir o valor dos grandes artistas, mas de ampliar as possibilidades daqueles que historicamente tiveram pouco acesso aos recursos criativos.","It is not about diminishing the value of great artists, but about expanding opportunities for those who have historically had limited access to creative resources.")}</p>
<p>${t("Acredito em um futuro no qual o respeito à autoria, a valorização dos profissionais e a democratização da criatividade possam coexistir.","I believe in a future where respect for authorship, recognition of creative professionals, and the democratization of creativity can coexist.")}</p>
<p><strong>${t("A tecnologia amplia nossas possibilidades. A sensibilidade humana dá sentido a elas.","Technology expands our possibilities. Human sensitivity gives them meaning.")}</strong></p>
</div>
</section>
<section>${heading(0)}<div class="fields">${fields.map(([title,desc,url,link])=>`<article><h3>${title}</h3><p>${desc}</p><a href="${url}">${link} →</a></article>`).join('')}</div></section>
<section>${heading(1)}<ol>${jobs.map(([dates,place,role,desc])=>`<li><div class="period">${dates}</div><div><h3>${place}</h3><strong>${role}</strong><p>${desc}</p></div></li>`).join('')}</ol>
<aside>${t('Também participei do júri de Filme/VFX do Tripothon S1.','I also served on the Film/VFX jury at Tripothon S1.')}</aside></section>
<section>${heading(2)}<div class="fields">${degrees.map(([dates,school,degree])=>`<article><div class="period">${dates}</div><h3>${degree}</h3><p>${school}</p></article>`).join('')}</div></section>
<section>${heading(3)}<div class="credential"><a href="${badge}" target="_blank" rel="noopener noreferrer"><img src="instrutor.png" width="162" height="162" loading="lazy" alt="Autodesk Certified Instructor - Standard · Credly"></a>
<div><div class="num">${t('Credencial de instrutor · Autodesk','Instructor credential · Autodesk')}</div><h3>Autodesk Certified Instructor - Standard</h3>
<p>${t('Emitida em 1º de fevereiro de 2025. Válida até 31 de janeiro de 2028.','Issued February 1, 2025. Valid through January 31, 2028.')}</p>
${external(badge,t('Verificar no Credly','Verify on Credly'))}</div></div>
<div class="training">
<h3>${t('Treinamentos concluídos','Completed training')}</h3>
<div class="courses"><strong>${t('Plataforma Autodesk','Autodesk platform')}</strong>
<ul>${[['2024-09-30','New for Maya'],['2024-09-30','Your Briefing – Creating the Perfect Customer'],['2024-09-30','Your Briefing – Creating the Perfect Customer - Channel'],['2024-09-27','Training the Trainer']].map(([date,name])=>`<li><span lang="en">${name}</span><time datetime="${date}">${t(date.slice(-2)+' set 2024','Sep '+date.slice(-2)+', 2024')}</time></li>`).join('')}</ul></div>
<div class="courses"><strong>COLMAKER <span>· ${t('Centro de formação autorizado da Autodesk','Autodesk Authorized Training Center')}</span></strong>
<ul><li><span lang="pt-BR">Treinamento AutoCAD 2023 <small>· 30 h</small></span><time datetime="2023-07-18">${t('18 jul 2023','Jul 18, 2023')}</time></li></ul></div>
</div></section>
<section>${heading(4)}<dl>${tools.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
<div class="crumb"><a href="${home}#sobre">← Guilda CG</a><a href="#bio">${t('Voltar ao início','Back to top')} ↑</a></div></main>`
document.querySelectorAll('.lang').forEach(a=>a.href+=location.hash)
