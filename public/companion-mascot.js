(() => {
  if (window !== window.top) return;
  if (/^\/(?:companion|login|signup|forgot-password|auth\/)/.test(location.pathname)) return;
  if (document.querySelector('#reader-mascot')) return;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet'; stylesheet.href = '/companion-mascot.css';
  document.head.append(stylesheet);

  const trigger = document.createElement('button');
  trigger.type = 'button'; trigger.id = 'reader-mascot'; trigger.className = 'reader-mascot-trigger';
  trigger.setAttribute('aria-label', 'Ask Reader'); trigger.setAttribute('aria-haspopup', 'dialog');
  const owl = document.createElement('img'); owl.src = '/reader-mascot.svg'; owl.alt = '';
  const tip = document.createElement('span'); tip.className = 'reader-mascot-tip'; tip.textContent = 'Ask Reader';
  trigger.append(owl, tip);

  const dialog = document.createElement('dialog'); dialog.className = 'reader-mascot-dialog';
  dialog.setAttribute('aria-labelledby', 'reader-mascot-heading');
  const header = document.createElement('div'); header.className = 'reader-mascot-dialog-header';
  const headerOwl = owl.cloneNode();
  const heading = document.createElement('h2'); heading.id = 'reader-mascot-heading'; heading.textContent = 'Ask Reader';
  const close = document.createElement('button'); close.type = 'button'; close.className = 'reader-mascot-close'; close.textContent = 'Close';
  const frame = document.createElement('iframe'); frame.className = 'reader-mascot-frame'; frame.title = 'Reader companion workspace';
  header.append(headerOwl, heading, close); dialog.append(header, frame);
  document.body.append(trigger, dialog);

  let positionQueued = false;
  function placeTrigger() {
    positionQueued = false;
    if (innerWidth > 600) {
      trigger.style.left = trigger.style.top = '';
      trigger.style.right = trigger.style.bottom = '';
      trigger.style.visibility = '';
      return;
    }
    const width = trigger.offsetWidth, height = trigger.offsetHeight;
    const edge = 12, middle = Math.max(80, (innerHeight - height) / 2);
    const positions = [
      [innerWidth - width - edge, innerHeight - height - edge],
      [edge, innerHeight - height - edge],
      [innerWidth - width - edge, middle], [edge, middle],
      [innerWidth - width - edge, 80], [edge, 80],
    ];
    const controls = [...document.querySelectorAll('a, button, input, select, textarea, [role="button"], .catalog-pagination')]
      .filter(element => element !== trigger && !trigger.contains(element) && !dialog.contains(element))
      .map(element => element.getBoundingClientRect())
      .filter(rect => rect.width && rect.height && rect.bottom > 0 && rect.top < innerHeight);
    const free = positions.find(([left, top]) => controls.every(rect =>
      left + width + 5 <= rect.left || left >= rect.right + 5 || top + height + 5 <= rect.top || top >= rect.bottom + 5));
    if (!free) { trigger.style.visibility = 'hidden'; return; }
    trigger.style.visibility = '';
    trigger.style.left = `${free[0]}px`; trigger.style.top = `${free[1]}px`;
    trigger.style.right = 'auto'; trigger.style.bottom = 'auto';
  }
  function schedulePosition() {
    if (positionQueued) return;
    positionQueued = true;
    requestAnimationFrame(placeTrigger);
  }
  document.addEventListener('scroll', schedulePosition, true);
  window.addEventListener('resize', schedulePosition);
  window.addEventListener('pageshow', schedulePosition);
  new MutationObserver(schedulePosition).observe(document.body, { childList: true, subtree: true });
  schedulePosition();

  function destination() {
    const url = new URL('/companion', location.origin);
    url.searchParams.set('embedded', '1');
    const book = location.pathname.match(/^\/book\/([1-9]\d*)\/?$/);
    if (book) url.searchParams.set('book', book[1]);
    if (location.pathname === '/author.html') {
      const name = document.querySelector('#author-page h1')?.textContent.trim();
      if (name) url.searchParams.set('q', `How should I approach ${name}?`);
    }
    return url.pathname + url.search;
  }
  let returnFocus = trigger;
  window.openReaderCompanion = (href, invoker = document.activeElement) => {
    const url = href ? new URL(href, location.origin) : new URL(destination(), location.origin);
    if (url.origin !== location.origin || url.pathname !== '/companion') return false;
    url.searchParams.set('embedded', '1');
    returnFocus = invoker instanceof HTMLElement ? invoker : trigger;
    frame.src = url.pathname + url.search;
    dialog.showModal();
    document.body.classList.add('reader-mascot-open');
    close.focus();
    return true;
  };
  trigger.addEventListener('click', () => window.openReaderCompanion());
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;
    if (new URL(link.href).pathname !== '/companion') return;
    if (window.openReaderCompanion(link.href, link)) event.preventDefault();
  });
  frame.addEventListener('load', () => {
    if (dialog.open) frame.contentDocument?.getElementById('companion-question')?.focus();
  });
  close.addEventListener('click', () => dialog.close());
  window.addEventListener('message', event => {
    if (event.origin === location.origin && event.source === frame.contentWindow
      && event.data?.type === 'reader-companion-close' && dialog.open) dialog.close();
  });
  dialog.addEventListener('close', () => {
    frame.src = 'about:blank';
    document.body.classList.remove('reader-mascot-open');
    returnFocus.focus();
  });
})();
