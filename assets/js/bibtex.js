document.querySelectorAll('.bibtex-toggle').forEach(toggle => {
  const panel = document.getElementById(toggle.getAttribute('aria-controls'));
  const copy = panel.querySelector('.bibtex-copy');
  const citation = panel.querySelector('pre');
  const status = panel.querySelector('.bibtex-status');
  let reset;

  toggle.addEventListener('keydown', event => {
    if (event.key === ' ') {
      event.preventDefault();
      toggle.click();
    }
  });

  toggle.addEventListener('click', event => {
    event.preventDefault();
    panel.hidden = !panel.hidden;
    toggle.setAttribute('aria-expanded', String(!panel.hidden));
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copy.classList.add('copied');
      status.classList.add('success');
      status.textContent = 'BibTeX copied';
    } catch {
      window.getSelection().selectAllChildren(citation);
      copy.classList.remove('copied');
      status.classList.remove('success');
      status.textContent = 'Selected — copy manually';
    }
    clearTimeout(reset);
    reset = setTimeout(() => {
      copy.classList.remove('copied');
      status.textContent = '';
    }, 2500);
  });
});
