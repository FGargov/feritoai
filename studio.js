const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
menu.hidden = false;
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.querySelector('.mast').addEventListener('focusout', e => {
  if (!e.currentTarget.contains(e.relatedTarget)) toggleMenu(false);
});

const gallery = document.querySelector('#gallery');
if (gallery) {
  const controls = document.querySelector('.controls');
  const cards = [...gallery.children];
  controls.hidden = false;
  const dialog = document.querySelector('dialog');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  [...controls.children].forEach((button, index) => {
    button.addEventListener('click', () => {
      const max = gallery.scrollWidth - gallery.clientWidth;
      const step = cards[1].offsetLeft - cards[0].offsetLeft;
      const start = gallery.scrollLeft;
      let left = start + (index ? step : -step);
      if (index && start >= max - 2) left = 0;
      if (!index && start <= 2) left = max;
      gallery.scrollTo({left, behavior: reduce.matches ? 'instant' : 'smooth'});
    });
  });
  if (typeof dialog.showModal === 'function') {
    cards.forEach(card => card.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.querySelector('figure').replaceChildren(card.querySelector('img').cloneNode());
      dialog.querySelector('h3').textContent = card.textContent.trim();
      dialog.showModal();
    }));
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  }
}
