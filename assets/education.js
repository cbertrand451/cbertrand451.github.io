/* Native sticky positioning holds and releases one heading. Only its horizontal
   position and the restrained scene dim are driven by scroll. */
(() => {
  'use strict';
  const page = document.querySelector('.education-page');
  const track = document.querySelector('.education-title-track');
  const title = document.querySelector('#education-title');
  const scene = document.querySelector('.education-scene');
  const degree = document.querySelector('.degree-backing');
  const finalScale = 8 / 27;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let geometry;
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => { const t = clamp(value); return t * t * (3 - 2 * t); };

  function render() {
    frame = 0;
    if (!geometry || motion.matches) return;
    const { height, slideStart, slideEnd, centerX, landedX } = geometry;
    const slide = smooth((scrollY - slideStart) / (slideEnd - slideStart));
    page.style.setProperty('--education-title-x', `${centerX + (landedX - centerX) * slide}px`);
    page.style.setProperty('--education-title-scale', String(1 - slide * (1 - finalScale)));
    scene.style.opacity = String(1 - .15 * smooth(scrollY / (height * .95)));
  }

  function measure() {
    page.classList.remove('has-education-motion');
    page.classList.remove('education-motion-reduced');
    page.style.removeProperty('--education-title-fit');
    // Fit the actual text, including after font load or a viewport rotation.
    const available = track.clientWidth;
    if (title.scrollWidth > available) {
      const size = parseFloat(getComputedStyle(title).fontSize) * available / title.scrollWidth;
      page.style.setProperty('--education-title-fit', `${size}px`);
    }
    const rect = title.getBoundingClientRect();
    const landedX = degree.getBoundingClientRect().left - track.getBoundingClientRect().left;
    page.style.setProperty('--education-title-landed-x', `${landedX}px`);
    page.style.setProperty('--education-title-trim', `${rect.height * (1 - finalScale) / 2}px`);
    if (motion.matches) {
      page.classList.add('education-motion-reduced');
      scene.style.removeProperty('opacity');
      return;
    }
    const height = innerHeight;
    const sceneHeight = scene.getBoundingClientRect().height;
    // Begin the handoff as the dark lawn passes the centered heading. The degree
    // paper follows immediately, avoiding a full extra screen of empty black.
    const slideStart = Math.max(height * .18, sceneHeight - height * .7);
    const slideEnd = slideStart + height * .18;
    const top = (height - rect.height) / 2;
    geometry = { height, slideStart, slideEnd, centerX: (available - rect.width) / 2, landedX };
    page.style.setProperty('--education-title-top', `${top}px`);
    page.style.setProperty('--education-track-height', `${slideEnd + top + rect.height}px`);
    page.classList.add('has-education-motion');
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
