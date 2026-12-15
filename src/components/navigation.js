import { labs } from '../labs/registry.js';
import { icon } from './icons.js';

export function renderNavigation() {
  return `
    <a class="brand" href="#/" aria-label="HUMAN+, panoramica">HUMAN<span>+</span><small>INTERACTIVE LAB</small></a>
    <p class="university">Università Campus Bio-Medico di Roma<br>Il Fattore Umano nelle Trasformazioni Digitali</p>
    <nav aria-label="Laboratori">
      <a class="nav-link" data-route="/" href="#/">${icon('overview')}<span>Panoramica</span></a>
      <a class="nav-link nav-presentation" data-route="/presentation" href="#/presentation">${icon('arrow')}<span>Presentation Mode</span></a>
      <p class="nav-caption">ESPLORA I LABORATORI</p>
      ${labs.map(lab => `<a class="nav-link" data-route="/labs/${lab.id}" href="#/labs/${lab.id}">${icon(lab.icon)}<span>${lab.title}</span></a>`).join('')}
    </nav>
    <div class="sidebar-bottom">
      <button class="sidebar-project" data-project-info>${icon('info', 17)}Il progetto</button>
      <p class="sidebar-note">La tecnologia potenzia la persona.<br>Il giudizio resta umano.</p>
      <span class="local-label"><span class="status-dot" aria-hidden="true"></span>Elaborazione locale · Nessun servizio esterno</span>
    </div>`;
}

export function renderTopbar() {
  return `
    <button class="icon-button menu-button" id="menu-toggle" aria-label="Apri navigazione" aria-controls="sidebar" aria-expanded="false">${icon('menu')}</button>
    <span class="mobile-brand" aria-hidden="true">HUMAN+</span>
    <div class="breadcrumb"><span>Interactive Lab</span><span aria-hidden="true">/</span><strong id="current-page">Panoramica</strong></div>
    <div class="topbar-right"><span class="mode-badge">Explore Mode</span><span class="prototype-badge">PROTOTIPO DIDATTICO</span><button class="icon-button" data-project-info aria-label="Informazioni sul progetto">${icon('info', 18)}</button></div>`;
}
