/* Dependency-free skill selection, evidence connections, and responsive pipes. */
(() => {
  'use strict';
  const { categories, skills, credentials } = window.portfolioSkills;
  const network = document.querySelector('.pipe-network');
  const branches = document.querySelector('#skill-branches');
  const evidence = document.querySelector('#skill-evidence');
  const base = document.querySelector('#pipe-base');
  const active = document.querySelector('#pipe-active');
  const svg = document.querySelector('.pipe-lines');
  const credentialGrid = document.querySelector('#credential-grid');
  const workbench = document.querySelector('#skills-workbench');
  const bridge = document.querySelector('#pipe-bridge');
  const bridgeSvg = document.querySelector('.connection-pipe');
  const mobile = matchMedia('(max-width:700px)');
  const main = document.querySelector('.skills-main');
  const certificationSvg = document.querySelector('.certification-pipes');
  const certificationPipes = document.querySelector('#pipe-certifications');
  const icons = {
    python: 'M7 14V5H23V17H13V27H29V18M7 10H3V23H10M29 10H25M13 8H14M22 23H23',
    table: 'M4 5H28V27H4ZM4 12H28M12 5V27M20 12V27M4 20H28',
    database: 'M5 7L10 3H23L28 7V25L23 29H10L5 25ZM5 7L10 11H23L28 7M5 16L10 20H23L28 16',
    pipeline: 'M3 6H15V16H27V27M3 3V9M12 3H18M12 13H18M24 24H30M8 6H10M21 16H23',
    model: 'M14 3H20V9H14ZM3 23H9V29H3ZM23 23H29V29H23ZM17 9V16H6V23M17 16H26V23',
    chart: 'M3 4V28H29M6 23H10V17H14V10H18V15H22V6H28',
    bars: 'M4 28H29M6 24V17H10V24ZM15 24V11H19V24ZM24 24V4H28V24Z',
    map: 'M3 7L11 3 21 7 29 3V25L21 29 11 25 3 29ZM11 3V25M21 7V29M6 18H8V14H16V19H24',
    agent: 'M6 9H26V26H6ZM12 14H13V16H12ZM20 14H21V16H20ZM12 22H21M16 9V3H22M3 14V22M29 14V22',
    prompt: 'M3 5H29V27H3ZM8 11L13 16 8 21M18 21H25',
    context: 'M3 4H12V13H3ZM21 4H30V13H21ZM12 22H21V31H12ZM12 8H21M7 13V18H16V22M25 13V18H16',
    debug: 'M11 10H22V26H11ZM14 4H19V10M5 13H11M22 13H28M5 21H11M22 21H28M8 29L12 25M25 29L21 25M16 12V24',
    web: 'M3 4H29V28H3ZM3 10H29M8 7H9M13 7H14M10 16L6 20 10 24M22 16L26 20 22 24M18 15L14 25',
    api: 'M3 11H10V21H3ZM22 11H29V21H22ZM10 16H22M13 12L17 16 13 20M6 6V3H26V6M6 26V29H26V26',
    code: 'M10 7L3 16 10 25M23 7L30 16 23 25M20 4L14 28',
    workflow: 'M4 3H12V11H4ZM21 21H29V29H21ZM12 7H25V21M8 11V25H21M21 4L25 7 29 4'
  };
  const icon = name => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    node.setAttribute('viewBox', '0 0 32 32');
    node.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(node.namespaceURI, 'path');
    path.setAttribute('d', icons[name]);
    node.append(path);
    return node;
  };
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  const buttons = new Map();
  const credentialCards = new Map();
  let selected = null;
  let routes = new Map();
  let resizeFrame;
  for (const category of categories) {
    const section = element('section', 'branch-group');
    const heading = element('h2', 'branch-heading');
    heading.id = `branch-${category.id}`;
    heading.append(element('span', '', category.number), document.createTextNode(category.label));
    section.setAttribute('aria-labelledby', heading.id);
    const outlets = element('div', 'skill-outlets');
    for (const skill of skills.filter(item => item.category === category.id)) {
      const button = element('button', 'skill-button');
      button.type = 'button';
      button.dataset.skill = skill.id;
      button.setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-controls', 'skill-evidence');
      const symbol = element('span', 'skill-symbol');
      symbol.setAttribute('aria-hidden', 'true');
      symbol.append(icon(skill.icon));
      button.append(symbol, element('span', 'skill-label', skill.label));
      button.addEventListener('click', () => {
        select(skill.id, true);
        if (mobile.matches) {
          evidence.focus({ preventScroll: true });
          evidence.scrollIntoView({ block: 'start' });
        }
      });
      outlets.append(button);
      buttons.set(skill.id, button);
    }
    section.append(heading, outlets);
    branches.append(section);
  }
  for (const cert of credentials) {
    const card = element('article', 'credential');
    card.id = `credential-${cert.id}`;
    const top = element('div', 'credential-top');
    const mark = element('span', `credential-mark ${cert.theme}`, cert.mark);
    mark.setAttribute('aria-hidden', 'true');
    const titleBlock = element('div');
    titleBlock.append(element('h3', '', cert.title), element('p', 'credential-issuer', cert.issuer));
    top.append(mark, titleBlock);
    card.append(top, element('p', 'credential-dates', `Issued ${cert.issued}${cert.expires ? ` · Expires ${cert.expires}` : ''}${cert.credentialId ? ` · ${cert.credentialId}` : ''}`));
    if (cert.topics.length) card.append(element('p', 'credential-topics', cert.topics.join(' · ')));
    const related = element('div', 'credential-skills');
    related.setAttribute('aria-label', 'Related skills');
    for (const id of cert.skills) {
      const skill = skills.find(item => item.id === id);
      const button = element('button', '', `${skill.label} ↑`);
      button.type = 'button';
      button.addEventListener('click', () => {
        select(id, true);
        evidence.focus({ preventScroll: true });
        evidence.scrollIntoView({ block: 'start' });
      });
      related.append(button);
    }
    if (cert.skills.length) card.append(related);
    credentialGrid.append(card);
    credentialCards.set(cert.id, card);
  }
  function drawPath(target, d, className) {
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', className);
    target.append(path);
  }
  function pipe(d) {
    for (const name of ['pipe-edge', 'pipe-body', 'pipe-shade', 'pipe-shine']) drawPath(base, d, name);
  }
  function light(animate = false) {
    active.replaceChildren();
    const route = routes.get(selected);
    if (route) {
      drawPath(active, route, 'pipe-flow-edge');
      drawPath(active, route, `pipe-flow${animate ? ' pipe-flow-arrive' : ''}`);
    }
    connect();
  }
  function connect() {
    bridge.replaceChildren();
    if (mobile.matches || !selected) return;
    const bounds = workbench.getBoundingClientRect();
    const outlet = buttons.get(selected).getBoundingClientRect();
    const panel = evidence.getBoundingClientRect();
    const net = network.getBoundingClientRect();
    const x = Math.round(outlet.left - bounds.left + outlet.width / 2);
    const rail = Math.round(outlet.bottom - bounds.top + 23);
    const elbow = Math.round(net.right - bounds.left + (panel.left - net.right) / 2);
    const y = Math.round(panel.top - bounds.top + 67);
    bridgeSvg.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
    const d = `M${x} ${rail}H${elbow}V${y}H${Math.round(panel.left - bounds.left)}`;
    for (const name of ['pipe-edge', 'pipe-body', 'pipe-shine', 'pipe-flow']) drawPath(bridge, d, name);
  }
  function layout() {
    const bounds = network.getBoundingClientRect();
    if (!bounds.width) return;
    const trunk = parseFloat(getComputedStyle(network).getPropertyValue('--trunk'));
    const start = Math.round(document.querySelector('.pipe-inlet').getBoundingClientRect().bottom - bounds.top - 2);
    const end = bounds.height - 15;
    svg.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
    base.replaceChildren();
    routes = new Map();
    pipe(`M${trunk} ${start}V${end}`);
    for (const section of branches.children) {
      const rows = new Map();
      for (const button of section.querySelectorAll('.skill-button')) {
        const rect = button.getBoundingClientRect();
        const x = Math.round(rect.left - bounds.left + rect.width / 2);
        const y = Math.round(rect.bottom - bounds.top + 4);
        const rail = y + 19;
        if (!rows.has(rail)) rows.set(rail, []);
        rows.get(rail).push({ x, y, id: button.dataset.skill });
        routes.set(button.dataset.skill, `M${trunk} ${start}V${rail}H${x}V${y}`);
      }
      for (const [rail, outlets] of rows) {
        pipe(`M${trunk} ${rail}H${Math.max(...outlets.map(item => item.x))}`);
        for (const { x, y } of outlets) {
          pipe(`M${x} ${rail}V${y}`);
          const joint = document.createElementNS(svg.namespaceURI, 'rect');
          for (const [key, value] of Object.entries({ x: x - 12, y: y - 3, width: 24, height: 8, class: 'pipe-joint' })) joint.setAttribute(key, value);
          base.append(joint);
        }
      }
    }
    light();
    connectCertifications();
  }
  function connectCertifications() {
    const bounds = main.getBoundingClientRect();
    const net = network.getBoundingClientRect();
    const certs = document.querySelector('#certifications').getBoundingClientRect();
    const outlet = document.querySelector('.certificate-outlet').getBoundingClientRect();
    const x = net.left - bounds.left + parseFloat(getComputedStyle(network).getPropertyValue('--trunk'));
    const start = net.bottom - bounds.top - 15;
    const end = certs.bottom - bounds.top - 25;
    const branchY = outlet.top - bounds.top + outlet.height / 2;
    const branchX = outlet.left - bounds.left + 2;
    certificationSvg.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
    certificationPipes.replaceChildren();
    // Use the same centerline and pipe layers as the skill trunk, including
    // through layout changes when the evidence panel becomes taller.
    const d = `M${x} ${start}V${end}M${x} ${branchY}H${branchX}`;
    for (const name of ['pipe-edge', 'pipe-body', 'pipe-shade', 'pipe-shine']) drawPath(certificationPipes, d, name);
  }
  function select(id, announce = false) {
    const skill = skills.find(item => item.id === id);
    if (!skill) return;
    selected = id;
    for (const [key, button] of buttons) button.setAttribute('aria-pressed', String(key === id));
    document.querySelector('#selected-category').textContent = categories.find(item => item.id === skill.category).label;
    document.querySelector('#selected-skill').textContent = skill.label;
    document.querySelector('#selected-icon').replaceChildren(icon(skill.icon));
    document.querySelector('#skill-tools').replaceChildren(...skill.tools.map(text => element('li', '', text)));
    const groups = document.querySelector('#evidence-groups');
    groups.replaceChildren();
    const certIds = skill.evidence.filter(item => item.credential).map(item => item.credential);
    for (const [certId, card] of credentialCards) card.classList.toggle('is-connected', certIds.includes(certId));
    for (const type of ['Projects', 'Experience', 'Schoolwork', 'Certifications']) {
      const matches = skill.evidence.filter(item => item.type === type);
      if (!matches.length) continue;
      const group = element('section', 'evidence-group');
      const heading = element('h3', '', type);
      const list = element('ul', 'evidence-list');
      for (const item of matches) {
        const row = element('li');
        const cert = item.credential && credentials.find(record => record.id === item.credential);
        const link = element('a', '', `${cert ? cert.title : item.title} ↗`);
        link.href = cert ? `#credential-${cert.id}` : item.href;
        row.append(link, element('p', cert ? 'credential-learning' : '', cert ? `${cert.issuer} · ${cert.issued}` : item.detail));
        list.append(row);
      }
      group.append(heading, list);
      groups.append(group);
    }
    if (announce) document.querySelector('#skill-announcement').textContent = `${skill.label} selected. ${skill.evidence.length} connections shown in the skill details.`;
    light(announce);
    queueLayout();
  }
  // All controls remain ordinary buttons in Tab order; arrow keys are optional.
  branches.addEventListener('keydown', event => {
    const button = event.target.closest('.skill-button');
    if (!button || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    const ordered = [...buttons.values()];
    const index = ordered.indexOf(button);
    const columns = getComputedStyle(button.parentElement).gridTemplateColumns.split(' ').length;
    const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns }[event.key];
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? ordered.length - 1 : (index + offset + ordered.length) % ordered.length;
    event.preventDefault();
    ordered[next].focus();
  });
  function queueLayout() {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(layout);
  }
  document.querySelector('#evidence-back').addEventListener('click', () => {
    const button = buttons.get(selected);
    button.focus({ preventScroll: true });
    button.scrollIntoView({ block: 'center' });
  });
  let bridgeFrame;
  addEventListener('scroll', () => {
    cancelAnimationFrame(bridgeFrame);
    bridgeFrame = requestAnimationFrame(connect);
  }, { passive: true });
  new ResizeObserver(queueLayout).observe(network);
  new ResizeObserver(queueLayout).observe(main);
  document.fonts.ready.then(queueLayout);
  addEventListener('resize', queueLayout);
  select('python');
  queueLayout();
})();
