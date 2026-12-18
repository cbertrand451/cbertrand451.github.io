(() => {
  'use strict';

  const viewer = document.querySelector('.design-viewer');
  const canOpenViewer = typeof viewer.showModal === 'function';

  const cards = [...document.querySelectorAll('.design-card')];
  const media = viewer.querySelector('.design-media');
  const title = viewer.querySelector('#design-viewer-title');
  const source = viewer.querySelector('.design-source');
  const previousSlide = viewer.querySelector('.design-slide-prev');
  const nextSlide = viewer.querySelector('.design-slide-next');
  const previousPost = viewer.querySelector('.design-post-prev');
  const nextPost = viewer.querySelector('.design-post-next');
  const close = viewer.querySelector('.design-close');
  let postIndex = 0;
  let slideIndex = 0;
  let slideRequest = 0;
  let slides = [];
  let track;
  let touch;
  let opener;
  let outsidePress = false;

  function sizeMedia(width, height) {
    if (width && height) viewer.style.setProperty('--design-image-ratio', width / height);
  }

  function loadSlide(slide) {
    if (slide.image) return slide.image;

    const image = new Image();
    image.alt = slide.label;
    image.decoding = 'async';
    image.draggable = false;
    image.src = slide.url;
    slide.frame.append(image);
    slide.image = image;
    return image;
  }

  function moveTrack(index) {
    slideIndex = index;
    track.style.setProperty('--design-track-offset', `${-index * 100}%`);
    slides.forEach((slide, position) => {
      slide.frame.setAttribute('aria-hidden', String(position !== index));
    });
    const focused = document.activeElement;
    previousSlide.disabled = index === 0;
    nextSlide.disabled = index === slides.length - 1;
    if (focused === previousSlide && previousSlide.disabled) nextSlide.focus({ preventScroll: true });
    if (focused === nextSlide && nextSlide.disabled) previousSlide.focus({ preventScroll: true });
    if (slides.length > 1) {
      const permalink = new URL(cards[postIndex].dataset.source);
      permalink.searchParams.set('img_index', String(index + 1));
      source.href = permalink.href;
    }
    if (slides[index - 1]) loadSlide(slides[index - 1]);
    if (slides[index + 1]) loadSlide(slides[index + 1]);
  }

  async function showSlide(index) {
    const slide = slides[index];
    if (!slide || index === slideIndex) return;

    const request = ++slideRequest;
    const image = loadSlide(slide);
    try {
      await image.decode();
    } catch {
      // Moving to the slide still exposes its description if the asset fails.
    }
    if (request === slideRequest && viewer.open) moveTrack(index);
  }

  function showPost(index) {
    const card = cards[index];
    if (!card) return;

    postIndex = index;
    slideRequest++;
    viewer.style.removeProperty('--design-image-ratio');
    const post = card.closest('.design-post');
    const template = post.querySelector('template')?.content;
    title.textContent = card.querySelector('.design-card-title').textContent;
    source.href = card.dataset.source;
    previousPost.disabled = index === 0;
    nextPost.disabled = index === cards.length - 1;
    touch = null;
    const missing = card.classList.contains('design-card-unavailable');
    slides = missing ? [] : [
      { url: card.href, label: title.textContent },
      ...Array.from(template?.querySelectorAll('a') ?? [], link => ({
        url: link.href,
        label: link.textContent
      }))
    ];

    const multiple = slides.length > 1;
    previousSlide.hidden = nextSlide.hidden = !multiple;
    viewer.classList.toggle('design-viewer-no-media', missing);
    if (missing) {
      media.replaceChildren();
    } else {
      const carousel = document.createElement('div');
      carousel.className = 'design-carousel';
      track = document.createElement('div');
      track.className = 'design-track';
      for (const slide of slides) {
        slide.frame = document.createElement('div');
        slide.frame.className = 'design-frame';
        track.append(slide.frame);
      }
      const cover = loadSlide(slides[0]);
      function sizeCarousel() {
        if (carousel.isConnected) sizeMedia(cover.naturalWidth, cover.naturalHeight);
      }
      carousel.append(track);
      media.replaceChildren(carousel);
      if (cover.complete) sizeCarousel();
      else cover.addEventListener('load', sizeCarousel, { once: true });
      moveTrack(0);
    }
    viewer.scrollTop = 0;
  }

  cards.forEach((card, index) => {
    const thumbnail = card.querySelector('.design-thumb');
    if (thumbnail) {
      function markUnavailable() {
        card.classList.add('design-card-unavailable');
        card.href = card.dataset.source;
      }
      thumbnail.addEventListener('error', markUnavailable, { once: true });
      if (thumbnail.complete && !thumbnail.naturalWidth) markUnavailable();
    }
    if (!canOpenViewer) return;
    card.setAttribute('aria-haspopup', 'dialog');
    card.addEventListener('click', event => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      opener = card;
      showPost(index);
      viewer.showModal();
    });
  });
  if (!canOpenViewer) return;

  previousSlide.addEventListener('click', () => showSlide(slideIndex - 1));
  nextSlide.addEventListener('click', () => showSlide(slideIndex + 1));
  previousPost.addEventListener('click', () => showPost(postIndex - 1));
  nextPost.addEventListener('click', () => showPost(postIndex + 1));
  close.addEventListener('click', () => viewer.close());

  viewer.addEventListener('pointerdown', event => {
    outsidePress = event.target === viewer;
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer && outsidePress) viewer.close();
    outsidePress = false;
  });
  viewer.addEventListener('close', () => {
    slideRequest++;
    media.replaceChildren();
    opener?.focus({ preventScroll: true });
  });

  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const direction = event.key === 'ArrowLeft' ? -1 : 1;
    if (slides.length > 1) showSlide(slideIndex + direction);
    else showPost(postIndex + direction);
  });

  media.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' || !event.isPrimary || slides.length < 2) return;
    media.setPointerCapture(event.pointerId);
    touch = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  media.addEventListener('pointercancel', () => { touch = null; });
  media.addEventListener('pointerup', event => {
    if (touch?.id !== event.pointerId) return;
    const dx = event.clientX - touch.x;
    const dy = event.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy)) showSlide(slideIndex + (dx < 0 ? 1 : -1));
  });
})();
