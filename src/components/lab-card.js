import { icon } from './icons.js';

export function labCard(lab) {
  return `<article class="lab-card" aria-labelledby="card-${lab.id}">
    <div class="card-top"><span class="lab-icon">${icon(lab.icon, 22)}</span><span class="lab-number">LAB / ${lab.number}</span></div>
    <h3 id="card-${lab.id}">${lab.title}</h3>
    <p>${lab.description}</p>
    <div class="card-bottom"><span class="status-label${lab.render ? ' is-ready' : ''}">${lab.render ? 'Esperienza interattiva' : 'Simulazione da sviluppare'}</span><a class="card-link" href="#/labs/${lab.id}" aria-label="Esplora ${lab.title}">Esplora ${icon('arrow', 16)}</a></div>
  </article>`;
}
