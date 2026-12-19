(() => {
  'use strict';
  const roles = {
    ncsa: { company: 'National Center for Supercomputing Applications', title: 'SPIN Intern', date: 'June – July 2024', type: 'Internship', summary: 'Developed the Exploratory Data Analysis Tool for Python to automate analysis of time-series, tabular, and survey datasets.', work: ['Researched the process of exploratory data analysis (EDA).', 'Worked with a mentor to compare different types of datasets and determine which analysis methods suited them best.', 'Created a Python tool that automated EDA for clients and generated custom dataset reports.', 'Used Plotly and Missingno for visualizations, producing statistics reports, visualization files, and per-column CSV summaries.'], skills: ['Python', 'Data Analysis', 'Data Research', 'EDA', 'Plotly', 'Missingno'], url: 'https://www.ncsa.illinois.edu/', link: 'Visit NCSA', reference: 'https://spin.ncsa.illinois.edu/internships/2024-summer-interns/', referenceLabel: '2024 SPIN summer intern listing ↗', poster: 'https://media.licdn.com/dms/image/v2/D562DAQFP0J-KNG7kRw/profile-treasury-document-cover-images_1280/profile-treasury-document-cover-images_1280/0/1738836397499?e=1797638400&v=beta&t=E3VrKHiYY17mMwK_x28sM_SNefNg7GTiQD61xJ1oC1Y' },
    dads: { company: 'Illini Dads Association', title: 'Data Science Intern', date: 'August 2024 – May 2026', type: 'Internship', summary: 'Data analytics and insights for the Illini Dads Association.', work: ['Provided data analytics and insights for the Illini Dads Association.', 'Generated Python reports on ticket and merchandise sales.', 'Created an interactive dashboard to explore sales for the Illini Dads Weekend event.'], skills: ['Python', 'Streamlit', 'Data Analysis', 'REST APIs'], url: 'https://www.illinidads.com/', link: 'Visit Illini Dads' },
    intern: { company: 'Tata Consultancy Services', title: 'Generative AI Architect Intern', date: 'June – August 2025', type: 'Internship', summary: 'Built a quality-engineering AI agent with a Flask and HTML interface and Azure DevOps REST API integration.', work: ['Built AI agents to automate quality-engineering processes.', 'Collaborated with a team to build an HTML and Flask interface for interacting with the AI agent.', 'Used REST APIs to retrieve and post key information in Azure DevOps.', 'Used prompt engineering to structure the agent’s output.'], skills: ['Artificial Intelligence (AI)', 'Python', 'Azure DevOps', 'REST APIs', 'Prompt Engineering', 'HTML', 'Flask', 'AI Agents'], url: 'https://www.tcs.com/', link: 'Visit TCS' },
    fulltime: { company: 'Tata Consultancy Services', title: 'AI/ML Engineer', date: 'Current role', type: 'Full time', summary: 'Machine learning, data pipelines, and deployed software for pharmaceutical technology.', work: ['Develop machine learning models for pharmaceutical technology.', 'Build data procedures and processing pipelines, supporting DevOps workflows.', 'Develop software and troubleshoot deployed applications.'], skills: ['Machine Learning', 'Agile Framework', 'Data Processing', 'Data Pipelines', 'DevOps', 'Software Development', 'Application Troubleshooting'], url: 'https://www.tcs.com/', link: 'Visit TCS' }
  };
  const tabs = [...document.querySelectorAll('[data-role]')];
  const panel = document.getElementById('experience-details');
  const field = name => document.getElementById(`role-${name}`);
  let selected = null;
  function list(target, items) {
    target.replaceChildren(...items.map(text => { const item = document.createElement('li'); item.textContent = text; return item; }));
  }
  function select(index, focus = false) {
    const next = (index + tabs.length) % tabs.length;
    window.experienceTower.select(next);
    if (focus) tabs[next].focus();
  }
  window.addEventListener('experience-selection', event => {
    selected = event.detail.index;
    const empty = selected === null;
    document.getElementById('floor-prompt').hidden = !empty;
    document.getElementById('role-content').hidden = empty;
    if (empty) {
      tabs.forEach((tab, index) => { tab.setAttribute('aria-selected', 'false'); tab.tabIndex = index === event.detail.previous ? 0 : -1; });
      panel.setAttribute('aria-labelledby', 'floor-prompt');
      return;
    }
    const tab = tabs[selected];
    const role = roles[tab.dataset.role];
    tabs.forEach(item => { const active = item === tab; item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tab.id);
    for (const name of ['company', 'title', 'date', 'type', 'summary']) field(name).textContent = role[name];
    list(field('achievements'), role.work);
    field('work').hidden = !role.work.length;
    list(field('skills'), role.skills);
    field('link').href = role.url;
    field('link').textContent = role.link;
    field('reference').hidden = !role.reference;
    if (role.reference) {
      field('reference').href = role.reference;
      field('reference').textContent = role.referenceLabel;
    } else {
      field('reference').removeAttribute('href');
      field('reference').textContent = '';
    }
    field('poster').hidden = !role.poster;
    if(role.poster)field('poster').href = role.poster;else field('poster').removeAttribute('href');
    field('position').textContent = `${selected + 1} / ${tabs.length}`;
  });
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', event => {
      const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next !== undefined) { event.preventDefault(); select(next, true); }
    });
  });
  document.getElementById('previous-role').addEventListener('click', () => select((selected ?? 0) - 1));
  document.getElementById('next-role').addEventListener('click', () => select((selected ?? -1) + 1));
})();
