function normalizeReaderSearch(value) {
  return value.normalize("NFKD").toLowerCase()
    .replace(/\p{M}+/gu, "")
    .replace(/['\u2018\u2019]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function readerScrollBehavior() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

// One search interaction for every list. Callers own the result rendering.
function readerSearch(input, onSearch, { delay = 220 } = {}) {
  if (!input || input.dataset.readerSearch) return;
  input.dataset.readerSearch = 'true';
  const wrap = document.createElement('div');
  wrap.className = 'reader-search';
  input.before(wrap); wrap.append(input);
  const clear = document.createElement('button');
  clear.type = 'button'; clear.className = 'search-clear'; clear.textContent = '×';
  clear.setAttribute('aria-label', `Clear ${input.getAttribute('aria-label') || input.placeholder || 'search'}`);
  wrap.append(clear);
  let timer;
  const sync = () => { clear.hidden = !input.value; };
  const run = () => { clearTimeout(timer); sync(); onSearch(input.value); };
  input.addEventListener('input', event => {
    sync(); clearTimeout(timer);
    if (!event.isComposing) timer = setTimeout(run, delay);
  });
  input.addEventListener('compositionend', () => { clearTimeout(timer); timer = setTimeout(run, delay); });
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') { event.preventDefault(); run(); }
    if (event.key === 'Escape' && input.value) { event.preventDefault(); event.stopPropagation(); input.value = ''; run(); }
  });
  clear.onclick = () => { input.value = ''; run(); input.focus(); };
  sync(); return { sync, cancel: () => clearTimeout(timer) };
}

function readerEnhanceLists(root = document) {
  root.querySelectorAll('input[data-list-target]').forEach(input => {
    if (input.dataset.readerSearch) return;
    const container = document.getElementById(input.dataset.listTarget);
    if (!container) return;
    const count = document.createElement('p'); count.className = 'list-search-count'; count.setAttribute('role','status');
    const empty = document.createElement('p'); empty.className = 'empty'; empty.hidden = true;
    const apply = () => {
      if(container.getAttribute('aria-busy')==='true'){count.textContent='Loading…';empty.hidden=true;return;}
      const q = normalizeReaderSearch(input.value);
      const items = [...container.querySelectorAll(input.dataset.listSearch)];
      let shown = 0;
      items.forEach(item => { item.hidden = !normalizeReaderSearch(item.dataset.searchText || item.textContent).includes(q); if(!item.hidden)shown++; });
      count.textContent = `${shown} of ${items.length} ${input.dataset.listLabel || 'results'}`;
      empty.hidden = !q || shown > 0;
      empty.textContent = 'No results match your search. Try another name or clear the search.';
    };
    readerSearch(input, apply);
    input.closest('.reader-search').after(count); count.after(empty);
    new MutationObserver(apply).observe(container,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-busy']});
    apply();
  });
}
document.addEventListener('DOMContentLoaded', () => readerEnhanceLists());

function readerLoading(container, count = 3) {
  container.setAttribute('aria-busy','true');
  container.innerHTML = Array.from({length:count},()=>'<div class="loading-placeholder" aria-hidden="true"><div></div><p></p><p></p></div>').join('');
}
