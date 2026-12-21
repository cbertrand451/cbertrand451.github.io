(() => {
  const toggle = document.getElementById('motion-toggle');
  toggle.addEventListener('click', () => {
    const paused = document.body.classList.toggle('court-paused');
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? 'Resume court animation' : 'Pause court animation';
  });
  const chapters = document.querySelectorAll('.story-chapter');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('in-view', entry.isIntersecting);
    });
  }, { threshold: 0.3 });
  chapters.forEach(chapter => observer.observe(chapter));
})();
