/* Upright, depth-sorted cards. Interaction reference:
 https://21st.dev/@olovajs/components/orbiting-carousel-with-animated-icons */
(() => {
  'use strict';
  const scene = document.querySelector('.project-scene');
  const orbit = document.querySelector('.project-orbit');
  const readout = document.querySelector('#project-current');
  const pauseButton = document.querySelector('#orbit-pause');
  const cabinet = document.querySelector('.project-cabinet');
  const viewer = document.querySelector('#card-viewer');
  const viewerArt = document.querySelector('#viewer-art');
  const projectLinks = [...document.querySelectorAll('.project-directory a')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const accents = ['#76d8e4','#bea5f4','#efbc76','#83cdb1','#f0a9c6','#8eb5ef','#d6ca83','#b7a5d9','#8f3f52','#70a5a6','#8fae87'];
  // Every designed card owns its category, readout and one- or two-color lighting.
  const cardThemes = [
    {title:'Illini Basketball Dashboard', category:'dashboard', label:'Dashboard', glow:['#f58236','#7394bf']},
    {title:'Sea Turtle Tracker', category:'dashboard', label:'Dashboard', glow:['#b7a17d','#507f7c']},
    {title:'CrowdCue', category:'dashboard', label:'Music app', glow:['#1db954']},
    {title:'Independent Study', category:'ml', label:'Lesson series', glow:['#dc7338','#e8d5ac']},
    {title:'Big Ten Fight Songs', category:'dashboard', label:'Dashboard', glow:['#0085ce','#e0e4e7']},
    {title:'Morse Rhythm Generator', category:'dashboard', label:'Rhythm tool', glow:['#5e6973','#c5a572']},
    {title:'Bulls Draft Analysis', category:'ml', label:'Data pipeline · ML', glow:['#ce1230','#eee6d7']},
    {title:'IS 310: Culture as Data', category:'dashboard', label:'Coursework collection', glow:['#a38aaa','#8d9875']},
    {title:'Top 10 Tracker · IS 340', category:'dashboard', label:'Class proposal', glow:['#8f3f52','#e5d4b6']},
    {title:'Education & Income · IS 477', category:'dashboard', label:'Data pipeline', glow:['#70a5a6','#b0b7bf']},
    {title:'Tennis & YouTube Sentiment', category:'ml', label:'NLP · sentiment analysis', glow:['#8fae87','#c54d49']},
  ];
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
    slot.dataset.category = cardThemes[index]?.category ?? (index < 3 ? 'dashboard' : index < 6 ? 'ml' : 'ai');
    slot.dataset.number = number;
    slot.dataset.title = cardThemes[index]?.title ?? `Project ${number}`;
    slot.style.setProperty('--card-accent',accent);
    slot.innerHTML = `<button class="playing-card" aria-label="Project ${number}, placeholder" aria-pressed="false"><span class="card-corner" aria-hidden="true">${number}</span><span class="placeholder-art" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="${icons[index]}"/></svg></span><span class="project-name">Project ${number}</span><span class="card-placeholder">Placeholder</span><span class="card-corner card-corner-bottom" aria-hidden="true">${number}</span></button>`;
    if (index === 0) {
      slot.style.setProperty('--card-accent','#587ca0');
      slot.innerHTML = '<button class="playing-card illini-card" aria-label="Illini Basketball Dashboard, hold card" aria-pressed="false"><img class="illini-card-art" src="../assets/art/illini-basketball-card-v03.png" alt="" decoding="async"><span class="project-name"><span>Illini Basketball</span><span>Dashboard</span></span></button>';
    }
    if (index === 1) {
      slot.style.setProperty('--card-accent','#a59677');
      slot.innerHTML = '<button class="playing-card turtle-card" aria-label="Sea Turtle Tracker, hold card" aria-pressed="false"><img class="turtle-card-art" src="../assets/art/sea-turtle-card-v05.png" alt="" decoding="async"><span class="sr-only">Sea Turtle Tracker</span></button>';
    }
    if (index === 2) {
      slot.style.setProperty('--card-accent','#1db954');
      slot.innerHTML = '<button class="playing-card crowdcue-card" aria-label="CrowdCue, hold card" aria-pressed="false"><img class="crowdcue-card-art" src="../assets/art/crowdcue-card-v02.png" alt="" decoding="async"><span class="sr-only">CrowdCue</span></button>';
    }
    if (index === 3) {
      slot.style.setProperty('--card-accent','#c46b31');
      slot.innerHTML = '<button class="playing-card study-card" aria-label="Independent Study, hold card" aria-pressed="false"><img class="study-card-art" src="../assets/art/independent-study-card-v03.png" alt="" decoding="async"><span class="sr-only">Independent Study</span></button>';
    }
    if (index === 4) {
      slot.style.setProperty('--card-accent','#0085ce');
      slot.innerHTML = '<button class="playing-card fight-songs-card" aria-label="Big Ten Fight Songs, hold card" aria-pressed="false"><img class="fight-songs-card-art" src="../assets/art/big-ten-fight-songs-card-v05.png" alt="" decoding="async"><span class="sr-only">Big Ten Fight Songs</span></button>';
    }
    if (index === 5) {
      slot.style.setProperty('--card-accent','#c5a572');
      slot.innerHTML = '<button class="playing-card morse-card" aria-label="Morse Rhythm Generator, hold card" aria-pressed="false"><img class="morse-card-art" src="../assets/art/morse-rhythm-card-v02.png" alt="" decoding="async"><span class="sr-only">Morse Rhythm Generator</span></button>';
    }
    if (index === 6) {
      slot.style.setProperty('--card-accent','#ce1230');
      slot.innerHTML = '<button class="playing-card bulls-card" aria-label="Bulls Draft Analysis, hold card" aria-pressed="false"><img class="bulls-card-art" src="../assets/art/bulls-draft-card-v02.png" alt="" decoding="async"><span class="sr-only">Bulls Draft Analysis</span></button>';
    }
    if (index === 7) {
      slot.style.setProperty('--card-accent','#a38aaa');
      slot.innerHTML = '<button class="playing-card culture-card" aria-label="IS 310: Culture as Data, open card" aria-pressed="false"><img class="culture-card-art" src="../assets/art/culture-as-data-card-v01.png" alt="" decoding="async"><span class="sr-only">IS 310: Culture as Data</span></button>';
    }
    if (index === 8) {
      slot.innerHTML = '<button class="playing-card top-ten-card" aria-pressed="false"><img class="top-ten-card-art" src="../assets/art/top-ten-tracker-card-v02.png" alt="" decoding="async"><span class="sr-only">Top 10 Tracker · IS 340 Class Proposal</span></button>';
    }
    if (index === 9) {
      slot.innerHTML = '<button class="playing-card income-card" aria-pressed="false"><img class="income-card-art" src="../assets/art/education-income-card-v01.png" alt="" decoding="async"><span class="sr-only">Education &amp; Income · IS 477 Data Pipeline</span></button>';
    }
    if (index === 10) {
      slot.innerHTML = '<button class="playing-card tennis-card" aria-pressed="false"><img class="tennis-card-art" src="../assets/art/tennis-youtube-card-v01.svg" alt="" decoding="async"><span class="sr-only">Tennis &amp; YouTube Sentiment</span></button>';
    }
    slot.firstElementChild.setAttribute('aria-label',`${slot.dataset.title}, open card`);
    slot.firstElementChild.setAttribute('aria-haspopup','dialog');
    slot.firstElementChild.setAttribute('aria-controls','card-viewer');
    orbit.append(slot);
    return slot;
  });
  const categories = {all:'All projects', dashboard:'Dashboards', ml:'Machine Learning', ai:'Agentic AI'};
  const categoryButtons = [...document.querySelectorAll('[data-category]')].filter(el => el.tagName === 'BUTTON');
  let category = 'all';
  let activeCards = [...cards];
  // Progress runs in both directions, so filtering files unwanted cards away
  // while the remaining cards keep moving instead of replaying their entrance.
  const states = cards.map((card,index) => ({
    progress:0, visible:true, readyAt:performance.now()+850+index*85,
    phase:index*Math.PI*2/cards.length, phaseTarget:index*Math.PI*2/cards.length,
    launchY:0,
  }));
  let step = Math.PI*2/activeCards.length;
  let angle = Math.PI/2, offset = 0, targetOffset = 0;
  let radius = 400, verticalRadius = 70;
  let hovered = null, focused = null, selected = null, paused = false;
  // Restoring focus after the viewer closes must not hold the orbit again.
  let resumedFromViewer = false;
  let viewerAnimation = null, viewerClosing = false;
  let last = 0, start = null, frame = 0, current = -1;
  let glowCard;
  function updateCabinetGlow() {
    const keyboardFocus=focused !== null && cards[focused].firstElementChild.matches(':focus-visible') ? focused : null;
    const next=hovered ?? selected ?? keyboardFocus;
    if (next === glowCard) return;
    glowCard=next;
    const colors=next === null ? ['#dededb'] : cardThemes[next]?.glow ?? [accents[next]];
    cabinet.style.setProperty('--cabinet-glow-a',colors[0]);
    cabinet.style.setProperty('--cabinet-glow-b',colors[1] ?? colors[0]);
  }
  function resize() {
    radius = Math.min(416,(scene.clientWidth-parseFloat(getComputedStyle(cards[0]).width))/2-12);
    verticalRadius = innerWidth <= 700 ? 70 : innerHeight <= 850 ? 55 : 70;
    cards.forEach((card,index) => {
      const drawer=document.querySelector(`.drawer-front[data-category="${card.dataset.category}"]`).parentElement;
      states[index].launchY=cabinet.offsetTop+drawer.offsetTop+drawer.offsetHeight*.5-parseFloat(getComputedStyle(card).top);
    });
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
  function openCard(index) {
    resumedFromViewer=false;
    select(index);
    const source=cards[index].firstElementChild;
    const art=document.createElement('div');
    art.className=source.className;
    art.innerHTML=source.innerHTML;
    art.setAttribute('aria-hidden','true');
    viewerArt.replaceChildren(art);
    document.querySelector('#viewer-title').textContent=cardThemes[index].title;
    document.querySelector('#viewer-project-link').href=projectLinks[index].href;
    document.querySelector('#viewer-project-link').setAttribute('aria-label',`View ${cardThemes[index].title} project page`);
    viewer.style.setProperty('--viewer-accent',cardThemes[index].glow[0]);
    hovered=null;
    document.body.classList.add('card-viewer-open');
    viewer.showModal();
    if(!reduced.matches) {
      const from=source.getBoundingClientRect(), to=art.getBoundingClientRect();
      viewerAnimation=art.animate([
        {transform:orbitTransform(from,to),opacity:.5},
        {transform:'none',opacity:1}
      ],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'});
    }
    cards[index].classList.add('is-viewed');
  }
  function orbitTransform(from,to) {
    return `translate(${from.x+from.width/2-to.x-to.width/2}px,${from.y+from.height/2-to.y-to.height/2}px) scale(${from.width/to.width},${from.height/to.height})`;
  }
  async function closeCard() {
    if(!viewer.open || viewerClosing) return;
    viewerClosing=true;
    if(!reduced.matches && selected!==null) {
      const art=viewerArt.firstElementChild;
      // Measure again so returning also lands correctly after a viewport resize.
      const target=cards[selected].firstElementChild.getBoundingClientRect();
      const bounds=viewerArt.getBoundingClientRect();
      const current=getComputedStyle(art).transform;
      viewerAnimation?.cancel();
      viewer.classList.add('is-closing');
      viewerAnimation=art.animate([
        {transform:current,opacity:1},
        {transform:orbitTransform(target,bounds),opacity:1}
      ],{duration:380,easing:'cubic-bezier(.8,0,.8,.2)',fill:'forwards'});
      // Keep the modal and orbit hold until the card reaches its original slot.
      await viewerAnimation.finished.catch(() => {});
    }
    viewer.close();
  }
  document.querySelector('#viewer-close').addEventListener('click',closeCard);
  viewer.addEventListener('cancel',event => { event.preventDefault(); closeCard(); });
  viewer.addEventListener('click',event => { if(event.target===viewer) closeCard(); });
  viewer.addEventListener('close',() => {
    const previous=selected;
    viewerAnimation?.cancel();
    viewerAnimation=null;
    viewerClosing=false;
    viewer.classList.remove('is-closing');
    if(previous!==null) cards[previous].classList.remove('is-viewed');
    if(selected!==null) select(selected);
    document.body.classList.remove('card-viewer-open');
    resumedFromViewer=true;
    if(previous!==null) cards[previous].firstElementChild.focus({preventScroll:true});
    hovered=focused=null;
    wake();
  });
  function openCategory(next) {
    if (selected !== null) select(selected);
    category = next;
    activeCards = cards.filter(card => category === 'all' || card.dataset.category === category);
    cards.forEach((card,index) => {
      const state=states[index];
      const visible=activeCards.includes(card);
      if (visible !== state.visible) state.readyAt=performance.now();
      state.visible=visible;
      if (visible) {
        card.hidden=false;
        const target=activeCards.indexOf(card)*Math.PI*2/activeCards.length;
        // Pick the nearest equivalent angle to avoid a full lap on filtering.
        state.phaseTarget=state.phase+Math.atan2(Math.sin(target-state.phase),Math.cos(target-state.phase));
      }
      card.firstElementChild.tabIndex=visible ? 0 : -1;
    });
    categoryButtons.forEach(button => {
      const active = button.dataset.category === category;
      button.setAttribute('aria-pressed',String(active));
      button.closest('.drawer-bay')?.classList.toggle('is-open',category === 'all' || active);
    });
    document.querySelector('#category-status').textContent = categories[category];
    orbit.setAttribute('aria-label',`${categories[category]} project cards`);
    hovered = focused = null;
    current = -1;
    step = activeCards.length ? Math.PI*2/activeCards.length : 0;
    resize();
  }
  categoryButtons.forEach(button => button.addEventListener('click',() => openCategory(button.dataset.category === category ? 'all' : button.dataset.category)));
  function rotate(direction) {
    if(!activeCards.length) return;
    if (selected !== null) select(selected);
    targetOffset += direction*step;
    wake();
  }
  cards.forEach((card,index) => {
    card.addEventListener('pointerenter',event => { if(!resumedFromViewer && event.pointerType !== 'touch') { hovered=index; wake(); } });
    card.addEventListener('pointermove',event => {
      if(event.pointerType !== 'touch') { resumedFromViewer=false; hovered=index; wake(); }
    });
    card.addEventListener('pointerleave',() => { hovered=null; wake(); });
    card.addEventListener('focusin',() => { if(!resumedFromViewer) focused=index; wake(); });
    card.addEventListener('focusout',() => { focused=null; wake(); });
    card.firstElementChild.addEventListener('click',() => openCard(index));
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
    cards.forEach((card,index) => {
      const state=states[index];
      const phaseDelta=state.phaseTarget-state.phase;
      state.phase+=phaseDelta*(reduced.matches ? 1 : 1-Math.exp(-dt*4));
      if (reduced.matches) state.progress=state.visible ? 1 : 0;
      else if(now>=state.readyAt) state.progress=Math.max(0,Math.min(1,state.progress+dt*(state.visible ? 1/1.1 : -1/.85)));
      card.hidden=state.progress===0 && !state.visible;
      if (card.hidden) return;
      const theta=angle+offset+state.phase;
      const depth=Math.sin(theta);
      const progress=state.progress;
      const ease=1-(1-progress)**3;
      const bob=reduced.matches || held ? 0 : Math.sin(elapsed*1.7+index*1.9)*4;
      const x=Math.cos(theta)*radius*ease;
      const y=(depth*verticalRadius+bob)*ease+state.launchY*(1-ease)-Math.sin(progress*Math.PI)*65;
      const scale=(.74+.32*(depth+1)/2)*(.2+.8*ease);
      card.style.transform=`translate(${x}px,${y}px) perspective(900px) rotateY(${-Math.cos(theta)*22*ease}deg) rotate(${Math.cos(theta)*7*ease}deg) scale(${scale})`;
      card.classList.toggle('is-front',depth>=0 && progress>.3);
      card.style.opacity=String(Math.min(1,progress*5));
      card.style.pointerEvents=progress>.6 && state.visible ? '' : 'none';
      card.style.zIndex=String(progress<.3 ? 5 : depth>=0 ? 20+Math.round(depth*10) : 5+Math.round((depth+1)*3));
      const distance=Math.abs(Math.atan2(Math.sin(theta-Math.PI/2),Math.cos(theta-Math.PI/2)));
      if(state.visible && distance<nearestDistance) { nearestDistance=distance; nearest=index; }
    });
    // Keep a receiving drawer open until its last departing card is filed.
    document.querySelectorAll('.drawer-bay').forEach(drawer => {
      const type=drawer.querySelector('[data-category]').dataset.category;
      const receiving=cards.some((card,index) => card.dataset.category===type && !states[index].visible && states[index].progress>0);
      drawer.classList.toggle('is-open',category==='all' || category===type || receiving);
    });
    const active=selected ?? focused ?? hovered ?? nearest;
    updateCabinetGlow();
    if(!activeCards.length) {
      readout.textContent='More projects soon';
      document.querySelector('.placeholder-label').textContent=categories[category];
      current=-1;
    } else if(active !== current) {
      readout.textContent=cards[active].dataset.title;
      document.querySelector('.placeholder-label').textContent=cardThemes[active]?.label ?? 'Placeholder';
      current=active;
    }
    if(elapsed>.7) document.body.classList.add('cards-launched');
    if(!reduced.matches || offset !== targetOffset) frame=requestAnimationFrame(tick);
  }
  function wake() { if(!frame && !document.hidden) frame=requestAnimationFrame(tick); }
  document.addEventListener('visibilitychange',() => { last=0; wake(); });
  document.addEventListener('keydown',event => { if(event.key==='Tab') resumedFromViewer=false; });
  addEventListener('resize',resize);
  reduced.addEventListener('change',() => { last=0; wake(); });
  openCategory(category);
})();
