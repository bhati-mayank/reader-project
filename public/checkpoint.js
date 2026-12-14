(() => {
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const description = item => item.positionType ? `${item.positionType === 'page' ? 'Page' : item.positionType === 'chapter' ? 'Chapter' : 'Section'} ${item.positionValue}` : 'No position saved yet';
  const authPath = () => '/login?next=' + encodeURIComponent(location.pathname + location.search + location.hash);
  async function request(url, method = 'GET', body) {
    let response;
    try { response = await fetch(url, { method, credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.timeout(10000), headers: body ? {'Content-Type':'application/json'} : {}, body: body ? JSON.stringify(body) : undefined }); }
    catch { throw new Error('Could not reach Reader. Check your connection and try again.'); }
    const data = response.status === 204 ? {} : await response.json().catch(() => ({}));
    if (!response.ok) { if (response.status === 401) window.dispatchEvent(new Event('reader:session-ended')); const error = new Error(data.error || 'Reader could not complete the request. Try again.'); error.status = response.status; throw error; }
    return data;
  }
  function setupBook(card) {
    if (card.dataset.checkpointReady) return;
    card.dataset.checkpointReady = 'true';
    const id = Number(card.dataset.checkpointBook);
    const draftKey = `reader_checkpoint_draft_${id}`;
    let checkpoint = null, state = 'loading', busy = false, message = '', error = false, ownerId = null, restoredDraft = null;
    function forgetDraft() { try { sessionStorage.removeItem(draftKey); } catch {} }
    function keepDraft(positionType, positionValue, edition) {
      if (!Number.isSafeInteger(ownerId) || ownerId <= 0) return false;
      try {
        sessionStorage.setItem(draftKey, JSON.stringify({ ownerId, bookId: id, positionType, positionValue, edition, savedAt: Date.now() }));
        return true;
      } catch { return false; }
    }
    function takeDraft() {
      try {
        const draft = JSON.parse(sessionStorage.getItem(draftKey) || 'null');
        if (!draft) return null;
        if (draft.ownerId !== ownerId || draft.bookId !== id || Date.now() - draft.savedAt > 30 * 60 * 1000 ||
            ![null, 'chapter', 'page', 'section'].includes(draft.positionType) ||
            typeof draft.positionValue !== 'string' || draft.positionValue.length > 120 ||
            typeof draft.edition !== 'string' || draft.edition.length > 160) {
          forgetDraft(); return null;
        }
        return draft;
      } catch { forgetDraft(); return null; }
    }
    const formMarkup = () => `<form><div class="checkpoint-fields"><label>Place type<select name="positionType"><option value="">No place yet</option><option value="chapter">Chapter</option><option value="page">Page</option><option value="section">Named section</option></select></label><label>Place<input name="positionValue" maxlength="120" placeholder="For example, Chapter 4" autocomplete="off"></label></div><label>Edition, if known<input name="edition" maxlength="160" placeholder="Publisher, translator, year, or ISBN" autocomplete="off"></label><p>Page numbers only apply to your edition. If you do not know it, leave the edition blank.</p><div class="checkpoint-actions"><button type="submit">${checkpoint ? 'Save changes' : 'Start reading'}</button>${checkpoint ? '<button type="button" class="secondary" data-clear-checkpoint>Clear current book</button>' : ''}</div></form>`;
    function render() {
      if (state === 'loading') { card.innerHTML = '<h2>Reading checkpoint</h2><p role="status">Loading your checkpoint…</p>'; return; }
      if (state === 'guest') { card.innerHTML = `<h2>Reading checkpoint</h2>${message ? `<p role="alert">${escape(message)}</p>` : ''}<p>Keep your place in this book, even when you do not know the edition or position yet. <a href="${authPath()}">Log in</a> or <a href="/signup?next=${encodeURIComponent(location.pathname + location.search + location.hash)}">create an account</a> to start.</p>`; return; }
      if (state === 'error') { card.innerHTML = '<h2>Reading checkpoint</h2><p role="alert">Could not load your checkpoint. Your saved place has not been changed.</p><button type="button" class="checkpoint-retry">Try again</button>'; return; }
      card.innerHTML = `<h2>Reading checkpoint</h2><p>${checkpoint ? `Currently reading · ${escape(description(checkpoint))} · ${checkpoint.edition ? `Edition: ${escape(checkpoint.edition)}` : 'Edition not recorded'}` : 'Start this book now. You can add a place later.'}</p>${formMarkup()}<p class="checkpoint-status ${error ? 'checkpoint-error' : ''}" role="status">${escape(message)}</p><p><a href="/reading">See all current books →</a></p>`;
      const form = card.querySelector('form');
      form.elements.positionType.value = restoredDraft?.positionType || checkpoint?.positionType || '';
      form.elements.positionValue.value = restoredDraft?.positionValue ?? checkpoint?.positionValue ?? '';
      form.elements.edition.value = restoredDraft?.edition ?? checkpoint?.edition ?? '';
      const type = form.elements.positionType, value = form.elements.positionValue;
      function sync() { value.disabled = !type.value; value.required = !!type.value; value.placeholder = type.value === 'page' ? 'Positive page number' : type.value === 'section' ? 'For example, Part II' : 'For example, Chapter 4'; value.inputMode = type.value === 'page' ? 'numeric' : 'text'; if (!type.value) value.value = ''; }
      type.addEventListener('change', sync); sync();
      function updateRestoredDraft() {
        if (!restoredDraft) return;
        restoredDraft = { ...restoredDraft, positionType: type.value || null, positionValue: value.value, edition: form.elements.edition.value };
        keepDraft(restoredDraft.positionType, restoredDraft.positionValue, restoredDraft.edition);
      }
      form.addEventListener('input', updateRestoredDraft);
      form.addEventListener('change', updateRestoredDraft);
      form.addEventListener('submit', async event => {
        event.preventDefault(); if (busy) return;
        const positionType = type.value || null, positionValue = value.value.trim(), edition = form.elements.edition.value.trim();
        if (positionType === 'page' && !/^[1-9]\d*$/.test(positionValue)) { value.setCustomValidity('Enter a positive page number.'); value.reportValidity(); value.setCustomValidity(''); return; }
        busy = true; form.querySelectorAll('button').forEach(button => button.disabled = true); message = 'Saving…'; error = false; card.querySelector('.checkpoint-status').textContent = message;
        try { checkpoint = (await request(`/api/reading/${id}`, 'PUT', { positionType, positionValue, edition })).checkpoint; forgetDraft(); restoredDraft = null; message = 'Checkpoint saved.'; error = false; render(); card.querySelector('button[type="submit"]').focus({preventScroll:true}); }
        catch (cause) { if (cause.status === 401) { const saved = keepDraft(positionType, positionValue, edition); checkpoint = null; state = 'guest'; message = saved ? 'Your session ended before this place was saved. Log in again to review and save your draft.' : 'Your session ended before this place was saved. Log in again, then re-enter your place.'; render(); return; } message = `${cause.message} Your edits are still here; try saving again.`; error = true; card.querySelector('.checkpoint-status').textContent = message; card.querySelector('.checkpoint-status').classList.add('checkpoint-error'); form.querySelectorAll('button').forEach(button => button.disabled = false); }
        finally { busy = false; }
      });
      card.querySelector('[data-clear-checkpoint]')?.addEventListener('click', async () => {
        if (busy) return;
        busy = true; form.querySelectorAll('button').forEach(button => button.disabled = true); card.querySelector('.checkpoint-status').textContent = 'Clearing…';
        try { await request(`/api/reading/${id}`, 'DELETE'); forgetDraft(); restoredDraft = null; checkpoint = null; message = 'This book was removed from Currently reading.'; error = false; render(); card.querySelector('button[type="submit"]').focus({preventScroll:true}); }
        catch (cause) { if (cause.status === 401) { checkpoint = null; state = 'guest'; message = 'Your session ended before the checkpoint was cleared. Log in again to check it.'; render(); return; } message = `${cause.message} Your checkpoint is still saved.`; error = true; card.querySelector('.checkpoint-status').textContent = message; card.querySelector('.checkpoint-status').classList.add('checkpoint-error'); form.querySelectorAll('button').forEach(button => button.disabled = false); }
        finally { busy = false; }
      });
    }
    async function load() {
      state = 'loading'; render();
      try {
        checkpoint = (await request(`/api/reading/${id}`)).checkpoint;
        const me = await request('/api/me');
        if (!me.loggedIn) { window.dispatchEvent(new Event('reader:session-ended')); checkpoint = null; state = 'guest'; render(); return; }
        ownerId = me.loggedIn ? me.user?.id : null;
        restoredDraft = takeDraft();
        state = 'ready';
        message = restoredDraft ? 'Your unsaved place was restored. Review it, then save your checkpoint.' : '';
      }
      catch (cause) { state = cause.status === 401 ? 'guest' : 'error'; if (state === 'guest') checkpoint = null; }
      render();
    }
    card.addEventListener('click', event => { if (event.target.closest('.checkpoint-retry')) load(); });
    window.addEventListener('reader:session-ended', () => { checkpoint = null; state = 'guest'; message = ''; render(); });
    window.addEventListener('pageshow', event => { if (event.persisted) load(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !busy) load(); });
    load();
  }
  function setupList(panel) {
    async function load() {
      panel.innerHTML = '<p role="status">Loading your current books…</p>';
      try {
        const { books } = await request('/api/reading');
        panel.innerHTML = books.length ? `<h2>Your current books</h2><ul class="reading-list">${books.map(book => `<li><h2><a href="/book/${book.bookId}">${escape(book.title)}</a></h2><p>by ${escape(book.author)}</p><p>${escape(description(book))}</p><p>${book.edition ? `Edition: ${escape(book.edition)}` : 'Edition not recorded'}</p><a href="/book/${book.bookId}#reading-checkpoint">Resume or edit checkpoint →</a></li>`).join('')}</ul>` : '<h2>No current books yet</h2><p><a href="/books">Browse books</a> and start reading from a book page.</p>';
      } catch (cause) {
        panel.innerHTML = cause.status === 401 ? `<h2>Your current books</h2><p>Save a page, chapter, or section and return to edit or clear it. <a href="${authPath()}">Log in</a> or <a href="/signup?next=${encodeURIComponent(location.pathname + location.search + location.hash)}">create an account</a> to see your checkpoints.</p>` : '<h2>Could not load your current books</h2><p role="alert">Check your connection and try again.</p><button type="button" class="checkpoint-retry">Try again</button>';
      }
    }
    panel.addEventListener('click', event => { if (event.target.closest('.checkpoint-retry')) load(); });
    window.addEventListener('reader:session-ended', () => { panel.innerHTML = `<h2>Your current books</h2><p>Save a page, chapter, or section and return to edit or clear it. <a href="${authPath()}">Log in</a> or <a href="/signup?next=${encodeURIComponent(location.pathname + location.search + location.hash)}">create an account</a> to see your checkpoints.</p>`; });
    window.addEventListener('pageshow', event => { if (event.persisted) load(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
    load();
  }
  new MutationObserver(() => document.querySelectorAll('[data-checkpoint-book]').forEach(setupBook)).observe(document.body, {childList:true, subtree:true});
  document.querySelectorAll('[data-checkpoint-book]').forEach(setupBook);
  document.querySelectorAll('[data-checkpoint-list]').forEach(setupList);
})();
