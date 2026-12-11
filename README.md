# Colin Bertrand's pixel-art portfolio

Static HTML, CSS and JavaScript, with no framework or runtime dependencies. All work is local; this session has not deployed the site.

## Preview

Run `node scripts/serve.mjs`, then open <http://127.0.0.1:4173>. The server binds only to loopback and serves only public site files.

## Current iteration

The current homepage opens with a pixel-art recreation of the user's shelf/computer photo, extending into naturally dark under-desk space. It scrolls upward normally, with a subtle dim capped at12% after scrolling begins; no decay or cutoff mask. Greeting starts registered to the monitor, fits its display width, moves toward viewport center and lands above intro, reversing upward. Full mobile monitor retained. No zoom/stretch or plant animation.

The homepage hero and illustrated bell navigation are established; preserve their approved artwork and motion. Education has the approved Foellinger campus hero, shorter title handoff, compact cream degree paper with navy leather backing, and a framed desktop portrait. Relevant Coursework uses a horizontal timeline with arrow navigation through four academic years; its 21 school-linked courses retain nine chronological terms. The other four destination pages remain factual scaffolds. The private IS-477 project remains pending access and a descriptive public title.

## Edit

- `index.html`: greeting, intro, navigation and contact links.
- `assets/site.css`: responsive layout, typography and interaction styles.
- `assets/home.js`: artwork-height-aware greeting alignment, opening distance, scroll hint and bar-to-page transition.
- `assets/home.css`: opaque width-fitted scene, bounded sticky greeting and normal scroll layout.
- `education/index.html`, `assets/education.css`, `assets/education.js`: dedicated Education page, responsive campus scene, reversible title handoff, degree paper and chronological coursework map.
- `assets/art/desk-shadow-desktop-v02.png`: extended desktop art with natural under-desk shadows and separated lamp/jar.
- `assets/art/desk-shadow-mobile-v02.png`: extended mobile portrait art with complete monitor frame/stand and separated lamp/jar. Earlier images and cutoff mask are retained but unused.
- `assets/fonts/`: bundled Pixelify Sans and Open Font License.
- Section directories use `index.html` for direct visits and refreshes on GitHub Pages.
- `assets/pixel-transition.js`: shared top-down pixel cover/reveal for every internal page change. Include it synchronously in the head of every new page. It also reveals fresh loads and history navigation, respects reduced motion, and preserves in-page anchors, external links, downloads, and new-tab actions.

Current artwork is a draft awaiting aesthetic review. Darkness is painted into the environment; additional scroll space lets the underside lead into intro. A subtle scroll dim supplements it. Exact prompts and checks are in design ideas008/009. Only user-supplied/approved copy belongs in visible content; do not add taglines, slogans or filler text.

## Export and publishing

Run `node scripts/build.mjs` to copy public files into `dist/`. This does not publish. Keep design notes/reference photos out of any deployment: export and preview use allowlists; `_config.yml` excludes working documentation in GitHub Pages' source-root Jekyll build. Preserve exclusions if changing deployment methods. Publishing requires an explicit user request.

## Design history

`PORTFOLIO_CONTEXT.md` holds user requirements and source context. `docs/design-ideas/` holds concepts, references, versioned art, exact prompts and review records. These are working documentation, not public website content.

