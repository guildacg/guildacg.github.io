(() => {
  const params = new URLSearchParams(location.search);
  const detail = document.body.hasAttribute('data-project');
  const portfolio = params.get('portfolio') === '1';
  const item = catalogo.find(x => x.id === params.get('id'));
  if (!detail && params.has('view') && !portfolio) {
    location.replace('cookie.html' + location.search + location.hash);
    return;
  }
  const lang = params.get('lang') === 'en' ? 'en' : 'pt';
  const t = (pt, en) => lang === 'en' ? en : pt;
  const home = 'index.html?lang=' + lang;
  if (detail && !item) {
    location.replace(home + '#projetos');
    return;
  }
  document.documentElement.lang = t('pt-BR','en');
  const sections = {
    projetos: t('Projetos','Projects'), servicos: t('Serviços','Services'),
    educacao: t('Educação','Education'), sobre: t('Sobre','About'), contato: t('Contato','Contact')
  };
  const anchor = id => (detail ? home : '') + '#' + id;
  const project = id => 'projeto.html?id=' + id + '&lang=' + lang;
  const art = '<a aria-label="'+t('ArtStation, página da plataforma','ArtStation platform homepage')+'" href="https://www.artstation.com/" target="_blank" rel="noopener">ArtStation ↗</a>';
  const brand = '<a class="brand" href="' + home + '"><svg aria-hidden="true" viewBox="0 0 40 44" fill="currentColor"><path d="M1 11 20 0l19 11-7 4-12-7-12 7v14l12 7 12-7v-5l-9 5v-8l16-9v21L20 44 1 33Z"/><path d="M10 17l10-6 8 5-8 4v13l-10-6Z"/></svg>Guilda CG</a>';
  const $ = s => document.querySelector(s);
  $('header').innerHTML = `<div class="wrap bar">${brand}
    <nav id="menu">${Object.keys(sections).map(k => `<a href="${anchor(k)}">${sections[k]}</a>`).join('')}${art}</nav>
    <div class="languages">${['pt','en'].map(l => `<a hreflang="${l}" lang="${l}" aria-current="${lang===l}" href="?${new URLSearchParams({...Object.fromEntries(params),lang:l})}">${l.toUpperCase()}</a>`).join('')}</div>
    <a class="pill contact" href="${anchor('contato')}">${sections.contato} ↗</a>
    <button aria-controls="menu" aria-expanded="false">Menu</button></div>`;
  const toggle = $('.bar button');
  function menu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    $('nav').classList.toggle('open',open);
  }
  toggle.onclick = () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    menu(open);
    if (open) $('nav a').focus();
  };
  $('nav').onclick = () => menu(false);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && $('nav').classList.contains('open')) {
      menu(false);
      toggle.focus();
    }
  });
  function syncLanguage() {
    document.querySelectorAll('.languages a').forEach(a => a.hash = location.hash);
  }
  addEventListener('hashchange', syncLanguage);
  syncLanguage();
  $('footer').innerHTML = `<div class="wrap" id="contato"><h2>${sections.contato}</h2>
    <a class="email" href="mailto:guildacg@outlook.com">guildacg@outlook.com ↗</a>
    <div class="links"><a href="https://wa.me/5511970256914">WhatsApp ↗</a>
    <a href="tel:+5511970256914">+55 11 97025-6914</a>
    <a href="https://www.linkedin.com/in/creative-technologist-3d/">LinkedIn ↗</a>${art}</div>${brand}</div>`;
  const help = `<a href="ajuda-desempenho.html?lang=${lang}">${t('Ajuda e desempenho','Help and performance')} ↗</a>`;
  const images = {
    marcelo:['cozinha.jpg','sala.jpg','planta.jpg'], sky:['sky2'],
    iris:['iris2','iris'], ferrugem:['ferrugem2','ferrugem'],
    truck:['truck','truck2'], cookie:['cookie','cookie2']
  };
  function cover(x,i=0) {
    const src = (images[x.id] || [x.id])[i];
    const url = src.endsWith('.jpg') ? 'marcelo/'+src : 'portfolio/'+src+'.webp';
    const alt = x.id==='marcelo' ? [t('Cozinha','Kitchen'),t('Sala','Living room'),t('Planta baixa','Floor plan')][i] : x[lang].alt;
    const defer = !detail && 'IntersectionObserver' in window;
    return `<span class="cover ${x.id}"><img decoding="async" ${defer?'data-src':'src'}="assets/${url}" alt="${alt}" loading="${i || (!detail && catalogo.indexOf(x) > 2) ? 'lazy' : 'eager'}"></span>`;
  }
  function institution(id, rows) {
    return `<section id="${id}" class="wrap info"><h2>${sections[id]}</h2><div>${rows.map(([h,p])=>`<h3>${h}</h3><p>${p}</p>`).join('')}</div></section>`;
  }
  function landing() {
    document.title = 'Guilda CG • ' + t('Design, educação e tecnologia','Design, education and technology');
    return `<section class="hero"><div class="wrap">
      <div class="intro"><div class="label">${t('Portfólio interativo','Interactive portfolio')}</div>
      <h1>${t('Design, educação','Design, education')}<br><em>${t('e tecnologia.','and technology.')}</em></h1>
      <p>${t('Do primeiro esboço à experiência interativa. Explore projetos de computação gráfica, jogos e realidade estendida.','From the first sketch to an interactive experience. Explore computer graphics, games and extended reality.')}</p>
      <a class="pill" href="#projetos">${t('Explorar projetos','Explore projects')} <span>↓</span></a></div>
      <a class="feature" href="${project('iris')}"><span class="orbit"></span><img fetchpriority="high" src="assets/portfolio/iris2.webp" alt="${catalogo.find(x=>x.id==='iris')[lang].alt}"><small>I.R.I.S. ↗</small></a>
      </div></section>
      <section class="wrap" id="projetos"><div class="heading"><h2>${sections.projetos}<sup>0${catalogo.length}</sup></h2>${help}</div>
      <div class="grid">${catalogo.map(x=>`<a href="${project(x.id)}">${cover(x)}<h3>${x.title} <span>↗</span></h3>${x[lang].tag}</a>`).join('')}</div></section>
      ${institution('servicos',[
        [t('Embalagens e linhas de produtos','Packaging and product lines'),t('Identidade visual, desenho da faca de corte e mockups 3D para avaliar o produto antes da impressão.','Visual identity, dielines and 3D mockups to evaluate products before printing.')],
        [t('Experiências digitais','Digital experiences'),t('Visualização de interiores, simulações e ambientes virtuais para eventos.','Interior visualization, simulations and virtual spaces for events.')],
        [t('Projetos interativos','Interactive projects'),t('Jogos e protótipos em 3D para navegador, realidade aumentada e realidade virtual.','Games and 3D prototypes for the browser, augmented reality and virtual reality.')]
      ])}
      ${institution('educacao',[
        [t('Oficinas','Workshops'),t('Da receita ao produto, os participantes criam a marca e montam uma embalagem em 3D.','From recipe to product, participants design a brand and build a 3D package.')],
        [t('Treinamentos e palestras','Training and talks'),t('Simulações para treinamento e palestras sobre computação gráfica, inteligência artificial e empreendedorismo.','Training simulations and talks on computer graphics, artificial intelligence and entrepreneurship.')]
      ])}
      ${institution('sobre',[['Guilda CG',t('O artista 3D e professor Victor de Freitas Botelho reúne aqui projetos autorais e trabalhos desenvolvidos com estudantes e colaboradores. Cada projeto apresenta a experiência e seu processo de criação.','3D artist and educator Victor de Freitas Botelho brings together personal projects and work with students and collaborators. Each project pairs an experience with its creative process.')]])}`;
  }
  function page(x) {
    document.title = x.title + ' • Guilda CG';
    const d = x[lang];
    const extra = {
      cookie:[[t('Faca de corte','Dieline'),'cookie.html?view=flat'],[t('Identidade visual','Visual identity'),'cookie.html?view=identity']],
      truck:[['AR','projetos/AR_Lab.html?model=truck']],
      aqua:[['Mobile','projetos/Aqua_Rush_Mobile.html'],['AR','projetos/Aqua_Rush_Mobile.html?mode=ar']]
    };
    const actions = [[t('Abrir experiência','Open experience'),x.path],...(extra[x.id]||[])];
    return `<article class="wrap"><a href="${home}#projetos">← ${sections.projetos}</a>
      <div class="overview"><div><div class="label">${d.category}</div><h1>${x.title}</h1><p>${d.summary}</p>
      <div class="links">${actions.map(([name,url],i)=>`<a class="${i?'':'pill'}" href="${url}${url.includes('?')?'&':'?'}lang=${lang}">${name} ↗</a>`).join('')}</div>
      <h3>${t('Requisitos','Requirements')}</h3><p>${d.note} ${x.id==='finance'?'':t('Use um navegador com WebGL. Os modos XR exigem HTTPS e dispositivo compatível.','Use a WebGL browser. XR modes require HTTPS and a compatible device.')}</p>${help}</div>
      <div class="gallery">${(images[x.id]||[x.id]).map((_,i)=>`<button aria-label="${t('Ampliar imagem','Enlarge image')} ${i+1}">${cover(x,i)}<span>＋</span></button>`).join('')}</div></div>
      <h2>${t('Processo criativo','Creative process')}</h2><p>${d.process}</p><h3>${t('Créditos','Credits')}</h3><p>${d.credit}</p>
      <dialog><button aria-label="${t('Fechar','Close')}">×</button><img alt=""></dialog></article>`;
  }
  $('main').innerHTML = detail ? page(item) : landing();
  if (!detail && 'IntersectionObserver' in window) {
    const covers = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        target.src = target.dataset.src;
        covers.unobserve(target);
      }
    }, {rootMargin:'240px 0px'});
    document.querySelectorAll('.cover img[data-src]').forEach(img => covers.observe(img));
  }
  if (detail) {
    const dialog = $('dialog');
    dialog.onclick = () => dialog.close();
    document.querySelectorAll('.gallery button').forEach(btn => btn.onclick = () => {
      const img = btn.querySelector('img');
      $('dialog img').src = img.src;
      $('dialog img').alt = img.alt;
      dialog.showModal();
    });
  }
  const target = location.hash.slice(1) || (portfolio && !detail ? 'projetos' : '');
  if (target) document.getElementById(target)?.scrollIntoView();
})();
