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
// Closed rect primitives keep every panel/node border complete at small sizes.
const pipelineGraphic = svg('<g fill="#142137" stroke="#76d8e4" stroke-width="2"><rect x="5" y="23" width="20" height="32"/><rect x="39" y="23" width="20" height="32"/><rect x="73" y="13" width="22" height="50"/></g><path d="M5 33H25M5 43H25M15 23V55M44 31H54M44 39H54M44 47H54M73 23H95" fill="none" stroke="#76d8e4" stroke-width="2"/><path d="M28 37H32V33L37 39 32 45V41H28ZM62 37H66V33L71 39 66 45V41H62Z" fill="#e6efce"/><g fill="#73d3b4"><rect x="77" y="46" width="3" height="12"/><rect x="82" y="38" width="3" height="20"/><rect x="87" y="29" width="3" height="29"/></g>');
const modelGraphic = svg('<rect x="8" y="10" width="84" height="56" fill="#142137" stroke="#bea5f4" stroke-width="2"/><path d="M10 28H90M10 46H90M36 12V64M64 12V64" fill="none" stroke="#3f4664" stroke-width="2"/><path d="M16 58 84 18" fill="none" stroke="#f1b0d2" stroke-width="3"/>'+dots([[18,49],[28,52],[38,39],[48,43],[58,27],[70,30],[80,17]],'#d3baf7'));
const agentGraphic = svg('<path d="M50 26V36H20V43M50 36H80V43" fill="none" stroke="#efbc76" stroke-width="2"/><path d="M16 40 20 45 24 40ZM76 40 80 45 84 40Z" fill="#efbc76"/><g fill="#142137" stroke="#efbc76" stroke-width="2"><rect x="38" y="8" width="24" height="18"/><rect x="8" y="46" width="24" height="20"/><rect x="68" y="46" width="24" height="20"/></g><g fill="#efbc76"><rect x="44" y="13" width="4" height="4"/><rect x="52" y="13" width="4" height="4"/><rect x="46" y="20" width="8" height="2"/></g><path d="M14 51 19 56 14 61M22 61H27M73 56 78 61 87 51" fill="none" stroke="#f3d4a7" stroke-width="2"/>');
const card = (name, title, drawing) => pop(`project-card ${name}`,`<span class="card-mini">${drawing}</span><span class="card-name">${title}</span>`);

const education = skin('book-skin','<span class="spine-band band-top"></span><span class="spine-band band-bottom"></span><span class="spine-stitch"></span><span class="book-title">Data Science<br>for Dummies</span>')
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
const camera = (name, height) => `<img class="camera-stack-art camera-${name}-art" src="assets/art/extras-camera-${name}-v01.png" width="380" height="${height}" alt="" decoding="async" loading="lazy">`;
const cameraStack = `<span class="camera-flashback">${camera('flashback', 212)}</span>`
  + [['camp-snap', 220], ['ultra-f9', 215], ['akaso', 314], ['polaroid', 258]]
    .map(([name, height]) => camera(name, height))
    .join('');
const extracurriculars = pop('football-pop','<img src="assets/art/extras-go-bears-football.png" alt=""><i class="football-streak"></i>')
  + art('splash-pop splash-rear','extras-splash-rear-v03.png')
  + pop('camera-stack-pop', cameraStack + '<img class="bar-pop flamingo-pop" src="assets/art/extras-flamingo-v02.png" alt="" decoding="async" loading="lazy" >')
  + art('splash-pop splash-front','extras-splash-front-v03.png');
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
html=html.replace(/desk-shadow-desktop-v\d+\.png/g,'desk-shadow-desktop-v10.png').replace(/desk-shadow-mobile-v\d+\.png/g,'desk-shadow-mobile-v10.png');
await writeFile('index.html',html);
await mkdir('assets/art',{recursive:true});
await writeFile('assets/art/block-i-v01.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 100" shape-rendering="crispEdges"><path d="M12 12H68V30H55V70H68V88H12V70H25V30H12Z" stroke="#fff9ec" stroke-width="14" fill="#ff5f05"/><path d="M12 12H68V30H55V70H68V88H12V70H25V30H12Z" stroke="#13294b" stroke-width="7" fill="#ff5f05"/></svg>');
console.log('Separate bell components and Block I asset written.');
