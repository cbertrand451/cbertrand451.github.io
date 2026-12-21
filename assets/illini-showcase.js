(() => {
  'use strict';
  const evidence = window.illiniPlaybookEvidence;
  const sourceRoot = 'https://github.com/cbertrand451/Illini-Basketball-Dashboard/blob/57ac4bf/';
  const svgNS = 'http://www.w3.org/2000/svg';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const nodes = [
    { label: 'Sources', title: 'Fighting Illini source pages', symbol: '×', description: 'The official athletics site supplies roster indexes, biographies, team statistics, player statistics, and program history tables.', input: 'Public basketball pages', output: 'HTML responses', tools: 'FightingIllini.com', source: 'README.md' },
    { label: 'Acquire', title: 'Download and extract', symbol: '1', description: 'Python requests downloads source pages. BeautifulSoup finds the relevant tables and biography fields. Roster validation rejects unrelated links and unrecognized pages.', input: 'Roster, biography, and statistics HTML', output: 'Extracted roster entries, profile fields, and table rows', tools: 'Requests · BeautifulSoup', source: 'scrapers/roster_index_scraper.py' },
    { label: 'Prepare', title: 'Construct related datasets', symbol: '2', description: 'Names are normalized, grouped table headers are flattened, and season memberships connect player records. New statistics are merged with saved data so older rows and omitted cells can be retained.', input: 'Extracted rows and saved records', output: 'Season tables, player profiles, team summaries, and history tables', tools: 'Pandas · CSV · JSON', source: 'scrapers/full_data_build.py' },
    { label: 'Enrich', title: 'Locate player hometowns', symbol: '3', description: 'Biography hometowns can be cleaned and geocoded during the build. Coordinates are cached by cleaned hometown. The recruiting page later combines profiles into a unique-player geography table.', input: 'Hometown text from player biographies', output: 'Coordinates and geographic context', tools: 'Geopy · Nominatim · Pandas', source: 'scrapers/player_bio_scraper.py' },
    { label: 'Validate', title: 'Check the staged build', symbol: '4', description: 'The refresh runs on a temporary copy. It rejects unusable profiles, missing season fields, empty downloads, and shrinking history tables before publication.', input: 'Staged datasets and previous saved outputs', output: 'A validated collection, or a rejected update', tools: 'Python validation · staged workspace', source: 'scrapers/full_data_build.py' },
    { label: 'Save', title: 'Publish recoverable outputs', symbol: '5', description: 'A lock prevents concurrent full builds. Publication checks whether saved data changed, creates a recovery snapshot, and replaces changed outputs. Ordinary write failures trigger rollback.', input: 'Validated CSV tables and JSON profiles', output: 'Saved data and a recovery snapshot', tools: 'Python filesystem operations · change detection', source: 'scrapers/build_transaction.py' },
    { label: 'Analyse', title: 'Aggregate and compare', symbol: '6', description: 'When app pages load, Pandas groups season records into career totals, recomputes rates from total makes and attempts, and prepares team comparisons and recruiting summaries.', input: 'Saved player, season, team, and geographic data', output: 'Career totals, rates, comparisons, and geographic summaries', tools: 'Pandas · descriptive calculations', source: 'pages/3_Player_Dashboards.py' },
    { label: 'Present', title: 'Explore in the dashboard', symbol: '7', description: 'Streamlit presents five pages. Plotly provides statistical charts and Pydeck supplies maps. The app reads prepared data rather than scraping on every interaction.', input: 'Prepared datasets and calculated results', output: 'Program, team, player, recruiting, and media views', tools: 'Streamlit · Plotly · Pydeck', source: 'Home.py' },
  ];
  const layouts = {
    full: [[90,110],[280,130],[465,210],[120,300],[320,385],[480,480],[170,545],[360,625]],
    collect: [[100,110],[300,125],[475,260],[110,300],[310,380],[460,540],[120,555],[290,635]],
    safe: [[90,110],[300,110],[475,260],[110,300],[320,375],[420,560],[120,555],[280,635]],
    career: [[100,100],[290,130],[470,220],[110,300],[295,360],[470,450],[170,520],[360,625]],
    geo: [[100,105],[300,120],[470,275],[120,275],[310,385],[470,480],[170,540],[355,635]],
  };
  const plays = {
    full: { number: '01', title: 'The full data play', route: [0,1,2,3,4,5,6,7], summary: 'Follow a refresh from external pages to the dashboard. Hometown geocoding is optional. Analysis and geography summaries are prepared by the app from saved outputs.', evidence: 'source' },
    collect: { number: '02', title: 'Collect source data', route: [0,1,2,4,5], summary: 'Roster links, biography fields, and statistical tables become reusable outputs. This play follows the shared collection path through validation and publication.', evidence: 'source' },
    safe: { number: '03', title: 'Rebuild safely', route: [5,1,2,4,5], summary: 'Copy the saved collection into a staged workspace, refresh it, validate it, and publish with a recovery snapshot. The final pass returns to the saved collection.', evidence: 'safety' },
    career: { number: '04', title: 'Build career insights', route: [5,6,7], summary: 'The player page reads saved season records, sums career totals, recomputes shooting rates, and renders interactive views. These calculations happen in the app.', evidence: 'analysis' },
    geo: { number: '05', title: 'Map recruiting geography', route: [0,1,3,4,5,6,7], summary: 'Player biographies supply hometowns. Optional build-time geocoding enriches profiles; the app constructs a unique-player geography table, filters it, and maps the results.', evidence: 'geography' },
  };

  const court = document.getElementById('coaching-court');
  const markerGroup = document.getElementById('component-markers');
  const laneGroup = document.getElementById('passing-lanes');
  const basketball = document.getElementById('data-basketball');
  const select = document.getElementById('play-select');
  const toggle = document.getElementById('play-toggle');
  const next = document.getElementById('play-next');
  const stepsList = document.getElementById('play-steps');
  let selectedPlay = 'full';
  let step = 0;
  let inspected = 0;
  let fraction = 0;
  let playing = false;
  let frame = 0;
  let lastTime = 0;
  let lanes = [];

  function svgElement(tag, attributes = {}) {
    const element = document.createElementNS(svgNS, tag);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
  }
  function htmlElement(tag, text, className) {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
  }
  function setText(id, text) {
    document.getElementById(id).textContent = text;
  }
  const markers = nodes.map((node, index) => {
    const group = svgElement('g', { role: 'button', tabindex: '0', 'aria-label': node.title, 'aria-pressed': 'false', class: 'player-marker' });
    const hit = svgElement('circle', { r: 48, fill: 'transparent', class: 'marker-hit' });
    const ring = svgElement('circle', { r: 28, class: 'marker-ring' });
    const symbol = svgElement('text', { 'text-anchor': 'middle', y: 8, class: 'marker-symbol' });
    symbol.textContent = node.symbol;
    const label = svgElement('text', { 'text-anchor': 'middle', y: 51, class: 'marker-label' });
    label.textContent = node.label;
    group.append(hit, ring, symbol, label);
    function inspect() {
      pause();
      const routeIndex = plays[selectedPlay].route.indexOf(index);
      if (routeIndex >= 0) {
        step = routeIndex;
        fraction = 0;
      }
      inspected = index;
      updateStep();
    }
    group.addEventListener('click', inspect);
    group.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        inspect();
      }
    });
    markerGroup.append(group);
    return group;
  });
  const architectureKey = htmlElement('ul', undefined, 'architecture-key');
  architectureKey.setAttribute('aria-label', 'All architecture responsibilities');
  nodes.forEach((node, index) => {
    const item = htmlElement('li');
    const button = htmlElement('button', node.symbol + ' ' + node.label);
    button.type = 'button';
    button.addEventListener('click', () => markers[index].dispatchEvent(new MouseEvent('click')));
    item.append(button);
    architectureKey.append(item);
  });
  document.querySelector('.diagram-legend').before(architectureKey);

  function showComponent(index) {
    const node = nodes[index];
    const icon = document.getElementById('component-icon');
    const iconClasses = ['equipment equipment-6','technical technical-1','technical technical-2','technical technical-7','equipment equipment-2','technical technical-0','technical technical-4','equipment equipment-1'];
    icon.className = 'component-icon ' + iconClasses[index];
    icon.replaceChildren();
    if (index === 6) addMonitorPlot(icon, 'bar');
    setText('component-number', index === 0 ? 'External source · X' : 'Responsibility ' + node.symbol + ' · O');
    setText('component-title', node.title);
    setText('component-description', node.description);
    setText('component-input', node.input);
    setText('component-output', node.output);
    setText('component-tools', node.tools);
    document.getElementById('component-source').href = sourceRoot + node.source;
    markers.forEach((marker, position) => {
      marker.setAttribute('aria-pressed', String(position === index));
      marker.classList.toggle('is-inspected', position === index);
    });
  }

  function positionBall() {
    const route = plays[selectedPlay].route;
    const positions = layouts[selectedPlay];
    const start = positions[route[step]];
    const end = positions[route[Math.min(step + 1, route.length - 1)]];
    const eased = fraction * fraction * (3 - 2 * fraction);
    const x = start[0] + (end[0] - start[0]) * eased;
    const y = start[1] + (end[1] - start[1]) * eased;
    // Keep the ball just above the marker so the responsibility number stays visible.
    basketball.setAttribute('transform', 'translate(' + x + ' ' + (y - 34) + ') rotate(' + (fraction * 180) + ')');
  }

  function updateStep() {
    const route = plays[selectedPlay].route;
    setText('pass-number', (step + 1) + ' / ' + route.length);
    next.disabled = step === route.length - 1;
    stepsList.querySelectorAll('button').forEach((button, index) => {
      button.setAttribute('aria-current', index === step ? 'step' : 'false');
    });
    lanes.forEach((lane, index) => {
      lane.classList.toggle('is-complete', index < step);
      lane.classList.toggle('is-current', index === step);
    });
    showComponent(inspected);
    positionBall();
  }

  function pause() {
    playing = false;
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    toggle.textContent = 'Play';
    toggle.setAttribute('aria-pressed', 'false');
    court.classList.remove('is-playing');
  }
  function tick(time) {
    if (!playing) return;
    if (lastTime) fraction += Math.min(time - lastTime, 100) / 1800;
    lastTime = time;
    if (fraction >= 1) {
      step += 1;
      fraction = 0;
      inspected = plays[selectedPlay].route[step];
      updateStep();
      if (step === plays[selectedPlay].route.length - 1) {
        pause();
        return;
      }
    }
    positionBall();
    frame = requestAnimationFrame(tick);
  }
  function start() {
    if (reducedMotion.matches) {
      manualAdvance();
      return;
    }
    if (step === plays[selectedPlay].route.length - 1) {
      step = 0;
      fraction = 0;
    }
    inspected = plays[selectedPlay].route[step];
    updateStep();
    playing = true;
    toggle.textContent = 'Pause';
    toggle.setAttribute('aria-pressed', 'true');
    court.classList.add('is-playing');
    lastTime = 0;
    frame = requestAnimationFrame(tick);
  }
  function manualAdvance() {
    pause();
    step = Math.min(step + 1, plays[selectedPlay].route.length - 1);
    fraction = 0;
    inspected = plays[selectedPlay].route[step];
    updateStep();
  }
  function drawPlay(key) {
    pause();
    selectedPlay = key;
    step = 0;
    fraction = 0;
    const play = plays[key];
    inspected = play.route[0];
    setText('play-title', play.title);
    setText('play-summary', play.summary);
    setText('play-number', play.number);
    const positions = layouts[key];
    markers.forEach((marker, index) => {
      marker.setAttribute('transform', 'translate(' + positions[index].join(' ') + ')');
      marker.classList.toggle('not-in-play', !play.route.includes(index));
    });
    laneGroup.replaceChildren();
    lanes = play.route.slice(1).map((nodeIndex, index) => {
      const first = positions[play.route[index]];
      const second = positions[nodeIndex];
      const dx = second[0] - first[0];
      const dy = second[1] - first[1];
      const distance = Math.hypot(dx, dy);
      const start = [first[0] + dx / distance * 36, first[1] + dy / distance * 36];
      const end = [second[0] - dx / distance * 39, second[1] - dy / distance * 39];
      const path = svgElement('path', { d: 'M' + start.join(' ') + ' L' + end.join(' '), 'marker-end': 'url(#pass-arrow)', class: 'passing-lane' });
      laneGroup.append(path);
      return path;
    });
    stepsList.replaceChildren(...play.route.map((index, routeIndex) => {
      const item = htmlElement('li');
      const button = htmlElement('button', nodes[index].label);
      button.type = 'button';
      button.addEventListener('click', () => {
        pause();
        step = routeIndex;
        fraction = 0;
        inspected = index;
        updateStep();
      });
      item.append(button);
      return item;
    }));
    updateStep();
    renderEvidence(play.evidence);
  }

  select.addEventListener('change', () => drawPlay(select.value));
  toggle.addEventListener('click', () => playing ? pause() : start());
  next.addEventListener('click', manualAdvance);
  document.getElementById('play-replay').addEventListener('click', () => {
    pause();
    step = 0;
    fraction = 0;
    inspected = plays[selectedPlay].route[0];
    updateStep();
    if (!reducedMotion.matches) start();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  function updateMotion() {
    pause();
    setText('motion-note', reducedMotion.matches
      ? 'Reduced motion is enabled. Play and Next pass advance one step; Replay returns to the start.'
      : 'Animation starts when you press Play. Every step is available manually.');
  }
  reducedMotion.addEventListener('change', updateMotion);

  const example = evidence.example;
  const sum = key => example.reduce((total, row) => total + row[key], 0);
  const number = value => value.toLocaleString('en-US');
  const fieldGoal = (100 * sum('FGM') / sum('FGA')).toFixed(1);
  const panel = document.getElementById('evidence-panel');
  function evidenceTable(headers, rows, caption) {
    const wrapper = htmlElement('div', undefined, 'table-scroll');
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', caption);
    const table = document.createElement('table');
    table.append(htmlElement('caption', caption));
    const head = table.createTHead().insertRow();
    headers.forEach(header => {
      const cell = htmlElement('th', header);
      cell.scope = 'col';
      head.append(cell);
    });
    const body = table.createTBody();
    rows.forEach(values => {
      const row = body.insertRow();
      values.forEach(value => row.insertCell().textContent = value);
    });
    wrapper.append(table);
    return wrapper;
  }
  function addMonitorPlot(icon, type) {
    const chart = svgElement('svg', { viewBox: '0 0 100 65', 'aria-hidden': 'true' });
    const rows = evidence.example;
    const max = Math.max(...rows.map(row => row.PTS));
    if (type === 'line') {
      const points = rows.map((row, index) => (10 + index * 26) + ',' + (55 - row.PTS / max * 45)).join(' ');
      chart.append(svgElement('polyline', { points, fill: 'none', stroke: '#ffc078', 'stroke-width': '4' }));
    } else if (type === 'map') {
      chart.append(svgElement('path', { d: 'M15 5 H75 L88 22 L77 45 L50 59 L30 45 L10 23 Z', fill: '#3e5e78', stroke: '#9eb6c4' }));
      chart.append(svgElement('circle', { cx: '64', cy: '22', r: '5', fill: '#ffc078' }));
    } else {
      rows.forEach((row, index) => chart.append(svgElement('rect', {
        x: 8 + index * 23, y: 57 - row.PTS / max * 48, width: 15, height: row.PTS / max * 48, fill: '#ffc078',
      })));
    }
    icon.append(chart);
  }
  function sprite(className) {
    const icon = htmlElement('span', undefined, className);
    icon.setAttribute('aria-hidden', 'true');
    if (className.includes('technical-4')) addMonitorPlot(icon, 'bar');
    return icon;
  }
  function renderEvidence(kind) {
    panel.replaceChildren();
    document.querySelectorAll('[data-evidence]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.evidence === kind)));
    const copy = htmlElement('div', undefined, 'evidence-copy');
    const visual = htmlElement('div', undefined, 'evidence-visual');
    if (kind === 'source') {
      copy.append(sprite('equipment equipment-6'), htmlElement('h3', 'Read the source table'), htmlElement('p', 'The player-table parser reads grouped headers, extracts player names, and attaches a season. The source-style example below reconstructs that layout using saved values.'));
      visual.append(evidenceTable(['Source-style player', 'Season', 'Games', 'Points'], [['Head, Luther', '2004–05', '39', '622']], 'Reconstructed source-style row'));
      const arrow = htmlElement('p', 'Name normalization → Luther Head', 'evidence-result');
      visual.append(arrow);
    } else if (kind === 'structured') {
      copy.append(sprite('technical technical-2'), htmlElement('h3', 'Connect the season rows'), htmlElement('p', 'A consistent player name connects four saved season tables. Games, points, makes, and attempts remain numeric fields that can be aggregated.'));
      visual.append(evidenceTable(['Season', 'Games', 'Points', 'FG made', 'FG attempts'], example.map(row => [row.season, row.GP, row.PTS, row.FGM, row.FGA]), 'Luther Head · saved season records'));
    } else if (kind === 'analysis') {
      copy.append(sprite('technical technical-4'), htmlElement('h3', 'Calculate from totals'), htmlElement('p', 'The app sums season rows by player. It recomputes career rates using the relevant totals, avoiding an unweighted average of season percentages.'));
      visual.append(htmlElement('p', example.map(row => row.PTS).join(' + ') + ' = ' + number(sum('PTS')) + ' points', 'large-calculation'));
      visual.append(htmlElement('p', sum('FGM') + ' makes ÷ ' + sum('FGA') + ' attempts = ' + fieldGoal + '% career FG', 'evidence-result'));
      visual.append(htmlElement('p', 'Method example from saved data; the full player explorer lives in the dashboard.', 'fine-print'));
    } else if (kind === 'display') {
      copy.append(sprite('technical technical-3'), htmlElement('h3', 'Present the result'), htmlElement('p', 'Player Dashboards connects a career summary to season views. Chart labels and statistics are rendered by the app, while photos provide player context.'));
      const link = document.createElement('a');
      const imageName = selectedPlay === 'geo' ? 'geo' : selectedPlay === 'career' ? 'player_dashboard' : 'team_overviews';
      link.href = '../../assets/art/illini-dashboard-' + imageName + '.webp';
      const image = document.createElement('img');
      image.src = link.href;
      image.alt = 'Dashboard screenshot supplied by the analytics repository, showing ' + (selectedPlay === 'geo' ? 'recruiting geography' : selectedPlay === 'career' ? 'the player view' : 'the team overview');
      image.loading = 'lazy';
      link.append(image);
      visual.append(link);
    } else if (kind === 'safety') {
      copy.append(sprite('equipment equipment-2'), htmlElement('h3', 'Test a refresh failure'), htmlElement('p', 'This local demonstration follows the build’s publication rule. A failed download never reaches publication, so it leaves saved records in place.'));
      const controls = htmlElement('div', undefined, 'safety-controls');
      const status = htmlElement('p', 'Choose a download to check.', 'evidence-result');
      status.setAttribute('role', 'status');
      ['Valid download', 'Empty download'].forEach((label, index) => {
        const button = htmlElement('button', label);
        button.type = 'button';
        button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', () => {
          controls.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
          status.textContent = index ? 'Rejected → staged update discarded → saved collection retained' : 'Checks passed → snapshot saved → changed outputs published';
        });
        controls.append(button);
      });
      visual.append(controls, status);
    } else if (kind === 'geography') {
      copy.append(sprite('technical technical-7'), htmlElement('h3', 'From biography to a map'), htmlElement('p', 'The biography stores Chicago, Ill. Hometown cleanup produces a geocoding query. The recruiting page adds state and country labels, deduplicates players, and calculates distances from Champaign.'));
      visual.append(evidenceTable(['Step', 'Representation'], [['Biography', evidence.profile.Hometown], ['Cleaned query', 'Chicago, Illinois.'], ['Geographic labels', 'Illinois · United States'], ['Dashboard', 'Unique-player recruiting map']], 'Luther Head · hometown transformation'));
      visual.append(htmlElement('p', 'Geocoding is optional. Players without coordinates cannot appear as map points.', 'fine-print'));
    }
    panel.append(copy, visual);
  }
  document.querySelectorAll('[data-evidence]').forEach(button => button.addEventListener('click', () => renderEvidence(button.dataset.evidence)));

  const bars = document.getElementById('career-bars');
  example.forEach(row => {
    const bar = htmlElement('div', undefined, 'career-bar');
    const label = htmlElement('span', row.season);
    const track = htmlElement('span', undefined, 'bar-track');
    const fill = htmlElement('span', undefined, 'bar-fill');
    fill.style.width = (100 * row.PTS / Math.max(...example.map(item => item.PTS))) + '%';
    track.append(fill);
    bar.append(label, track, htmlElement('strong', String(row.PTS)));
    bars.append(bar);
  });
  setText('career-total', example.map(row => row.PTS).join(' + ') + ' = ' + number(sum('PTS')) + ' points');
  setText('shooting-calculation', sum('FGM') + ' ÷ ' + sum('FGA') + ' = ' + fieldGoal + '%');
  setText('index-count', evidence.players);
  setText('season-count', evidence.seasonTables);

  // The hero gently hands the clipboard composition to the real playbook as it leaves view.
  const hero = document.querySelector('.pb-hero');
  let scrollFrame = 0;
  function updateHero() {
    scrollFrame = 0;
    const progress = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / hero.offsetHeight));
    hero.style.setProperty('--hero-focus', reducedMotion.matches ? 0 : progress);
  }
  addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateHero);
  }, { passive: true });

  document.querySelectorAll('.monitor-decoration').forEach(icon => addMonitorPlot(icon, 'bar'));
  document.querySelectorAll('.method-notes .technical-5').forEach(icon => addMonitorPlot(icon, 'line'));
  document.querySelectorAll('.method-notes .technical-6').forEach(icon => addMonitorPlot(icon, 'map'));
  updateMotion();
  drawPlay('full');
})();
