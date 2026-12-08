/* Centered monitor art, native stationary greeting, and subtle scene dimming. */
(() => {
  'use strict';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let navigating = false;
  const reduced = () => motion.matches;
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
  alignGreeting();
  syncHint();
  document.querySelectorAll('.bar').forEach(link => {
    link.setAttribute('aria-label',link.querySelector('.bar-caption').textContent);
    link.addEventListener('click',event => {
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      if(navigating){event.preventDefault();return;}
      if(reduced())return;
      event.preventDefault();navigating = true;
      const rect = link.querySelector('.bar-face').getBoundingClientRect();
      const wipe = document.querySelector('.page-wipe');
      Object.assign(wipe.style,{left:`${rect.left}px`,top:`${rect.top}px`,width:`${rect.width}px`,height:`${rect.height}px`,borderColor:link.style.getPropertyValue('--accent')});
      requestAnimationFrame(() => {
        wipe.classList.add('active');
        requestAnimationFrame(() => Object.assign(wipe.style,{left:'0px',top:'0px',width:`${innerWidth}px`,height:`${innerHeight}px`}));
      });
      setTimeout(() => location.assign(link.href),480);
    });
  });
  addEventListener('pageshow',() => {navigating = false;document.querySelector('.page-wipe').classList.remove('active');});
})();

