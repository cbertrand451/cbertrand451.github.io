(() => {
  'use strict';

  const archive = document.querySelector('[data-archive]');
  const download = archive.querySelector('.trail-download');
  const navigation = archive.querySelector('.trail-navigation');
  const route = archive.querySelector('.trail-route');
  const status = archive.querySelector('.trail-status');
  const scenes = new Map([...archive.querySelectorAll('template[data-date]')]
    .map(template => [template.dataset.date, template]));
  const stickers = archive.classList.contains('performance-trail--court')
    ? ['cheer', 'script', 'foam-finger']
    : ['wordmark', 'pennant', 'orange-block', 'helmet', 'cheer', 'shield', 'script', 'navy-block', 'foam-finger'];
  const dateFormat = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium', timeZone: 'UTC'
  });

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function readCsv(source) {
    // Quoted fields may contain commas, escaped quotes or line breaks.
    const field = /(?:"((?:[^"]|"")*)"|([^",\r\n]*))(,|\r\n|\n|\r|$)/gy;
    const records = [];
    let row = [];
    let offset = 0;
    const csv = source.replace(/^\uFEFF/, '');

    while (offset < csv.length) {
      const match = field.exec(csv);
      if (!match || field.lastIndex === offset) throw new Error('Invalid archive CSV');
      const [, quoted, plain, separator] = match;
      row.push(quoted === undefined ? plain.trim() : quoted.replace(/""/g, '"').trim());
      offset = field.lastIndex;
      if (separator === ',' && offset === csv.length) row.push('');
      if (separator !== ',' || offset === csv.length) {
        if (row.some(Boolean)) records.push(row);
        row = [];
      }
    }

    const headers = records.shift();
    const required = ['performance_date', 'upload_date', 'video_or_event', 'video_url', 'season'];
    if (!headers || !required.every(name => headers.includes(name))) {
      throw new Error('Missing archive columns');
    }
    return records.map(record => {
      if (record.length !== headers.length) throw new Error('Invalid archive row');
      return Object.fromEntries(headers.map((name, index) => [name, record[index]]));
    });
  }

  function groupRows(rows) {
    const seasons = new Map();
    for (const row of rows) {
      if (!row.video_or_event) continue;
      const band = /^Band (\d+)$/i.exec(row.season);
      const season = band ? Number(band[1]) : Infinity;
      const date = row.performance_date || row.upload_date;
      const posted = Boolean(date && !row.performance_date);
      const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(date) : null;
      const key = parsedDate && Number.isFinite(+parsedDate) ? `${date}-${Number(posted)}` : 'undated';

      if (!seasons.has(season)) seasons.set(season, new Map());
      const stops = seasons.get(season);
      if (!stops.has(key)) stops.set(key, { date: key === 'undated' ? '' : date, posted, rows: [] });
      stops.get(key).rows.push(row);
    }
    return seasons;
  }

  function mediaLink(row) {
    const item = element('li');
    if (/^https?:\/\/[^\s]+$/i.test(row.video_url)) {
      const link = element('a', '', row.video_or_event);
      link.href = row.video_url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      item.append(link);
    } else {
      item.append(element('span', 'trail-entry-pending', row.video_or_event));
    }
    const evidence = row.band_evidence || '';
    const label = /band unconfirmed|possible hoops band/i.test(evidence) ? 'Band appearance unconfirmed' : '';
    const details = [row.platform, label, item.querySelector('a') ? '' : 'Link unavailable'].filter(Boolean);
    if (details.length) item.append(element('small', 'trail-entry-details', details.join(' · ')));
    return item;
  }

  function renderStop(group) {
    const stop = element('li', 'trail-stop');
    const heading = element('h4', '', group.date ? '' : 'Date unknown');
    if (group.date) {
      const time = element('time', '', dateFormat.format(new Date(group.date)));
      time.dateTime = group.date;
      if (group.posted) heading.append('Posted ');
      heading.append(time);
    }
    const entries = element('ul', 'trail-entries');
    entries.setAttribute('role', 'list');
    entries.append(...group.rows.map(mediaLink));
    stop.append(heading, entries);

    const scene = group.posted ? undefined : scenes.get(group.date);
    if (scene) {
      stop.classList.add('trail-stop--illustrated');
      if (scene.dataset.anchor) stop.id = scene.dataset.anchor;
      stop.append(scene.content.cloneNode(true));
    }
    return stop;
  }

  function render(rows) {
    const seasons = groupRows(rows);
    if (!seasons.size) throw new Error('Archive is empty');
    const content = document.createDocumentFragment();
    for (const band of [...seasons.keys()].sort((a, b) => a - b)) {
      const year = band + 1868;
      const groups = seasons.get(band);
      const season = element('section', 'trail-season');
      season.id = band === Infinity ? 'undated' : `band-${band}`;
      const label = band === Infinity ? 'Season unknown' : `${year}–${String(year + 1).slice(-2)}`;
      const title = band === Infinity ? label : `${label} · Band ${band}`;
      const stops = element('ol', 'trail-stops');
      stops.setAttribute('role', 'list');
      stops.append(...[...groups.keys()].sort().map(key => renderStop(groups.get(key))));
      season.append(element('h3', '', title), stops);
      content.append(season);
      const jump = element('a', '', label);
      jump.href = `#${season.id}`;
      navigation.append(jump);
    }

    const openStops = [...content.querySelectorAll('.trail-stop:not(.trail-stop--illustrated)')];
    stickers.slice(0, openStops.length).forEach((sticker, index, selection) => {
      const stop = openStops[Math.floor((index + .5) * openStops.length / selection.length)];
      const figure = element('figure', 'trail-vignette');
      figure.setAttribute('aria-hidden', 'true');
      figure.append(element('span', `illini-sticker illini-sticker--${sticker}`));
      stop.append(figure);
      stop.classList.add('trail-stop--illustrated');
    });

    route.prepend(content);
    navigation.hidden = false;
    archive.querySelector('.trail-return').hidden = false;
    route.dispatchEvent(new Event('archive:rendered'));
    try {
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    } catch {
      // Ignore malformed incoming fragments.
    }
  }

  status.textContent = 'Loading archive…';
  status.hidden = false;
  fetch(download.href, { cache: 'no-cache' })
    .then(response => {
      if (!response.ok) throw new Error('Archive request failed');
      return response.text();
    })
    .then(readCsv)
    .then(render)
    .then(() => { status.hidden = true; })
    .catch(() => { status.textContent = 'The archive could not load. Use the CSV download above to browse the entries.'; });
})();
