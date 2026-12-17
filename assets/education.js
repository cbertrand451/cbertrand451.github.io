/* The book erodes from the lower edges as the degree section scrolls into view. */
(() => {
  'use strict';
  const hero = document.querySelector('.education-hero');
  const scene = hero.querySelector('.education-scene');
  const book = hero.querySelector('.education-book');
  const image = book.querySelector('img');
  const canvas = book.querySelector('canvas');
  const title = book.querySelector('h1');
  const context = canvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const tiles = [];
  const size = 12;
  let height = 1;
  let frame = 0;
  let previous = -1;

  function ease(value) {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
  }

  // A stable tile order makes the dissolve reversible on upward scroll.
  let seed = 2026;
  for (let y = 0; y < canvas.height; y += size) {
    for (let x = 0; x < canvas.width; x += size) {
      seed ^= seed << 13;
      seed ^= seed >>> 17;
      seed ^= seed << 5;
      const noise = (seed >>> 0) / 0x100000000;
      const center = 1 - Math.abs(2 * x / canvas.width - 1);
      const threshold = .05 + .42 * (1 - y / canvas.height) + .17 * center + .35 * noise;
      tiles.push({ x, y, threshold });
    }
  }

  function render() {
    frame = 0;
    if (motion.matches) return;
    const travel = -hero.getBoundingClientRect().top / height;
    const progress = Math.max(0, Math.min(1, (travel - .07) / .82));
    if (progress === previous) return;
    previous = progress;

    book.style.opacity = String(1 - ease((progress - .33) / .67));
    title.style.opacity = String(1 - ease((progress - .18) / .46));
    const dissolve = Boolean(context && image.naturalWidth && progress > 0 && progress < 1);
    if (dissolve) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.imageSmoothingEnabled = false;
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      for (const { x, y, threshold } of tiles) {
        if (progress > threshold) context.clearRect(x, y, size, size);
      }
    }
    book.classList.toggle('is-dissolving', dissolve);
  }

  function measure() {
    hero.classList.toggle('has-book-motion', !motion.matches);
    previous = -1;
    if (motion.matches) {
      book.classList.remove('is-dissolving');
      book.style.removeProperty('opacity');
      title.style.removeProperty('opacity');
      return;
    }
    height = scene.offsetHeight;
    schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', measure);
  addEventListener('pageshow', measure);
  motion.addEventListener('change', measure);
  image.addEventListener('load', measure);
  measure();
})();

/* One academic year at a time keeps the course history on a horizontal sheet.
   Inactive panels remain laid out for the slide, but are inert for keyboard/AT. */
(() => {
  const coursework = document.querySelector('.education-coursework');
  const controls = coursework.querySelector('.course-carousel-controls');
  const track = coursework.querySelector('.course-year-track');
  const viewport = coursework.querySelector('.course-year-viewport');
  const years = [...track.querySelectorAll('.course-year')];
  const picker = [...controls.querySelectorAll('[data-course-year]')];
  const previous = controls.querySelector('[data-year-step="-1"]');
  const next = controls.querySelector('[data-year-step="1"]');
  const status = controls.querySelector('.course-year-status');
  let active = 0;
  function fitHeight() {
    viewport.style.height = `${years[active].offsetHeight}px`;
  }
  function showYear(index) {
    active = Math.max(0, Math.min(years.length - 1, index));
    track.style.transform = `translateX(-${active * 100}%)`;
    years.forEach((year, i) => {
      year.inert = i !== active;
      year.setAttribute('aria-hidden', String(i !== active));
    });
    picker.forEach((button, i) => button.setAttribute('aria-pressed', String(i === active)));
    previous.disabled = active === 0;
    next.disabled = active === years.length - 1;
    status.textContent = years[active].querySelector('.course-year-heading').textContent;
    fitHeight();
  }
  previous.addEventListener('click', () => showYear(active - 1));
  next.addEventListener('click', () => showYear(active + 1));
  picker.forEach((button, i) => button.addEventListener('click', () => showYear(i)));
  controls.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showYear(active + (event.key === 'ArrowRight' ? 1 : -1));
    picker[active].focus();
  });
  coursework.classList.add('has-year-carousel');
  controls.hidden = false;
  new ResizeObserver(fitHeight).observe(track);
  document.fonts.ready.then(fitHeight);
  showYear(0);
})();
