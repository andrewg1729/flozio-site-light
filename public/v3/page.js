(() => {
  // Keep the source mosaic's native buttons while retaining the existing destinations.
  document.querySelectorAll('#capabilities button[data-feature-href]').forEach(button => {
    button.addEventListener('click', () => {
      const href = button.dataset.featureHref;
      location.href = href;
    });
  });
  const toggle = document.getElementById('v3-menu-toggle');
  const menu = document.getElementById('v3-mobile-menu');
  function closeMenu() { menu.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open mobile menu'); }
  toggle.addEventListener('click', () => { const open = menu.hidden; menu.hidden = !open; toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close mobile menu' : 'Open mobile menu'); });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { closeMenu(); toggle.focus(); } });
  matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) closeMenu(); });
  document.querySelectorAll('[data-footer-toggle]').forEach(button => button.addEventListener('click', () => button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'))));
  addEventListener('message', event => {
    if (event.origin !== location.origin || event.data?.type !== 'flozio-v3-example-size') return;
    const frame = [...document.querySelectorAll('.v3-example')].find(f => f.contentWindow === event.source);
    const height = event.data.height;
    if (frame && typeof height === 'number' && Number.isFinite(height) && height >= 100 && height <= 3000) frame.height = String(Math.ceil(height));
  });
})();
