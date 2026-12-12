/* Centered monitor art, native stationary greeting, and subtle scene dimming. */
(() => {
  'use strict';
  const hint = document.querySelector('.scroll-hint');
  const scene = document.querySelector('.room-scene');
  const art = scene.querySelector('.room-art');
  const greeting = document.querySelector('#greeting');
  const root = document.documentElement;
  function alignGreeting() {
    // Coordinates are measured in each uncropped source image, not viewport ratios.
    const ratio = art.naturalWidth && art.naturalHeight ? art.naturalWidth/art.naturalHeight : 16/9;
    const renderedHeight = scene.clientWidth/ratio;
    const mobile = art.currentSrc.includes('desk-shadow-mobile');
    const display = mobile ? {x:.481408,y:.403064,width:.63745} : {x:.5,y:.428699,width:.555635};
    // Move the artwork to the stationary heading, never the heading to the artwork.
    const sceneTop = innerHeight*.5-renderedHeight*display.y;
    scene.style.top = `${sceneTop}px`;
    scene.style.transform = `translateX(${scene.clientWidth*(.5-display.x)}px)`;
    root.style.setProperty('--opening-height',`${Math.max(innerHeight*1.4,sceneTop+renderedHeight+innerHeight*.3)}px`);
    // Keep the whole live greeting inside the display even on small/narrow frames.
    root.style.setProperty('--greeting-fit-size','1000px');
    const width = greeting.querySelector('span').getBoundingClientRect().width;
    const allowed = scene.clientWidth*display.width*.88;
    if(width>allowed){
      const size = parseFloat(getComputedStyle(greeting).fontSize)*allowed/width;
      root.style.setProperty('--greeting-fit-size',`${size}px`);
    }
    const halfHeight = greeting.getBoundingClientRect().height/2;
    root.style.setProperty('--greeting-half-height',`${halfHeight}px`);
    if (root.classList.contains('home-return')) {
      const portfolio = document.querySelector('#portfolio');
      const paragraphHeight = portfolio.querySelector('.intro').getBoundingClientRect().height;
      const paragraphGap = parseFloat(getComputedStyle(portfolio).paddingTop);
      const blockHeight = halfHeight*2 + paragraphGap + paragraphHeight;
      const headingTop = Math.max(24, (innerHeight - blockHeight)/2);
      const inset = headingTop + halfHeight*2;
      root.style.setProperty('--home-return-inset', `${inset}px`);
      // Keep the image's bottom just above this centered landing, including short screens.
      const clearance = inset + 24;
      root.style.setProperty('--opening-height',`${Math.max(innerHeight*1.4,sceneTop+renderedHeight+clearance)}px`);
    }
    syncHint();
  }
  function syncHint() {
    const hidden = scrollY > 120;
    hint.classList.toggle('is-hidden',hidden);
    hint.setAttribute('aria-hidden',String(hidden));
    hint.tabIndex = hidden ? -1 : 0;
    // A restrained 18% scroll dim softens the image while preserving the approved motion.
    scene.style.opacity = String(1-.18*Math.max(0,Math.min(1,scrollY/(innerHeight*.55))));
  }
  addEventListener('scroll',syncHint,{passive:true});
  addEventListener('resize',() => {alignGreeting();syncHint();});
  art.addEventListener('load',alignGreeting);
  document.fonts.ready.then(alignGreeting);
  // Finish layout and jump behind the opaque pixel cover, never smooth-scroll
  // through the artwork or restore the last selected bell on a return visit.
  window.positionHomeReturn = (returning = false) => {
    if (returning) root.classList.add('home-return');
    if (!root.classList.contains('home-return')) return;
    alignGreeting();
    document.querySelector('#portfolio').scrollIntoView({ behavior: 'instant', block: 'start' });
    syncHint();
  };
  window.homeReady = Promise.allSettled([art.decode(), document.fonts.ready]).then(() => {
    alignGreeting();
    window.positionHomeReturn();
  });
  // Native fragment navigation runs around load; repeat the same instant landing
  // after it, so a slow image/font cannot move the introduction during the reveal.
  addEventListener('load', () => window.positionHomeReturn());
  alignGreeting();
  window.positionHomeReturn();
  syncHint();
  document.querySelectorAll('.bar').forEach(link => {
    link.setAttribute('aria-label',link.querySelector('.bar-caption').textContent);
  });
})();

