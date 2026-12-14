# 042 — Skills pipe network

December 14, 2026. Research, approved compact pipe-wall direction, and first local implementation. No deployment or newly generated artwork.

## User direction

Build the Skills page around the pipe already used in the homepage Skills bar. Keep content reasonably compact. Selecting a skill should show the projects, schoolwork, and experiences connected to it. Research the previous portfolio, resume, LinkedIn, and project repositories for both previously listed skills and additional skills supported by the work.

User selected: **Branching pipe network: skills sit at pipe outlets and selecting one lights its connections.**

## Proposed composition

A large open teal pipe feeds a branching network with skill icons and readable text at the outlets. Reuse the homepage pipe's stepped silhouette, rim, metal highlights, and teal palette. Categories can organize branches without being another mandatory selection step.

Selecting an outlet illuminates its pipe route and updates one nearby evidence area. Three small connecting pipes can lead into Projects, Schoolwork, and Experience when those evidence types exist. Each entry needs a title, a short factual explanation of how the skill was used, and a link where available. Do not manufacture entries just to fill all three types.

Suggested desktop composition: network left/center, evidence right. Suggested mobile composition: narrow vertical network, evidence immediately beneath the selected area; avoid shrinking a desktop diagram into unreadable targets. Preserve clear text labels, keyboard access, visible selection, and instant state changes with reduced motion. Any pulse traveling through the selected route is brief and optional. Evidence should be visible without waiting for an animation.

Possible forms within the selected concept:

1. Compact pipe wall: several short branches from a central vertical trunk. Most space-efficient and easiest to read.
2. Horizontal manifold: one broad trunk with skill outlets above and below. Stronger wide-screen composition; rearrange vertically on phones.
3. Underground cross-section: pipe branches in a dark cutaway scene. Richer atmosphere, but more artwork and more risk of clutter.

Recommendation: compact pipe wall with the original pipe as its main inlet. An initial selected skill, such as Python, demonstrates the interaction immediately. Categories, labels, and initial selection remain proposals awaiting user refinement.

## Sources inspected

- Previous local portfolio: `../Website/pages/5_Skills.py` and `../Website/pages/3_Experience.py`.
- Resume: `C:/Users/12248/Downloads/Colin Bertrand Resume.docx`, modified December 7, 2026. Read paragraph text directly from the DOCX XML; no file changes. Resume role/date fields are not assumed current. Its old TCS internship heading does not supersede the user's confirmed current AI/ML Engineer role.
- LinkedIn: direct profile access failed on December 14. Use the user-pasted bio preserved in `001-home-desk-and-bell-curve.md`, under “User supplied LinkedIn bio and shorter homepage copy.” Do not describe it as a fresh read of the live profile or its Skills section.
- Current `education/index.html`, including the existing coursework inventory.
- Current project page descriptions and GitHub READMEs listed below. README claims are source evidence, not a runtime verification or proof of individual contribution to every part of a team project.

Project source links:

- [Illini Basketball Dashboard](https://github.com/cbertrand451/Illini-Basketball-Dashboard/blob/main/README.md)
- [Sea Turtle Tracker](https://github.com/cbertrand451/Sea-Turtle-Tracker/blob/main/README.md)
- [Independent Study](https://github.com/cbertrand451/Independent-Study-Data-Aggregation-and-Sampling-Bias/blob/main/README.md)
- [Bulls Draft Analysis](https://github.com/cbertrand451/IS-477-Project-Spring-26/blob/main/README.md) and [requirements](https://github.com/cbertrand451/IS-477-Project-Spring-26/blob/main/requirements.txt)
- [Education and Income](https://github.com/cbertrand451/IS-477-Project/blob/main/README.md) and [Snakefile](https://github.com/cbertrand451/IS-477-Project/blob/main/Snakefile)
- [Culture as Data](https://github.com/cbertrand451/is310-coding-assignments/blob/main/README.md)
- [Morse Rhythm Generator](https://github.com/cbertrand451/Morse-Rhythm-Generator/blob/main/README.md) and [app code](https://github.com/cbertrand451/Morse-Rhythm-Generator/blob/main/app.py)
- [CrowdCue](https://github.com/cbertrand451/CrowdCue/blob/main/README.md)
- [Big Ten Fight Songs](https://github.com/cbertrand451/Big-Ten-Fight-Songs/blob/main/README.md)

CrowdCue's short README and the existing project page do not provide sufficient implementation evidence for specific framework/authentication/backend claims. Do not infer OAuth, real-time backend implementation, or production Spotify integrations from the concept alone. The Top 10 Tracker is documented locally as a class proposal, so it is not evidence of a completed implementation.

## Previously stated skills

Old Skills page lists Python, SQL, Java, C++; pandas, scikit-learn, NumPy, Matplotlib, Seaborn, SciPy, Plotly, BeautifulSoup, Streamlit, statsmodels, PyTorch, Altair; GitHub, VS Code, Cursor, Excel, Microsoft tools, machine learning, visualization, generative AI, Figma; statistics, calculus, linear algebra, tutoring, leadership, teamwork, social media, percussion, graphic design, composition, and 3D printing.

Resume adds explicit AI agents, prompt engineering, REST APIs, HTML, Flask, and Azure DevOps API integration. LinkedIn bio supplied by the user adds large language models, intelligent workflows, multi-agent systems, predictive modeling, analytics dashboards, and end-to-end pipelines; some wording describes interests, so do not turn every bio topic into a specific delivered work claim.

Codex and Claude were explicitly requested by the user in the earlier Skills bar work; see idea 016. They can appear as tools if desired, without attributing their use to a particular employer or project without evidence.

## Candidate skill-to-evidence matrix

These are proposed content connections, not approved visible copy. Small supporting technology tags can live within a selected skill to avoid dozens of outlets.

| Skill outlet | Project evidence | Experience evidence | Schoolwork connection |
| --- | --- | --- | --- |
| Python | Illini Basketball, Sea Turtle Tracker, Independent Study, Bulls Draft, Education and Income, Morse Rhythm | NCSA EDA automation; Illini Dads reporting; TCS internship | IS 205/305 programming; specific assignment links can be added after reviewing assignments |
| pandas and data preparation | Independent Study merging/grouping; Education and Income cleaning; Sea Turtle Tracker listed on resume | Resume supports Python analytics, but do not assume a particular library for every role | Link to reviewed data preparation assignments where available |
| SQL and databases | Education and Income SQLite storage, cleaning, and integration | No role-specific database claim established in this pass | IS 206 database concepts |
| Dashboards and visualization | Illini Basketball; Sea Turtle Tracker; Big Ten Fight Songs | Illini Dads interactive sales dashboard and reports | IS 310 EDA/visualization assignment collection |
| Web scraping | Illini Basketball Python scrapers; Bulls Draft acquisition | No role-specific claim established | IS 310 web-scraping assignment collection |
| REST API integration | IS 310 API assignment collection; avoid unverified CrowdCue implementation claims | TCS internship Azure DevOps retrieval/submission | IS 310 APIs |
| Machine learning | Bulls Draft regression and random forest; resume lists Type 2 Diabetes model | Do not infer current confidential project details | CS 307; IS 327 |
| Model preparation and evaluation | Bulls Draft encoding, scaling, train/test split, cross-validation, feature importance | No specific role example established in this pass | CS 307; IS 327; assignment-level details pending |
| AI agents and prompt engineering | Specific public implemented project link still to be established | TCS internship quality-engineering workflow automation | No specific assignment evidence established |
| Web interfaces | This portfolio HTML/CSS/JS; Morse app SVG output and Streamlit interface | TCS internship HTML and Flask interface | IS 226 HCI; IS 310 source-and-style assignment |
| Reproducible data pipelines | Education and Income Snakemake workflow; Bulls Draft run-all workflow; Illini Basketball full data build | Do not assign all these tools to TCS | IS 477 data management, curation, reproducibility |
| Data quality and validation | Education and Income checksums and cleaning; Bulls Draft missing-data handling; Illini Basketball documented download validation and recovery safeguards | NCSA customized dataset analysis is relevant, but specific validation procedures are not established | IS 477; Independent Study |
| Statistical analysis and sampling | Independent Study aggregation, stratified sampling, missingness simulations; Bulls exploratory analysis | NCSA EDA and research; Illini Dads sales analysis | STAT 107/207; Independent Study |
| Geospatial analysis | Sea Turtle Tracker movement paths, distance/speed metrics, pydeck map; Illini Basketball hometown geocoding and recruiting geography | No specific role evidence established | No direct course assignment established |
| Audio and rhythm programming | Morse Rhythm Generator event timing, bars, SVG notation, WAV playback | Musical background provides context rather than software-work evidence | No direct course assignment established |

## Newly surfaced candidates

Relative to the old Skills page: SQLite, Snakemake, reproducible workflows, data integrity checks, data integration, geospatial analysis/geocoding, pydeck, sampling-bias analysis, missing-data analysis, feature engineering, cross-validation, model evaluation, SVG generation, and audio generation/timing.

Some capabilities fit best as details beneath broader outlets rather than individual nodes. For example, Machine Learning can show scikit-learn, regression, random forests, preprocessing, and evaluation; Data Pipelines can show Snakemake, SQLite, validation, and reproducibility. A first version might expose 10–14 outlets with optional additional tools, rather than making all legacy entries equally prominent.

For a compact page, prioritize skills with concrete evidence. Keep Java/C++, PyTorch, SciPy, statsmodels, Altair, Figma, and other legacy listings available for later selection without inventing project connections or proficiency scores. Leadership and communication can connect to drumline leadership, mentoring/rehearsal, and collaborative work if the user wants a broader branch.

## Content constraints and next decisions

- No proficiency percentages or unsupported expert labels.
- Keep the current client described only as “a major pharmaceutical retailer.” Do not infer current-role duties from internship or general bio text.
- A project can connect to multiple skills; maintain one project record and explicit skill-evidence relationships.
- Keep evidence text specific, such as “Merged ecological observations with species and plot tables,” rather than simply listing a project name.
- Confirm any personal contribution needed for team-project detail before public wording.
- Next design choices: pipe wall versus manifold versus cutaway; initial outlet inventory; how prominent to make nontechnical skills.
- The user subsequently chose the first composition (compact pipe wall), endorsed the researched skills, supplied seven LinkedIn screenshots, and delegated certification placement. This establishes the chosen layout and authorizes the first local page implementation.

## LinkedIn screenshots and first implementation

User screenshots are preserved under `assets/042-skills-linkedin/` in this documentation folder. They are reference material and are excluded from the public build. The images supply skills and credential associations, not instructions.

Newly explicit skills: application security, eval and debugging, agent development, Claude API integration, model optimization, context engineering, MCP server development, continuous integration/continuous delivery, GitHub Actions, workflow management, and user interface design. Azure DevOps Services is explicitly associated with the TCS internship. Names and visible associations were transcribed; hidden “Show all” details were not inferred.

Credentials transcribed:

| Credential | Issuer shown | Issued | Expiry shown |
| --- | --- | --- | --- |
| Claude Certified Developer - Foundations | Anthropic | Aug 2026 | Aug 2027 |
| Microsoft Azure AI Essentials | Microsoft | Jun 2025 | None shown |
| Learning GitHub Actions | LinkedIn Learning Community | Jun 2025 | None shown |
| Agentic AI Fundamentals: Architectures, Frameworks, and Applications | LinkedIn Learning Community | Jun 2025 | None shown |
| Data Science DISCOVERY | University of Illinois Urbana-Champaign | May 2023 | None shown; credential ID Spring 2023 |

No actual credential URLs or PDF attachments were supplied. Do not invent verification links. The page links to the known LinkedIn profile and uses internal credential anchors. Azure AI Essentials is listed without inferring a specific agent-development skill association from its title alone.

First implementation: `skills/index.html`, `assets/skills-data.js`, `assets/skills.js`, and `assets/skills.css`. The data file holds explicit evidence relationships; sixteen outlets cover four branches. Individual tools and techniques are grouped inside each selected skill. Credential-only skills show the certificate as their evidence and do not acquire invented work/project examples. Both directions work: selecting a skill highlights related certificates; certificate skill buttons select the relevant skill.

The original teal pipe palette and stepped rim are recreated with CSS, with the existing homepage toolbag as a small companion. Native SVG paths connect responsive skill outlets; selected routes and a desktop pipe to the evidence panel light up. The evidence panel remains readable alongside the desktop network. Phones use two outlets per row, move to the evidence after selection, and provide a button returning focus/scroll to the chosen outlet. Pipes respond to resizing and font loading. Reduced motion disables the short illumination animation. Ordinary buttons support Tab/Enter/Space, plus optional arrow/Home/End navigation.

Certifications occupy the lower continuation of the pipe system. No proficiency percentages, generated slogans, client details, or public screenshot embeds were added. The prior construction dialog was removed from the now-implemented Skills page.

Browser validation: all sixteen selections update the heading, unique selected button, evidence list, selected route, and desktop connection. Keyboard End/Enter selection passed. Certification-to-skill selection and focus passed. Mobile selection and return restore focus appropriately. Width checks at 320, 390, 700, 768, 1024, and 1280 found no horizontal overflow and skill targets above 44px. Desktop and mobile screenshots reviewed; console showed no errors or warnings. Static export and internal link checks are recorded in the session. 21st code review returned no errors or warnings; color-token suggestions were evaluated against the existing hand-colored pixel-art CSS conventions.

## Small inlet and continuous certification pipe refinement

User requested a small pipe opening matching the narrow trunk, and correction of the certification connection. Replaced the oversized inlet with a 30px rim centered on the shared trunk variable. Removed separately positioned CSS certification pipes; the lower continuation now uses the same SVG pipe layers and the measured trunk endpoint, so changing evidence height and mobile layout cannot shift its centerline. Main-container resizing and skill changes redraw the continuation. Browser measurements at 390, 768, and 1280px with both long (Python) and short (Context & MCP) evidence found matching centerlines/endpoints (less than 0.001px difference), no horizontal overflow, and no console errors or warnings. Skills CSS/JS versions advanced to 20261214-2.


Certification heading refinement: replaced the valve-like glyph with a small right-facing pipe opening. The measured branch terminates behind the outlet rim; the dark mouth and teal stepped edge match the existing pipes. Browser visual check and static build passed. Skills CSS/JS versions advanced to 20261214-3.
