/* Guilda CG — navigation v1.4 */
(() => {
  'use strict';
  const en = new URLSearchParams(location.search).get('lang') === 'en';
  const finance = /Meu_Financeiro\.html$/i.test(location.pathname);
  const link = document.createElement('a');
  link.id = 'guildacg-return-link';
  link.href = '../index.html?lang=' + (en ? 'en' : 'pt') + '&portfolio=1';
  link.target = '_self';
  link.textContent = en ? '← Back to Guilda CG' : '← Voltar à Guilda CG';
  link.setAttribute('aria-label', en ? 'Back to Guilda CG project catalog' : 'Voltar ao catálogo de projetos da Guilda CG');
  const style = document.createElement('style');
  style.textContent = `
    #guildacg-return-link {
      all: initial; box-sizing: border-box; display: inline-flex;
      align-items: center; justify-content: center; max-width: calc(100vw - 20px);
      font: 600 12px/1.25 system-ui, sans-serif; color: #fff; background: #173b2e;
      border: 1px solid #ffffff70; border-radius: 99px; padding: 7px 12px;
      white-space: nowrap; text-decoration: none; cursor: pointer;
      pointer-events: auto; touch-action: manipulation; user-select: none;
    }
    #guildacg-return-link.guildacg-float {
      position: fixed; z-index: 2147483000;
      left: 50%; transform: translateX(-50%);
      top: calc(env(safe-area-inset-top, 0px) + 7px);
      box-shadow: 0 2px 7px #0004;
    }
    #guildacg-return-link:hover { background: #315b42; }
    #guildacg-return-link:focus-visible { outline: 3px solid #ffdc7b; outline-offset: 2px; }
    #guildacg-return-link[hidden] { display: none !important; }
    @media (max-width: 600px) {
      #guildacg-return-link.guildacg-float { font-size: 11px; padding: 7px 9px; }
    }
  `;
  document.head.appendChild(style);
  const header = finance ? document.querySelector('header') : null;
  if (header) {
    link.style.margin = '6px';
    header.appendChild(link);
  } else {
    link.classList.add('guildacg-float');
    document.body.appendChild(link);
  }
  // Do not propagate navigation gestures to game input handlers.
  for (const event of ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup']) {
    link.addEventListener(event, e => e.stopPropagation());
  }
  const sync = () => { link.hidden = !!document.pointerLockElement; };
  document.addEventListener('pointerlockchange', sync);
  sync();
})();
