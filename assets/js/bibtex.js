document.querySelectorAll('.bibtex-toggle').forEach(toggle => {
  const panel = document.getElementById(toggle.getAttribute('aria-controls'));
  const copy = panel.querySelector('.bibtex-copy');
  const citation = panel.querySelector('pre');
  const status = panel.querySelector('.bibtex-status');
  let reset;

  toggle.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute('aria-expanded', String(!panel.hidden));
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copy.classList.add('copied');
      status.textContent = 'BibTeX copied';
    } catch {
      window.getSelection().selectAllChildren(citation);
      copy.classList.remove('copied');
      status.textContent = 'Selected — copy manually';
    }
    clearTimeout(reset);
    reset = setTimeout(() => {
      copy.classList.remove('copied');
      status.textContent = '';
    }, 2500);
  });
});
