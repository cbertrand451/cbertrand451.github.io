import { readFile, writeFile, mkdir } from 'node:fs/promises';

// Separate objects stay separate DOM elements so each has its own motion path.
const art = (name, file, extra='') => `<img class="bar-pop ${name}" src="assets/art/${file}" alt="" aria-hidden="true" decoding="async" loading="lazy" ${extra}>`;
const skin = (name, contents='') => `<span class="bar-skin ${name}" aria-hidden="true">${contents}</span>`;
const pop = (name, contents) => `<span class="bar-pop ${name}" aria-hidden="true">${contents}</span>`;
const svg = (contents, cls='') => `<svg class="${cls}" viewBox="0 0 100 76" aria-hidden="true" shape-rendering="crispEdges">${contents}</svg>`;
const axes = '<path d="M10 8V65H94" fill="none" stroke="#b6c8c2" stroke-width="2"/>';
const dots = (data,color) => data.map(([x,y])=>`<rect x="${x}" y="${y}" width="4" height="4" fill="${color}"/>`).join('');
const linear = svg(axes+dots([[18,53],[25,47],[34,49],[41,37],[54,36],[61,26],[72,24],[83,13]],'#a6c9dc')+'<path d="M15 58 90 12" fill="none" stroke="#ffb45e" stroke-width="3"/>');
const logistic = svg(axes+dots([[17,55],[28,53],[36,50],[44,44],[53,34],[61,22],[70,17],[83,14]],'#c3d2b0')+'<path d="M13 56H29V53H38V47H44V39H49V30H55V22H63V16H76V13H93" fill="none" stroke="#74e5c2" stroke-width="3"/>');
const clusters = svg(axes+dots([[20,18],[25,25],[31,20],[23,32]],'#ee9cbd')+dots([[58,14],[66,23],[74,17],[70,31]],'#83d6eb')+dots([[46,48],[56,50],[50,57],[62,58]],'#efb16d')+'<path d="M22 20h10m-5-5v10M65 20h10m-5-5v10M49 51h10m-5-5v10" stroke="#fff4db" stroke-width="2"/>');
const pipelineGraphic = svg('<g fill="none" stroke="#76d8e4" stroke-width="2"><path d="M6 18H26V55H6ZM6 28H26M6 38H26M16 18V55M29 36H41M37 32L42 36 37 40M43 25H59V48H43M62 36H74M70 32L75 36 70 40M77 15H96V59H77"/></g><path d="M47 31H55M47 37H55M47 43H55" stroke="#e6efce" stroke-width="2"/><path d="M81 53V43H84V53M86 53V34H89V53M91 53V26H94V53" fill="none" stroke="#73d3b4" stroke-width="2"/>');
const modelGraphic = svg('<path d="M9 11V64H93" fill="none" stroke="#7681a1" stroke-width="2"/>'+dots([[19,55],[27,48],[33,51],[44,38],[53,36],[63,24],[72,28],[83,15]],'#bea5f4')+'<path d="M16 57 88 13" stroke="#d3baf7" stroke-width="3"/><path d="M15 13H34V24H15ZM25 24V31M13 37 25 31 38 37M57 48H74V60H57" fill="none" stroke="#f1b0d2" stroke-width="2"/>');
const agentGraphic = svg('<g fill="none" stroke="#efbc76" stroke-width="2"><path d="M38 6H62V25H38ZM8 45H32V65H8ZM68 45H92V65H68ZM50 25V34H20V45M50 34H80V45M32 55H68"/><path d="M16 51 21 55 16 59M40 55H54M72 53 78 59 86 49M45 12 49 16 45 20M53 20H58"/></g><path d="M25 39 20 44 15 39M75 39 80 44 85 39" fill="none" stroke="#f3d4a7" stroke-width="2"/>');
const card = (name, title, drawing) => pop(`project-card ${name}`,`<span class="card-mini">${drawing}</span><span class="card-name">${title}</span>`);

const education = skin('book-skin','<span class="spine-band band-top"></span><span class="spine-band band-bottom"></span><span class="spine-stitch"></span><span class="book-title">Education</span>')
  + art('alma-pop','education-alma-v02.png')
  + art('tassel-back','education-tassel-rear-v02.svg')
  + art('tassel-pop','education-tassel-front-v02.svg')
  + art('blocki-pop','block-i-v01.svg');
const windows = Array.from({length:40},(_,i)=>`<i class="${[2,6,9,14,20,23,27,30,35,38].includes(i)?'lit':''}"></i>`).join('');
const experience = skin('skyscraper-skin',`<span class="rooftop"><i class="antenna"></i><i class="hvac"></i><i class="roof-box"></i></span><span class="window-grid">${windows}</span><span class="building-plinth"></span>`)
  + art('company-tcs','company-tcs-v01.png')
  + art('company-ncsa','company-ncsa-v01.png')
  + art('company-dads','company-dads-v01.png')
  + art('office-paper paper-one','experience-paper-v01.png')
  + art('office-paper paper-two','experience-paper-v01.png')
  + art('paper-ball ball-one','experience-paperball-v01.png')
  + art('paper-ball ball-two','experience-paperball-v01.png')
  + pop('chicago-pin','<span class="pin-marker"><i></i></span><span class="pin-dot"></span><span class="pin-label">Chicago</span>');
const drawers = Array.from({length:3},(_,i)=>`<span class="drawer-bay drawer-${i+1}"><span class="drawer-front"><i class="drawer-label"></i><i class="drawer-handle"></i><i class="drawer-keyhole"></i></span></span>`).join('');
const projects = skin('cabinet-skin',`<span class="cabinet-cap"></span>${drawers}<span class="cabinet-feet"></span>`)
  + card('pipelines-card','Data Pipelines &amp; Dashboard',pipelineGraphic)
  + card('models-card','Machine Learning Models',modelGraphic)
  + card('agents-card','Agentic AI Systems',agentGraphic);
const sparks = Array.from({length:10},(_,i)=>`<i style="--spark-x:${[-45,-29,-13,18,32,49,-38,8,39,-4][i]}px;--spark-y:${[-54,-76,-49,-67,-44,-60,-35,-84,-90,-62][i]}px;--spark-r:${i*37}deg;--spark-delay:${i*.018}s;--spark-color:${['#f6bf76','#7de6ca','#c4adfa','#83d7f1'][i%4]}"></i>`).join('');
const skills = skin('pipe-skin','<span class="pipe-rim"><i class="pipe-opening"></i><i class="pipe-lip"></i></span><span class="pipe-bottom"></span>')
  + art('skills-bag','skills-bag-v03.png')
  + art('skills-laptop','skills-laptop-v01.png')
  + '<span class="pipe-sparks" aria-hidden="true">'+sparks+'</span>'
  + pop('ml-plot ml-linear',linear)
  + pop('ml-plot ml-logistic',logistic)
  + pop('ml-plot ml-clusters',clusters);
const drum = (name) => `<span class="drum ${name}"><i class="drum-head"></i><i class="drum-lugs"></i><i class="drum-bottom"></i></span>`;
const extracurriculars = skin('drums-skin',drum('drum-snare')+drum('drum-tom')+drum('drum-floor')+'<span class="floor-legs"></span>')
  + art('flamingo-pop','extras-flamingo-v02.png')
  + art('claw-pop','extras-claw-v01.png')
  + art('splash-pop','extras-splash-v01.png');
const bar = (key,title,color,contents) => `<a class="bar ${key}" href="${key}/" aria-label="${title}" style="--accent:${color}"><span class="bar-face">${contents}</span><span class="bar-caption">${title}</span><span class="bar-arrow" aria-hidden="true">↗</span></a>`;
const markup = `<nav class="bell-nav" aria-label="Explore my portfolio">
  <svg class="bell-line" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 208 H1000"/></svg>
  ${bar('education','Education','#ff762e',education)}
  ${bar('experience','Experience','#70a9fa',experience)}
  ${bar('projects','Projects','#b49af5',projects)}
  ${bar('skills','Skills','#60d2be',skills)}
  ${bar('extracurriculars','Extracurriculars','#ee9ac0',extracurriculars)}
</nav>`;
let html=await readFile('index.html','utf8');
html=html.replace(/<nav class="bell-nav"[\s\S]*?<\/nav>/,markup);
html=html.replace(/desk-shadow-desktop-v\d+\.png/g,'desk-shadow-desktop-v09.png').replace(/desk-shadow-mobile-v\d+\.png/g,'desk-shadow-mobile-v09.png');
await writeFile('index.html',html);
await mkdir('assets/art',{recursive:true});
await writeFile('assets/art/block-i-v01.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 100" shape-rendering="crispEdges"><path d="M12 12H68V30H55V70H68V88H12V70H25V30H12Z" stroke="#fff9ec" stroke-width="14" fill="#ff5f05"/><path d="M12 12H68V30H55V70H68V88H12V70H25V30H12Z" stroke="#13294b" stroke-width="7" fill="#ff5f05"/></svg>');
console.log('Separate bell components and Block I asset written.');
