(() => {
  const embedded = new URLSearchParams(location.search).get('embedded') === '1';
  if (embedded) {
    document.body.classList.add('companion-embedded');
    const base = document.createElement('base');
    base.target = '_top';
    document.head.append(base);
  }
  if (embedded) document.addEventListener('keydown', event => {
    if (event.key === 'Escape') window.parent.postMessage({ type: 'reader-companion-close' }, location.origin);
  });
  const form = document.querySelector('#companion-form');
  const input = document.querySelector('#companion-question');
  const answer = document.querySelector('#companion-answer');
  const status = document.querySelector('#companion-status');
  const context = document.querySelector('#companion-context');
  const bookParam = new URLSearchParams(location.search).get('book');
  const initialQuestion = new URLSearchParams(location.search).get('q');
  const bookId = bookParam && /^[1-9]\d*$/.test(bookParam) && Number.isSafeInteger(Number(bookParam)) ? Number(bookParam) : null;
  let pending = null;

  function render(result) {
    answer.replaceChildren();
    const title = document.createElement('h2'); title.textContent = result.title || 'Reader guide';
    const message = document.createElement('p'); message.textContent = result.message || '';
    answer.append(title, message);
    if (result.detail) { const detail = document.createElement('p'); detail.textContent = result.detail; answer.append(detail); }
    if (Array.isArray(result.steps) && result.steps.length) {
      const list = document.createElement('ol'); list.className = 'companion-steps';
      for (const step of result.steps) {
        const li = document.createElement('li'); const a = document.createElement('a');
        if (typeof step.href !== 'string' || !step.href.startsWith('/') || step.href.startsWith('//')) continue;
        a.href = step.href; if (embedded) a.target = '_top'; a.textContent = step.title; li.append(a);
        const note = document.createElement('p'); note.textContent = step.text || ''; li.append(note); list.append(li);
      }
      answer.append(list);
    }
    if (Array.isArray(result.links) && result.links.length) {
      const list = document.createElement('ul'); list.className = 'companion-links';
      for (const item of result.links) {
        if (typeof item.href !== 'string' || !item.href.startsWith('/') || item.href.startsWith('//')) continue;
        const li = document.createElement('li'); const a = document.createElement('a');
        a.href = item.href; if (embedded) a.target = '_top'; a.textContent = item.label || item.href; li.append(a); list.append(li);
      }
      answer.append(list);
    }
    answer.hidden = false;
  }

  async function ask(question) {
    pending?.abort();
    const controller = new AbortController(); pending = controller;
    answer.hidden = true; status.textContent = 'Looking in Reader…';
    form.querySelector('button[type="submit"]').disabled = true;
    try {
      const response = await fetch('/api/companion/ask', {
        method: 'POST', credentials: 'same-origin', cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, ...(bookId ? { bookId } : {}) }), signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not answer right now.');
      if (pending !== controller) return;
      if (result.requiresLogin) window.dispatchEvent(new Event('reader:session-ended'));
      render(result); status.textContent = '';
    } catch (error) {
      if (error.name === 'AbortError') return;
      if (pending !== controller) return;
      status.textContent = `${error.message} Please try again.`;
      answer.hidden = true;
    } finally {
      if (pending === controller) { pending = null; form.querySelector('button[type="submit"]').disabled = false; }
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const question = input.value.trim();
    if (question) ask(question);
  });
  document.querySelectorAll('[data-question]').forEach(button => button.addEventListener('click', () => {
    input.value = button.dataset.question; input.focus(); ask(input.value);
  }));
  if (bookId) {
    fetch(`/api/book/${bookId}`, { cache: 'no-store' }).then(response => response.ok ? response.json() : null)
      .then(book => { if (book?.title) context.textContent = `From ${book.title}. Ask where this book is in Reader or how to save your place.`; context.hidden = !context.textContent; })
      .catch(() => { context.hidden = true; });
  }
  if (initialQuestion && initialQuestion.length <= 240) input.value = initialQuestion;
})();
