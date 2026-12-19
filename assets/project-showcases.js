(() => {
  const views = [...document.querySelectorAll('[data-view]')];
  function openView(active) {
    for (const view of views) {
      view.setAttribute('aria-pressed', String(view === active));
      document.getElementById(view.getAttribute('aria-controls')).hidden = view !== active;
    }
  }
  if (views.length) {
    views.forEach(view => view.addEventListener('click', () => openView(view)));
    openView(views[0]);
  }

  const stops = [...document.querySelectorAll('[data-waypoint]')];
  if (stops.length) {
    const prev = document.getElementById('prev-stop');
    const next = document.getElementById('next-stop');
    let current = 0;
    function showStop(index) {
      current = index;
      stops.forEach((stop, position) => {
        if (position === index) stop.setAttribute('aria-current', 'step');
        else stop.removeAttribute('aria-current');
        document.getElementById(stop.getAttribute('aria-controls')).hidden = position !== index;
      });
      prev.disabled = index === 0;
      next.disabled = index === stops.length - 1;
    }
    stops.forEach((stop, index) => stop.addEventListener('click', () => showStop(index)));
    prev.addEventListener('click', () => showStop(current - 1));
    next.addEventListener('click', () => showStop(current + 1));
    document.querySelector('.journal-controls').hidden = false;
    showStop(0);
  }

  const party = document.querySelector('.party-console');
  if (!party) return;

  const tracks = ['Midnight on Green Street', 'After Hours Arcade', 'Backroom Groove', 'Last Train Home'];
  const queue = new Map([[tracks[0], false], [tracks[1], false]]);
  const jukebox = document.getElementById('jukebox-tracks');
  const queueList = document.getElementById('party-queue');
  const empty = document.getElementById('empty-queue');
  const status = document.getElementById('queue-status');
  const play = document.getElementById('play-next');
  const remove = document.getElementById('remove-next');
  const nowPlaying = document.getElementById('now-playing');
  const requests = new Map();
  const rows = new Map();

  function ranked() {
    return [...queue].sort((first, second) => Number(second[1]) - Number(first[1]));
  }

  function renderQueue() {
    const focused = document.activeElement;
    for (const [track, button] of requests) {
      const requested = queue.has(track);
      button.setAttribute('aria-disabled', String(requested));
      button.textContent = (requested ? 'Queued · ' : 'Request · ') + track;
      rows.get(track).item.hidden = !requested;
    }
    for (const [track, voted] of ranked()) {
      const {item, vote} = rows.get(track);
      vote.textContent = voted ? 'Voted · 1' : 'Vote · 0';
      vote.setAttribute('aria-pressed', String(voted));
      queueList.append(item);
    }
    empty.hidden = queue.size > 0;
    play.disabled = queue.size === 0;
    remove.disabled = queue.size === 0;
    if (queueList.contains(focused) && !focused.closest('[hidden]')) focused.focus({preventScroll: true});
  }

  for (const track of tracks) {
    const request = document.createElement('button');
    request.type = 'button';
    request.addEventListener('click', () => {
      if (queue.has(track)) return;
      queue.set(track, false);
      renderQueue();
      status.textContent = track + ' was added to the queue.';
    });
    requests.set(track, request);
    jukebox.append(request);

    const item = document.createElement('li');
    const row = document.createElement('div');
    row.className = 'queue-row';
    const title = document.createElement('span');
    title.textContent = track;
    const vote = document.createElement('button');
    vote.type = 'button';
    vote.setAttribute('aria-label', 'Vote for ' + track);
    vote.addEventListener('click', () => {
      const voted = !queue.get(track);
      queue.set(track, voted);
      renderQueue();
      status.textContent = (voted ? 'Vote added for ' : 'Vote removed for ') + track + '.';
    });
    rows.set(track, {item, vote});
    row.append(title, vote);
    item.append(row);
    queueList.append(item);
  }

  function advance(playing) {
    const top = ranked()[0];
    if (!top) return;
    const [track] = top;
    queue.delete(track);
    if (playing) nowPlaying.textContent = track;
    renderQueue();
    status.textContent = playing ? 'Now playing ' + track + '.' : track + ' was removed from the queue.';
  }
  play.addEventListener('click', () => advance(true));
  remove.addEventListener('click', () => advance(false));
  renderQueue();
  party.hidden = false;
})();
