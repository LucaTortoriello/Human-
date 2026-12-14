import { renderNavigation, renderTopbar } from './components/navigation.js';
import { startRouter } from './core/router.js';

const sidebar = document.querySelector('#sidebar');
sidebar.innerHTML = renderNavigation();
document.querySelector('#topbar').innerHTML = renderTopbar();

const menuToggle = document.querySelector('#menu-toggle');
function closeMenu({ restoreFocus = false } = {}) {
  sidebar.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Apri navigazione');
  if (restoreFocus) menuToggle.focus();
}

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') !== 'true';
  sidebar.classList.toggle('is-open', expanded);
  menuToggle.setAttribute('aria-expanded', String(expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Chiudi navigazione' : 'Apri navigazione');
  if (expanded) sidebar.querySelector('[aria-current="page"], a').focus();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sidebar.classList.contains('is-open')) closeMenu({ restoreFocus: true });
});
document.addEventListener('click', event => {
  if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  const navLink = event.target.closest('.nav-link, .brand');
  if (navLink) {
    closeMenu();
    // Anche il link alla route già attiva deve lasciare il focus visibile.
    if (navLink.hash === window.location.hash) {
      document.querySelector('#main-content').focus({ preventScroll: true });
    }
  }
});
window.matchMedia('(min-width: 801px)').addEventListener('change', () => closeMenu());

const dialog = document.querySelector('#project-dialog');
document.addEventListener('click', event => {
  if (event.target.closest('[data-project-info]')) dialog.showModal();
});
document.querySelector('#close-project').addEventListener('click', () => dialog.close());

// Il salto al contenuto non deve modificare la route del laboratorio corrente.
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#main-content').focus();
});

startRouter(() => closeMenu());
