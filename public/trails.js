(() => {
  const main = document.getElementById('trail-main');
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const slug = /^\/trails\/?$/.test(location.pathname) ? null : location.pathname.slice('/trails/'.length).replace(/\/$/, '');
  let currentTrail = null;
  let progressRequest = 0;
  async function request(url) {
    const response = await fetch(url, { credentials:'same-origin', cache:'no-store', signal:AbortSignal.timeout(10000) });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) { const error = new Error(data.error || 'Could not load this trail.'); error.status = response.status; throw error; }
    return data;
  }
  function error(cause) {
    if (cause.status === 404) {
      main.innerHTML = `<div class="trail-error" role="alert"><h1>Trail not found</h1><p>This route is not in the edited collection.</p><a href="/trails">Explore all trails →</a></div>`;
    } else {
      main.innerHTML = `<div class="trail-error" role="alert"><h1>Could not load literary trails</h1><p>${escape(cause.message)}</p><button type="button">Try again</button></div>`;
      main.querySelector('button').onclick = load;
    }
  }
  function showGuestProgress(host) {
    const returnPath = encodeURIComponent(location.pathname + location.search + location.hash);
    host.innerHTML = `<p>Reading checkpoints are private to your account. <a href="/login?next=${returnPath}">Log in</a> or <a href="/signup?next=${returnPath}">create an account</a> to keep your place in a trail book.</p>`;
    document.querySelectorAll('[data-trail-status]').forEach(node => node.textContent = 'Log in to see your checkpoint');
  }
  async function loadProgress(trail) {
    const host = document.getElementById('trail-progress');
    if (!host) return;
    const requestId = ++progressRequest;
    host.innerHTML = '<p role="status">Checking your reading progress…</p>';
    document.querySelectorAll('[data-trail-status]').forEach(node => node.textContent = 'Checking checkpoint…');
    document.querySelectorAll('[data-trail-open]').forEach(link => {
      link.textContent = 'Open book →';
      link.setAttribute('href', link.getAttribute('href').split('#')[0]);
    });
    try {
      const me = await request('/api/me');
      if (requestId !== progressRequest || !host.isConnected) return;
      if (!me.loggedIn) {
        window.dispatchEvent(new Event('reader:session-ended'));
        showGuestProgress(host);
        return;
      }
      const { books } = await request('/api/reading');
      if (requestId !== progressRequest || !host.isConnected) return;
      const positions = new Map(books.map(book => [book.bookId, book]));
      const started = trail.steps.filter(step => positions.has(step.bookId)).length;
      host.innerHTML = `<p>${started} of ${trail.steps.length} trail books have a reading checkpoint. This shows books in progress, not books completed.</p><a href="/reading">See all current books →</a>`;
      for (const step of trail.steps) {
        const node = document.querySelector(`[data-trail-status="${step.bookId}"]`);
        const link = document.querySelector(`[data-trail-open="${step.bookId}"]`);
        const checkpoint = positions.get(step.bookId);
        node.textContent = checkpoint ? `In progress · ${checkpoint.positionType ? `${checkpoint.positionType} ${checkpoint.positionValue}` : 'No position yet'}` : 'No checkpoint yet';
        if (checkpoint) { link.textContent = 'Resume or edit checkpoint →'; link.href += '#reading-checkpoint'; }
      }
    } catch (cause) {
      if (requestId !== progressRequest || !host.isConnected) return;
      if (cause.status === 401) {
        window.dispatchEvent(new Event('reader:session-ended'));
        showGuestProgress(host);
        return;
      }
      host.innerHTML = '<p role="status">Could not check your reading progress. The trail is still available.</p><button type="button">Retry progress</button>';
      document.querySelectorAll('[data-trail-status]').forEach(node => node.textContent = 'Progress unavailable');
      host.querySelector('button').onclick = () => loadProgress(trail);
    }
  }
  async function load() {
    main.innerHTML = '<p role="status">Loading literary trails…</p>';
    try {
      if (!slug) {
        const { trails } = await request('/api/trails');
        document.title = 'Literary trails | Reader';
        main.innerHTML = `<header class="trail-hero"><p class="trail-eyebrow">Edited routes through books</p><h1>Literary trails</h1><p>Follow a short sequence of books with a reason for each stop. Browse freely; your reading checkpoints appear only when you sign in.</p></header><div class="trail-index">${trails.map(trail => `<article class="trail-card"><p class="trail-eyebrow">${escape(trail.kind)} · ${trail.stepCount} books</p><h2><a href="/trails/${escape(trail.slug)}">${escape(trail.title)}</a></h2><p>${escape(trail.audience)}</p><a href="/trails/${escape(trail.slug)}">Explore trail →</a></article>`).join('')}</div>`;
        return;
      }
      const { trail } = await request(`/api/trails/${encodeURIComponent(slug)}`);
      currentTrail = trail;
      document.title = `${trail.title} | Reader`;
      main.innerHTML = `<div class="trail-detail"><a class="back-link" href="/trails">← All trails</a><header class="trail-hero"><p class="trail-eyebrow">${escape(trail.kind)} · ${trail.steps.length} books</p><h1>${escape(trail.title)}</h1><p class="trail-audience">${escape(trail.audience)}</p><p>${escape(trail.introduction)}</p></header><section id="trail-progress" class="trail-progress" aria-label="Your reading progress"><p role="status">Checking your reading progress…</p></section><ol class="trail-steps">${trail.steps.map((step,index) => `<li class="trail-step"><span class="trail-step-number" aria-hidden="true">${index+1}</span><div><h2>${escape(step.book.title)}</h2><p class="trail-byline">by ${escape(step.book.author)}</p><p>${escape(step.reason)}</p><p class="trail-connection"><strong>Why next:</strong> ${escape(step.connection)}</p><p class="trail-source">Context: <a href="${escape(step.source.url)}" target="_blank" rel="noopener noreferrer">${escape(step.source.label)} ↗</a></p><p data-trail-status="${step.bookId}" role="status">Checking checkpoint…</p><div class="trail-step-actions"><a data-trail-open="${step.bookId}" href="/book/${step.bookId}?trail=${escape(trail.slug)}">Open book →</a></div></div></li>`).join('')}</ol><section class="trail-alt"><h2>Another way in</h2><ul>${trail.alternatives.map(item => `<li><a href="/book/${item.bookId}?trail=${escape(trail.slug)}">${escape(item.book.title)}</a> by ${escape(item.book.author)} — ${escape(item.reason)} <a href="${escape(item.source.url)}" target="_blank" rel="noopener noreferrer">Source ↗</a></li>`).join('')}</ul></section></div>`;
      loadProgress(trail);
    } catch (cause) { error(cause); }
  }
  window.addEventListener('pageshow', event => { if (event.persisted && currentTrail) loadProgress(currentTrail); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && currentTrail) loadProgress(currentTrail); });
  load();
})();
