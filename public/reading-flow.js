// A shared, keyboard-accessible guide for long book and author dossiers.
const readerArticleGuides = new WeakMap();
function readerArticleGuide(root) {
  const previous = readerArticleGuides.get(root);
  previous?.observer.disconnect(); previous?.nav.remove();
  const seen = new Set();
  const sections = [...root.querySelectorAll('h2')].map(heading => {
    const section = heading.closest('section');
    if (!section || seen.has(section)) return null;
    seen.add(section);
    if (!section.id) section.id = `reader-${root.id}-section-${seen.size}`;
    section.dataset.readingSection = '';
    return { section, title: heading.textContent.trim() };
  }).filter(Boolean);
  if (sections.length < 3) return;
  const nav = document.createElement('nav'); nav.className = 'reading-trail';
  nav.setAttribute('aria-label','On this page');
  const label = document.createElement('span'); label.className = 'reading-trail-label'; label.textContent = 'In these pages';
  const links = document.createElement('div'); links.className = 'reading-trail-links';
  sections.forEach(({section,title}) => {
    const link = document.createElement('a'); link.href = `#${section.id}`; link.textContent = title;
    link.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      section.tabIndex = -1; section.focus({preventScroll:true});
      section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
      history.replaceState(history.state,'',link.hash);
    };
    links.append(link);
  });
  nav.append(label,links);
  const start = root.querySelector('.profile-sections') || root.querySelector(':scope > section');
  if (!start) return;
  start.before(nav);
  links.firstElementChild.setAttribute('aria-current','location');
  const observer = new IntersectionObserver(entries => {
    const active = entries.filter(entry => entry.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];
    if (!active) return;
    [...links.children].forEach(link => {
      if (link.hash === `#${active.target.id}`) {
        link.setAttribute('aria-current','location');
        const item = link.getBoundingClientRect(), view = links.getBoundingClientRect();
        if (item.left < view.left || item.right > view.right) {
          links.scrollBy({left:item.left-view.left-12,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
        }
      }
      else link.removeAttribute('aria-current');
    });
  },{rootMargin:'-25% 0px -55% 0px'});
  sections.forEach(({section}) => observer.observe(section));
  readerArticleGuides.set(root,{nav,observer});
  const bookmarked = sections.find(({section}) => `#${section.id}` === location.hash);
  if (bookmarked) requestAnimationFrame(() => bookmarked.section.scrollIntoView({behavior:'auto'}));
}
