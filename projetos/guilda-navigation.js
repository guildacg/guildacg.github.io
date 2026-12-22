/* Guilda CG — navigation v1.6 */
(() => {
  'use strict';
  const en = new URLSearchParams(location.search).get('lang') === 'en';
  const finance = /Meu_Financeiro\.html$/i.test(location.pathname);
  const link = document.createElement('a');
  link.id = 'guildacg-return-link';
  link.href = Guilda.route('catalog');
  link.target = '_self';
  link.textContent = en ? '← Back to Guilda CG' : '← Voltar à Guilda CG';
  link.setAttribute('aria-label', en ? 'Back to Guilda CG project catalog' : 'Voltar ao catálogo de projetos da Guilda CG');
  const help = document.createElement('a');
  help.id = 'guildacg-performance-link';
  help.href = Guilda.route('help');
  help.target = '_self';
  help.textContent = en ? 'Performance' : 'Desempenho';
  help.setAttribute('aria-label', en ? 'Graphics performance help' : 'Ajuda de desempenho gráfico');
  const group = document.createElement('div'); group.id='guildacg-nav-group'; group.dataset.guildaUi=''; group.append(link, help);
  const style = document.createElement('style');
  style.textContent = `
    #guildacg-return-link, #guildacg-performance-link {
      all: initial; box-sizing: border-box; display: inline-flex;
      align-items: center; justify-content: center; max-width: calc(100vw - 20px);
      font: 600 12px/1.25 system-ui, sans-serif; color: #fff; background: #173b2e;
      border: 1px solid #ffffff70; border-radius: 99px; padding: 7px 12px;
      white-space: nowrap; text-decoration: none; cursor: pointer;
      pointer-events: auto; touch-action: manipulation; user-select: none;
    }
    #guildacg-nav-group.guildacg-float {
      position: fixed; z-index: 2147483000;
      transform: translateX(-50%);
      top: calc(env(safe-area-inset-top, 0px) + 7px);
      left: calc(50% + (env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)) / 2);
      filter: drop-shadow(0 2px 4px #081e2140);
      max-width: calc(100vw - 20px);
    }
    #guildacg-nav-group { display:flex; gap:5px; align-items:center; justify-content:center; pointer-events:none; }
    #guildacg-performance-link { background:#263d35; }
    #guildacg-nav-group[hidden] { display:none!important; }
    #guildacg-return-link:hover, #guildacg-performance-link:hover { background: #315b42; }
    #guildacg-return-link:focus-visible, #guildacg-performance-link:focus-visible { outline: 3px solid #ffdc7b; outline-offset: 2px; }
    #guildacg-return-link[hidden] { display: none !important; }
    #guildacg-nav-group a:active { background:#476d54; }
    @media (pointer: coarse) { #guildacg-nav-group a { min-height:36px; } }
    @media (max-width: 600px) {
      #guildacg-nav-group.guildacg-float a { font-size: 11px; padding: 7px 9px; }
    }
  `;
  document.head.appendChild(style);
  const header = finance ? document.querySelector('header') : null;
  if (header) {
    group.style.margin = '6px';
    header.appendChild(group);
  } else {
    group.classList.add('guildacg-float');
    document.body.appendChild(group);
  }
  // Do not propagate navigation gestures to game input handlers.
  for (const event of ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup']) {
    link.addEventListener(event, e => e.stopPropagation());
    help.addEventListener(event, e => e.stopPropagation());
  }
  document.addEventListener('fullscreenchange', () => {
    const host = document.fullscreenElement;
    if (host && !host.matches('canvas,video,iframe') && !host.contains(group)) host.append(group);
    if (!host) (header || document.body).append(group);
    sync();
  });
  const sync = () => { group.hidden = !!document.pointerLockElement || Guilda.phase!=='idle'; };
  document.addEventListener('pointerlockchange', sync);
  window.addEventListener('guilda-xr',sync);
  sync();
})();
