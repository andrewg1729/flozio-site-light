(() => {
  const selector = '[data-flozio-component-lab-link="true"]';

  const addLink = () => {
    if (document.querySelector(selector)) return;
    const enterprise = document.querySelector('a[href="/plans/enterprise"]');
    if (!(enterprise instanceof HTMLAnchorElement)) return;

    const link = enterprise.cloneNode(true);
    link.href = '/component-lab.html';
    link.textContent = 'Component Lab';
    link.dataset.flozioComponentLabLink = 'true';
    link.style.marginInlineEnd = '14px';
    link.removeAttribute('data-cu-redirect-params');
    link.setAttribute('aria-label', 'Open the component lab');

    const tracking = link.getAttribute('data-segment-props');
    if (tracking) {
      try {
        const data = JSON.parse(tracking);
        data.buttonClicked = 'Component Lab';
        link.setAttribute('data-segment-props', JSON.stringify(data));
      } catch {
        link.removeAttribute('data-segment-props');
      }
    }

    enterprise.after(link);
  };

  addLink();
  const observer = new MutationObserver(addLink);
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
