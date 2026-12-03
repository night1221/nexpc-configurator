'use strict';

// Перемикач світлої/темної теми та плавна поява блоків і картинок під час прокрутки.
(function () {
  const root = document.documentElement;
  const KEY = 'nexpc-theme';

  // ---------- Тема ----------
  const toggle = document.getElementById('theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const light = theme === 'light';
    if (light) root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    if (themeMeta) themeMeta.setAttribute('content', light ? '#F3F6FB' : '#0B0F1A');
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(light));
      toggle.setAttribute('aria-label', light ? 'Увімкнути темну тему' : 'Увімкнути світлу тему');
    }
  }

  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.classList.add('theme-switching');
      applyTheme(next);
      try { localStorage.setItem(KEY, next); } catch (e) { /* без збереження вибору */ }
      setTimeout(() => root.classList.remove('theme-switching'), 400);
    });
  }

  // ---------- Плавна поява ----------
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Картинки проявляються після завантаження, а не з'являються ривком
  document.querySelectorAll('main img').forEach((img) => {
    if (img.closest('.hero')) return; // перший екран не ховаємо, щоб не погіршити LCP
    if (img.complete && img.naturalWidth > 0) return;
    img.classList.add('img-fade');
    const done = () => img.classList.add('is-loaded');
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  });

  if (reduceMotion || !('IntersectionObserver' in window)) return;

  // Секції та картки виїжджають знизу, коли потрапляють в область видимості
  const targets = document.querySelectorAll(
    'main > section:not(.hero), #gallery a, #prebuilt .grid > div, #catalog-categories a, .features > div'
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('is-visible');
      observer.unobserve(el);
      // Після появи прибираємо службові класи, щоб не заважати hover-ефектам карток
      setTimeout(() => {
        el.classList.remove('reveal', 'is-visible');
        el.style.transitionDelay = '';
      }, 1400);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  targets.forEach((el) => {
    // Картки в сітці з'являються по черзі з невеликою затримкою
    const siblings = el.parentElement ? [...el.parentElement.children] : [];
    const index = Math.min(siblings.indexOf(el), 8);
    if (index > 0 && el.tagName !== 'SECTION') el.style.transitionDelay = `${index * 70}ms`;
    el.classList.add('reveal');
    observer.observe(el);
  });
})();
