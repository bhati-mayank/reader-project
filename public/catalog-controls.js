function readerCatalogPage(data) {
  if (Array.isArray(data)) {
    throw new Error('Reader’s server is running an older version. Restart the local Reader server, then choose Try again.');
  }
  if (!data || !Array.isArray(data.books) || data.pageSize !== 24 ||
      !Number.isSafeInteger(data.total) || data.total < 0 ||
      !Number.isSafeInteger(data.page) || data.page < 1 ||
      !Number.isSafeInteger(data.pages) || data.pages !== Math.ceil(data.total / 24) ||
      data.page > Math.max(1, data.pages) || data.books.length > 24 ||
      data.books.some(book => !book || !Number.isSafeInteger(book.id) ||
        typeof book.title !== 'string' || !book.author || typeof book.author.name !== 'string')) {
    throw new Error('Reader received an invalid book response. Please try again.');
  }
  return data;
}

async function readerCatalogOptions(request) {
  const [data, regions, countries] = await Promise.all([
    request('/api/options'), request('/api/regions'), request('/api/countries')
  ]);
  if (!data || !['genres','moods','authors'].every(key => Array.isArray(data[key])) ||
      !Array.isArray(regions) || !Array.isArray(countries)) {
    throw new Error('Reader could not load the filter options. Please try again.');
  }
  return { ...data, regions, countries };
}

if (typeof module !== 'undefined' && module.exports) module.exports = { readerCatalogPage, readerCatalogOptions };

function readerCatalogControls({ options, read, change }) {
  const panel = document.querySelector('#catalog-filters');
  const host = document.querySelector('#browse-filter-options');
  const chips = document.querySelector('#selected-filters');
  const trigger = document.querySelector('#open-filters');
  const sort = document.querySelector('#book-sort');
  const mobile = matchMedia('(max-width: 700px)');
  const groups = [['genres','Genre'],['moods','Mood'],['region','Region'],['country','Country'],['author','Author']];
  let draft = null;
  const renderedOptions = new Map();
  const clone = () => Object.fromEntries(groups.map(([key]) => [key, [...read().filters[key]]]));
  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  host.innerHTML = groups.map(([key,label]) => `<details class="filter-section" ${key==='genres'||read().filters[key].length?'open':''}><summary>${label}<span id="selected-count-${key}"></span></summary><fieldset class="filter-group" aria-label="${label}"><input type="search" class="filter-search" aria-label="Search ${label.toLowerCase()} options" placeholder="Find ${label.toLowerCase()}…" data-search-options="${key}"><p class="option-count" id="count-${key}" role="status"></p><div class="filter-options" id="options-${key}"></div></fieldset></details>`).join('') + '<button type="button" id="clear-filters" class="secondary">Clear all filters</button>';
  for (const [key] of groups) {
    const input = host.querySelector(`[data-search-options="${key}"]`);
    readerSearch(input, () => renderOptions(key));
  }
  function renderOptions(key) {
    const selected = draft || read().filters;
    const input = host.querySelector(`[data-search-options="${key}"]`);
    const q = normalizeReaderSearch(input.value);
    const all = options[key] || [];
    const matches = all.filter(item => normalizeReaderSearch(item.name).includes(q));
    const container = host.querySelector(`#options-${key}`);
    const signature = JSON.stringify(matches.map(({id,name}) => [id,name]));
    if (renderedOptions.get(key) !== signature) {
      container.innerHTML = matches.length ? matches.map(item => {
      const value = String(['genres','moods'].includes(key) ? item.name : item.id);
      return `<label class="filter-option"><input type="checkbox" data-filter="${key}" value="${escape(value)}" ${selected[key].includes(value) ? 'checked' : ''}><span>${escape(item.name)}</span></label>`;
    }).join('') : '<p class="option-empty">No options match. Try another name.</p>';
      renderedOptions.set(key, signature);
    }
    container.querySelectorAll('input[data-filter]').forEach(input => {
      input.checked = selected[key].includes(input.value);
    });
    host.querySelector(`#count-${key}`).textContent = `${matches.length} of ${all.length} options`;
    host.querySelector(`#selected-count-${key}`).textContent=selected[key].length ? ` (${selected[key].length})` : "";
  }
  function close() {
    if (!draft) return;
    draft = null; panel.classList.remove('drawer-open');
    panel.removeAttribute('role'); panel.removeAttribute('aria-modal');
    document.body.classList.remove('filters-open');
    document.querySelector('#filter-backdrop').hidden = true;
    trigger.setAttribute('aria-expanded','false'); render(); trigger.focus();
  }
  trigger.onclick = () => {
    draft = clone(); render(); panel.classList.add('drawer-open');
    panel.setAttribute('role','dialog'); panel.setAttribute('aria-modal','true');
    document.body.classList.add('filters-open');
    document.querySelector('#filter-backdrop').hidden = false;
    trigger.setAttribute('aria-expanded','true'); document.querySelector('#close-filters').focus();
  };
  document.querySelector('#close-filters').onclick = close;
  document.querySelector('#filter-backdrop').onclick = close;
  document.querySelector('#apply-filters').onclick = () => { const filters=draft; close(); if(filters) change({filters}); };
  panel.addEventListener('keydown', event => {
    if (!draft) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); }
    if (event.key === 'Tab') {
      const nodes = [...panel.querySelectorAll('button,input,summary')].filter(e=>!e.hidden && e.getClientRects().length && !e.disabled);
      const first=nodes[0], last=nodes.at(-1);
      if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus();}
    }
  });
  mobile.addEventListener('change', close);
  host.addEventListener('change', event => {
    const key=event.target.dataset.filter; if(!key)return;
    const filters=draft || clone(), value=event.target.value;
    filters[key]=event.target.checked ? [...new Set([...filters[key],value])] : filters[key].filter(v=>v!==value);
    if(!draft)change({filters});
    else host.querySelector(`#selected-count-${key}`).textContent=filters[key].length ? ` (${filters[key].length})` : '';
  });
  host.querySelector('#clear-filters').onclick = () => {
    const filters=Object.fromEntries(groups.map(([key])=>[key,[]]));
    if(draft){draft=filters;render();}else change({filters});
  };
  chips.onclick = event => {
    const button=event.target.closest('button');if(!button)return;
    const filters=clone();
    if(button.dataset.clear!==undefined)groups.forEach(([key])=>filters[key]=[]);
    else filters[button.dataset.key]=filters[button.dataset.key].filter(v=>v!==button.dataset.value);
    change({filters});
    (chips.querySelector('button') || document.querySelector('#book-search')).focus();
  };
  sort.onchange=()=>change({sort:sort.value});
  function render() {
    const focusKey=document.activeElement?.dataset.filter, focusValue=document.activeElement?.value;
    for(const [key] of groups)renderOptions(key);
    sort.value=read().sort;
    const active=read().filters;
    let count=0;
    chips.innerHTML=groups.map(([key,label])=>active[key].map(value=>{
      count++;const item=(options[key]||[]).find(i=>String(['genres','moods'].includes(key)?i.name:i.id)===value);
      return `<button type="button" class="filter-chip" data-key="${key}" data-value="${escape(value)}" aria-label="Remove ${label.toLowerCase()}: ${escape(item?.name || value)}">${escape(item?.name || value)} <span aria-hidden="true">×</span></button>`;
    }).join('')).join('')+(count?'<button type="button" class="clear-filters" data-clear>Clear all</button>':'');
    trigger.textContent=`Filters${count?` (${count})`:''}`;
    if(focusKey) [...host.querySelectorAll('[data-filter]')].find(e=>e.dataset.filter===focusKey && e.value===focusValue)?.focus({preventScroll:true});
  }
  trigger.disabled=false;
  render(); return {render,close,updateOptions: next => {options=next;render();}};
}
