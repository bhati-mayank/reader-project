(() => {
  const cards = [...document.querySelectorAll('.reader-feature-grid > .reader-feature-card')];
  if (!cards.length) return;
  function activate(card) {
    for (const item of cards) {
      const active = item === card;
      item.classList.toggle('is-active', active);
      item.querySelector('.reader-feature-choice').setAttribute('aria-expanded', String(active));
      item.querySelector('.reader-feature-preview').hidden = !active;
    }
  }
  for (const card of cards) {
    const choice = card.querySelector('.reader-feature-choice');
    choice.addEventListener('click', () => activate(card));
    choice.addEventListener('focus', () => activate(card));
    choice.addEventListener('mouseenter', () => {
      if (matchMedia('(hover: hover) and (min-width: 651px)').matches) activate(card);
    });
  }
})();
