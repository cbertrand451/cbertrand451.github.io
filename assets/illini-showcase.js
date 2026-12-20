(() => {
  const steps = [...document.querySelectorAll('.process-step')];
  steps.forEach((step, index) => {
    step.id = 'process-' + index;
    step.addEventListener('toggle', () => {
      if (!step.open) return;
      steps.forEach(other => { if (other !== step) other.open = false; });
      document.querySelector('.pipeline-court').style.setProperty('--progress', index / (steps.length - 1));
    });
  });
  const toggle = document.getElementById('motion-toggle');
  toggle.addEventListener('click', () => {
    const paused = document.body.classList.toggle('court-paused');
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? 'Resume court animation' : 'Pause court animation';
  });
})();
