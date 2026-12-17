/* Keep the heading in view while the shelf fades, then park it at the degree paper. */
(() => {
  'use strict';
  const hero = document.querySelector('.education-hero');
  const shelf = hero.querySelector('.education-shelf');
  const title = hero.querySelector('.education-title');
  const degree = document.querySelector('.degree-backing');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let geometry;

  function ease(value) {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
  }

  function render() {
    frame = 0;
    if (!geometry || motion.matches) return;

    const { shelfHeight, openingX, openingY, landedX, landedY, landedScale } = geometry;
    const scroll = Math.max(0, -hero.getBoundingClientRect().top);
    const travel = scroll / shelfHeight;
    const slide = ease((travel - .12) / .55);
    const x = openingX + (landedX - openingX) * slide;
    const currentY = openingY + scroll;
    const y = currentY + (landedY - currentY) * slide;
    const scale = 1 + (landedScale - 1) * slide;

    title.style.setProperty('--title-position', `translate3d(${x}px, ${y}px, 0) scale(${scale})`);
    shelf.style.opacity = String(1 - ease((travel - .04) / .64));
  }

  function measure() {
    hero.classList.toggle('has-shelf-motion', !motion.matches);
    if (motion.matches) {
      title.style.removeProperty('--title-position');
      shelf.style.removeProperty('opacity');
      return;
    }

    const { width, height, left } = hero.getBoundingClientRect();
    const titleHeight = title.offsetHeight;
    const shelfHeight = shelf.offsetHeight;
    const opening = parseFloat(getComputedStyle(hero).getPropertyValue('--title-start'));
    const landedHeight = Math.max(24, Math.min(36, titleHeight * .4));
    geometry = {
      shelfHeight,
      openingX: (width - title.offsetWidth) / 2,
      openingY: shelfHeight * opening - titleHeight / 2,
      landedX: degree.getBoundingClientRect().left - left,
      landedY: height - landedHeight - 10,
      landedScale: landedHeight / titleHeight
    };
    render();
  }

  addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(render);
  }, { passive: true });
  addEventListener('resize', measure);
  addEventListener('pageshow', measure);
  motion.addEventListener('change', measure);
  document.fonts.ready.then(measure);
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
