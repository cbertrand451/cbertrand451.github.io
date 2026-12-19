(() => {
  'use strict';
  const scroll = document.querySelector('.foil-scroll');
  const stage = document.querySelector('.foil-stage');
  if (!scroll || !stage) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const parts = [...document.querySelectorAll('[data-explode]')];
  const labels = document.getElementById('foil-labels');
  const water = document.getElementById('foil-water');
  const surface = document.getElementById('foil-surface');
  const riding = document.getElementById('foil-riding-labels');
  const caption = document.getElementById('foil-phase');
  const leaders = [...document.querySelectorAll('[data-leader]')].map(leader => ({
    group: leader,
    path: leader.querySelector('path'),
    anchor: leader.querySelector('rect'),
    part: document.getElementById(`foil-${leader.dataset.leader}`),
    end: leader.dataset.end.split(',').map(Number),
    start: leader.dataset.start.split(',').map(Number),
    via: Number(leader.dataset.via)
  }));
  let pending = false;
  const clamp = x => Math.max(0, Math.min(1, x));
  function render() {
    pending = false;
    const distance = scroll.offsetHeight - stage.offsetHeight;
    const progress = reduced.matches ? 1 : clamp(-scroll.getBoundingClientRect().top / Math.max(1, distance));
    const raw = clamp((progress - .12) / .64);
    const assembled = raw * raw * (3 - 2 * raw);
    parts.forEach(part => {
      const [x, y] = part.dataset.explode.split(',').map(Number);
      part.setAttribute('transform', `translate(${Math.round(x * (1 - assembled))} ${Math.round(y * (1 - assembled))})`);
    });
    // Leaders approach from clear space and track each moving attachment point.
    leaders.forEach(({ path, anchor, part, end, start, via }) => {
      const [dx, dy] = part.dataset.explode.split(',').map(Number);
      const x = end[0] + Math.round(dx * (1 - assembled));
      const y = end[1] + Math.round(dy * (1 - assembled));
      path.setAttribute('d', `M${start[0]} ${start[1]}H${via}V${y}H${x}`);
      anchor.setAttribute('x', x - 2.5);
      anchor.setAttribute('y', y - 2.5);
    });
    // Identical source pixels at the shared target coordinates keep the final
    // dissolve aligned; the single complete image removes all clipping seams.
    const mergeRaw = clamp((progress - .68) / .14);
    const merge = mergeRaw * mergeRaw * (3 - 2 * mergeRaw);
    document.getElementById('foil-moving-parts').setAttribute('opacity', 1 - merge);
    document.getElementById('foil-assembled').setAttribute('opacity', merge);
    const waterProgress = clamp((progress - .22) / .62);
    const waterY = Math.round(790 - 405 * waterProgress);
    water.setAttribute('y', waterY);
    water.setAttribute('height', 2000);
    water.setAttribute('opacity', waterProgress > 0 ? 1 : 0);
    document.getElementById('foil-battery').setAttribute('opacity', 1 - clamp((progress - .55) / .2));
    surface.setAttribute('transform', `translate(0 ${waterY})`);
    surface.setAttribute('opacity', waterProgress > 0 ? 1 : 0);
    labels.setAttribute('opacity', 1 - clamp((progress - .16) / .34));
    riding.setAttribute('opacity', clamp((progress - .76) / .18));
    stage.style.setProperty('--progress', `${progress * 100}%`);
    stage.style.setProperty('--grid-opacity', .6 * (1 - waterProgress));
    stage.dataset.phase = progress < .22 ? 'exploded' : progress < .8 ? 'assembling' : 'riding';
    caption.textContent = reduced.matches ? 'Assembled · Above & below the water' : progress < .22 ? '01 / Explore the parts · Scroll to assemble ↓' : progress < .8 ? '02 / Coming together · Keep scrolling ↓' : '03 / Above & below the water';
  }
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(render); } }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  reduced.addEventListener('change', schedule);
  render();
})();
