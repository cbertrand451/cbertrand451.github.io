/* Touch previews are separate from navigation; hero behavior lives in home.js. */
(() => {
  'use strict';
  const nav = document.querySelector('.bell-nav');
  const bars = [...nav.querySelectorAll('.bar')];
  const curve = nav.querySelector('.bell-line path');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktopHover = matchMedia('(hover: hover) and (min-width: 701px)');
  let selected = null;
  let hovered = null, focused = null, active = null;
  let frame = 0, lastTime = 0;
  const levels = bars.map(() => .44);
  const points = Array.from({length:126}, () => 208);
  const levelAt = (x, index) => index < 0 ? .44 : .2 + .74 * Math.exp(-.5 * ((x-(index+.5)/5)/.25)**2);
  function animate(time) {
    const dt = lastTime ? Math.min(64,time-lastTime) : 16.7;
    lastTime = time;
    const blend = reduced.matches ? 1 : 1-Math.exp(-dt/110);
    const index = bars.indexOf(active);
    let remaining = 0;
    bars.forEach((bar,i) => {
      const target = levelAt((i+.5)/5,index);
      levels[i] += (target-levels[i])*blend;
      remaining = Math.max(remaining,Math.abs(target-levels[i])*400);
      bar.style.setProperty('--level',`${levels[i]*100}%`);
    });
    let path = '';
    points.forEach((value,i) => {
      const target = 400-levelAt(i/125,index)*400-16;
      points[i] += (target-value)*blend;
      remaining = Math.max(remaining,Math.abs(target-points[i]));
      const y = Math.round(points[i]/4)*4;
      path += i ? ` H${i*8} V${y}` : `M0 ${y}`;
    });
    curve.setAttribute('d',path);
    if (remaining > .03) frame=requestAnimationFrame(animate);
    else { frame=0; lastTime=0; }
  }
  function update() {
    const next = selected || focused || hovered;
    if (active && active !== next) {
      const previous = active;
      previous.classList.add('is-leaving');
      clearTimeout(previous.leaveTimer);
      previous.leaveTimer = setTimeout(() => previous.classList.remove('is-leaving'),700);
    }
    active = next;
    active?.classList.remove('is-leaving');
    nav.classList.toggle('has-preview',Boolean(active));
    bars.forEach(bar => bar.classList.toggle('is-active',bar===active));
    if (!frame) frame=requestAnimationFrame(animate);
  }
  function preview(link) {
    selected = link;
    bars.forEach(bar => {
      const active = bar === link;
      bar.classList.toggle('is-preview', active);
      const label = bar.querySelector('.bar-caption').textContent;
      bar.setAttribute('aria-label', active ? `${label}; tap again to open` : label);
    });
    update();
  }
  bars.forEach(bar => {
    bar.addEventListener('pointerenter',event => {
      if (event.pointerType === 'mouse' && desktopHover.matches) { hovered=bar; update(); }
    });
    bar.addEventListener('pointerleave',() => { if(hovered===bar) { hovered=null; update(); } });
  });
  nav.addEventListener('focusin',event => {
    const bar=event.target.closest('.bar');
    if(bar?.matches(':focus-visible')) { focused=bar; update(); }
  });
  nav.addEventListener('focusout',() => { focused=null; update(); });
  nav.addEventListener('click', event => {
    const link = event.target.closest('.bar');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Enter and assistive-technology activation follow the link directly.
    const touch = event.detail !== 0 && (event.pointerType === 'touch' || matchMedia('(hover: none), (max-width: 700px)').matches);
    if (touch && selected !== link) {
      event.preventDefault();
      event.stopImmediatePropagation();
      preview(link);
    }
  }, true);
  document.addEventListener('pointerdown', event => {
    if (!nav.contains(event.target)) preview(null);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { hovered=null; focused=null; preview(null); document.activeElement?.blur(); }
  });
  reduced.addEventListener('change',update);
  desktopHover.addEventListener('change',() => { hovered=null; update(); });
  addEventListener('pageshow', () => preview(null));
  update();
})();
