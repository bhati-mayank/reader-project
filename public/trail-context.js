(() => {
  const slug = new URLSearchParams(location.search).get('trail');
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) return;
  const id = Number(location.pathname.match(/^\/book\/(\d+)\/?$/)?.[1]);
  if (!Number.isSafeInteger(id) || id <= 0) return;
  const host = document.getElementById('book-trail-context');
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  fetch(`/api/trails/${slug}`, { cache:'no-store', signal:AbortSignal.timeout(10000) })
    .then(async response => response.ok ? (await response.json()).trail : null)
    .then(trail => {
      if (!trail) return;
      const index = trail.steps.findIndex(step => step.bookId === id);
      const alternative = trail.alternatives.some(item => item.bookId === id);
      if (index < 0 && !alternative) return;
      const backLink = document.getElementById('back-link');
      backLink.href = `/trails/${slug}`;
      backLink.textContent = '← Back to trail';
      const previous = index > 0 ? trail.steps[index-1] : null;
      const next = index >= 0 && index < trail.steps.length-1 ? trail.steps[index+1] : null;
      host.hidden = false;
      host.innerHTML = `<p class="trail-eyebrow">${escape(trail.kind)} trail${index >= 0 ? ` · Stop ${index+1} of ${trail.steps.length}` : ' · Alternative'}</p><h2>${escape(trail.title)}</h2>${index >= 0 ? `<p>${escape(trail.steps[index].reason)}</p>` : ''}<nav aria-label="Trail navigation"><a href="/trails/${escape(slug)}">← Return to trail</a>${previous ? `<a href="/book/${previous.bookId}?trail=${escape(slug)}">← Previous: ${escape(previous.book.title)}</a>` : ''}${next ? `<a href="/book/${next.bookId}?trail=${escape(slug)}">Next: ${escape(next.book.title)} →</a>` : ''}</nav>`;
    }).catch(() => { host.hidden = false; host.innerHTML = `<a href="/trails/${escape(slug)}">← Return to trail</a>`; });
})();
