/* A shared top-to-bottom pixel wave bridges the two documents without a flash. */
(() => {
  'use strict';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const homePath = new URL('../', document.currentScript.src).pathname;
  const onHome = location.pathname === homePath || location.pathname === `${homePath}index.html`;
  if (onHome && (location.hash === '#portfolio' || history.state?.portfolioReturn)) {
    document.documentElement.classList.add('home-return');
    history.scrollRestoration = 'manual';
  }
  let canvas, context, frame, timer;
  let columns, rows, tile;
  let lastProgress = 0, revealing = false;
  let navigating = false;
  const duration = 850;

  function draw(progress) {
    lastProgress = progress;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#000';
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        // Stable scattered edge; the bulk of the wave always travels downward.
        const noise = ((x * 73 + y * 151 + x * y * 17) % 101) / 101;
        const threshold = (y / rows) * .78 + noise * .22;
        if (revealing ? progress < threshold : progress >= threshold) {
          context.fillRect(x * tile, y * tile, tile, tile);
        }
      }
    }
  }
  function resize() {
    if (!canvas) return;
    // CSS-pixel squares remain crisp; no filtering or per-tile DOM elements.
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    tile = Math.max(18, Math.ceil(innerWidth / 48));
    columns = Math.ceil(innerWidth / tile);
    rows = Math.ceil(innerHeight / tile);
    draw(lastProgress);
  }
  function create(reveal) {
    clear();
    lastProgress = 0;
    revealing = reveal;
    canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.className = 'pixel-transition';
    Object.assign(canvas.style, {
      position: 'fixed', inset: '0', width: '100%', height: '100%',
      zIndex: '10000', pointerEvents: 'none', imageRendering: 'pixelated'
    });
    context = canvas.getContext('2d');
    if (!context) { canvas = null; return false; }
    resize();
    if (reveal) {
      context.fillStyle = '#000';
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    document.documentElement.append(canvas);
    return true;
  }
  function clear() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    canvas?.remove();
    canvas = null;
  }
  function finishReveal() {
    clear();
    document.documentElement.dataset.pixelReady = 'true';
    dispatchEvent(new Event('pixel-reveal-complete'));
  }
  function animate(done) {
    const start = performance.now();
    function tick(now) {
      if (!canvas) return;
      const progress = motion.matches ? 1 : Math.min(1, (now - start) / duration);
      draw(progress);
      if (progress < 1) frame = requestAnimationFrame(tick);
      else done();
    }
    frame = requestAnimationFrame(tick);
  }
  function navigate(destination) {
    navigating = true;
    // Browser Back must land at the introduction too, even after leaving a clean URL.
    if (onHome) history.replaceState({ ...history.state, portfolioReturn: true }, '');
    if (motion.matches || !create(false)) { location.assign(destination); return; }
    let committed = false;
    const commit = () => {
      if (committed) return;
      committed = true;
      clearTimeout(timer);
      location.assign(destination);
    };
    // Navigation must complete even if animation frames are interrupted.
    timer = setTimeout(commit, duration + 400);
    animate(commit);
  }
  // Support a previously cached homepage handler during a deployed-script update.
  window.educationPixelTransition = navigate;
  // Delegation makes this the default for internal links on current and future pages.
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    if (/\.[^/]+$/.test(url.pathname) && !/\.html?$/i.test(url.pathname)) return;
    event.preventDefault();
    if (!navigating) navigate(url.href);
  });

  if (!motion.matches && create(true)) {
    // The opaque canvas is installed in the head, before any content can paint.
    // A failed image/font request must never leave the visitor behind a curtain.
    timer = setTimeout(finishReveal, 6000);
    document.addEventListener('DOMContentLoaded', async () => {
      const hero = document.querySelector('img[fetchpriority="high"], .room-art');
      await Promise.race([
        Promise.allSettled([hero?.decode(), document.fonts.ready, window.homeReady]),
        new Promise(resolve => setTimeout(resolve, 3000))
      ]);
      if (canvas && !navigating) requestAnimationFrame(() => {
        if (canvas && !navigating) {
          window.positionHomeReturn?.();
          animate(finishReveal);
        }
      });
    }, { once: true });
  } else {
    document.addEventListener('DOMContentLoaded', finishReveal, { once: true });
  }
  addEventListener('resize', resize);
  addEventListener('pageshow', event => {
    navigating = false;
    if (event.persisted) {
      clear();
      window.positionHomeReturn?.(true);
      if (!motion.matches && create(true)) animate(finishReveal);
    }
  });
})();
