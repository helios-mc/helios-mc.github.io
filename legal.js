/* Header scroll state for legal pages. */

(() => {
  const header = document.getElementById('site-header');
  if (!header) return;
  const sync = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  sync();
  window.addEventListener('scroll', sync, { passive: true });
})();
