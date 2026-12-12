
/* Smooth, bidirectional in-page navigation */
(function () {
  'use strict';
  document.documentElement.style.scrollBehavior = 'smooth';
  function closeMobileNav() {
    if (!document.body.classList.contains('mobile-nav-active')) return;
    document.body.classList.remove('mobile-nav-active');
    var toggle = document.querySelector('.mobile-nav-toggle');
    if (toggle) { toggle.classList.remove('bi-x'); toggle.classList.add('bi-list'); toggle.setAttribute('aria-expanded', 'false'); }
  }
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href*="#"]');
    if (!link) return;
    var url;
    try { url = new URL(link.href, window.location.href); } catch (_) { return; }
    if (url.pathname !== window.location.pathname || !url.hash || url.hash === '#') return;
    var target;
    try { target = document.querySelector(decodeURIComponent(url.hash)); } catch (_) { return; }
    if (!target) return;
    event.preventDefault(); closeMobileNav();
    var header = document.querySelector('#header');
    var offset = header ? header.getBoundingClientRect().height : 0;
    var top = target.getBoundingClientRect().top + window.pageYOffset - offset - 12;
    window.history.pushState(null, '', url.hash);
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  });
  window.addEventListener('popstate', function () {
    if (!window.location.hash) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    var target;
    try { target = document.querySelector(decodeURIComponent(window.location.hash)); } catch (_) { return; }
    if (!target) return;
    var header = document.querySelector('#header');
    var offset = header ? header.getBoundingClientRect().height : 0;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - offset - 12, behavior: 'smooth' });
  });
})();
