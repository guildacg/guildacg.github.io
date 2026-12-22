// Shared browser adapters. Each project keeps its own simulation and rendering loop.
(() => {
  if (window.Guilda) return;
  const root = new URL('../', document.currentScript.src);
  const editable = 'input,textarea,select,[role="textbox"],[contenteditable]:not([contenteditable="false"])';
  const ui = 'button,a[href],summary,[role="button"],[role="slider"],[data-guilda-ui]';
  const held = new Map();
  let session = null;
  function context(e) {
    const path = e.composedPath().filter(n => n instanceof Element);
    if (path.some(n => n.matches(editable) || n.isContentEditable)) return 'form';
    if (path.some(n => n.matches(ui))) return 'navigation';
    if (document.querySelector('dialog[open],[aria-modal="true"]:not([hidden])')) return 'menu';
    return session ? 'xr' : 'game';
  }
  function accepts(e) {
    if (e.defaultPrevented || e.isComposing || e.keyCode === 229 || e.altKey || e.metaKey ||
        (e.ctrlKey && !e.code.startsWith('Control')) || e.key === 'Tab') return false;
    if (session) return false;
    const mode = context(e);
    if (mode === 'game') return true;
    // A clicked game button can keep focus. Preserve gameplay shortcuts but
    // leave native activation, links, sliders and the navigation bar alone.
    return mode === 'navigation' && e.target instanceof HTMLButtonElement &&
      !e.target.closest('[data-guilda-ui],form') && !['Enter',' '].includes(e.key);
  }
  function reset() {
    held.clear();
    axes.clear();
    window.dispatchEvent(new Event('guilda-reset'));
  }
  function action(key, source, down) {
    const sources = held.get(key) || new Set();
    if (down) sources.add(source);
    else sources.delete(source);
    if (sources.size) held.set(key, sources);
    else held.delete(key);
    return sources.size > 0;
  }
  addEventListener('blur', reset);
  addEventListener('pagehide', reset);
  document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
  document.addEventListener('focusin', e => {
    if (context(e) === 'form') reset();
  });
  const virtual = new WeakSet();
  const axes = new Map();
  function axis(name, x, y, dead = .16) {
    const distance = Math.hypot(x, y);
    if (distance <= dead) { axes.delete(name); return [0, 0]; }
    const factor = (Math.min(1, distance) - dead) / ((1 - dead) * distance);
    const value = [x * factor, y * factor];
    axes.set(name, value);
    return value;
  }
  function send(event) {
    virtual.add(event);
    window.dispatchEvent(event);
  }
  function key(event, down, name = event.code) {
    return action(name, virtual.has(event) ? 'pad' : 'key:' + (event.code || event.key), down);
  }
  function bindButton(button, update) {
    const change = (e, down) => {
      if (down) {
        e.preventDefault();
        button.setPointerCapture(e.pointerId);
      }
      const active = action(button.dataset.key, 'pointer:' + e.pointerId, down);
      update(active);
    };
    button.addEventListener('pointerdown', e => change(e, true));
    for (const type of ['pointerup','pointercancel','lostpointercapture']) {
      button.addEventListener(type, e => change(e, false));
    }
  }
  window.screen.orientation?.addEventListener?.('change', reset);
  addEventListener('orientationchange', reset);
  const destinations = new Map([
    ['catalog', 'index.html'], ['help', 'ajuda-desempenho.html'],
    ['cookie', 'cookie.html'], ['iris', 'projetos/IRIS_Intro.html'],
    ['ferrugem', 'projetos/Ferrugem_Intro.html'],
    ['truck', 'projetos/Truck_Lab_Rota_de_Entrega_V04_Motor.html'],
    ['marcelo', 'projetos/Alem_do_Render_V02_WebXR.html']
  ]);
  function route(id) {
    const url = new URL(destinations.get(id) || destinations.get('catalog'), root);
    url.searchParams.set('lang', new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'pt');
    if (id === 'catalog' || !destinations.has(id)) url.searchParams.set('portfolio','1');
    return url.href;
  }
  let phase = 'idle', previousFocus;
  function transition(next) {
    phase = next;
    dispatchEvent(new CustomEvent('guilda-xr', {detail:next}));
  }
  function finish(active) {
    if (!active || active !== session) return;
    session = null;
    reset();
    transition('idle');
    const target = previousFocus;
    queueMicrotask(() => {
      if (phase === 'idle' && target?.isConnected && !target.disabled) target.focus?.({preventScroll:true});
    });
  }
  function attach(active) {
    session = active;
    reset();
    transition('active');
    if (active instanceof Element) return;
    active.addEventListener('end', () => finish(active), {once:true});
    active.addEventListener('visibilitychange', () => {
      if (session !== active) return;
      reset();
      transition(active.visibilityState === 'visible' ? 'active' : 'suspended');
    });
  }
  async function requestXR(mode, options) {
    if (phase !== 'idle') throw new Error('XR em uso');
    if (!isSecureContext || !navigator.xr?.requestSession) throw new Error('WebXR indisponível');
    previousFocus = document.activeElement;
    transition('requesting');
    try {
      const active = await navigator.xr.requestSession(mode,options);
      attach(active);
      return active;
    } catch (error) {
      transition('idle');
      throw error;
    }
  }
  function modelXR(viewer,status) {
    if (status === 'session-started' && !session) {
      previousFocus = document.activeElement;
      attach(viewer);
    } else if (status === 'not-presenting' || status === 'failed') finish(viewer);
  }
  addEventListener('pagehide', () => {
    const active = session;
    if (!active) return;
    finish(active);
    if (active.end) Promise.resolve(active.end()).catch(()=>{});
  });
  window.Guilda = { requestXR, modelXR, get phase(){return phase}, route, axis, readAxis: name => axes.get(name)?.slice() || [0,0], send, key, bindButton, context, accepts, reset, action, root };
})();
