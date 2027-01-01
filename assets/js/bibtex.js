document.querySelectorAll('.bibtex-toggle').forEach(toggle => {
  const panel = document.getElementById(toggle.getAttribute('aria-controls'));
  const copy = panel.querySelector('.bibtex-copy');
  const citation = panel.querySelector('pre');
  let reset;

  toggle.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute('aria-expanded', String(!panel.hidden));
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copy.textContent = 'Copied!';
    } catch {
      window.getSelection().selectAllChildren(citation);
      copy.textContent = 'Selected — copy manually';
    }
    clearTimeout(reset);
    reset = setTimeout(() => { copy.textContent = 'Copy'; }, 2500);
  });
});
