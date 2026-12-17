(() => {
  // Keep the source mosaic's native buttons while retaining the existing destinations.
  document.querySelectorAll('#capabilities button[data-feature-href]').forEach(button => {
    button.addEventListener('click', () => {
      const href = button.dataset.featureHref;
      location.href = href === '#platform' && matchMedia('(max-width: 900px)').matches ? '#mobile-platform' : href;
    });
  });
  const narrow = matchMedia('(max-width: 900px)');
  const overviewLinks = [...document.querySelectorAll('a[href="#platform"]')];
  function syncOverviewLinks() {
    overviewLinks.forEach(a => a.setAttribute('href', narrow.matches ? '#mobile-platform' : '#platform'));
    // Keep a single, visible semantic H1 across the separately authored hero variants.
    for (const [selector, tag] of [['.v3-desktop-hero h1,.v3-desktop-hero [data-hero-title]', narrow.matches ? 'h2' : 'h1'], ['#mobile-intro h2,#mobile-intro [data-hero-title]', narrow.matches ? 'h1' : 'h2']]) {
      const title = document.querySelector(selector);
      if (title && title.tagName.toLowerCase() !== tag) {
        const replacement = document.createElement(tag);
        for (const attribute of title.attributes) replacement.setAttribute(attribute.name, attribute.value);
        replacement.dataset.heroTitle = '';
        replacement.innerHTML = title.innerHTML;
        title.replaceWith(replacement);
      }
    }
  }
  syncOverviewLinks();
  narrow.addEventListener('change', syncOverviewLinks);
  const tabs = [...document.querySelectorAll('[data-platform-tab]')];
  function selectTab(index, focus = false) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.classList.toggle('HomeHeroTabs0226_selected__sqbFu', selected);
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    });
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(index));
    tab.addEventListener('keydown', event => {
      let next;
      if (['ArrowDown', 'ArrowRight'].includes(event.key)) next = (index + 1) % tabs.length;
      if (['ArrowUp', 'ArrowLeft'].includes(event.key)) next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); selectTab(next, true); }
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
