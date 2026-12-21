(() => {
  const chapters = [...document.querySelectorAll('.story-chapter')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('in-view', entry.isIntersecting));
  }, { threshold: 0.25 });
  chapters.forEach(chapter => {
    observer.observe(chapter);
    chapter.querySelectorAll('button').forEach(button => {
      button.addEventListener('click', () => {
        const art = chapter.querySelector('.scene-art');
        art.animate(
          [{ filter: 'brightness(1.25)' }, { filter: 'brightness(1)' }],
          { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450 }
        );
      });
    });
  });

  const extracted = new Set();
  document.querySelectorAll('[data-field]').forEach(button => {
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      const field = button.dataset.field;
      if (extracted.has(field)) extracted.delete(field);
      else extracted.add(field);
      button.setAttribute('aria-pressed', String(extracted.has(field)));
      document.querySelector('.extracted-record').textContent = extracted.size
        ? 'Roster record → ' + [...extracted].join(' + ')
        : 'The extracted record will appear here.';
    });
  });
  const linked = new Set();
  document.querySelectorAll('[data-season]').forEach(button => {
    button.addEventListener('click', () => {
      const season = button.dataset.season;
      if (linked.has(season)) linked.delete(season);
      else linked.add(season);
      button.setAttribute('aria-pressed', String(linked.has(season)));
      document.querySelector('.career-line').textContent = linked.size
        ? [...linked].join(' ↔ ') + ' → shared player profile'
        : 'Select a season to link it to the player.';
    });
  });

  function selectButton(button, selector) {
    document.querySelectorAll(selector).forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });
  }

  const destinations = {
    'Player biography': 'Player profiles',
    'Season table': 'Season datasets',
    'Team history': 'Team summaries',
  };
  document.querySelectorAll('[data-pass]').forEach((button, index) => {
    button.addEventListener('click', () => {
      selectButton(button, '[data-pass]');
      document.querySelector('.pass-court').style.setProperty('--lane', index);
      document.querySelector('.pass-destination').textContent =
        button.dataset.pass + ' → ' + destinations[button.dataset.pass];
    });
  });

  document.querySelectorAll('[data-city]').forEach(button => {
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      selectButton(button, '[data-city]');
      const chicago = button.dataset.city === 'Chicago';
      const map = document.querySelector('.illinois-map');
      map.classList.add('located');
      map.style.setProperty('--pin-top', chicago ? '20%' : '53%');
      map.style.setProperty('--pin-left', chicago ? '74%' : '59%');
      document.querySelector('.city-result').textContent = chicago
        ? 'Chicago → Illinois, United States · 41.88° N, 87.63° W'
        : 'Champaign → Illinois, United States · 40.12° N, 88.24° W';
    });
  });

  document.querySelectorAll('[data-check]').forEach(button => {
    button.addEventListener('click', () => {
      selectButton(button, '[data-check]');
      const valid = button.dataset.check === 'valid';
      document.querySelector('.referee-board').classList.toggle('rejected', !valid);
      document.querySelector('.ref-call').textContent = valid
        ? 'Checks passed → publish the update'
        : 'Download rejected → keep saved collection';
    });
  });

  const views = {
    players: ['I', 'Player careers', 'Player profiles and season records connect a career.'],
    teams: ['⌂', 'Team seasons', 'Season tables and roster memberships connect a team to its players.'],
    places: ['⊕', 'Recruiting geography', 'Hometowns and map locations connect players to places.'],
  };
  document.querySelectorAll('[data-view]').forEach(button => {
    button.addEventListener('click', () => {
      selectButton(button, '[data-view]');
      const [symbol, title, description] = views[button.dataset.view];
      document.querySelector('.preview-symbol').textContent = symbol;
      document.querySelector('.scoreboard-preview h3').textContent = title;
      document.querySelector('.scoreboard-preview p').textContent = description;
    });
  });
})();
