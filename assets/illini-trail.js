(() => {
  'use strict';

  const route = document.querySelector('.trail-route');
  const walker = route.querySelector('.trail-walker');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let positions = [];
  let frame = 0;

  function measure() {
    const origin = route.getBoundingClientRect();
    positions = [...route.querySelectorAll('.trail-stop')].map(stop => {
      const box = stop.getBoundingClientRect();
      const shape = getComputedStyle(stop, '::before');
      const dot = getComputedStyle(stop, '::after');
      const halfPath = parseFloat(getComputedStyle(stop).getPropertyValue('--trail-half-width'));
      const halfDot = parseFloat(dot.width) / 2;
      const originX = box.left - origin.left;
      const baseX = shape.left === 'auto'
        ? box.width - parseFloat(shape.right) - halfPath
        : parseFloat(shape.left) + halfPath;
      const bendX = dot.left === 'auto'
        ? box.width - parseFloat(dot.right) - halfDot
        : parseFloat(dot.left) + halfDot;

      return {
        top: box.top - origin.top,
        bottom: box.bottom - origin.top,
        baseX: originX + baseX,
        bendX: originX + bendX,
        dotY: parseFloat(dot.top) + parseFloat(dot.height) / 2
      };
    });
    schedule();
  }

  function stopAt(y) {
    let first = 0;
    let last = positions.length - 1;
    while (first < last) {
      const middle = Math.floor((first + last + 1) / 2);
      if (positions[middle].top <= y) first = middle;
      else last = middle - 1;
    }
    return positions[first];
  }

  function render() {
    frame = 0;
    if (!positions.length) return;
    const first = positions[0];
    const start = first.top + first.dotY;
    const finish = positions[positions.length - 1].bottom - 8;
    const readingLine = innerHeight * .49 - route.getBoundingClientRect().top;
    const y = reducedMotion.matches ? start : Math.max(start, Math.min(finish, readingLine));
    const stop = stopAt(y);
    walker.hidden = y > stop.bottom;
    if (walker.hidden) return;

    // The stepped corners are 18px and 30px in from either end of a stop.
    const fromEdge = Math.min(y - stop.top, stop.bottom - y);
    const bend = Math.max(0, Math.min(1, (fromEdge - 13) / 22));
    const x = stop.baseX + (stop.bendX - stop.baseX) * bend;
    walker.style.setProperty('--walker-x', Math.round(x) + 'px');
    walker.style.setProperty('--walker-y', Math.round(y) + 'px');
    walker.classList.toggle('is-stepping', !reducedMotion.matches && Math.floor((y - start) / 22) % 2 === 1);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  route.addEventListener('archive:rendered', measure);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', measure);
  addEventListener('pageshow', measure);
  reducedMotion.addEventListener('change', schedule);
  if (typeof ResizeObserver === 'function') new ResizeObserver(measure).observe(route);
  document.fonts.ready.then(measure);
  measure();
})();
