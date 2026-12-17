(() => {
  'use strict';

  const galleryTemplate = document.querySelector('#gallery-controls');
  const postTemplate = document.querySelector('#post-controls');
  const activities = document.querySelector('.activity-nav');
  const activityLinks = [...activities.querySelectorAll('a')];
  const posts = [...document.querySelectorAll('.post')];
  let activePost;
  let activityFrame;

  function updateActivePost() {
    activityFrame = undefined;
    const rowBottom = activities.getBoundingClientRect().bottom;
    const readingLine = rowBottom + Math.min(150, Math.max(0, innerHeight - rowBottom) / 3);
    const page = document.documentElement;
    let visible = posts[0];

    for (const post of posts) {
      if (post.getBoundingClientRect().top > readingLine) break;
      visible = post;
    }
    // The final post can run out of scroll space before its heading reaches the row.
    if (page.scrollHeight > innerHeight && scrollY + innerHeight >= page.scrollHeight - 2) {
      visible = posts[posts.length - 1];
    }

    if (visible === activePost) return;
    activePost = visible;
    for (const link of activityLinks) {
      if (link.hash === '#' + activePost.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function scheduleActivePost() {
    if (activityFrame === undefined) activityFrame = requestAnimationFrame(updateActivePost);
  }

  function measureActivityRow() {
    document.documentElement.style.setProperty('--activity-nav-height', activities.offsetHeight + 'px');
    scheduleActivePost();
  }

  measureActivityRow();
  if (typeof ResizeObserver === 'function') new ResizeObserver(measureActivityRow).observe(activities);
  addEventListener('scroll', scheduleActivePost, { passive: true });
  addEventListener('resize', measureActivityRow);
  addEventListener('hashchange', scheduleActivePost);
  addEventListener('pageshow', scheduleActivePost);

  function setUpGallery(gallery, details) {
    const strip = gallery.querySelector('.photo-strip');
    const slides = [...strip.querySelectorAll('img')];
    if (slides.length < 2) return;

    const controls = galleryTemplate.content.cloneNode(true);
    const previous = controls.querySelector('.photo-prev');
    const next = controls.querySelector('.photo-next');
    const pagination = controls.querySelector('.pagination');
    gallery.append(controls);
    details.prepend(pagination);

    let selected = 0;
    let destination = null;
    const dots = slides.map((slide, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Show image ' + (index + 1));
      dot.addEventListener('click', () => show(index));
      pagination.append(dot);
      return dot;
    });

    function update(index) {
      selected = index;
      previous.disabled = index === 0;
      next.disabled = index === slides.length - 1;
      dots.forEach((dot, position) => {
        if (position === index) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    }

    function show(index) {
      if (index < 0 || index >= slides.length) return;
      destination = index;
      strip.scrollTo({ left: strip.getBoundingClientRect().width * index });
      update(index);
    }

    previous.addEventListener('click', () => show(selected - 1));
    next.addEventListener('click', () => show(selected + 1));

    function syncPosition() {
      const width = strip.getBoundingClientRect().width;
      if (!width) return;
      const position = strip.scrollLeft / width;
      if (destination !== null && Math.abs(strip.scrollLeft - destination * width) > 2) return;
      destination = null;
      update(Math.max(0, Math.min(slides.length - 1, Math.round(position))));
    }

    function releaseDestination() {
      destination = null;
      syncPosition();
    }

    strip.addEventListener('scroll', syncPosition, { passive: true });
    strip.addEventListener('scrollend', releaseDestination);
    strip.addEventListener('pointerdown', releaseDestination, { passive: true });
    strip.addEventListener('wheel', releaseDestination, { passive: true });
    strip.addEventListener('keydown', releaseDestination);
    update(selected);
  }

  function togglePressed(button) {
    const pressed = String(button.getAttribute('aria-pressed') !== 'true');
    button.setAttribute('aria-pressed', pressed);
    return pressed;
  }

  for (const post of posts) {
    const details = post.querySelector('.post-details');
    const controls = postTemplate.content.cloneNode(true);
    const actions = controls.querySelector('.post-actions');
    const like = controls.querySelector('.action-like');
    const save = controls.querySelector('.action-save');
    const share = controls.querySelector('.action-share');
    const status = controls.querySelector('.status');
    details.prepend(actions);
    details.append(status);

    const gallery = post.querySelector('.post-gallery');
    if (gallery) setUpGallery(gallery, details);

    // Likes only change the appearance of this post during the current visit.
    like.addEventListener('click', () => togglePressed(like));

    const saveKey = 'extracurriculars-' + post.id + '-save';
    try {
      save.setAttribute('aria-pressed', String(localStorage.getItem(saveKey) === 'true'));
    } catch {
      // Saving can still toggle the button if storage is unavailable.
    }
    save.addEventListener('click', () => {
      const pressed = togglePressed(save);
      try {
        localStorage.setItem(saveKey, pressed);
      } catch {
        // The button already shows the updated state.
      }
    });

    if (navigator.clipboard?.writeText) {
      share.hidden = false;
      share.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(new URL('#' + post.id, location.href).href);
          status.textContent = 'Post link copied';
        } catch {
          status.textContent = 'Could not copy the post link';
        }
      });
    }
  }
})();
