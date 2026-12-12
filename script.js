(() => {
  'use strict';

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const opened = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!opened));
      nav.classList.toggle('mobile-menu', !opened);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('mobile-menu');
      menu.setAttribute('aria-expanded', 'false');
    }));
  }

  const lightbox = document.getElementById('lightbox');
  const gallery = document.getElementById('gallery-grid');
  const showMore = document.getElementById('show-more');
  if (!lightbox || !gallery) return;

  const image = lightbox.querySelector('img');
  const count = lightbox.querySelector('.lightbox-count');
  const shots = Array.from({ length: 23 }, (_, i) => {
    const times = ['194628','194634','194648','194707','194730','194739','194743','194750','194801','194805','194838','194841','194844','194847','194850','194853','194857','194859','194902','194905','194912','194915','194918'];
    return `assets/screenshots/Screenshot_20261207-${times[i]}.jpg`;
  });
  let current = 0;

  const close = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
  };
  const show = index => {
    current = (index + shots.length) % shots.length;
    image.src = shots[current];
    image.alt = `ChatReverse app screenshot ${current + 1} of ${shots.length}`;
    if (count) count.textContent = `${current + 1} / ${shots.length}`;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
  };

  gallery.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => show(Number(item.dataset.index) || 0));
  });
  if (showMore) showMore.addEventListener('click', () => show(0));

  const closeButton = lightbox.querySelector('.lightbox-close');
  const previous = lightbox.querySelector('.lightbox-prev');
  const next = lightbox.querySelector('.lightbox-next');
  if (closeButton) closeButton.addEventListener('click', close);
  if (previous) previous.addEventListener('click', () => show(current - 1));
  if (next) next.addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
