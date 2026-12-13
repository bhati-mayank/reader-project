(() => {
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let books = [], state = 'loading', chosen = null, rolling = false;
  const pending = new Set();
  const home = document.querySelector('[data-tbr-home]');
  if (home) home.hidden = location.pathname !== '/';
  const panels = [...document.querySelectorAll('[data-tbr-list]')];
  let lastError = '';
  async function request(path, method = 'GET') {
    const response = await fetch(path, { method, credentials: 'same-origin', cache: 'no-store' });
    const data = response.status === 204 ? {} : await response.json();
    if (!response.ok) { const error = new Error(data.error || 'Please try again.'); error.status = response.status; throw error; }
    return data;
  }
  function updateButtons() {
    const saved = new Set(books.map(b => b.id));
    document.querySelectorAll('[data-tbr-book]').forEach(button => {
      const id = Number(button.dataset.tbrBook), selected = saved.has(id);
      const label = pending.has(id) ? 'Saving…' : state === 'loading' ? 'Loading TBR…' : selected ? 'Remove from TBR' : 'Add to TBR';
      if (button.textContent !== label) button.textContent = label;
      button.classList.add('tbr-toggle');
      button.type = 'button';
      button.disabled = pending.has(id) || rolling || state === 'loading';
      button.setAttribute('aria-pressed', String(selected));
    });
    document.querySelectorAll('.tbr-roll').forEach(button => {
      button.disabled = rolling || pending.size > 0 || state !== 'ready' || !books.length;
    });
  }
  function item(book) {
    return `<li class="tbr-item"><h3><a href="/book/${book.id}">${escape(book.title)}</a></h3><p>by ${escape(book.author)}</p><button type="button" data-tbr-book="${book.id}">Remove from TBR</button></li>`;
  }
  function render() {
    for (const panel of panels) {
      const preview = panel.hasAttribute('data-tbr-preview');
      panel.innerHTML = `<div class="tbr-heading"><div><h2>${preview ? 'Your TBR' : 'To be read'}</h2><p>${state === 'ready' ? `${books.length} ${books.length === 1 ? 'book' : 'books'} saved for later.` : 'Your personal reading bucket list.'}</p></div><div class="tbr-actions">${preview ? '<a href="/tbr">Open your TBR →</a>' : '<a href="/books">Find books to add →</a>'}<button class="tbr-roll" type="button" ${state !== 'ready' || !books.length || rolling ? 'disabled' : ''}>${rolling ? 'Picking…' : 'Roll a book'}</button></div></div><p class="tbr-status ${lastError ? 'tbr-error' : ''}" role="status">${escape(lastError)}</p>`;
      if (state === 'loading') panel.insertAdjacentHTML('beforeend', '<p>Loading your TBR…</p>');
      else if (state === 'guest') panel.insertAdjacentHTML('beforeend', '<p><a href="/login">Log in</a> or <a href="/signup">create an account</a> to keep your TBR saved across visits.</p>');
      else if (state === 'error') panel.insertAdjacentHTML('beforeend', '<p>Your TBR could not be loaded.</p><button class="tbr-retry" type="button">Try again</button>');
      else {
        if (chosen) panel.insertAdjacentHTML('beforeend', `<div class="tbr-result" role="status"><span>Your roll picked</span><h3><a href="/book/${chosen.id}">${escape(chosen.title)}</a></h3><p>by ${escape(chosen.author)}</p><a href="/book/${chosen.id}">Explore this book →</a><p>It stays on your TBR until you remove it. Every saved book has an equal chance; another roll may pick the same one.</p></div>`);
        panel.insertAdjacentHTML('beforeend', books.length ? `<ul class="tbr-list">${(preview ? books.slice(0, 3) : books).map(item).join('')}</ul>` : '<p>No books saved yet. <a href="/books">Browse books</a> and choose “Add to TBR” on anything you want to read.</p>');
      }
    }
    updateButtons();
  }
  async function load() {
    try { books = (await request('/api/tbr')).books; state = 'ready'; lastError = ''; if (chosen && !books.some(b => b.id === chosen.id)) chosen = null; }
    catch (error) { state = error.status === 401 ? 'guest' : 'error'; books = []; chosen = null; lastError = state === 'error' ? 'Please try again when your connection is back.' : ''; }
    render();
  }
  function announce(message) {
    let status = document.querySelector('#tbr-notice');
    if (!status) { status = document.createElement('p'); status.id = 'tbr-notice'; status.setAttribute('role', 'status'); status.style.cssText = 'position:fixed;bottom:18px;left:5%;max-width:90%;padding:14px 18px;background:#253229;color:#fffdf8;border-radius:10px;z-index:100;box-sizing:border-box'; document.body.append(status); }
    status.textContent = message;
    clearTimeout(announce.timer); announce.timer = setTimeout(() => status.remove(), 5000);
  }
  document.addEventListener('click', async event => {
    const button = event.target.closest('[data-tbr-book], .tbr-roll, .tbr-retry');
    if (!button) return;
    if (button.matches('.tbr-retry')) { state = 'loading'; render(); await load(); return; }
    if (button.matches('.tbr-roll')) {
      if (rolling || pending.size || state !== 'ready' || !books.length) return;
      const panel = button.closest('[data-tbr-list]');
      rolling = true; lastError = ''; render();
      try { chosen = (await request('/api/tbr/roll', 'POST')).book; }
      catch (error) { if (error.status === 401 || error.status === 409) await load(); lastError = error.message; }
      finally { rolling = false; render(); panel?.querySelector('.tbr-roll')?.focus({ preventScroll: true }); }
      return;
    }
    event.preventDefault(); event.stopPropagation();
    const id = Number(button.dataset.tbrBook);
    if (pending.has(id) || state === 'loading') return;
    if (state === 'guest') { location.assign('/login'); return; }
    if (state === 'error') { await load(); if (state !== 'ready') { announce('Your TBR could not be loaded. Please try again.'); return; } }
    const selected = books.some(b => b.id === id);
    pending.add(id); updateButtons();
    const panel = button.closest('[data-tbr-list]');
    try {
      await request(`/api/tbr/${id}`, selected ? 'DELETE' : 'PUT');
      await load(); announce(state !== 'ready' ? 'Your change was saved. Reload your TBR to see it.' : selected ? 'Removed from your TBR.' : 'Added to your TBR.');
      if (panel) (panel.querySelector('[data-tbr-book]') || panel.querySelector('a'))?.focus({ preventScroll: true });
    } catch (error) { if (error.status === 401) { state = 'guest'; render(); } announce(error.message); }
    finally { pending.delete(id); updateButtons(); }
  });
  new MutationObserver(updateButtons).observe(document.body, { childList: true, subtree: true });
  window.addEventListener('pageshow', event => { if (event.persisted) load(); });
  render(); load();
})();
