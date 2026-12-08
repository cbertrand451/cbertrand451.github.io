/* The desk always uses uniform scale. Entry is a single, non-scrubbable animation. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const world = $('.desk-world'), screen = $('.monitor'), target = $('.monitor-target');
  const welcome = $('.welcome'), controls = $('.opening-controls'), back = $('.return-desk');
  const fixture = $('.fixture-target'), lightSwitch = $('.light-switch');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = x => Math.max(0, Math.min(1, x));
  const mix = (a,b,t) => a+(b-a)*t;
  const ease = t => t*t*(3-2*t);
  const remember = (key,value) => {try {if(value===null)sessionStorage.removeItem(key);else sessionStorage.setItem(key,value);} catch {}};
  const recall = key => {try {return sessionStorage.getItem(key);} catch {return null;}};
  let state = 'desk', progress = 0, frame = 0, navigationPending = false, flutterTimer;
  let userReduced = recall('portfolio-motion') === 'reduced';
  const reduced = () => motion.matches || userReduced;

  function updateMotion() {
    document.body.classList.toggle('reduce-motion',reduced());
    $('.motion-toggle').setAttribute('aria-pressed',String(reduced()));
    $('.motion-toggle').textContent = reduced() ? 'Motion reduced' : 'Reduce motion';
    $('.motion-toggle').disabled = motion.matches;
  }

  function render() {
    const w = document.documentElement.clientWidth, h = innerHeight, mobile = w < 701;
    const margin = mobile ? 12 : 28, bottom = mobile ? 35 : 38;
    const sw = w-margin*2, sh = h-margin-bottom;
    const startScale = Math.min(w*(mobile ? .96 : .80)/1670,h*(mobile ? .57 : .74)/942);
    const startX = (w-1670*startScale)/2, startY = h*.56-942*startScale/2;
    const t = ease(progress);
    const endScale = Math.min(sw/219,sh/133);
    const scale = startScale*Math.pow(endScale/startScale,t);
    const endX = w/2-698*endScale, endY = h/2-432*endScale;
    // One shared scale for x and y: artwork proportions cannot stretch.
    const x = mix(startX,endX,t), y = mix(startY,endY,t);
    world.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
    world.style.opacity = String(1-ease(clamp((progress-.20)/.57)));
    Object.assign(screen.style,{
      left:`${margin}px`,top:`${margin}px`,width:`${sw}px`,height:`${sh}px`,
      transform:`scale(${mix(.95,1,t)})`,opacity:String(ease(clamp((progress-.32)/.56)))
    });
    screen.style.setProperty('--detail-opacity',1);
    const deskVisible = state === 'desk';
    welcome.style.opacity = String(1-clamp(progress*4));
    welcome.setAttribute('aria-hidden',String(!deskVisible));
    controls.style.opacity = String(1-clamp(progress*4));
    controls.inert = !deskVisible;
    controls.style.visibility = progress > .3 ? 'hidden' : 'visible';
    Object.assign(target.style,{
      left:`${startX+589*startScale}px`,top:`${startY+365*startScale}px`,
      width:`${219*startScale}px`,height:`${133*startScale}px`
    });
    Object.assign(fixture.style,{
      left:`${startX+368*startScale}px`,top:`${startY+120*startScale}px`,
      width:`${427*startScale}px`,height:`${60*startScale}px`
    });
    target.hidden = !deskVisible;fixture.hidden = !deskVisible;
    const inside = state === 'monitor';
    screen.classList.toggle('ready',inside);screen.inert = !inside;
    screen.setAttribute('aria-hidden',String(!inside));back.hidden = !inside;
    document.body.classList.toggle('inside-monitor',inside);
    document.body.classList.toggle('entering-monitor',state === 'entering');
  }

  function settle(focus = true) {
    cancelAnimationFrame(frame);state = 'monitor';progress = 1;
    remember('portfolio-view','monitor');render();
    if(focus)screen.focus({preventScroll:true});
  }
  function enter() {
    if(state !== 'desk')return;
    if(reduced()){settle();return;}
    state = 'entering';const started = performance.now();
    function advance(now) {
      progress = clamp((now-started)/1000);render();
      if(progress < 1)frame = requestAnimationFrame(advance);else settle();
    }
    frame = requestAnimationFrame(advance);
  }
  lightSwitch.addEventListener('click',() => {
    const on = lightSwitch.getAttribute('aria-checked') !== 'true';
    lightSwitch.setAttribute('aria-checked',String(on));
    lightSwitch.querySelector('strong').textContent = on ? 'ON' : 'OFF';
    document.body.classList.toggle('warm',!on);remember('portfolio-light',on ? 'cool' : 'amber');
  });
  fixture.addEventListener('click',() => {
    clearTimeout(flutterTimer);if(reduced())return;
    document.body.classList.add('fixture-flutter');
    flutterTimer = setTimeout(() => document.body.classList.remove('fixture-flutter'),180);
  });
  $('.enter-button').addEventListener('click',enter);
  target.addEventListener('click',enter);
  $('.skip-link').addEventListener('click',e => {e.preventDefault();settle();});
  back.addEventListener('click',() => {
    cancelAnimationFrame(frame);state = 'desk';progress = 0;remember('portfolio-view',null);
    if(location.hash === '#portfolio')history.replaceState(null,'',location.pathname+location.search);
    render();target.focus({preventScroll:true});
  });
  document.querySelectorAll('.bar').forEach(link => {
    link.setAttribute('aria-label',link.querySelector('.bar-caption').textContent);
    link.addEventListener('click',e => {
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      if(navigationPending){e.preventDefault();return;}
      if(state !== 'monitor')return;
      remember('portfolio-view','monitor');if(reduced())return;
      e.preventDefault();navigationPending = true;
      const face = link.querySelector('.bar-face').getBoundingClientRect(), wipe = $('.page-wipe');
      Object.assign(wipe.style,{left:`${face.left}px`,top:`${face.top}px`,width:`${face.width}px`,height:`${face.height}px`,borderColor:link.style.getPropertyValue('--accent')});
      requestAnimationFrame(() => {wipe.classList.add('active');requestAnimationFrame(() => Object.assign(wipe.style,{left:'0px',top:'0px',width:`${innerWidth}px`,height:`${innerHeight}px`}));});
      setTimeout(() => location.assign(link.href),480);
    });
  });
  $('.motion-toggle').addEventListener('click',() => {
    userReduced = !userReduced;remember('portfolio-motion',userReduced ? 'reduced' : 'full');updateMotion();
    if(reduced() && state === 'entering')settle();
  });
  motion.addEventListener('change',() => {updateMotion();if(reduced()&&state==='entering')settle();});
  addEventListener('resize',render);
  addEventListener('pageshow',() => {
    navigationPending = false;$('.page-wipe').classList.remove('active');
    if(recall('portfolio-view') === 'monitor')settle(false);else render();
  });
  if(recall('portfolio-light') === 'amber'){
    document.body.classList.add('warm');lightSwitch.setAttribute('aria-checked','false');lightSwitch.querySelector('strong').textContent = 'OFF';
  }
  if(location.hash === '#portfolio'||recall('portfolio-view') === 'monitor')settle(false);
  updateMotion();render();
})();
