/* Upright, depth-sorted cards. Interaction reference:
 https://21st.dev/@olovajs/components/orbiting-carousel-with-animated-icons */
(() => {
  'use strict';
  const scene = document.querySelector('.project-scene');
  const orbit = document.querySelector('.project-orbit');
  const readout = document.querySelector('#project-current');
  const pauseButton = document.querySelector('#orbit-pause');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const accents = ['#76d8e4','#bea5f4','#efbc76','#83cdb1','#f0a9c6','#8eb5ef','#d6ca83','#b7a5d9'];
  const icons = [
    'M6 18H18V34H6ZM30 6H42V22H30ZM30 30H42V42H30ZM18 26H24V14H30M24 26V36H30',
    'M6 6V42H42M12 34L20 26 28 30 40 12',
    'M12 12H36V36H12ZM18 18H21M27 18H30M18 29H30M24 4V12M20 4H28M4 20H12M36 20H44',
    'M6 10H42V38H6ZM6 18H42M12 25H22M12 31H18M28 25H36V32H28',
    'M12 10L4 24 12 38M36 10L44 24 36 38M28 6L20 42',
    'M6 36V26H14V36M20 36V18H28V36M34 36V8H42V36M4 42H44',
    'M8 8H20V20H8ZM28 8H40V20H28ZM8 28H20V40H8ZM28 28H40V40H28',
    'M8 10H40V38H8ZM15 18H33M15 24H33M15 30H26'
  ];
  const cards = accents.map((accent,index) => {
    const number = String(index+1).padStart(2,'0');
    const slot = document.createElement('div');
    slot.className = 'orbit-slot';
    slot.dataset.category = index < 3 ? 'dashboard' : index < 6 ? 'ml' : 'ai';
    slot.dataset.number = number;
    slot.style.setProperty('--card-accent',accent);
    slot.innerHTML = `<button class="playing-card" aria-label="Project ${number}, placeholder" aria-pressed="false"><span class="card-corner" aria-hidden="true">${number}</span><span class="placeholder-art" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="${icons[index]}"/></svg></span><span class="project-name">Project ${number}</span><span class="card-placeholder">Placeholder</span><span class="card-corner card-corner-bottom" aria-hidden="true">${number}</span></button>`;
    orbit.append(slot);
    return slot;
  });
  const categories = {dashboard:'Dashboards', ml:'Machine Learning', ai:'Agentic AI'};
  const categoryButtons = [...document.querySelectorAll('[data-category]')].filter(el => el.tagName === 'BUTTON');
  let category = 'dashboard';
  let activeCards = cards.filter(card => card.dataset.category === category);
  let step = Math.PI*2/activeCards.length;
  let angle = Math.PI/2, offset = 0, targetOffset = 0;
  let radius = 400, verticalRadius = 70, launchY = 0;
  let hovered = null, focused = null, selected = null, paused = false;
  let last = 0, start = null, frame = 0, current = -1;
  function resize() {
    const firstCard = activeCards[0];
    radius = Math.min(416,(scene.clientWidth-firstCard.offsetWidth)/2-12);
    verticalRadius = innerWidth <= 700 ? 70 : innerHeight <= 850 ? 55 : 70;
    const cabinet = document.querySelector('.project-cabinet');
    const drawer = document.querySelector('.drawer-bay.is-open');
    // Emerge from the chosen drawer, then wrap around the cabinet's upper body.
    launchY = cabinet.offsetTop + drawer.offsetTop + drawer.offsetHeight*.5 - parseFloat(getComputedStyle(firstCard).top);
    scene.style.setProperty('--orbit-width',`${radius*2}px`);
    wake();
  }
  function select(index) {
    selected = selected === index ? null : index;
    cards.forEach((card,i) => {
      card.classList.toggle('is-selected',i === selected);
      card.firstElementChild.setAttribute('aria-pressed',String(i === selected));
    });
    wake();
  }
  function openCategory(next) {
    if (selected !== null) select(selected);
    category = next;
    activeCards = cards.filter(card => card.dataset.category === category);
    cards.forEach(card => {
      card.hidden = card.dataset.category !== category;
      card.style.opacity = '0';
    });
    categoryButtons.forEach(button => {
      const active = button.dataset.category === category;
      button.setAttribute('aria-pressed',String(active));
      button.closest('.drawer-bay')?.classList.toggle('is-open',active);
    });
    document.querySelector('#category-status').textContent = `${categories[category]} · ${activeCards.length} placeholder cards`;
    orbit.setAttribute('aria-label',`${categories[category]} placeholder project cards`);
    hovered = focused = null;
    angle = Math.PI/2;
    offset = targetOffset = 0;
    start = null; last = 0; current = -1;
    step = Math.PI*2/activeCards.length;
    resize();
  }
  categoryButtons.forEach(button => button.addEventListener('click',() => openCategory(button.dataset.category)));
  function rotate(direction) {
    if (selected !== null) select(selected);
    targetOffset += direction*step;
    wake();
  }
  cards.forEach((card,index) => {
    card.addEventListener('pointerenter',event => { if(event.pointerType !== 'touch') { hovered=index; wake(); } });
    card.addEventListener('pointerleave',() => { hovered=null; wake(); });
    card.addEventListener('focusin',() => { focused=index; wake(); });
    card.addEventListener('focusout',() => { focused=null; wake(); });
    card.firstElementChild.addEventListener('click',() => select(index));
  });
  document.querySelector('#orbit-prev').addEventListener('click',() => rotate(1));
  document.querySelector('#orbit-next').addEventListener('click',() => rotate(-1));
  pauseButton.addEventListener('click',() => {
    paused=!paused;
    pauseButton.setAttribute('aria-pressed',String(paused));
    pauseButton.textContent=paused ? 'Resume rotation' : 'Pause rotation';
    wake();
  });
  scene.closest('main').addEventListener('keydown',event => {
    if(event.altKey || event.ctrlKey || event.metaKey) return;
    if(event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault(); rotate(event.key === 'ArrowRight' ? -1 : 1);
    }
    if(event.key === 'Escape' && selected !== null) select(selected);
  });
  function tick(now) {
    frame=0;
    if(document.hidden) { last=0; return; }
    if(start === null) start=now;
    const dt=last ? Math.min((now-last)/1000,.05) : 0;
    last=now;
    const elapsed=(now-start)/1000;
    const held=hovered !== null || focused !== null || selected !== null || paused;
    if(!reduced.matches && !held && elapsed>2.8) angle+=dt*.085;
    offset+=(targetOffset-offset)*(reduced.matches ? 1 : 1-Math.exp(-dt*6));
    if(Math.abs(targetOffset-offset)<.0001) offset=targetOffset;
    let nearest=0, nearestDistance=Infinity;
    activeCards.forEach((card,orbitIndex) => {
      const index=cards.indexOf(card);
      const theta=angle+offset+orbitIndex*step;
      const depth=Math.sin(theta);
      const progress=reduced.matches ? 1 : Math.max(0,Math.min(1,(elapsed-.85-orbitIndex*.085)/1.1));
      const ease=1-(1-progress)**3;
      const bob=reduced.matches || held ? 0 : Math.sin(elapsed*1.7+index*1.9)*4;
      const x=Math.cos(theta)*radius*ease;
      const y=(depth*verticalRadius+bob)*ease+launchY*(1-ease)-Math.sin(progress*Math.PI)*65;
      const scale=(.74+.32*(depth+1)/2)*(.2+.8*ease);
      card.style.transform=`translate(${x}px,${y}px) perspective(900px) rotateY(${-Math.cos(theta)*22*ease}deg) rotate(${Math.cos(theta)*7*ease}deg) scale(${scale})`;
      card.classList.toggle('is-front',depth>=0);
      card.style.opacity=String(Math.min(1,progress*5));
      card.style.pointerEvents=progress>.6 ? '' : 'none';
      card.style.zIndex=String(depth>=0 ? 20+Math.round(depth*10) : 5+Math.round((depth+1)*3));
      const distance=Math.abs(Math.atan2(Math.sin(theta-Math.PI/2),Math.cos(theta-Math.PI/2)));
      if(distance<nearestDistance) { nearestDistance=distance; nearest=index; }
    });
    const active=selected ?? focused ?? hovered ?? nearest;
    if(active !== current) { readout.textContent=`Project ${String(active+1).padStart(2,'0')}`; current=active; }
    if(elapsed>.7) document.body.classList.add('cards-launched');
    if(!reduced.matches || offset !== targetOffset) frame=requestAnimationFrame(tick);
  }
  function wake() { if(!frame && !document.hidden) frame=requestAnimationFrame(tick); }
  document.addEventListener('visibilitychange',() => { last=0; wake(); });
  addEventListener('resize',resize);
  reduced.addEventListener('change',() => { last=0; wake(); });
  openCategory(category);
})();
