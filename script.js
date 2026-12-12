(() => {
  'use strict';
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      navLinks.classList.toggle('mobile-menu', !open);
      menuButton.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-menu');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
    }));
  }

  const gallery = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('lightbox');
  if (!gallery || !lightbox) return;
  const image = lightbox.querySelector('img');
  const count = lightbox.querySelector('.lightbox-count');
  const close = lightbox.querySelector('.lightbox-close');
  const prev = lightbox.querySelector('.lightbox-prev');
  const next = lightbox.querySelector('.lightbox-next');
  const cards = Array.from(document.querySelectorAll('.gallery-item[data-index]'));
  const images = cards.map(card => card.querySelector('img')).filter(Boolean);
  let current = 0;
  const show = index => {
    current = (index + images.length) % images.length;
    const source = images[current];
    image.src = source.currentSrc || source.src;
    image.alt = source.alt || `ChatReverse screenshot ${current + 1}`;
    count.textContent = `${current + 1} / ${images.length}`;
  };
  const open = index => {
    show(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    close.focus();
  };
  const shut = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  cards.forEach(card => card.addEventListener('click', () => open(Number(card.dataset.index))));
  close.addEventListener('click', shut);
  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) shut(); });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') shut();
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
