(() => {
  const chapters = [...document.querySelectorAll('.story-chapter')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('in-view', entry.isIntersecting);
    });
  }, { threshold: 0.25 });
  chapters.forEach(chapter => observer.observe(chapter));
  const demo = document.querySelector('.validation-demo');
  demo.addEventListener('click', () => {
    const failed = demo.getAttribute('aria-pressed') !== 'true';
    demo.setAttribute('aria-pressed', String(failed));
    demo.closest('figure').classList.toggle('download-failed', failed);
    demo.textContent = failed ? 'Try a valid download' : 'Try an empty download';
    document.querySelector('.validation-status').textContent = failed
      ? 'Empty download rejected. The saved collection stays available.'
      : 'Valid records can move forward after checks.';
  });
})();
