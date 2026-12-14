import { labs } from '../labs/registry.js';
import { renderOverview } from '../pages/overview.js';
import { renderLab } from '../pages/lab.js';
import { renderNotFound } from '../pages/not-found.js';

export function resolveRoute(hash) {
  const path = hash.replace(/^#/, '') || '/';
  if (path === '/') {
    return { path: '/', title: 'Panoramica', html: renderOverview() };
  }
  const lab = labs.find(item => path === `/labs/${item.id}`);
  if (lab) return { path, title: lab.title, html: renderLab(lab), mount: lab.mount };
  return { path, title: 'Pagina non trovata', html: renderNotFound() };
}

export function startRouter(onNavigate) {
  const main = document.querySelector('#main-content');
  let unmount;
  function navigate({ initial = false } = {}) {
    const route = resolveRoute(window.location.hash);
    unmount?.();
    unmount = undefined;
    main.innerHTML = route.html;
    document.title = `${route.title} — HUMAN+`;
    document.querySelector('#current-page').textContent = route.title;
    document.querySelectorAll('[data-route]').forEach(link => {
      if (link.dataset.route === route.path) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    onNavigate?.();
    unmount = route.mount?.(main);
    if (!initial) {
      main.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }
  window.addEventListener('hashchange', () => navigate());
  navigate({ initial: true });
}
