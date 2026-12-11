(() => {
  'use strict';
  const roles = {
    ncsa: { company: 'National Center for Supercomputing Applications', title: 'SPIN Intern', date: 'June – July 2024', type: 'Internship', summary: 'Developed the Exploratory Data Analysis Tool for Python to automate analysis of time-series, tabular, and survey datasets.', work: ['Researched the process of exploratory data analysis (EDA).', 'Worked with a mentor to compare different types of datasets and determine which analysis methods suited them best.', 'Created a Python tool that automated EDA for clients and generated custom dataset reports.', 'Used Plotly and Missingno for visualizations, producing statistics reports, visualization files, and per-column CSV summaries.'], skills: ['Python', 'Data Analysis', 'Data Research', 'EDA', 'Plotly', 'Missingno'], url: 'https://www.ncsa.illinois.edu/', link: 'Visit NCSA', poster: 'https://media.licdn.com/dms/image/v2/D562DAQFP0J-KNG7kRw/profile-treasury-document-cover-images_1280/profile-treasury-document-cover-images_1280/0/1738836397499?e=1797638400&v=beta&t=E3VrKHiYY17mMwK_x28sM_SNefNg7GTiQD61xJ1oC1Y' },
    dads: { company: 'Illini Dads Association', title: 'Data Science Intern', date: 'August 2024 – May 2026', type: 'Internship', summary: 'Data analytics and insights for the Illini Dads Association.', work: ['Provided data analytics and insights for the Illini Dads Association.', 'Generated Python reports on ticket and merchandise sales.', 'Created an interactive dashboard to explore sales for the Illini Dads Weekend event.'], skills: ['Python', 'Streamlit', 'Data Analysis', 'REST APIs'], url: 'https://www.illinidads.com/', link: 'Visit Illini Dads' },
    intern: { company: 'Tata Consultancy Services', title: 'AI Internship', date: 'June – August 2025', type: 'Internship', summary: 'AI agents and tools for automating quality engineering.', work: ['Built AI agents to automate quality engineering processes.', 'Collaborated on an HTML and Flask interface for interacting with the agent.', 'Connected to Azure DevOps through REST APIs and used prompt engineering to structure agent outputs.'], skills: ['Python', 'AI agents', 'Azure DevOps', 'REST APIs', 'Flask', 'Prompt engineering'], url: 'https://www.tcs.com/', link: 'Visit TCS' },
    fulltime: { company: 'Tata Consultancy Services', title: 'AI/ML Engineer', date: 'Current role', type: 'Full time', summary: 'I build AI-powered systems and am interested in intelligent workflows, multi-agent systems, and end-to-end data pipelines.', work: [], skills: ['AI-powered systems', 'Multi-agent systems', 'Data pipelines'], url: 'https://www.tcs.com/', link: 'Visit TCS' }
  };
  const tabs = [...document.querySelectorAll('[data-role]')];
  const panel = document.getElementById('experience-details');
  const field = name => document.getElementById(`role-${name}`);
  let selected = 3;
  function list(target, items) {
    target.replaceChildren(...items.map(text => { const item = document.createElement('li'); item.textContent = text; return item; }));
  }
  function select(index, focus = false) {
    selected = (index + tabs.length) % tabs.length;
    const tab = tabs[selected];
    const role = roles[tab.dataset.role];
    tabs.forEach(item => { const active = item === tab; item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tab.id);
    document.querySelectorAll('[data-company]').forEach(mark => { mark.hidden = mark.dataset.company !== ({ ncsa: 'ncsa', dads: 'dads', intern: 'tcs', fulltime: 'tcs' }[tab.dataset.role]); });
    window.experienceTower.select(selected);
    for (const name of ['company', 'title', 'date', 'type', 'summary']) field(name).textContent = role[name];
    list(field('achievements'), role.work);
    field('work').hidden = !role.work.length;
    list(field('skills'), role.skills);
    field('link').href = role.url;
    field('link').textContent = role.link;
    field('poster').hidden = !role.poster;
    if(role.poster)field('poster').href = role.poster;else field('poster').removeAttribute('href');
    field('position').textContent = `${selected + 1} / ${tabs.length}`;
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', event => {
      const next = { ArrowRight: selected + 1, ArrowLeft: selected - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next !== undefined) { event.preventDefault(); select(next, true); }
    });
  });
  document.getElementById('previous-role').addEventListener('click', () => select(selected - 1));
  document.getElementById('next-role').addEventListener('click', () => select(selected + 1));
})();
