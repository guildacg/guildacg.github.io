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
})()