(() => {
const tutorial = document.querySelector('#educacao .tutorial .btn')
tutorial.insertAdjacentHTML('beforebegin', '<a class="btn gc-library" href="educacao/tutoriais.html?lang='+lang+'">'+t('Ver tutoriais','Browse tutorials')+ic('right')+'</a>')
tutorial.className='link gc-channel'
document.querySelector('#projetos .wrap').insertAdjacentHTML('beforeend',`
<div class="gc-team" id="coletivos">
<h3>${t('Projetos coletivos','Group projects')}</h3>
<a href="educacao/metaverso.html?lang=${lang}">
<img loading="lazy" decoding="async" src="educacao/capa.webp" width="640" height="360" alt="">
<div><div class="eyebrow">FrameVR · ${t('Metaverso','Metaverse')}</div>
<strong>Projeto Integrador</strong>
<p>${t('Conheça Léo e os cenários criados pela turma do Técnico em Computação Gráfica.','Meet Léo and discover the settings created by students in the Computer Graphics technical program.')}</p>
<span class="link">${t('Conhecer o projeto','View project')} ${ic('right')}</span></div></a></div>`)
const books=[
  {
    title:'Meus Pezinhos Felizes — Aprendendo com Lili e Léo a cuidar bem dos pés',
    category:t('Podologia · Projeto colaborativo','Podiatry · Collaborative project'),
    url:'https://heyzine.com/flip-book/8b6320a0bf.html',
    cover:'pezinhos.jpg',width:987,height:1401,
    text:[
      t('Projeto educativo desenvolvido em colaboração com estudantes de Podologia, voltado à conscientização infantil sobre os cuidados com os pés.',"An educational project developed in collaboration with podiatry students to promote children's awareness of foot care."),
      t('A partir do conteúdo inicialmente produzido pelos estudantes com inteligência artificial, contribuí com a correção e o aprimoramento da qualidade gráfica utilizando Adobe Photoshop e ferramentas de IA, além da diagramação para impressão em formato de livreto e da publicação digital interativa.','Building on the content initially created by the students using artificial intelligence, I contributed to graphic refinement using Adobe Photoshop and AI tools, booklet layout preparation for print, and interactive digital publishing.')
    ]
  },
  {
    title:'Lili Cenourinha e o Poder dos Alimentos',
    category:t('Nutrição e Dietética · Projeto colaborativo · SEDUC','Nutrition and Dietetics · Collaborative project · SEDUC'),
    url:'https://heyzine.com/flip-book/a2c0a37063.html',
    cover:'cenourinha.jpg',width:990,height:1400,
    text:[t('Projeto educativo desenvolvido em colaboração com estudantes de Nutrição e Dietética, em parceria com a SEDUC. Minha contribuição envolveu o aprimoramento gráfico com Photoshop e inteligência artificial, a diagramação para impressão em formato de livreto e a publicação digital interativa.','An educational project developed in collaboration with nutrition and dietetics students, in partnership with SEDUC. My contribution included visual refinement using Photoshop and AI tools, booklet layout preparation for print, and interactive digital publishing.')]
  }
]
const team=document.getElementById('coletivos')
const readLabel=t('Ler livreto','Read booklet')
const externalLabel=t('Abrir no Heyzine','Open on Heyzine')
const reader=document.createElement('dialog')
reader.className='gc-reader'
reader.setAttribute('aria-label',readLabel)
reader.innerHTML=`<div class="gc-reader-tools">
  <a class="link" target="_blank" rel="noopener noreferrer">${externalLabel} ${ic('up')}</a>
  <button type="button" class="icon" data-full aria-label="${t('Tela cheia','Full screen')}">${ic('expand')}</button>
  <button type="button" class="icon" data-close autofocus aria-label="${t('Fechar','Close')}">${ic('close')}</button>
</div>`
document.body.append(reader)
const full=reader.querySelector('[data-full]')
full.hidden=!document.fullscreenEnabled
full.onclick=async()=>{
  const frame=reader.querySelector('iframe')
  if(frame)try{await frame.requestFullscreen()}catch{full.hidden=true}
}
reader.querySelector('[data-close]').onclick=()=>reader.close()
reader.onclose=()=>{if(!reader.open)reader.querySelector('iframe')?.remove()}
for(const book of books){
  team.insertAdjacentHTML('beforeend',`<article class="gc-book">
    <div class="gc-cover"><img src="educacao/${book.cover}" width="${book.width}" height="${book.height}" loading="lazy" decoding="async" alt=""></div>
    <div class="gc-copy"><div class="eyebrow">${book.category}</div>
      <h4>${book.title}</h4>
      ${book.text.map(text=>'<p>'+text+'</p>').join('')}
      <div class="gc-book-actions">
        <button type="button" class="btn" aria-haspopup="dialog" aria-label="${readLabel} · ${book.title}">${readLabel} ${ic('right')}</button>
        <a class="link" href="${book.url}" target="_blank" rel="noopener noreferrer">${externalLabel} ${ic('up')}</a>
      </div>
    </div></article>`)
  team.lastElementChild.querySelector('button').onclick=()=>{
    const frame=document.createElement('iframe')
    frame.title=book.title
    frame.allowFullscreen=true
    frame.allow='fullscreen'
    frame.src=book.url
    reader.setAttribute('aria-label',book.title)
    reader.querySelector('a').href=book.url
    reader.querySelector('iframe')?.remove()
    reader.append(frame)
    reader.showModal()
  }
}
})()
