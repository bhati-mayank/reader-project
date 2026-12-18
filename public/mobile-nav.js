(() => {
  const nav = document.querySelector('.site-nav');
  const links = nav?.querySelector('.nav-links');
  if (!nav || !links) return;

  links.id ||= 'reader-menu-panel';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'reader-menu-toggle';
  toggle.textContent = 'Menu';
  toggle.setAttribute('aria-controls', links.id);
  toggle.setAttribute('aria-expanded', 'false');
  nav.append(toggle);

  function close(restoreFocus = false) {
    nav.classList.remove('reader-menu-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => {
    const opening = !nav.classList.contains('reader-menu-open');
    nav.classList.toggle('reader-menu-open', opening);
    toggle.setAttribute('aria-expanded', String(opening));
    if (opening) links.querySelector('a')?.focus();
  });
  links.addEventListener('click', event => {
    if (event.target.closest('a')) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('reader-menu-open')) {
      event.preventDefault();
      close(true);
    }
  });
  document.addEventListener('pointerdown', event => {
    if (nav.classList.contains('reader-menu-open') && !nav.contains(event.target)) close();
  });
  matchMedia('(min-width: 601px)').addEventListener('change', event => { if (event.matches) close(); });
})();
