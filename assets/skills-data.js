/* Evidence sources: docs/design-ideas/042-skills-pipe-network.md.
   LinkedIn credential associations describe learning, not project delivery. */
(() => {
  'use strict';
  const projects = {
    basketball: ['Illini Basketball Dashboard', 'illini-basketball'], turtles: ['Sea Turtle Tracker', 'sea-turtle'],
    study: ['Independent Study', 'independent-study'], bulls: ['Bulls Draft Analysis', 'bulls-draft'],
    income: ['Education & Income', 'education-income'], songs: ['Big Ten Fight Songs', 'big-ten-fight-songs'],
    morse: ['Morse Rhythm Generator', 'morse-rhythm'], tennis: ['Tennis & YouTube Sentiment', 'tennis-youtube']
  };
  const experiences = { ncsa: 'NCSA', dads: 'Illini Dads Association', tcs: 'TCS · Generative AI Architect Internship' };
  const project = (key, detail) => ({ type: 'Projects', title: projects[key][0], href: `../projects/${projects[key][1]}/`, detail });
  const experience = (key, detail) => ({ type: 'Experience', title: experiences[key], href: '../experience/', detail });
  const course = (title, detail) => ({ type: 'Schoolwork', title, href: '../education/#coursework-title', detail });
  const credential = id => ({ type: 'Certifications', credential: id });
  const categories = [
    { id: 'data', label: 'Programming & data', number: '01' },
    { id: 'analysis', label: 'Analysis & modeling', number: '02' },
    { id: 'ai', label: 'AI & agents', number: '03' },
    { id: 'software', label: 'Building & connecting', number: '04' }
  ];
  const credentials = [
    { id: 'claude', title: 'Claude Certified Developer - Foundations', issuer: 'Anthropic', issued: 'Aug 2026', expires: 'Aug 2027', mark: 'AI', theme: 'claude', skills: ['agents', 'prompting', 'context', 'evaluation', 'apis'],
      topics: ['Prompt Engineering', 'Agent Development', 'Application Security', 'Eval and Debugging', 'Claude API Integration', 'Model Optimization', 'Context Engineering', 'MCP Server Development'] },
    { id: 'azure', title: 'Microsoft Azure AI Essentials', issuer: 'Microsoft', issued: 'Jun 2025', mark: 'MS', theme: 'azure', skills: [], topics: [] },
    { id: 'actions', title: 'Learning GitHub Actions', issuer: 'LinkedIn Learning Community', issued: 'Jun 2025', mark: 'in', theme: 'linkedin', skills: ['workflows', 'pipelines'], topics: ['Workflow Management', 'GitHub', 'CI/CD'] },
    { id: 'agentic', title: 'Agentic AI Fundamentals: Architectures, Frameworks, and Applications', issuer: 'LinkedIn Learning Community', issued: 'Jun 2025', mark: 'in', theme: 'linkedin', skills: ['agents'], topics: ['AI Agents'] },
    { id: 'discovery', title: 'Data Science DISCOVERY', issuer: 'University of Illinois Urbana-Champaign', issued: 'May 2023', credentialId: 'Spring 2023', mark: 'I', theme: 'illinois', skills: ['python', 'statistics'], topics: ['Data Analysis', 'Python'] }
  ];
  const skills = [
    { id: 'python', label: 'Python', icon: 'python', category: 'data', tools: ['Python', 'NumPy', 'Jupyter'], evidence: [
      project('basketball', 'Python scrapers and data processing power the basketball dashboard.'),
      project('morse', 'Converts text into timed rhythms, SVG notation, and audio playback.'),
      project('tennis', 'Uses Python to select ATP matches, collect YouTube comments, and score their sentiment.'),
      experience('ncsa', 'Built a Python tool for exploratory analysis and customized reports.'),
      experience('dads', 'Generated Python reports for ticket and merchandise sales.'),
      course('IS 205 / IS 305', 'Programming for Information Problems I and II.'), credential('discovery') ] },
    { id: 'pandas', label: 'Data preparation', icon: 'table', category: 'data', tools: ['pandas', 'NumPy', 'Data quality', 'Missing data'], evidence: [
      project('study', 'Combines ecological observations with species and plot tables; examines missing data and quality filtering.'),
      project('income', 'Standardizes columns and numeric values before integrating two datasets.'),
      project('bulls', 'Cleans draft and season records, aligns years, and handles missing rookie statistics.'),
      project('tennis', 'Uses pandas to derive match features and combine ATP records, video metadata, and comment-level sentiment.'),
      course('IS 312 / IS 477', 'Reading and Writing Data; Data Management, Curation & Reproducibility.') ] },
    { id: 'sql', label: 'SQL & databases', icon: 'database', category: 'data', tools: ['SQL', 'SQLite', 'Data integration'], evidence: [
      project('income', 'Loads education and county-income data into SQLite for cleaning and integration.'),
      course('IS 206', 'Introduction to Database Concepts & Applications.') ] },
    { id: 'pipelines', label: 'Data pipelines', icon: 'pipeline', category: 'data', tools: ['Snakemake', 'Reproducibility', 'SHA-256', 'Workflow management'], evidence: [
      project('income', 'A Snakemake workflow connects acquisition, integrity checks, database loading, cleaning, and analysis.'),
      project('bulls', 'A run-all workflow links acquisition, checksums, integration, analysis, and modeling.'),
      project('basketball', 'A full data build produces the processed datasets used by the dashboard.'),
      project('tennis', 'Links match selection, YouTube searches, comment collection, sentiment scoring, and CSV export.'),
      course('IS 477', 'Data Management, Curation & Reproducibility.'), credential('actions') ] },
    { id: 'ml', label: 'Machine learning', icon: 'model', category: 'analysis', tools: ['scikit-learn', 'Regression', 'Random forests', 'Cross-validation'], evidence: [
      project('bulls', 'Explores linear regression and random forests, with preprocessing, model evaluation, and feature importance.'),
      project('study', 'Examines how sampling decisions affect preparation for machine-learning workflows.'),
      course('CS 307 / IS 327', 'Modeling and Learning in Data Science; Concepts of Machine Learning.') ] },
    { id: 'statistics', label: 'Statistical analysis', icon: 'chart', category: 'analysis', tools: ['EDA', 'Sampling bias', 'Aggregation', 'Missingness', 'VADER', 'Sentiment analysis'], evidence: [
      project('study', 'Compares aggregation levels, random and stratified sampling, and simulated missing-data patterns.'),
      project('tennis', 'Analyzes sentiment across players and match outcomes, with explicit sampling and interpretation limits.'),
      experience('ncsa', 'Researched dataset-specific analytical techniques and automated exploratory reports.'),
      experience('dads', 'Analyzed ticket and merchandise sales to support reporting.'),
      course('STAT 107 / STAT 207', 'Data Science Discovery; Data Science Exploration.'), credential('discovery') ] },
    { id: 'visualization', label: 'Data visualization', icon: 'bars', category: 'analysis', tools: ['Streamlit', 'Plotly', 'Matplotlib', 'Seaborn', 'UI design'], evidence: [
      project('basketball', 'Interactive views connect season trends, player statistics, and recruiting geography.'),
      project('songs', 'Presents fight-song data in an interactive dashboard.'),
      project('tennis', 'Uses Matplotlib to compare sentiment distributions, player averages, wins and losses, and upsets.'),
      experience('dads', 'Created an interactive dashboard for exploring event sales.'),
      course('IS 310', 'Exploring and Visualizing Culture assignments.') ] },
    { id: 'geospatial', label: 'Geospatial analysis', icon: 'map', category: 'analysis', tools: ['pydeck', 'GPS data', 'Geocoding', 'Mapping'], evidence: [
      project('turtles', 'Maps turtle GPS paths and summarizes distance, speed, and tracking dates.'),
      project('basketball', 'Uses player hometown geocoding to explore recruiting geography.') ] },
    { id: 'agents', label: 'AI agents', icon: 'agent', category: 'ai', tools: ['Agent development', 'Generative AI', 'Intelligent workflows'], evidence: [
      experience('tcs', 'Developed AI agents to automate quality-engineering workflows.'), credential('claude'), credential('agentic') ] },
    { id: 'prompting', label: 'Prompt engineering', icon: 'prompt', category: 'ai', tools: ['Prompt engineering', 'Task-specific outputs', 'Claude'], evidence: [
      experience('tcs', 'Used prompt engineering to format task-specific agent outputs.'), credential('claude') ] },
    { id: 'context', label: 'Context & MCP', icon: 'context', category: 'ai', tools: ['Context engineering', 'MCP server development'], evidence: [credential('claude')] },
    { id: 'evaluation', label: 'Eval & debugging', icon: 'debug', category: 'ai', tools: ['Eval and debugging', 'Model optimization', 'Application security'], evidence: [credential('claude')] },
    { id: 'scraping', label: 'Web scraping', icon: 'web', category: 'software', tools: ['BeautifulSoup', 'HTML parsing', 'Data acquisition'], evidence: [
      project('basketball', 'Collects season statistics, player profiles, roster indexes, and program history.'),
      project('bulls', 'Collects draft and rookie-stat records with controlled request timing.'),
      course('IS 310', 'Fandom Wikis and Web Scraping assignments.') ] },
    { id: 'apis', label: 'REST APIs', icon: 'api', category: 'software', tools: ['REST APIs', 'Azure DevOps Services', 'Claude API integration', 'YouTube Data API', 'Requests'], evidence: [
      experience('tcs', 'Integrated Azure DevOps REST APIs for automated retrieval and submission.'),
      project('tennis', 'Uses YouTube search and commentThreads endpoints to collect video metadata and public comments.'),
      course('IS 310', 'GETting Culture Across APIs assignments.'), credential('claude') ] },
    { id: 'interfaces', label: 'Web interfaces', icon: 'code', category: 'software', tools: ['HTML', 'CSS', 'JavaScript', 'Flask', 'Streamlit', 'SVG'], evidence: [
      experience('tcs', 'Collaborated on an HTML and Flask interface for interacting with AI agents.'),
      project('morse', 'Connects text input, rhythmic SVG notation, tempo controls, and WAV playback.'),
      project('songs', 'Combines dashboard interaction and interface design.'),
      course('IS 226 / IS 310', 'Introduction to HCI; Styling the Cultural Web assignments.') ] },
    { id: 'workflows', label: 'GitHub & CI/CD', icon: 'workflow', category: 'software', tools: ['GitHub', 'GitHub Actions', 'CI/CD', 'Workflow management'], evidence: [credential('actions')] }
  ];
  window.portfolioSkills = { categories, credentials, skills };
})();
