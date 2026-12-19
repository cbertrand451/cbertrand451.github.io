(() => {
  const { seasons, states } = window.illiniShowcaseData;
  const seasonSelect = document.getElementById('season-select');
  const playerSelects = ['player-a', 'player-b'].map(id => document.getElementById(id));
  const seasonStats = document.getElementById('season-stats');
  const matchup = document.getElementById('matchup');
  const fixed = value => value.toFixed(1);

  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function renderMatchup() {
    const roster = seasons[seasonSelect.value].players;
    const players = playerSelects.map(select => roster[Number(select.value)]);
    const metrics = [
      ['Games played', 1, String],
      ['Points per game', 2, fixed],
      ['Rebounds per game', 3, fixed],
      ['Total assists', 4, String],
    ];
    matchup.replaceChildren(...metrics.map(([label, index, format]) => {
      const line = element('div', '', 'matchup-line');
      const [left, right] = players.map(player => player[index]);
      const max = Math.max(left, right, 1);
      const metric = element('h3', label);
      const bars = element('div', '', 'matchup-bars');
      for (const [position, value] of [left, right].entries()) {
        const stat = element('span', format(value));
        stat.style.setProperty('--fill', (100 * value / max) + '%');
        stat.setAttribute('aria-label', players[position][0] + ': ' + format(value));
        bars.append(stat);
      }
      line.append(metric, bars);
      return line;
    }));
  }

  function renderSeason() {
    const season = seasonSelect.value;
    const { team, opponents, record, players } = seasons[season];
    document.getElementById('season-record').textContent = record.join('–');
    document.getElementById('roster-season').textContent = season;
    const labels = ['Points', 'Rebounds', 'Assists', 'Turnovers'];
    seasonStats.replaceChildren(...labels.map((label, index) => {
      const row = document.createElement('tr');
      const heading = element('th', label);
      heading.scope = 'row';
      row.append(heading, element('td', fixed(team[index])), element('td', fixed(opponents[index])));
      return row;
    }));
    const margin = team[0] - opponents[0];
    document.getElementById('season-note').textContent = margin === 0
      ? 'Illinois and its opponents averaged the same points per game.'
      : 'Illinois averaged ' + fixed(Math.abs(margin)) + ' points per game ' + (margin > 0 ? 'more' : 'fewer') + ' than its opponents.';
    const roster = players.map((player, index) => ({ name: player[0], points: player[5], index }));
    roster.sort((first, second) => second.points - first.points);
    playerSelects.forEach((select, position) => {
      select.replaceChildren(...roster.map(({name, index}) => new Option(name, index)));
      select.selectedIndex = position;
    });
    renderMatchup();
  }

  const stateList = document.getElementById('state-list');
  for (const [name, count] of states) {
    const item = element('li', '');
    item.style.setProperty('--fill', (100 * count / states[0][1]) + '%');
    item.append(element('span', name), element('strong', String(count)));
    stateList.append(item);
  }
  seasonSelect.replaceChildren(...Object.keys(seasons).reverse().map(season => new Option(season, season)));
  seasonSelect.addEventListener('change', renderSeason);
  playerSelects.forEach(select => select.addEventListener('change', renderMatchup));
  renderSeason();
  document.querySelectorAll('[data-interactive]').forEach(panel => { panel.hidden = false; });
})();
